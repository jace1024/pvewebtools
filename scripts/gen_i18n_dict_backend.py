#!/usr/bin/env python3
"""把后端 i18n 字典（core/tools/i18n.py + i18n_extra.py）导出成前端词典。

为什么需要：工具箱的名称/描述/参数 label/hint/选项都来自后端。后端按 `--lang` 翻译了一部分，
但仍有端点（如云镜像源列表）或字段（参数 hint / 下拉选项）会原样返回中文；前端词典若不含
这些串，英文模式就会残留中文。这里直接复用后端已维护的 621 条映射，避免两边各写一份。

用法：
    python scripts/gen_i18n_dict_backend.py          # 重新生成 core/static/i18n-dict-backend.js
    python scripts/gen_i18n_dict_backend.py --check  # 只校验是否最新（CI / 测试用）
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "core" / "static" / "i18n-dict-backend.js"

CJK = re.compile(r"[\u4e00-\u9fff]")

HEADER = """/* 自动生成，请勿手改 —— 由 scripts/gen_i18n_dict_backend.py 生成。
 *
 * 来源：core/tools/i18n.py + core/tools/i18n_extra.py（分类名 / 工具名 / 描述 / 参数 label / hint / 选项）
 * 作用：后端返回的中文（未按 lang 翻译的端点，或后端本来就没覆盖的字段）在前端也能翻成英文。
 * 更新：改了后端 i18n 字典后执行 `python scripts/gen_i18n_dict_backend.py`；
 *       没同步会被 tests/test_i18n_backend_dict.py 拦下。
 */
window.I18N_DYN = window.I18N_DYN || {};

Object.assign(window.I18N_DYN, {
"""


def collect() -> dict:
    """合并后端两个 i18n 模块里的中文 → 英文映射。"""
    if str(ROOT) not in sys.path:
        sys.path.insert(0, str(ROOT))
    from core.tools import i18n, i18n_extra

    out = {}
    for mod in (i18n, i18n_extra):
        for value in vars(mod).values():
            if not isinstance(value, dict):
                continue
            for key, val in value.items():
                if isinstance(key, str) and isinstance(val, str) and CJK.search(key):
                    out[key] = val
    return out


def render(mapping: dict) -> str:
    body = "".join(
        f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)},\n"
        for k, v in sorted(mapping.items())
    )
    return HEADER + body + "});\n"


def main(argv: list) -> int:
    text = render(collect())
    check = "--check" in argv
    if check:
        current = TARGET.read_text(encoding="utf-8") if TARGET.exists() else ""
        if current != text:
            print(f"{TARGET} 已过期，请运行 python scripts/gen_i18n_dict_backend.py", file=sys.stderr)
            return 1
        print(f"{TARGET.name} 是最新的")
        return 0
    TARGET.write_text(text, encoding="utf-8", newline="\n")
    print(f"已生成 {TARGET.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
