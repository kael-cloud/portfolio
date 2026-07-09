/* ============================================================
   LOADER — cinematic progress + message cycling
   ============================================================ */
(function () {
  const cfg = window.PORTFOLIO_CONFIG;
  const loader = document.getElementById("loader");
  if (!loader) return;

  const textEl = loader.querySelector(".loader-text");
  const fillEl = loader.querySelector(".loader-bar-fill");
  const pctEl = loader.querySelector(".loader-pct");
  const messages = (cfg && cfg.loader && cfg.loader.messages) || ["Loading..."];

  let progress = 0;
  let msgIndex = 0;
  textEl.textContent = messages[0];

  const interval = setInterval(() => {
    // ease toward 100, slow down near the end for a cinematic feel
    const step = progress < 70 ? Math.random() * 9 + 4 : Math.random() * 3 + 1;
    progress = Math.min(100, progress + step);
    fillEl.style.width = progress + "%";
    pctEl.textContent = Math.floor(progress) + "%";

    const nextMsgIndex = Math.min(messages.length - 1, Math.floor((progress / 100) * messages.length));
    if (nextMsgIndex !== msgIndex) {
      msgIndex = nextMsgIndex;
      textEl.textContent = messages[msgIndex];
    }

    if (progress >= 100) {
      clearInterval(interval);
      textEl.textContent = messages[messages.length - 1];
      setTimeout(finish, 400);
    }
  }, 180);

  function finish() {
    loader.classList.add("hidden");
    document.body.style.overflow = "";
    window.dispatchEvent(new CustomEvent("portfolio:loaded"));
    setTimeout(() => loader.remove(), 1000);
  }

  document.body.style.overflow = "hidden";

  // safety net — never trap the user behind the loader
  setTimeout(() => {
    if (!loader.classList.contains("hidden")) finish();
  }, 6000);
})();
