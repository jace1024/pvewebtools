"""前端英文界面回归测试：英文模式下不应残留中文文案。

做法（与运行时 js/i18n-dom.js 的行为对齐）：
1. 用 JS 词法扫描器抽出所有字符串 / 模板字面量（正确跳过注释、支持 `${}` 嵌套），
   把每段字面量当 HTML 片段解析，再按运行时规则取候选：
   - 元素子节点全是行内标签（b/i/span/code…）时，运行时按 textContent 整串替换，
     所以只产出合并串，不再产出被标签切碎的片段；
   - 否则逐文本节点产出；title / placeholder / aria-label / alt 属性单独产出。
2. index.html 同样处理。
3. 候选串交给 tests/js/i18n_translate.js（复用线上 i18n-core.js 与词典），
   断言每条都能翻成不含中文的英文。

Node 不可用时跳过（只是跳过校验，不影响线上行为）。
"""

import json
import re
import shutil
import subprocess
from html.parser import HTMLParser
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
STATIC = ROOT / "core" / "static"
JS_FILES = [
    "app.js",
    "js/api.js",
    "js/ui.js",
    "js/overview.js",
    "js/logs.js",
    "js/toolbox.js",
    "js/transfer.js",
    "js/passthrough.js",
    "js/settings.js",
]
HTML_FILES = ["index.html"]

CJK = re.compile(r"[\u4e00-\u9fff]")
PH = re.compile(r"\$\{(?:[^{}]|\{[^{}]*\})*\}")
ATTRS = ("title", "placeholder", "aria-label", "alt")
LEAD_SYMBOL = re.compile(r"^[^\w\u4e00-\u9fff]+")
# 代码碎片（注释、属性名、箭头函数等），不是界面文案；注意别误伤 http:// 里的 //
JUNK = re.compile(r"((^|\s)//|function |=> |\b[\w-]+=\"|\}\[)")
INLINE = {
    "b", "i", "em", "strong", "span", "code", "small", "br", "a", "u", "mark",
    "kbd", "sup", "sub", "font", "abbr", "time", "s", "del", "ins",
}
VOID = {"br", "img", "input", "hr", "meta", "link", "source", "use", "path",
        "circle", "rect", "stop", "area", "base", "col", "embed", "param", "track", "wbr"}
ESCAPES = {"n": "\n", "t": "\t", "r": "\r", '"': '"', "'": "'", "`": "`", "\\": "\\"}


def _norm(s: str) -> str:
    s = re.sub(r"\s*\n\s*", " ", s)
    s = re.sub(r"\s{2,}", " ", s)
    return s.strip()


def _unescape(raw: str) -> str:
    """把源码里的 \\n / \\t / \\" 还原成运行时的实际字符。"""
    out, i, n = [], 0, len(raw)
    while i < n:
        ch = raw[i]
        if ch == "\\" and i + 1 < n and raw[i + 1] in ESCAPES:
            out.append(ESCAPES[raw[i + 1]])
            i += 2
            continue
        out.append(ch)
        i += 1
    return "".join(out)


