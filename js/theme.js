/* ============================================================
   THEME TOGGLE — persists choice in Local Storage
   ============================================================ */
(function () {
  const STORAGE_KEY = "portfolio-theme";
  const root = document.documentElement;

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.setAttribute("aria-pressed", theme === "light");
    });
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }

  function getSaved() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* storage unavailable — ignore */
    }
  }

  const saved = getSaved();
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  apply(saved || (prefersLight ? "light" : "dark"));

  function toggle() {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    apply(next);
    save(next);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".theme-toggle");
    if (btn) toggle();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.key === "t" || e.key === "T") && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      toggle();
    }
  });

  window.__toggleTheme = toggle;
})();
