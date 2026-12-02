/**
 * Home Page Interactive Showcase:
 * - Distributed systems topology canvas
 * - Rotating engineering focus typer
 * - Animated impact metrics strip
 * - Interactive Flagship Systems Architecture Explorer
 * - Experience, Core Stack & Education snapshots
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;

  /* 1. Interactive Distributed Topology Canvas */
  function initTopologyCanvas() {
    const canvas = document.getElementById("topologyCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let packets = [];
    const mouse = { x: -9999, y: -9999 };

    function palette() {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      return {
        node: light ? "rgba(109, 40, 217, 0.58)" : "rgba(167, 139, 250, 0.78)",
        nodeCyan: light ? "rgba(8, 145, 178, 0.62)" : "rgba(34, 211, 238, 0.85)",
        packet: light ? "#059669" : "#34d399",
        line: light ? "rgba(15, 23, 42, 0.11)" : "rgba(148, 163, 184, 0.15)",
        mouseLine: light ? "rgba(109, 40, 217, 0.3)" : "rgba(34, 211, 238, 0.38)"
      };
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 21000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.5,
        cyan: i % 3 === 0
      }));
      packets = [];
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const colors = palette();
      const maxDist = 152;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = (1 - dist / maxDist) * 1.15;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (!reduced && packets.length < 14 && Math.random() < 0.0022) {
              packets.push({ a, b, t: 0, speed: 0.014 + Math.random() * 0.012 });
            }
          }
        }

        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 185) {
          ctx.beginPath();
          ctx.strokeStyle = colors.mouseLine;
          ctx.lineWidth = (1 - md / 185) * 1.45;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = a.cyan ? colors.nodeCyan : colors.node;
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw flowing telemetry packets along active edges
      if (!reduced) {
        for (let k = packets.length - 1; k >= 0; k--) {
          const p = packets[k];
          p.t += p.speed;
          if (p.t >= 1 || Math.hypot(p.a.x - p.b.x, p.a.y - p.b.y) > maxDist + 24) {
            packets.splice(k, 1);
            continue;
          }
          const px = p.a.x + (p.b.x - p.a.x) * p.t;
          const py = p.a.y + (p.b.y - p.a.y) * p.t;
          ctx.beginPath();
          ctx.fillStyle = colors.packet;
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();

    window.addEventListener("resize", resize);
    window.addEventListener("portfolio:themechange", () => {
      if (reduced) drawFrame();
    });
    canvas.parentElement.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("pointerleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });
  }

  /* 2. Rotating Engineering Focus Typer */
  function initFocusTyper() {
    const target = document.getElementById("rotatingFocusText");
    if (!target) return;
    const phrases = DATA.profile.rotatingFocus;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.textContent = phrases[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1850);
          return;
        }
        setTimeout(tick, 44);
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 24);
      }
    }
    tick();
  }

  /* 3. Render Metrics Strip */
  function renderMetrics() {
    const el = document.getElementById("metricsStrip");
    if (!el) return;
    el.innerHTML = DATA.metrics
      .map(
        (m) => `
        <div class="card card-hover-lift metric-card reveal" data-accent="${m.accent}">
          <div class="metric-value" data-counter="${m.value}" data-decimals="${m.decimals || 0}" data-suffix="${m.suffix}">
            ${m.decimals ? m.value.toFixed(m.decimals) : m.value.toLocaleString()}${m.suffix}
          </div>
          <div class="metric-label">${m.label}</div>
          <div class="metric-detail">${m.detail}</div>
        </div>`
      )
      .join("");
  }

  /* 4. Interactive Flagship Systems Explorer with Animated SVG Flow Graph */
  function renderSystemsExplorer(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;
    const systems = DATA.flagshipSystems;
    let activeId = systems[0].id;
    let focusedStep = 0;

    function accentHex(accent) {
      return {
        rust: "#fb923c",
        violet: "#a78bfa",
        cyan: "#22d3ee",
        emerald: "#34d399"
      }[accent] || "#22d3ee";
    }

    function buildFlowSvg(sys) {
      const stroke = accentHex(sys.accent);
      const xs = [12, 146, 280, 414];
      return `
        <div class="arch-svg-wrap" aria-label="Interactive architecture flow diagram">
          <svg viewBox="0 0 536 86" width="100%" style="height:auto;display:block;" role="img">
            <defs>
              <linearGradient id="flowGrad-${sys.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#a78bfa" />
                <stop offset="50%" stop-color="${stroke}" />
                <stop offset="100%" stop-color="#34d399" />
              </linearGradient>
            </defs>
            ${[0, 1, 2]
              .map(
                (i) => `
                <line x1="${xs[i] + 110}" y1="43" x2="${xs[i + 1]}" y2="43" stroke="url(#flowGrad-${sys.id})" stroke-width="2.2" class="arch-flow-line" />
                <polygon points="${xs[i + 1] - 2},43 ${xs[i + 1] - 9},38 ${xs[i + 1] - 9},48" fill="${stroke}" opacity="0.9" />`
              )
              .join("")}
            ${sys.pipeline
              .map((node, i) => {
                const isFocused = i === focusedStep;
                const shortName = node.name.length > 15 ? node.name.slice(0, 14) + "…" : node.name;
                return `
                  <g class="arch-svg-node" data-step-idx="${i}">
                    <rect x="${xs[i]}" y="12" width="110" height="62" rx="11"
                      fill="${isFocused ? "rgba(34,211,238,0.14)" : "rgba(148,163,184,0.08)"}"
                      stroke="${isFocused ? stroke : "rgba(148,163,184,0.28)"}"
                      stroke-width="${isFocused ? "2" : "1"}" />
                    <text x="${xs[i] + 12}" y="33" fill="${stroke}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">STAGE ${node.step}</text>
                    <text x="${xs[i] + 12}" y="55" fill="currentColor" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">${shortName}</text>
                  </g>`;
              })
              .join("")}
          </svg>
        </div>
      `;
    }

    function draw() {
      const sys = systems.find((s) => s.id === activeId) || systems[0];
      root.innerHTML = `
        <div class="systems-tabs" role="tablist" aria-label="Flagship systems">
          ${systems
            .map(
              (s) => `
              <button type="button" role="tab" aria-selected="${s.id === activeId}" class="system-tab ${s.id === activeId ? "active" : ""}" data-sys-id="${s.id}">
                <span>${s.title.split("—")[0].trim()}</span>
              </button>`
            )
            .join("")}
        </div>
        <div class="card system-stage" role="tabpanel">
          <div class="system-stage-grid">
            <div class="system-summary">
              <span class="tag tag-accent-${sys.accent}">${sys.badge}</span>
              <h3>${sys.title}</h3>
              <p class="system-tagline">${sys.tagline}</p>
              <p class="system-desc">${sys.summary}</p>
              <div class="system-kpis">
                ${sys.metrics
                  .map(
                    (kpi) => `
                    <div class="kpi-box">
                      <span class="k">${kpi.k}</span>
                      <span class="v">${kpi.v}</span>
                    </div>`
                  )
                  .join("")}
              </div>
              <div class="tag-row">
                ${sys.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
              </div>
            </div>

            <div class="arch-panel">
              <div class="arch-panel-header">
                <span>Interactive Architecture Graph · Click Any Stage</span>
                <span style="color:var(--accent-emerald);">● Production Verified</span>
              </div>
              ${buildFlowSvg(sys)}
              <div class="pipeline-steps">
                ${sys.pipeline
                  .map(
                    (node, i) => `
                    <div class="pipeline-node ${i === focusedStep ? "focused" : ""}" data-step-idx="${i}">
                      <div class="pipeline-num">${node.step}</div>
                      <div>
                        <h4>${node.name}</h4>
                        <p>${node.desc}</p>
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      root.querySelectorAll("[data-sys-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-sys-id");
          focusedStep = 0;
          draw();
        });
      });

      root.querySelectorAll("[data-step-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          focusedStep = Number(el.getAttribute("data-step-idx"));
          draw();
        });
      });
    }

    draw();
  }

  /* 5. Experience Snapshot on Home */
  function renderHomeExperience() {
    const el = document.getElementById("homeExperience");
    if (!el) return;
    el.innerHTML = DATA.experience
      .slice(0, 2)
      .map((role) => {
        const logo =
          role.logoType === "monogram"
            ? `<div class="exp-logo monogram">${role.logoText}</div>`
            : `<div class="exp-logo"><img src="${role.logoSrc}" alt="${role.company} logo" loading="lazy" /></div>`;

        return `
          <article class="card card-hover-lift exp-card reveal">
            <div class="exp-header">
              <div class="exp-brand">
                ${logo}
                <div>
                  <h3 class="exp-title">${role.title}</h3>
                  <p class="exp-company"><strong>${role.company}</strong> · ${role.team}</p>
                </div>
              </div>
              <div class="exp-meta">
                <span class="period">${role.period}</span>
                <div>${role.location}</div>
              </div>
            </div>
            <div class="exp-badges">
              ${role.impactBadges.map((b) => `<span class="tag tag-accent-${role.accent}">${b}</span>`).join("")}
            </div>
            <ul class="exp-bullets">
              ${role.highlights.slice(0, 3).map((h) => `<li>${h}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${role.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* 6. Tech Stack Snapshot on Home */
  function renderHomeTech() {
    const el = document.getElementById("homeTechGrid");
    if (!el) return;
    el.innerHTML = DATA.techStack
      .map(
        (group) => `
        <div class="card card-hover-lift reveal" style="padding: 24px;">
          <span class="tag tag-accent-${group.accent}" style="margin-bottom: 12px;">${group.category}</span>
          <p style="margin: 0 0 16px; color: var(--text-secondary); font-size: 0.9rem;">${group.tagline}</p>
          <div class="tag-row">
            ${group.items.map((item) => `<span class="tag">${item.name}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  /* 7. Education Snapshot on Home */
  function renderHomeEducation() {
    const el = document.getElementById("homeEducationGrid");
    if (!el) return;
    el.innerHTML = DATA.education
      .map(
        (edu) => `
        <div class="card card-hover-lift reveal" style="padding: 22px; display:flex; gap:16px; align-items:flex-start;">
          <div class="edu-monogram ${edu.accent}">${edu.monogram}</div>
          <div>
            <div style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent-cyan); margin-bottom: 4px;">${edu.period} · ${edu.location}</div>
            <h3 style="font-family: var(--font-display); font-size: 1.12rem; margin: 0 0 4px;">${edu.school}</h3>
            <div style="font-weight: 600; font-size: 0.94rem;">${edu.degree}</div>
            ${edu.minor ? `<div style="font-size: 0.86rem; color: var(--text-secondary);">${edu.minor}</div>` : ""}
          </div>
        </div>`
      )
      .join("");
  }

  window.renderSystemsExplorer = renderSystemsExplorer;

  document.addEventListener("DOMContentLoaded", () => {
    initTopologyCanvas();
    initFocusTyper();
    renderMetrics();
    renderSystemsExplorer("systemsExplorer");
    renderHomeExperience();
    renderHomeTech();
    renderHomeEducation();

    document.getElementById("heroCopyEmail")?.addEventListener("click", () => {
      window.SiteUI?.copyEmail();
    });
  });
})();
