/* blackthing&co — dark / light theme toggle synced across home and notes */
(function () {
  var btn = document.querySelector("[data-theme-toggle]");
  if (!btn) return;
  var root = document.documentElement;
  var label = btn.querySelector("span") || btn;

  function sync() {
    var dark = root.dataset.theme === "dark";
    label.textContent = dark ? "light" : "dark";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#191918" : "#efeeea");
  }

  btn.addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("btc-theme", root.dataset.theme); } catch (e) {}
    sync();
  });

  sync();
})();
