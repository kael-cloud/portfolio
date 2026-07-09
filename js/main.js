/* ============================================================
   MAIN APPLICATION
   Renders content from config.js and wires up all interactions.
   ============================================================ */
(function () {
  const cfg = window.PORTFOLIO_CONFIG;

  /* ---------- tiny icon set (inline SVG, no external deps) ---------- */
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke-linejoin="round"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 5l14 14M19 5L5 19" stroke-linecap="round"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.9 6 2.5 6S0 4.88 0 3.5 1.1 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8.25h4V23h-4V8.25ZM8.5 8.25h3.83v2.01h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.7c0-1.6-.03-3.66-2.23-3.66-2.24 0-2.58 1.75-2.58 3.55V23h-4V8.25Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9Z"/></svg>',
    live: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3h7v7M21 3l-9 9M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2h9l5 5v15H6zM15 2v5h5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ---------- helpers ---------- */
  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }
  function withFallback(img, seedLabel) {
    img.addEventListener("error", function handler() {
      img.removeEventListener("error", handler);
      img.src =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
          `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0A0F1F'/><stop offset='1' stop-color='#0D1B2A'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><text x='50%' y='50%' fill='#4DDCFF' font-family='monospace' font-size='28' text-anchor='middle' dominant-baseline='middle'>${seedLabel}</text></svg>`
        );
    });
  }

  /* ---------- populate <head> / meta ---------- */
  if (cfg.meta) {
    document.title = cfg.meta.siteTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", cfg.meta.description);
    const fav = document.querySelector('link[rel="icon"]');
    if (fav && cfg.meta.favicon) fav.setAttribute("href", cfg.meta.favicon);
  }

  /* ---------- NAV ---------- */
  const navLinks = document.getElementById("nav-links");
  const mobileMenu = document.getElementById("mobile-menu");
  if (navLinks) {
    cfg.nav.forEach((item) => {
      const li = el("li");
      const a = el("a", null, item.label);
      a.href = item.href;
      li.appendChild(a);
      navLinks.appendChild(li);
    });
  }
  if (mobileMenu) {
    cfg.nav.forEach((item) => {
      const a = el("a", null, item.label);
      a.href = item.href;
      a.addEventListener("click", () => mobileMenu.classList.remove("open"));
      mobileMenu.insertBefore(a, mobileMenu.querySelector(".theme-toggle"));
    });
  }
  document.querySelectorAll(".nav-logo-slot").forEach((n) => {
    n.innerHTML = `${cfg.identity.name.split(" ")[0]}<span>.</span>${cfg.identity.name.split(" ").slice(1).join(" ")}`;
  });
  document.querySelectorAll(".theme-icon-slot").forEach((n) => {
    n.innerHTML = ICONS.sun;
  });
  window.addEventListener("themechange", (e) => {
    document.querySelectorAll(".theme-icon-slot").forEach((n) => {
      n.innerHTML = e.detail.theme === "light" ? ICONS.moon : ICONS.sun;
    });
  });
  const burger = document.getElementById("nav-burger");
  if (burger && mobileMenu) {
    burger.innerHTML = ICONS.burger;
    burger.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      burger.innerHTML = mobileMenu.classList.contains("open") ? ICONS.close : ICONS.burger;
    });
  }

  /* ---------- HERO ---------- */
  const heroNameSlot = document.getElementById("hero-name-slot");
  if (heroNameSlot) {
    heroNameSlot.innerHTML = `${cfg.identity.greeting} <span class="accent">${cfg.identity.name}</span>`;
  }
  const rolesTrack = document.getElementById("hero-roles-track");
  if (rolesTrack) {
    cfg.identity.titles.forEach((title) => {
      const div = el("div", null, title);
      rolesTrack.appendChild(div);
    });
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % cfg.identity.titles.length;
      rolesTrack.style.transform = `translateY(-${idx * 1.6}em)`;
    }, 2600);
  }
  const heroBtnPrimary = document.getElementById("hero-btn-primary");
  const heroBtnSecondary = document.getElementById("hero-btn-secondary");
  if (heroBtnPrimary) {
    heroBtnPrimary.textContent = cfg.heroButtons.primary.label;
    heroBtnPrimary.href = cfg.heroButtons.primary.href;
  }
  if (heroBtnSecondary) {
    heroBtnSecondary.textContent = cfg.heroButtons.secondary.label;
    heroBtnSecondary.href = cfg.heroButtons.secondary.href;
  }
  const heroImg = document.getElementById("hero-image");
  if (heroImg) {
    heroImg.src = cfg.identity.heroImage;
    heroImg.alt = cfg.identity.name + " — portrait";
    withFallback(heroImg, "HERO IMAGE");
  }

  // hero frame mouse-follow tilt
  const heroFrame = document.getElementById("hero-frame");
  if (heroFrame) {
    const wrap = heroFrame.closest(".hero-frame-wrap");
    wrap.addEventListener("mousemove", (e) => {
      const rect = wrap.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      heroFrame.style.transform = `rotateY(${px * 14}deg) rotateX(${-py * 14}deg)`;
    });
    wrap.addEventListener("mouseleave", () => {
      heroFrame.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  /* ---------- ABOUT ---------- */
  const aboutHeading = document.getElementById("about-heading");
  const aboutText = document.getElementById("about-text");
  const holoName = document.getElementById("holo-name");
  const holoRole = document.getElementById("holo-role");
  const holoInitials = document.getElementById("holo-initials");
  if (aboutHeading) aboutHeading.textContent = cfg.about.heading;
  if (aboutText) aboutText.textContent = cfg.about.paragraph;
  if (holoName) holoName.textContent = cfg.identity.name;
  if (holoRole) holoRole.textContent = cfg.identity.titles[0];
  if (holoInitials) {
    holoInitials.textContent = cfg.identity.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2);
  }
  const countersEl = document.getElementById("counters");
  if (countersEl) {
    cfg.about.counters.forEach((c) => {
      const wrap = el("div", "counter");
      wrap.innerHTML = `<div class="num" data-target="${c.value}" data-suffix="${c.suffix || ""}">0</div><div class="lbl">${c.label}</div>`;
      countersEl.appendChild(wrap);
    });
  }

  /* ---------- SKILLS ---------- */
  const hexGrid = document.getElementById("hex-grid");
  if (hexGrid) {
    cfg.skills.forEach((s) => {
      const hex = el(
        "div",
        "hex",
        `<div class="hex-name">${s.name}</div><div class="hex-bar"><div class="hex-bar-fill" data-level="${s.level}"></div></div><div class="hex-level">${s.level}%</div>`
      );
      hexGrid.appendChild(hex);
    });
  }

  /* ---------- PROJECTS ---------- */
  const projectGrid = document.getElementById("project-grid");
  if (projectGrid) {
    cfg.projects.forEach((p) => {
      const card = el("div", "project-card glass reveal");
      card.innerHTML = `
        <div class="project-media">
          <img loading="lazy" src="${p.image}" alt="${p.title}">
          <div class="shine"></div>
          <div class="browser-chip">
            <div class="bar"><span></span><span></span><span></span></div>
            <img loading="lazy" src="${p.thumb}" alt="${p.title} thumbnail">
          </div>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="tag-row">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="project-links">
            <a class="btn btn-ghost btn-small" href="${p.liveUrl}" target="_blank" rel="noopener">${ICONS.live} Live Demo</a>
            <a class="btn btn-ghost btn-small" href="${p.githubUrl}" target="_blank" rel="noopener">${ICONS.code} GitHub</a>
            <a class="btn btn-ghost btn-small" href="${p.caseStudyUrl}" target="_blank" rel="noopener">${ICONS.doc} Case Study</a>
          </div>
        </div>`;
      projectGrid.appendChild(card);
      withFallback(card.querySelector(".project-media img"), "PROJECT");
      withFallback(card.querySelector(".browser-chip img"), "THUMB");

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateY(0) rotateX(0) translateY(0)";
      });
    });
  }

  /* ---------- TIMELINE ---------- */
  const timelineEl = document.getElementById("timeline");
  if (timelineEl) {
    cfg.experience.forEach((exp) => {
      const item = el(
        "div",
        "timeline-item reveal",
        `<div class="timeline-dot"></div>
         <h3>${exp.role}</h3>
         <div class="meta">${exp.company} · ${exp.period}</div>
         <p>${exp.description}</p>`
      );
      timelineEl.appendChild(item);
    });
  }

  /* ---------- FOOTER / SOCIAL ---------- */
  const footerBrand = document.getElementById("footer-brand");
  if (footerBrand) footerBrand.textContent = cfg.identity.name;
  const footerSocial = document.getElementById("footer-social");
  if (footerSocial) {
    cfg.social.forEach((s) => {
      const a = el("a", null, ICONS[s.icon] || ICONS.globe);
      a.href = s.href;
      a.target = s.href.startsWith("http") ? "_blank" : "_self";
      a.rel = "noopener";
      a.setAttribute("aria-label", s.label);
      footerSocial.appendChild(a);
    });
  }
  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = new Date().getFullYear();
  const contactEmailNote = document.getElementById("contact-email-note");
  if (contactEmailNote) contactEmailNote.textContent = `Prefer email? Reach me directly at ${cfg.identity.email}`;

  /* ---------- CONTACT FORM (front-end only) ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#field-name").value.trim();
      const email = form.querySelector("#field-email").value.trim();
      const message = form.querySelector("#field-message").value.trim();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${cfg.identity.email}?subject=${subject}&body=${body}`;
    });
  }

  /* ---------- SCROLL PROGRESS + ACTIVE NAV ---------- */
  const progressBar = document.getElementById("scroll-progress");
  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;

    let currentId = "home";
    document.querySelectorAll("main section[id]").forEach((sec) => {
      if (scrollTop >= sec.offsetTop - window.innerHeight * 0.4) currentId = sec.id;
    });
    document.querySelectorAll(".nav-links a, .mobile-menu a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- LENIS SMOOTH SCROLL ---------- */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    lenis.on("scroll", updateScrollUI);
  }

  // smooth in-page anchor navigation
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -20 });
    else target.scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- GSAP REVEALS + COUNTERS + SKILL BARS ---------- */
  function animateCounter(node) {
    const target = parseFloat(node.dataset.target);
    const suffix = node.dataset.suffix || "";
    const obj = { val: 0 };
    if (window.gsap) {
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => (node.textContent = Math.floor(obj.val) + suffix),
      });
    } else {
      node.textContent = target + suffix;
    }
  }

  function initReveals() {
    const revealables = document.querySelectorAll(".reveal");
    const counters = document.querySelectorAll(".counter .num");
    const bars = document.querySelectorAll(".hex-bar-fill");

    if (!("IntersectionObserver" in window)) {
      revealables.forEach((n) => (n.style.opacity = 1));
      counters.forEach(animateCounter);
      bars.forEach((b) => (b.style.width = b.dataset.level + "%"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          if (node.classList.contains("reveal")) {
            if (window.gsap) {
              gsap.to(node, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" });
            } else {
              node.style.opacity = 1;
              node.style.transform = "none";
            }
          }
          if (node.classList.contains("counter-group")) {
            node.querySelectorAll(".num").forEach(animateCounter);
          }
          if (node.classList.contains("hex")) {
            const fill = node.querySelector(".hex-bar-fill");
            if (fill) fill.style.width = fill.dataset.level + "%";
          }
          io.unobserve(node);
        });
      },
      { threshold: 0.2 }
    );

    revealables.forEach((n) => io.observe(n));
    document.querySelectorAll(".hex").forEach((n) => io.observe(n));
    const counterGroup = document.getElementById("counters");
    if (counterGroup) {
      counterGroup.classList.add("counter-group");
      io.observe(counterGroup);
    }
  }

  // mark built-in reveal targets that weren't already tagged
  document.querySelectorAll(".about-grid, .holo-panel, .contact-console").forEach((n) => n.classList.add("reveal"));

  initReveals();

  /* ---------- Scroll-triggered hero label / GSAP page-load sequence ---------- */
  window.addEventListener("portfolio:loaded", () => {
    if (window.gsap) {
      gsap.from(".hero-copy > *", { opacity: 0, y: 24, stagger: 0.12, duration: 0.9, ease: "power3.out" });
      gsap.from(".hero-frame-wrap", { opacity: 0, scale: 0.9, duration: 1.1, ease: "power3.out", delay: 0.2 });
    }
  });
})();
