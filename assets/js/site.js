/**
 * Shared site shell: theme persistence, navigation, ⌘K command palette,
 * spotlight hover, scroll reveals, counters, toast, and footer/contact form.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const THEME_KEY = "ayerswj_theme";

  const NAV_ITEMS = [
    { label: "Home", href: "index.html", page: "home" },
    { label: "Experience", href: "experience.html", page: "experience" },
    { label: "Projects", href: "projects.html", page: "projects" },
    { label: "Tech Stack", href: "techstack.html", page: "techstack" },
    { label: "Education", href: "education.html", page: "education" }
  ];

  // Apply saved theme immediately
  function getInitialTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      toggleBtn.innerHTML = theme === "dark" ? sunIcon() : moonIcon();
    }
    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { theme } }));
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  function sunIcon() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  }

  function moonIcon() {
    return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  function showToast(message) {
    let toast = document.getElementById("siteToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "siteToast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function copyEmail() {
    const email = DATA.profile.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied ${email}`),
        () => showToast(email)
      );
    } else {
      showToast(email);
    }
  }

  function renderNavbar() {
    const currentPage = document.body.getAttribute("data-page") || "home";
    const navHtml = `
      <header class="site-nav">
        <div class="container nav-inner">
          <a href="index.html" class="nav-brand" aria-label="Jackson W. Ayers Home">
            <span class="brand-mark">${DATA.profile.initials}</span>
            <span>${DATA.profile.name}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul class="nav-links">
              ${NAV_ITEMS.map(
                (item) => `<li><a href="${item.href}" class="${item.page === currentPage ? "active" : ""}">${item.label}</a></li>`
              ).join("")}
            </ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="cmd-trigger" id="openResumeBtn" aria-label="Open executive resume brief">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              <span class="cmd-label">Resume</span>
            </button>
            <button type="button" class="cmd-trigger" id="openCmdPalette" aria-label="Open command palette">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span class="cmd-label">Jump</span>
              <span class="kbd">⌘K</span>
            </button>
            <button type="button" class="icon-btn" id="themeToggleBtn" aria-label="Toggle color theme">
              ${sunIcon()}
            </button>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle menu" aria-expanded="false">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation">
        <ul>
          ${NAV_ITEMS.map(
            (item) => `<li><a href="${item.href}" class="${item.page === currentPage ? "active" : ""}">${item.label}</a></li>`
          ).join("")}
        </ul>
      </div>
    `;
    document.body.insertAdjacentHTML("afterbegin", navHtml);

    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter() {
    const year = new Date().getFullYear();
    const footerHtml = `
      <footer class="site-footer" id="contact">
        <div class="container">
          <div class="footer-grid">
            <div>
              <span class="eyebrow"><span class="pulse-dot"></span> Let's Connect</span>
              <p class="footer-quote">“${DATA.profile.quote}”</p>
              <p class="section-subtitle" style="margin-bottom: 24px;">
                Always glad to connect on distributed systems, Rust &amp; Python architecture, AI developer tooling, or engineering leadership.
              </p>
              <div class="hero-social-row">
                <a class="social-pill" href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </a>
                <a class="social-pill" href="${DATA.profile.linkedin}" target="_blank" rel="noopener noreferrer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                  LinkedIn
                </a>
                <button type="button" class="social-pill" id="footerCopyEmail">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  ${DATA.profile.email}
                </button>
              </div>
            </div>

            <div class="card" style="padding: 24px;">
              <h3 style="font-family: var(--font-display); margin: 0 0 6px; font-size: 1.2rem;">Send a Message</h3>
              <p style="margin: 0 0 16px; font-size: 0.88rem; color: var(--text-secondary);">Direct message delivered via Formcarry, or email me anytime.</p>
              <form class="contact-form" id="contactForm" action="${DATA.profile.formCarryEndpoint}" method="POST" accept-charset="UTF-8">
                <input type="text" name="name" id="contactName" placeholder="Your Name" required autocomplete="name" />
                <input type="email" name="email" id="contactEmail" placeholder="Email Address" required autocomplete="email" />
                <textarea name="message" id="contactMessage" placeholder="What would you like to discuss?" required></textarea>
                <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                  <span class="form-status" id="contactStatus" aria-live="polite"></span>
                  <button type="submit" class="btn btn-primary" id="contactSubmitBtn">Send Message</button>
                </div>
              </form>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${year} ${DATA.profile.name} · ${DATA.profile.location}</span>
            <span style="font-family: var(--font-mono); font-size: 0.78rem;">Press <span class="kbd">⌘K</span> for quick navigation</span>
          </div>
        </div>
      </footer>
      <button type="button" class="scroll-top-btn" id="scrollTopBtn" aria-label="Scroll to top">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
      </button>
    `;
    document.body.insertAdjacentHTML("beforeend", footerHtml);

    document.getElementById("footerCopyEmail").addEventListener("click", copyEmail);

    const scrollBtn = document.getElementById("scrollTopBtn");
    window.addEventListener(
      "scroll",
      () => {
        scrollBtn.classList.toggle("visible", window.scrollY > 420);
      },
      { passive: true }
    );
    scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Contact form async submission with graceful fallback
    const form = document.getElementById("contactForm");
    const statusEl = document.getElementById("contactStatus");
    const submitBtn = document.getElementById("contactSubmitBtn");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = "Please complete all fields.";
        statusEl.classList.add("error");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch(DATA.profile.formCarryEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (res.ok) {
          statusEl.textContent = "Message sent — thanks for reaching out!";
          form.reset();
          showToast("Message delivered!");
        } else {
          throw new Error("Form submission failed");
        }
      } catch (_err) {
        statusEl.textContent = `Could not submit online — email ${DATA.profile.email} directly.`;
        statusEl.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    });
  }

  function initScrollProgress() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = `${pct}%`;
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initCommandPalette() {
    const jumpToLab = (tab) => {
      if (typeof window.openSystemsLabTab === "function") {
        window.openSystemsLabTab(tab);
      } else {
        window.location.href = `index.html#playground`;
      }
    };

    const commands = [
      { label: "Go to Home", meta: "Page", action: () => (window.location.href = "index.html") },
      { label: "Go to Experience", meta: "Root · USAA · CDK", action: () => (window.location.href = "experience.html") },
      { label: "Go to Projects", meta: "ParetoML · OSS", action: () => (window.location.href = "projects.html") },
      { label: "Go to Tech Stack & Radar", meta: "Rust · Python · Java · MCP", action: () => (window.location.href = "techstack.html") },
      { label: "Go to Education", meta: "UT Austin · TXST · ACC", action: () => (window.location.href = "education.html") },
      { label: "Open Executive Resume View / Print PDF", meta: "1-Page Brief", action: () => openResumeModal() },
      { label: "Read Engineering RFCs & ADRs", meta: "RFC-001 · ADR-014", action: () => (window.location.href = "index.html#rfcs") },
      { label: "Lab: Ruby → Rust Parity Verifier", meta: "Interactive Simulator", action: () => jumpToLab("parity") },
      { label: "Lab: 20-Tool MCP & AI Triage Console", meta: "Interactive Console", action: () => jumpToLab("mcp") },
      { label: "Lab: 100M+ Kafka & OpenShift Rollout", meta: "Interactive Simulator", action: () => jumpToLab("kafka") },
      { label: "Lab: ParetoML Point-in-Time & Daemon", meta: "Interactive Simulator", action: () => jumpToLab("pareto") },
      { label: "Jump to Contact", meta: "Section", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
      { label: "Copy Email Address", meta: DATA.profile.email, action: copyEmail },
      { label: "Open GitHub Profile", meta: "github.com/ayerswj", action: () => window.open(DATA.profile.github, "_blank", "noopener") },
      { label: "Open LinkedIn Profile", meta: "linkedin.com/in/ayerswj", action: () => window.open(DATA.profile.linkedin, "_blank", "noopener") },
      { label: "Toggle Dark / Light Theme", meta: "Theme", action: toggleTheme }
    ];

    const overlayHtml = `
      <div class="cmd-overlay" id="cmdOverlay" role="dialog" aria-modal="true" aria-label="Quick command palette">
        <div class="cmd-modal">
          <div class="cmd-input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" class="cmd-input" id="cmdInput" placeholder="Type a page, skill, or action..." autocomplete="off" />
            <span class="kbd">ESC</span>
          </div>
          <div class="cmd-list" id="cmdList"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", overlayHtml);

    const overlay = document.getElementById("cmdOverlay");
    const input = document.getElementById("cmdInput");
    const list = document.getElementById("cmdList");
    let filtered = commands.slice();
    let selectedIndex = 0;

    function renderList() {
      if (!filtered.length) {
        list.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No matching commands</div>`;
        return;
      }
      list.innerHTML = filtered
        .map(
          (cmd, i) => `
          <button type="button" class="cmd-item ${i === selectedIndex ? "selected" : ""}" data-idx="${i}">
            <span>${cmd.label}</span>
            <small>${cmd.meta}</small>
          </button>`
        )
        .join("");

      list.querySelectorAll(".cmd-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-idx"));
          closePalette();
          filtered[idx]?.action();
        });
      });
    }

    function openPalette() {
      overlay.classList.add("open");
      input.value = "";
      filtered = commands.slice();
      selectedIndex = 0;
      renderList();
      setTimeout(() => input.focus(), 10);
    }

    function closePalette() {
      overlay.classList.remove("open");
    }

    document.getElementById("openCmdPalette")?.addEventListener("click", openPalette);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closePalette();
    });

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      filtered = commands.filter(
        (c) => c.label.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q)
      );
      selectedIndex = 0;
      renderList();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        overlay.classList.contains("open") ? closePalette() : openPalette();
        return;
      }
      if (!overlay.classList.contains("open")) return;
      if (e.key === "Escape") {
        closePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % Math.max(filtered.length, 1);
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1);
        renderList();
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        const cmd = filtered[selectedIndex];
        closePalette();
        cmd.action();
      }
    });
  }

  function initResumeModal() {
    const pareto = DATA.projects.find((p) => p.id === "paretoml");
    const overlayHtml = `
      <div class="resume-overlay" id="resumeOverlay" role="dialog" aria-modal="true" aria-label="Executive Resume Brief">
        <div class="resume-sheet">
          <div class="resume-sheet-bar">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="brand-mark" style="width:28px;height:28px;font-size:0.74rem;">${DATA.profile.initials}</span>
              <strong style="font-family:var(--font-display);">Executive Resume Brief · ${DATA.profile.name}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" class="btn btn-primary" id="printResumeBtn" style="padding:7px 14px;font-size:0.82rem;">Print / Save PDF</button>
              <button type="button" class="icon-btn" id="closeResumeBtn" aria-label="Close resume brief">✕</button>
            </div>
          </div>

          <div class="resume-sheet-body">
            <div>
              <h2 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.8rem;">${DATA.profile.name}</h2>
              <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-secondary);display:flex;flex-wrap:wrap;gap:10px;">
                <span>${DATA.profile.email}</span> ·
                <a href="${DATA.profile.linkedin}" target="_blank" rel="noopener">linkedin.com/in/ayerswj</a> ·
                <a href="${DATA.profile.github}" target="_blank" rel="noopener">github.com/ayerswj</a> ·
                <span>${DATA.profile.location}</span>
              </div>
              <p style="margin:12px 0 0;font-size:0.94rem;color:var(--text-secondary);">${DATA.profile.subheadline}</p>
            </div>

            <div>
              <h3 class="resume-section-label">Work Experience</h3>
              ${DATA.experience
                .slice(0, 2)
                .map(
                  (role) => `
                  <div class="resume-role-block">
                    <div class="resume-role-head">
                      <strong>${role.company} — ${role.team} | ${role.title}</strong>
                      <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">${role.period} · ${role.location}</span>
                    </div>
                    <ul class="exp-bullets" style="margin-bottom:0;font-size:0.88rem;gap:6px;">
                      ${role.highlights.map((h) => `<li>${h}</li>`).join("")}
                    </ul>
                  </div>`
                )
                .join("")}
            </div>

            ${
              pareto
                ? `
            <div>
              <h3 class="resume-section-label">Personal Project</h3>
              <div class="resume-role-head">
                <strong>${pareto.title}</strong>
                <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-cyan);">${pareto.tags.join(", ")}</span>
              </div>
              <ul class="exp-bullets" style="margin-bottom:0;font-size:0.88rem;gap:6px;">
                ${pareto.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
            </div>`
                : ""
            }

            <div>
              <h3 class="resume-section-label">Education</h3>
              ${DATA.education
                .slice(0, 2)
                .map(
                  (edu) => `
                  <div class="resume-role-head" style="margin-bottom:8px;">
                    <span><strong>${edu.school}</strong> · ${edu.degree}${edu.minor ? ` (${edu.minor})` : ""}</span>
                    <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">${edu.status} · ${edu.location}</span>
                  </div>`
                )
                .join("")}
            </div>

            <div>
              <h3 class="resume-section-label">Technologies</h3>
              <div style="display:grid;gap:6px;font-size:0.88rem;color:var(--text-secondary);">
                ${DATA.techStack
                  .map(
                    (g) => `<div><strong style="color:var(--text-primary);">${g.category}:</strong> ${g.items.map((i) => i.name).join(", ")}</div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", overlayHtml);

    const overlay = document.getElementById("resumeOverlay");
    const open = () => overlay.classList.add("open");
    const close = () => overlay.classList.remove("open");

    window.openResumeModal = open;
    document.getElementById("openResumeBtn")?.addEventListener("click", open);
    document.getElementById("closeResumeBtn")?.addEventListener("click", close);
    document.getElementById("printResumeBtn")?.addEventListener("click", () => window.print());
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) close();
    });
  }

  function initMicroTilt() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const targets = document.querySelectorAll(".hero-terminal, .metric-card");
    targets.forEach((el) => {
      el.classList.add("tilt-ready");
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) translateY(-2px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function initSpotlightCards() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  }

  function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseFloat(el.getAttribute("data-counter"));
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      const suffix = el.getAttribute("data-suffix") || "";
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        el.textContent = `${decimals ? target.toFixed(decimals) : target.toLocaleString()}${suffix}`;
        return;
      }
      const duration = 950;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = `${decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString()}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    counters.forEach((el) => io.observe(el));
  }

  // Expose helpers for page scripts
  window.SiteUI = {
    copyEmail,
    showToast,
    initScrollReveals,
    initCounters
  };

  function initStatusBar() {
    const page = document.body.getAttribute("data-page") || "home";
    const route = page === "home" ? "index.html" : `${page}.html`;
    const barHtml = `
      <div class="status-bar" aria-label="Portfolio status bar">
        <div class="status-bar-group">
          <span class="status-pill-mode">NORMAL</span>
          <span>branch: awesome</span>
          <span class="hide-mobile">route: ${route}</span>
        </div>
        <div class="status-bar-group">
          <span class="hide-mobile" style="color:var(--accent-emerald);">● 0 diffs · 0 unplanned downtime</span>
          <span>⌘K jump</span>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", barHtml);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    initScrollProgress();
    applyTheme(getInitialTheme());
    renderFooter();
    initStatusBar();
    initResumeModal();
    initCommandPalette();
    initSpotlightCards();
    // Run after page scripts populate dynamic containers
    setTimeout(() => {
      initScrollReveals();
      initCounters();
      initMicroTilt();
    }, 45);
  });
})();