def iter_strings(src: str):
    """按 JS 词法产出字符串字面量内容（'…' / "…" / `…`，含 ${} 表达式内的字面量）。

    正确处理行注释 / 块注释与转义，避免把注释里的引号当成字符串边界。
    """
    stack = ["code"]
    bufs = [[]]  # 每个字符串/模板状态一份缓冲（模板里嵌套表达式时不互相覆盖）
    i, n = 0, len(src)
    prev = ""  # 上一个有效代码字符（用于区分正则字面量与除号）
    word = ""  # 上一个标识符（return / typeof 后可以是正则）
    regex_kw = {"return", "typeof", "case", "in", "of", "new", "delete", "void",
                "instanceof", "do", "else", "yield", "await"}
    while i < n:
        st = stack[-1]
        ch = src[i]
        if st in ("code", "expr", "expr+"):
            if src.startswith("//", i):
                stack.append("lc")
                i += 2
                continue
            if src.startswith("/*", i):
                stack.append("bc")
                i += 2
                continue
            if ch == "/" and (prev == "" or prev in "([{,;:=!&|?+-*%^~<>" or word in regex_kw):
                # 正则字面量：整段跳过，避免里面的引号把词法器带偏
                j = i + 1
                in_class = False
                while j < n:
                    c = src[j]
                    if c == "\\":
                        j += 2
                        continue
                    if c == "[":
                        in_class = True
                    elif c == "]":
                        in_class = False
                    elif c == "/" and not in_class:
                        break
                    elif c == "\n":
                        break
                    j += 1
                i = j + 1
                while i < n and (src[i].isalnum() or src[i] == "_"):
                    i += 1
                prev, word = "/", ""
                continue
            if ch in "'\"`":
                stack.append({"\"": "dq", "'": "sq", "`": "tpl"}[ch])
                bufs.append([])
                i += 1
                continue
            if st.startswith("expr"):
                if ch == "{":
                    stack[-1] = "expr+"
                elif ch == "}":
                    for k in range(len(stack) - 1, 0, -1):
                        if stack[k].startswith("expr"):
                            del stack[k:]
                            break
            if ch.isalnum() or ch in "_$":
                word += ch
            elif not ch.isspace():
                prev, word = ch, ""
            i += 1
            continue
        if st == "lc":
            if ch == "\n":
                stack.pop()
            i += 1
            continue
        if st == "bc":
            if src.startswith("*/", i):
                stack.pop()
                i += 2
                continue
            i += 1
            continue
        if st in ("sq", "dq"):
            if ch == "\\" and i + 1 < n:
                bufs[-1].append(src[i:i + 2])
                i += 2
                continue
            if (ch == "'" and st == "sq") or (ch == '"' and st == "dq"):
                stack.pop()
                yield "".join(bufs.pop())
                i += 1
                continue
            bufs[-1].append(ch)
            i += 1
            continue
        if st == "tpl":
            if ch == "\\" and i + 1 < n:
                bufs[-1].append(src[i:i + 2])
                i += 2
                continue
            if ch == "`":
                stack.pop()
                yield "".join(bufs.pop())
                i += 1
                continue
            if src.startswith("${", i):
                # 表达式整体换成一个 {0} 占位，模板文本保持完整（与渲染结果一致）；
                # 表达式内部的字面量会被词法器当成独立字符串单独产出。
                bufs[-1].append("{0}")
                stack.append("expr")
                i += 2
                continue
            bufs[-1].append(ch)
            i += 1
            continue
        i += 1


class _Node:
    __slots__ = ("tag", "attrs", "children")

    def __init__(self, tag, attrs):
        self.tag = tag
        self.attrs = attrs
        self.children = []


class _Txt:
    __slots__ = ("text",)

    def __init__(self, text):
        self.text = text


class _Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = _Node("root", {})
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = _Node(tag, dict(attrs))
        self.stack[-1].children.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(_Node(tag, dict(attrs)))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(_Txt(data))


def _text_of(node) -> str:
    return "".join(c.text if isinstance(c, _Txt) else _text_of(c) for c in node.children)


def _walk(node, out: set) -> None:
    if node.tag in ("script", "style"):
        return
    for k in ATTRS:
        v = _norm(node.attrs.get(k) or "")
        if v and CJK.search(v) and len(v) <= 400:
            out.add(v)
    inline_only = bool(node.children) and all(
        isinstance(c, _Txt) or c.tag in INLINE for c in node.children
    )
    if inline_only:
        v = _norm(_text_of(node))
        if CJK.search(v) and len(v) <= 400:
            out.add(v)
            return
    for c in node.children:
        if isinstance(c, _Txt):
            v = _norm(c.text)
            if v and CJK.search(v) and len(v) <= 400:
                out.add(v)
        else:
            _walk(c, out)


def _markup_candidates(raw: str) -> set:
    out = set()
    p = _Parser()
    p.feed(_unescape(PH.sub("{0}", raw)))
    p.close()
    _walk(p.root, out)
    return out


