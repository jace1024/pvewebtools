/* 中→英 前端翻译引擎（纯函数，不依赖 DOM，浏览器与 Node 共用）。
 *
 * 词典来源：
 *   window.I18N_DYN —— 中文原文 / 带 {0} {1} 占位的模板 → 英文
 *   window.I18N_RE  —— [正则字符串, 替换串] 数组，兜住「数字+单位」这类拼接串
 *
 * 匹配前两侧都做空白归一（HTML 缩进换行、多行模板字面量都能对上）：
 * 词典 key 与待译串都折叠成单空格后再比较，因此 key 可以照抄带缩进的原文。
 *
 * 命中优先级（都是整串匹配，避免误伤用户数据）：
 *   1) 精确：整串等于词典 key
 *   2) 模板：整串匹配 {n} 模板（长 key 优先）
 *   3) 正则规则：如 "3小时" → "3h"
 *   4) 前缀标签：如 "内存 21.4 GB / 31.0 GB" → "Memory 21.4 GB / 31.0 GB"
 * 译文若仍含中文（模板参数里嵌了中文），会递归再翻一次（默认最多 5 层）。
 *
 * 未收录的中文原样返回 —— 漏翻只会显示中文，不会显示 key 或空串。
 */
(function (root) {
  "use strict";

  const CJK = /[\u4e00-\u9fff]/;
  // 纯中文标点（、；：（），等）：作为列表分隔符也会单独交给翻译，只做精确查表
  const PUNCT = /^[\u3000-\u303f\uff00-\uffef]+$/;
  const MAX_DEPTH = 5;

  let exact = null; // Map<中文, 英文>
  let templates = []; // [{ key, val, re }]
  let prefixKeys = []; // string[]，按长度降序
  let rules = []; // [[RegExp, string]]

  function norm(s) {
    return String(s).replace(/\s+/g, " ").trim();
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // "已运行 {0}" → /^已运行 ([\s\S]+?)$/
  function buildTemplateRe(key) {
    const parts = key.split(/(\{\d+\})/);
    const body = parts
      .map((p) => (/^\{\d+\}$/.test(p) ? "([\\s\\S]+?)" : escapeRe(p)))
      .join("");
    return new RegExp("^" + body + "$");
  }

  // 模板译文里的 {0} 用捕获组回填（英文语序可自由调整占位位置）
  function fill(tpl, m) {
    return tpl.replace(/\{(\d+)\}/g, function (all, idx) {
      const gi = Number(idx) + 1;
      return gi < m.length ? m[gi] : all;
    });
  }

  function buildIndex() {
    if (exact) return;
    exact = new Map();
    templates = [];
    prefixKeys = [];
    rules = [];
    const dict = root.I18N_DYN || {};
    Object.keys(dict).forEach(function (k) {
      const v = dict[k];
      if (typeof v !== "string" || !v) return;
      const key = norm(k);
      if (!CJK.test(key) && !PUNCT.test(key)) return;
      if (/\{\d+\}/.test(key)) {
        // lit = 去掉占位符后的固定文字长度：固定文字越多越优先，
        // 避免 "{0}失败: {1}" 抢在 "强杀失败: {0}" 前面命中。
        templates.push({
          key: key,
          val: v,
          lit: key.replace(/\{\d+\}/g, "").length,
          re: buildTemplateRe(key),
        });
      } else {
        exact.set(key, v);
        prefixKeys.push(key);
      }
    });
    templates.sort((a, b) => b.lit - a.lit || b.key.length - a.key.length);
    prefixKeys.sort((a, b) => b.length - a.length);
    (root.I18N_RE || []).forEach(function (r) {
      if (!r || r.length < 2) return;
      try {
        rules.push([new RegExp(r[0], "g"), r[1]]);
      } catch (e) {
        /* 规则写错时忽略，不影响其余翻译 */
      }
    });
  }

  // 前缀标签后只允许接空格 / 数字 / 左括号：既覆盖 "内存 21.4 GB" 这类拼接，
  // 又不会把 "已取消：xxx" 这种半截句翻成中英混排。
  const PREFIX_NEXT = /^(\s|[0-9（(])$/;

  function translateText(input, depth) {
    depth = depth || 0;
    if (!input || typeof input !== "string" || depth > MAX_DEPTH) return input;
    const cjk = CJK.test(input);
    const punct = !cjk && PUNCT.test(input);
    if (!cjk && !punct) return input;
    buildIndex();

    const s = norm(input);
    if (exact.has(s)) return exact.get(s);
    if (punct) return input; // 纯标点只做精确查表，别的规则一律不套

    for (let i = 0; i < templates.length; i++) {
      const t = templates[i];
      if (s.length < t.key.length - 6) continue; // 长度剪枝（模板含占位，允许更短）
      const m = t.re.exec(s);
      if (!m) continue;
      const out = fill(t.val, m);
      return CJK.test(out) ? translateText(out, depth + 1) : out;
    }

    let out = s;
    for (let i = 0; i < rules.length; i++) out = out.replace(rules[i][0], rules[i][1]);

    if (out === s) {
      for (let i = 0; i < prefixKeys.length; i++) {
        const k = prefixKeys[i];
        if (s.length <= k.length || !s.startsWith(k)) continue;
        if (!PREFIX_NEXT.test(s.charAt(k.length))) continue;
        out = exact.get(k) + s.slice(k.length);
        break;
      }
    }

    if (out !== s && CJK.test(out)) return translateText(out, depth + 1);
    return out;
  }

  function translateDeep(value) {
    if (typeof value === "string") return translateText(value);
    if (Array.isArray(value)) return value.map(translateDeep);
    return value;
  }

  root.I18nCore = {
    translateText: translateText,
    translateDeep: translateDeep,
    norm: norm,
    hasCJK: function (s) {
      return typeof s === "string" && CJK.test(s);
    },
    reset: function () {
      exact = null;
    },
  };

  // Node 侧（自检脚本）使用
  if (typeof module !== "undefined" && module.exports) module.exports = root.I18nCore;
})(typeof globalThis !== "undefined" ? globalThis : this);
