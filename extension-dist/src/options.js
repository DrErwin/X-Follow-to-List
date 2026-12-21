const select = document.getElementById("lang");
const status = document.getElementById("status");

globalThis.XI18n.ready.then(() => { select.value = globalThis.XI18n.lang; });

select.addEventListener("change", async () => {
  await chrome.storage.sync.set({ uiLanguage: select.value });
  // The panel reads the language once when it loads.
  status.textContent = select.value === "zh" ? "已保存。请刷新已打开的 X 页面以应用。" : "Saved. Reload open X tabs to apply.";
});