def _candidates() -> set:
    found = set()
    for rel in JS_FILES:
        src = (STATIC / rel).read_text(encoding="utf-8")
        for piece in iter_strings(src):
            if piece and CJK.search(piece):
                found |= _markup_candidates(piece)
    for rel in HTML_FILES:
        src = (STATIC / rel).read_text(encoding="utf-8")
        src = re.sub(r"<!--.*?-->", "", src, flags=re.S)
        p = _Parser()
        p.feed(src)
        p.close()
        _walk(p.root, found)
    return {c for c in found if not JUNK.search(c)}


def _translate(strings: list) -> list:
    """交给 Node 侧引擎批量翻译，返回仍未翻成英文的条目。"""
    node = shutil.which("node")
    if not node:
        pytest.skip("未安装 node，跳过前端英文覆盖检查")
    proc = subprocess.run(
        [node, str(ROOT / "tests" / "js" / "i18n_translate.js")],
        input=json.dumps(strings, ensure_ascii=False),
        capture_output=True, text=True, encoding="utf-8", cwd=ROOT,
    )
    assert proc.returncode == 0, f"i18n 翻译引擎执行失败：{proc.stderr or proc.stdout}"
    return json.loads(proc.stdout)["missing"]


# 不需要进词典的候选：图标字符本身由 data-i18n 覆盖，文本已翻译
_ALLOW = {
    "📦获取 LXC 模板",
    "☁获取云镜像",
    "⬆上传文件",
    "💾存储内容",
    "🗂缓存加速",
}


def test_english_mode_has_no_chinese_left():
    cands = {c for c in _candidates() if c not in _ALLOW}
    # 数量下限保护：扫描器被改坏时不能「扫不到东西」也判通过
    assert len(cands) > 400, f"候选串数量异常（{len(cands)}），扫描器可能失效"
    missing = [m for m in _translate(sorted(cands)) if m not in _ALLOW]
    assert not missing, "以下文案在英文模式下仍会显示中文：\n" + "\n".join(
        f"  - {m[:120]}" for m in missing[:20]
    )


def test_dict_keys_are_used():
    """词典里不应有明显拼错的死 key。

    只校验「key 里最长的一段纯中文（≥4 字）在源码中出现过」：
    这样可以抓错字（把「仲裁」写成「仲栽」），又不会因为 key 被更长的整句
    key 覆盖、或被标签切碎而误报。
    """
    blob = "\n".join(_candidates())
    dead = []
    for rel in ("en.js", "i18n-dict-core.js", "i18n-dict-overview.js",
                "i18n-dict-tools.js", "i18n-dict-html.js"):
        src = (STATIC / rel).read_text(encoding="utf-8")
        for key in re.findall(r'^\s*"([^"]+)"\s*:', src, re.M):
            runs = re.findall(r"[\u4e00-\u9fff]{4,}", _unescape(key))
            if not runs:
                continue
            if max(runs, key=len) not in blob:
                dead.append((rel, key))
    assert not dead, "词典里存在不会命中的 key（可能写错字）：\n" + "\n".join(
        f"  - {f}: {k[:80]}" for f, k in dead[:20]
    )


def test_separators_are_translated():
    """中文分隔符必须走 tr()，否则英文模式下会出现「Backup、Snippets」。

    拼好再查词典是查不到的（引擎只做整串/模板匹配），所以分隔符与每个成员都得先翻。
    """
    bad = []
    for rel in JS_FILES:
        src = (STATIC / rel).read_text(encoding="utf-8")
        for m in re.finditer(r"\.join\(\s*([\"'])([^\"']*[、，；：][^\"']*)\1", src):
            line = src[: m.start()].count("\n") + 1
            bad.append(f"{rel}:{line} .join({m.group(1)}{m.group(2)}{m.group(1)})")
    assert not bad, "这些拼接用了未翻译的中文分隔符：\n" + "\n".join(f"  - {b}" for b in bad)


def test_dom_translator_wired():
    """index.html 必须按顺序加载词典与 DOM 翻译器，否则英文模式不生效。"""
    html = (STATIC / "index.html").read_text(encoding="utf-8")
    for need in ("i18n-dict-core.js", "i18n-dict-html.js", "js/i18n-core.js", "js/i18n-dom.js"):
        assert need in html, f"index.html 缺少 {need} 引用"
    assert html.index("js/i18n-core.js") < html.index("js/i18n-dom.js")
