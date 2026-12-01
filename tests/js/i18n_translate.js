/* 英文词典自检：把待译中文片段批量喂给前端翻译引擎，输出仍未命中英文的条目。
 *
 * 用法（在仓库根目录，两种输入方式任选）：
 *   node tests/js/i18n_translate.js strings.json
 *   node tests/js/i18n_translate.js  <  strings.json      （stdin: ["中文片段", ...]）
 * stdout: {"total":N,"missing":[...]}
 *
 * 与浏览器共用 core/static/js/i18n-core.js 与 i18n-dict-*.js，避免测试与线上两套逻辑。
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = process.cwd();
globalThis.window = globalThis;

function load(rel) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) throw new Error("缺少文件: " + rel);
  vm.runInThisContext(fs.readFileSync(file, "utf8"), { filename: rel });
}

// 顺序与 index.html 保持一致：en.js（骨架）→ 后端导出词典 → 前端词典 → 引擎
["core/static/en.js", "core/static/i18n-dict-backend.js", "core/static/i18n-dict-core.js",
 "core/static/i18n-dict-overview.js", "core/static/i18n-dict-tools.js",
 "core/static/i18n-dict-html.js", "core/static/js/i18n-core.js"]
  .forEach(load);

const core = globalThis.I18nCore;
if (!core) {
  console.error("I18nCore 未初始化");
  process.exit(2);
}

function report(text) {
  let input = [];
  try {
    input = JSON.parse(text || "[]");
  } catch (e) {
    console.error("输入不是合法 JSON 数组");
    process.exit(2);
  }
  const missing = [];
  for (const s of input) {
    const out = core.translateText(s);
    if (core.hasCJK(out)) missing.push(s);
  }
  process.stdout.write(JSON.stringify({ total: input.length, missing }, null, 1));
}

const argFile = process.argv[2];
if (argFile) {
  report(fs.readFileSync(argFile, "utf8"));
} else {
  const chunks = [];
  process.stdin.on("data", (c) => chunks.push(c));
  process.stdin.on("end", () => report(Buffer.concat(chunks).toString("utf8")));
}
