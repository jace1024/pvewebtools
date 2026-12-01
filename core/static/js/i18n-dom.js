/* DOM 层英文替换：把页面上残留的中文文案就地换成英文。
 *
 * 为什么不逐个改渲染代码：前端 90% 文案在 innerHTML 模板里，逐处套 tr() 改动面
 * 上千行且容易漏；这里改为「渲染完再翻」，新增/改动的界面自动受益。
 *
 * 覆盖：
 *   - 文本节点（含 option / 按钮 / 表格单元格）
 *   - 整句兜底：元素子节点全是行内标签（b/i/span/code…）时，把 textContent 整串
 *     当作一个 key 查词典，命中就整段替换成纯文本 —— 解决「一句话被 <b>/<code>
 *     切碎后每段都无法独立翻译」的问题（帮助手册、FAQ 长句都是这种结构）。
 *   - 属性：title / placeholder / aria-label / alt / data-label
 *   - 原生 confirm / alert / prompt 的消息
 *   - 动态插入内容（MutationObserver；翻译幂等，译文无中文即停止，不会死循环）
 * 跳过：script / style / textarea / pre / code（脚本输出与用户输入不翻）、
 *       带 data-i18n-skip 属性的子树；整句兜底还会跳过含 id 子节点或可交互子节点
 *       的元素，避免把后续 JS 要引用的节点覆盖掉。
 */
(function (root) {
  "use strict";

  const doc = root.document;
  if (!doc || !root.I18nCore) return;

  const CORE = root.I18nCore;
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, PRE: 1, CODE: 1, KBD: 1 };
  const ATTRS = ["title", "placeholder", "aria-label", "alt", "data-label"];
  // 可与文本一起做整句替换的行内标签
  const INLINE = {
    B: 1, I: 1, EM: 1, STRONG: 1, SPAN: 1, CODE: 1, SMALL: 1, BR: 1, A: 1, U: 1,
    MARK: 1, KBD: 1, SUP: 1, SUB: 1, FONT: 1, ABBR: 1, TIME: 1, S: 1, DEL: 1, INS: 1,
  };
  // 允许被整句替换的容器标签（纯文案容器）
  const COLLAPSIBLE = {
    P: 1, LI: 1, TD: 1, TH: 1, SUMMARY: 1, DT: 1, DD: 1, BLOCKQUOTE: 1, DIV: 1,
    H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, SPAN: 1, LABEL: 1, OPTION: 1, FIGCAPTION: 1,
  };

  function enabled() {
    return typeof root.currentLang === "function" && root.currentLang() === "en";
  }

  function skipEl(el) {
    return !!(SKIP_TAGS[el.tagName] || (el.hasAttribute && el.hasAttribute("data-i18n-skip")));
  }

  function doText(node) {
    const v = node.nodeValue;
    if (!v) return;
    const t = CORE.translateText(v);
    if (t !== v) node.nodeValue = t;
  }

  function doAttrs(el) {
    for (let i = 0; i < ATTRS.length; i++) {
      const a = ATTRS[i];
      const v = el.getAttribute(a);
      if (!v) continue;
      const t = CORE.translateText(v);
      if (t !== v) el.setAttribute(a, t);
    }
  }

  // 后代里带 id / onclick / data-* 的元素说明「有行为」，整段替换会把这些行为抹掉
  function hasInteractive(el) {
    const list = el.querySelectorAll("*");
    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      if (d.id || d.hasAttribute("onclick")) return true;
      const attrs = d.attributes;
      for (let j = 0; j < attrs.length; j++) {
        if (attrs[j].name.indexOf("data-") === 0) return true;
      }
    }
    return false;
  }

  // 整句兜底：子节点全是行内标签时，整串查词典，命中就替换成纯文本
  function collapse(el) {
    if (!COLLAPSIBLE[el.tagName]) return false;
    let hasInlineChild = false;
    for (let c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3) continue;
      if (c.nodeType !== 1) return false;
      if (!INLINE[c.tagName]) return false;
      hasInlineChild = true;
    }
    if (!hasInlineChild) return false;
    // 不碰带 id / 事件 / data-* 后代的元素：它们可能被后续 JS 引用或绑定行为
    if (hasInteractive(el)) return false;
    const text = el.textContent;
    if (!CORE.hasCJK(text)) return false;
    const out = CORE.translateText(text);
    if (out === text || CORE.hasCJK(out)) return false;
    el.textContent = out;
    return true;
  }

  function walk(node) {
    const type = node.nodeType;
    if (type === 3) return doText(node);
    if (type !== 1) return;
    if (skipEl(node)) return;
    if (node.tagName !== "svg") doAttrs(node);
    if (collapse(node)) return;
    for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  function apply(node) {
    if (!enabled() || !node) return;
    walk(node);
  }

  // ---- 原生弹窗 ----
  function patchDialogs() {
    ["confirm", "alert", "prompt"].forEach(function (name) {
      const orig = root[name];
      if (typeof orig !== "function" || orig.__i18nPatched) return;
      const wrapped = function (msg, def) {
        if (!enabled()) return orig.call(root, msg, def);
        try {
          return orig.call(root, CORE.translateText(String(msg)), def);
        } catch (e) {
          return orig.call(root, msg, def);
        }
      };
      wrapped.__i18nPatched = true;
      root[name] = wrapped;
    });
  }

  // ---- 动态插入 ----
  let pending = [];
  let scheduled = false;

  function flush() {
    scheduled = false;
    const list = pending;
    pending = [];
    for (let i = 0; i < list.length; i++) walk(list[i]);
  }

  function queue(node) {
    if (!node) return;
    pending.push(node);
    if (scheduled) return;
    scheduled = true;
    if (root.requestAnimationFrame) root.requestAnimationFrame(flush);
    else root.setTimeout(flush, 16);
  }

  function observe() {
    if (!root.MutationObserver || !doc.body) return;
    const mo = new root.MutationObserver(function (muts) {
      if (!enabled()) return;
      for (let i = 0; i < muts.length; i++) {
        const m = muts[i];
        if (m.type === "attributes" || m.type === "characterData") queue(m.target);
        else for (let j = 0; j < m.addedNodes.length; j++) queue(m.addedNodes[j]);
      }
    });
    mo.observe(doc.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  function init() {
    if (!enabled()) return;
    patchDialogs();
    // 先跑 data-i18n 骨架替换：让带 data-i18n 的元素先变英文，
    // 避免整句兜底把它们当成中文整段覆盖掉（丢 key 语义）。
    if (typeof root.applyI18n === "function") {
      try {
        root.applyI18n();
      } catch (e) {
        /* 骨架替换失败不影响后续整页替换 */
      }
    }
    apply(doc.body);
    observe();
  }

  root.I18nDom = {
    apply: apply,
    init: init,
    translate: function (s) {
      return CORE.translateText(s);
    },
  };

  if (doc.body) init();
  else doc.addEventListener("DOMContentLoaded", init);
})(typeof window !== "undefined" ? window : globalThis);
