const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const dir = join(__dirname, "../extension-dist/src");
const context = {};
vm.runInNewContext(readFileSync(join(dir, "i18n.js"), "utf8"), context);
const i18n = context.XI18n;
const CJK = /[\u4e00-\u9fff]/;

test("translates to English and fills placeholders", () => {
  i18n.setLang("en");
  assert.equal(i18n.t("解析名单"), "Parse list");
  assert.equal(i18n.t("导入已选 {0} 人", 3), "Import 3 selected");
});

test("keeps Chinese text and still fills placeholders", () => {
  i18n.setLang("zh");
  assert.equal(i18n.t("导入已选 {0} 人", 3), "导入已选 3 人");
  i18n.setLang("en");
  assert.equal(i18n.t("Suspended"), "Suspended");
});

test("every Chinese UI string has an English translation", () => {
  const missing = new Set();
  for (const file of ["content.js", "account-import.js", "page-hook.js", "job-state.js"]) {
    let code = readFileSync(join(dir, file), "utf8");
    const check = (_, text) => { if (CJK.test(text) && !(text in i18n.EN)) missing.add(text); return 't("")'; };
    code = code.replace(/\bt\("((?:[^"\\\n]|\\.)*)"/g, check);
    code = code.replace(/"((?:[^"\\\n]|\\.)*)"/g, (_, text) => { if (CJK.test(text) && !(text in i18n.EN)) missing.add(text); return '""'; });
    code = code.replace(/>([^<>"`$]*)</g, (_, text) => { if (CJK.test(text) && !(text.trim() in i18n.EN)) missing.add(text.trim()); return "><"; });
    code.split("\n").forEach((line, i) => { if (CJK.test(line)) missing.add(`${file}:${i + 1} untranslatable: ${line.trim()}`); });
  }
  assert.deepEqual([...missing], []);
});
