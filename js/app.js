(() => {
  const cfg = window.SITE_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  const esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const setText = (sel, val) => {
    if (!val) return;
    document.querySelectorAll(sel).forEach((el) => (el.textContent = val));
  };

  setText("[data-name]", cfg.name);
  setText("[data-headline]", cfg.headline);
  setText("[data-subheadline]", cfg.subheadline);
  setText("[data-response]", cfg.responseTime);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const header = document.getElementById("header");
  const progress = document.getElementById("progress");
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header?.classList.toggle("scrolled", y > 16);
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const glow = document.getElementById("cursor-glow");
  if (glow && finePointer && !reducedMotion) {
    let raf = null;
    let x = -999;
    let y = -999;
    window.addEventListener(
      "pointermove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
        glow.classList.add("active");
        if (!raf) {
          raf = requestAnimationFrame(() => {
            glow.style.transform = `translate3d(${x - 272}px, ${y - 272}px, 0)`;
            raf = null;
          });
        }
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => glow.classList.remove("active"));
  }

  const stage = document.getElementById("stage");
  if (stage && finePointer && !reducedMotion) {
    const left = stage.querySelector(".stage-left");
    const center = stage.querySelector(".stage-center");
    const right = stage.querySelector(".stage-right");
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      if (left) left.style.transform = `translate3d(${(-dx * 10).toFixed(1)}px, ${(-dy * 8).toFixed(1)}px, 0)`;
      if (center) center.style.transform = `translate3d(${(dx * 8).toFixed(1)}px, ${(dy * 6).toFixed(1)}px, 0)`;
      if (right) right.style.transform = `translate3d(${(-dx * 12).toFixed(1)}px, ${(-dy * 7).toFixed(1)}px, 0)`;
    });
    stage.addEventListener("pointerleave", () => {
      [left, center, right].forEach((el) => el && (el.style.transform = ""));
    });
  }

  const cardHtml = (p) => `
    <button type="button" class="card" data-id="${esc(p.id)}" aria-label="Open details for ${esc(p.title)}">
      <div class="card-media">
        <div class="card-badges">
          <span class="badge">${esc(p.status)}</span>
          <span class="card-order">${esc(p.order)}</span>
        </div>
        ${
          p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" decoding="async" />`
            : `<div class="media-fallback">${esc(p.title)}</div>`
        }
      </div>
      <div class="card-body">
        <span class="card-cat">${esc(p.category)}</span>
        <h3 class="card-title">${esc(p.title)}</h3>
        <p class="card-summary"><strong>Problem:</strong> ${esc(p.summary)}</p>
        <div class="card-foot">
          <span class="card-cta">View details ↗</span>
          <span class="card-stack">${esc((p.stack || []).slice(0, 2).join(" · "))}</span>
        </div>
      </div>
    </button>`;

  const mainGrid = document.getElementById("main-projects");
  const moreGrid = document.getElementById("more-projects");
  const filters = document.getElementById("project-filters");
  const moreItems = projects.filter((p) => p.tier !== "main");

  if (mainGrid) {
    mainGrid.innerHTML = projects.filter((p) => p.tier === "main").map(cardHtml).join("");
  }

  const renderMore = (cat = "All") => {
    if (!moreGrid) return;
    const list = cat === "All" ? moreItems : moreItems.filter((p) => p.category === cat);
    moreGrid.innerHTML = list.map(cardHtml).join("");
  };
  renderMore();

  if (filters && projects.length > 4) {
    const cats = ["All", ...new Set(moreItems.map((p) => p.category))];
    filters.hidden = false;
    filters.innerHTML = cats
      .map((c) => `<button type="button" class="filter-btn" data-cat="${esc(c)}" aria-pressed="${c === "All"}">${esc(c)}</button>`)
      .join("");
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filters.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderMore(btn.dataset.cat);
      if (!reducedMotion) {
        const cards = moreGrid?.querySelectorAll(".card") || [];
        cards.forEach((c, i) => {
          c.classList.add("stagger");
          c.style.setProperty("--i", String(Math.min(i, 8)));
        });
        requestAnimationFrame(() =>
          requestAnimationFrame(() => cards.forEach((c) => c.classList.add("show")))
        );
      }
    });
  }

  const modal = document.getElementById("project-modal");
  const openModal = (id) => {
    const p = projects.find((item) => item.id === id);
    if (!p || !modal) return;
    document.getElementById("m-status").textContent = p.status;
    document.getElementById("m-cat").textContent = p.category;
    document.getElementById("m-title").textContent = p.title;
    document.getElementById("m-summary").textContent = p.summary;
    document.getElementById("m-problem").textContent = p.problem;
    document.getElementById("m-built").textContent = p.built;
    document.getElementById("m-unsolved").textContent = p.unsolved;
    document.getElementById("m-note").textContent = p.demoNote || "";

    const media = document.getElementById("m-media");
    media.innerHTML = p.video
      ? `<video controls playsinline preload="none" poster="${esc(p.image || "")}"><source src="${esc(p.video)}" /></video>`
      : p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" />`
      : `<div class="media-fallback">${esc(p.title)}</div>`;

    document.getElementById("m-stack").innerHTML = (p.stack || [])
      .map((s) => `<span class="pill">${esc(s)}</span>`)
      .join("");

    document.getElementById("m-actions").innerHTML =
      (p.demoUrl
        ? `<a class="btn btn-primary" href="${esc(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Open demo ↗</a>`
        : `<button type="button" class="btn btn-disabled" disabled>Demo coming soon</button>`) +
      (p.codeUrl
        ? `<a class="btn btn-secondary" href="${esc(p.codeUrl)}" target="_blank" rel="noopener noreferrer">View code ↗</a>`
        : `<button type="button" class="btn btn-disabled" disabled>Code not public yet</button>`);

    const seq = [
      ".modal-top",
      ".modal-title",
      ".modal-summary",
      ".modal-media",
      ".detail-box",
      "#m-stack",
      ".modal-footer",
    ];
    modal.querySelectorAll(seq.join(",")).forEach((el, i) => {
      el.style.setProperty("--i", String(i));
    });
    modal.classList.remove("modal-enter");
    modal.showModal();
    if (!reducedMotion) {
      void modal.offsetWidth;
      modal.classList.add("modal-enter");
    }
  };

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
    modal.addEventListener("close", () => {
      modal.querySelector("video")?.pause();
      modal.classList.remove("modal-enter");
    });
  }

  document.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump]");
    if (jump) {
      const target = document.querySelector(`.card[data-id="${CSS.escape(jump.dataset.jump)}"]`);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        target.classList.add("spotlight");
        setTimeout(() => target.classList.remove("spotlight"), 1700);
      }
      return;
    }

    const card = e.target.closest(".card");
    if (card?.dataset.id) openModal(card.dataset.id);
  });

  document.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      panel.classList.toggle("open", !open);
    });
  });

  const mern = new Set(["MongoDB", "Express.js", "React", "Node.js"]);
  const coreEl = document.querySelector("[data-skills-core]");
  const extraEl = document.querySelector("[data-skills-extra]");
  if (coreEl && cfg.skills?.core) {
    coreEl.innerHTML = cfg.skills.core
      .map((s) => `<li class="pill${mern.has(s) ? " mern" : ""}">${esc(s)}</li>`)
      .join("");
  }
  if (extraEl && cfg.skills?.additional) {
    extraEl.innerHTML = cfg.skills.additional.map((s) => `<li class="pill">${esc(s)}</li>`).join("");
  }

  const toast = document.getElementById("toast");
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  };

  const setLink = (el, href, external = false) => {
    if (!el) return;
    if (href) {
      el.href = href;
      if (external) {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    } else {
      el.href = "#top";
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }
  };

  setLink(document.getElementById("wa-link"), cfg.contact?.whatsapp, true);
  setLink(document.getElementById("gh-link"), cfg.contact?.github, true);
  setLink(document.getElementById("mail-link"), cfg.contact?.email ? `mailto:${cfg.contact.email}` : "");

  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!cfg.contact?.email) {
        showToast("Email not added yet.");
        return;
      }
      try {
        await navigator.clipboard.writeText(cfg.contact.email);
        showToast("Email copied to clipboard.");
      } catch {
        showToast(cfg.contact.email);
      }
    });
  }

  const staggerSelector = [
    ".kicker",
    ".section-title",
    ".about-title",
    ".section-note",
    ".more-title",
    ".faq-lead",
    ".card",
    ".info-card",
    ".step",
    ".faq-item",
    ".about-copy > p",
    ".note-box",
    ".skills-box",
    ".skills-box .pill",
    ".contact-card",
    ".contact-note",
    ".center-cta",
    ".footer-row > *",
  ].join(",");

  const revealGroup = (root) => {
    root.querySelectorAll(".stagger").forEach((el) => el.classList.add("show"));
  };

  if (!reducedMotion && "IntersectionObserver" in window) {
    const stageItems = document.querySelectorAll("#stage .jump-card, #stage .bubble, #stage .chip");
    stageItems.forEach((el, i) => {
      el.classList.add("stage-item");
      el.style.setProperty("--i", String(Math.min(i, 10)));
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => stageItems.forEach((el) => el.classList.add("show")));
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealGroup(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    document.querySelectorAll(".section, .footer").forEach((sec) => {
      const items = sec.querySelectorAll(staggerSelector);
      items.forEach((el, i) => {
        el.classList.add("stagger");
        el.style.setProperty("--i", String(Math.min(i, 10)));
      });
      io.observe(sec);
    });
  }

  if (finePointer && !reducedMotion) {
    const interactiveSel = ".card, .info-card, .contact-card";
    document.addEventListener(
      "pointermove",
      (e) => {
        const el = e.target.closest(interactiveSel);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        el.style.setProperty("--rx", `${((0.5 - py) * 5).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((px - 0.5) * 5).toFixed(2)}deg`);
      },
      { passive: true }
    );
    document.addEventListener(
      "pointerout",
      (e) => {
        const el = e.target.closest(interactiveSel);
        if (!el || el.contains(e.relatedTarget)) return;
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      },
      { passive: true }
    );
  }
})();
