/**
 * Home Page Interactive Showcase:
 * - Distributed systems topology canvas with live flowing telemetry packets
 * - Above-the-fold Live Hero Console (Telemetry + 60fps Stream Sparkline + Rust Parity / MCP views)
 * - Rotating engineering focus typer
 * - Animated impact metrics strip with mini SVG sparklines + Senior Engineering Principles
 * - Interactive Engineering RFCs & ADRs reader with syntax-highlighted code patterns
 * - Interactive Flagship Systems Architecture Explorer (animated SVG flow graph)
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
        node: light ? "rgba(194, 65, 12, 0.52)" : "rgba(249, 115, 22, 0.72)",
        nodeCyan: light ? "rgba(3, 105, 161, 0.56)" : "rgba(56, 189, 248, 0.8)",
        packet: light ? "#047857" : "#10b981",
        line: light ? "rgba(24, 24, 27, 0.09)" : "rgba(255, 255, 255, 0.08)",
        mouseLine: light ? "rgba(194, 65, 12, 0.3)" : "rgba(249, 115, 22, 0.35)"
      };
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(50, Math.max(20, Math.floor((width * height) / 23000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.6 + 1.4,
        cyan: i % 2 === 0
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
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = (1 - dist / maxDist) * 1.1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (!reduced && packets.length < 14 && Math.random() < 0.0022) {
              packets.push({ a, b, t: 0, speed: 0.013 + Math.random() * 0.011 });
            }
          }
        }

        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) {
          ctx.beginPath();
          ctx.strokeStyle = colors.mouseLine;
          ctx.lineWidth = (1 - md / 180) * 1.4;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = a.cyan ? colors.nodeCyan : colors.node;
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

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
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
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

  /* 2. Above-the-Fold Live Hero Console + 60fps Stream Sparkline */
  function initHeroConsole() {
    const consoleBody = document.getElementById("heroConsoleBody");
    const tabs = document.querySelectorAll("[data-hero-tab]");
    if (!consoleBody || !tabs.length) return;

    let activeTab = "telemetry";
    let rafId = null;

    function startSparkline(canvas) {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 360;
      const h = rect.height || 54;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let phase = 0;

      function frame() {
        ctx.clearRect(0, 0, w, h);

        // Baseline grid
        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.5);
        ctx.lineTo(w, h * 0.5);
        ctx.stroke();

        // Throughput waveform
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "#f97316");
        grad.addColorStop(0.55, "#38bdf8");
        grad.addColorStop(1, "#10b981");

        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y =
            h * 0.46 +
            Math.sin(x * 0.032 + phase) * 11 +
            Math.cos(x * 0.075 - phase * 1.4) * 5;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Flat zero-mismatch / zero-downtime floor line
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 1.2;
        ctx.moveTo(0, h - 7);
        ctx.lineTo(w, h - 7);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!reduced) {
          phase += 0.045;
          rafId = requestAnimationFrame(frame);
        }
      }

      frame();
    }

    function renderTab() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }

      tabs.forEach((btn) => {
        const isActive = btn.getAttribute("data-hero-tab") === activeTab;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      if (activeTab === "telemetry") {
        consoleBody.innerHTML = `
          <div class="profile-header-mini">
            <img
              src="https://avatars.githubusercontent.com/u/44758998?v=4"
              alt="Jackson W. Ayers"
              class="profile-avatar"
              onerror="this.onerror=null;this.src='assets/images/dp_male.svg';"
            />
            <div>
              <h2>Jackson W. Ayers</h2>
              <p>Remote (TX) · 6+ Years Production Systems</p>
            </div>
          </div>

          <div class="hero-sparkline-box">
            <div class="hero-sparkline-head">
              <span>STREAM &amp; PARITY TELEMETRY</span>
              <span style="color:var(--accent-emerald);">0 DIFFS · 0 DOWNTIME</span>
            </div>
            <canvas id="heroSparkCanvas" class="hero-sparkline-canvas" aria-hidden="true"></canvas>
          </div>

          <div class="telemetry-list">
            <div class="telemetry-row">
              <span class="telemetry-key">current_role</span>
              <span class="telemetry-val rust">Senior SWE @ Root (Pricing)</span>
            </div>
            <div class="telemetry-row">
              <span class="telemetry-key">previous</span>
              <span class="telemetry-val cyan">SWE III/II @ USAA (5+ yrs)</span>
            </div>
            <div class="telemetry-row">
              <span class="telemetry-key">parity_verified</span>
              <span class="telemetry-val ok">384K+ rates · 6,966 live events</span>
            </div>
            <div class="telemetry-row">
              <span class="telemetry-key">ai_tooling</span>
              <span class="telemetry-val violet">20-Tool MCP + Triage Agent</span>
            </div>
            <div class="telemetry-row">
              <span class="telemetry-key">graduate_study</span>
              <span class="telemetry-val">UT Austin M.S. CS (Dec '26)</span>
            </div>
          </div>

          <div class="terminal-lang-pills">
            <span class="tag tag-accent-rust">Rust</span>
            <span class="tag tag-accent-cyan">Python</span>
            <span class="tag tag-accent-violet">Java</span>
            <span class="tag">Ruby</span>
            <span class="tag tag-accent-emerald">Kafka</span>
            <span class="tag">PyTorch</span>
            <span class="tag">MCP</span>
          </div>
        `;
        startSparkline(document.getElementById("heroSparkCanvas"));
      } else if (activeTab === "rust") {
        consoleBody.innerHTML = `
          <div class="code-block-wrap">
            <div class="code-block-head">
              <span>pricing_cutover_invariants.rs</span>
              <span style="color:#10b981;">6/6 INVARIANTS</span>
            </div>
            <pre class="code-block-pre"><span class="tok-com">// Ruby -&gt; Rust Pricing Cutover Summary</span>
<span class="tok-kw">const</span> CONSUMERS: <span class="tok-ty">usize</span> = <span class="tok-num">7</span>;
<span class="tok-kw">const</span> INVARIANTS: <span class="tok-ty">usize</span> = <span class="tok-num">6</span>;
<span class="tok-kw">const</span> LIVE_EVENTS: <span class="tok-ty">u32</span> = <span class="tok-num">6_966</span>;   <span class="tok-com">// 0 diffs</span>
<span class="tok-kw">const</span> REG_RATES: <span class="tok-ty">u32</span> = <span class="tok-num">384_000</span>;   <span class="tok-com">// 294 plans</span>
<span class="tok-kw">const</span> LOC_RETIRED: <span class="tok-ty">i32</span> = -<span class="tok-num">5_994</span>;

<span class="tok-kw">fn</span> <span class="tok-fn">cutover_ready</span>(diff: <span class="tok-ty">i64</span>) -&gt; <span class="tok-ty">bool</span> {
    <span class="tok-com">// Matched float behavior &amp; coverage mins</span>
    diff == <span class="tok-num">0</span> &amp;&amp; <span class="tok-fn">state_factors_logged</span>()
}</pre>
          </div>
          <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-size:0.82rem;color:var(--text-secondary);">Exposed legacy state-factor logging bug during parity run.</span>
            <a href="#rfcs" class="tag tag-accent-rust">Read RFC-001 ↓</a>
          </div>
        `;
      } else {
        consoleBody.innerHTML = `
          <div class="code-block-wrap">
            <div class="code-block-head">
              <span>pricing_mcp_manifest.json</span>
              <span style="color:#38bdf8;">READ_ONLY · 20 TOOLS</span>
            </div>
            <pre class="code-block-pre">{
  <span class="tok-str">"mcp_tools"</span>: <span class="tok-num">20</span>,
  <span class="tok-str">"mode"</span>: <span class="tok-str">"READ_ONLY_IMPACT_ANALYSIS"</span>,
  <span class="tok-str">"triage_agent"</span>: {
    <span class="tok-str">"first_run_catch"</span>: <span class="tok-str">"silent policy rewrite failure"</span>,
    <span class="tok-str">"renewal_triage"</span>: <span class="tok-str">"-88% daily alerts"</span>
  },
  <span class="tok-str">"ai_code_review"</span>: <span class="tok-str">"pricing standards encoded"</span>,
  <span class="tok-str">"mentorship"</span>: <span class="tok-str">"new engineer -&gt; independent delivery"</span>
}</pre>
          </div>
          <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-size:0.82rem;color:var(--text-secondary);">Try commands live in the interactive console below.</span>
            <a href="#playground" class="tag tag-accent-cyan" onclick="window.openSystemsLabTab && window.openSystemsLabTab('mcp')">Launch MCP Lab ↓</a>
          </div>
        `;
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-hero-tab");
        renderTab();
      });
    });

    renderTab();
  }

  /* 3. Rotating Engineering Focus Typer */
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

  /* 4. Render Metrics Strip with Mini Sparklines + Principles */
  function renderMetrics() {
    const el = document.getElementById("metricsStrip");
    if (el) {
      const sparkPaths = [
        "M2 20 L14 15 L26 17 L38 9 L50 11 L62 4",
        "M2 18 L16 14 L30 14 L44 6 L58 6 L62 6",
        "M2 21 L18 17 L32 13 L46 8 L62 3",
        "M2 5 L18 8 L32 13 L48 18 L62 20",
        "M2 20 L14 16 L28 12 L42 9 L54 6 L62 3"
      ];
      const colors = { cyan: "#38bdf8", rust: "#f97316", violet: "#a78bfa", emerald: "#10b981" };

      el.innerHTML = DATA.metrics
        .map(
          (m, idx) => `
          <div class="card card-hover-lift metric-card reveal" data-accent="${m.accent}">
            <div class="metric-top-row">
              <div class="metric-value" data-counter="${m.value}" data-decimals="${m.decimals || 0}" data-suffix="${m.suffix}">
                ${m.decimals ? m.value.toFixed(m.decimals) : m.value.toLocaleString()}${m.suffix}
              </div>
              <svg width="64" height="24" viewBox="0 0 64 24" fill="none" aria-hidden="true">
                <path d="${sparkPaths[idx % sparkPaths.length]}" stroke="${colors[m.accent]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85" />
              </svg>
            </div>
            <div class="metric-label">${m.label}</div>
            <div class="metric-detail">${m.detail}</div>
          </div>`
        )
        .join("");
    }

    const principlesEl = document.getElementById("principlesStrip");
    if (principlesEl && Array.isArray(DATA.engineeringPrinciples)) {
      principlesEl.innerHTML = DATA.engineeringPrinciples
        .map(
          (p) => `
          <div class="principle-card reveal">
            <div class="principle-num">PRINCIPLE // ${p.num}</div>
            <h3>${p.title}</h3>
            <p>${p.body}</p>
          </div>`
        )
        .join("");
    }
  }

  /* 5. Interactive Engineering RFCs & ADRs Reader */
  function renderRfcExplorer() {
    const root = document.getElementById("rfcExplorer");
    if (!root || !Array.isArray(DATA.engineeringRfcs)) return;

    let activeIdx = 0;

    function draw() {
      const rfc = DATA.engineeringRfcs[activeIdx];
      root.innerHTML = `
        <div class="rfc-layout">
          <div class="rfc-nav" role="tablist" aria-label="Engineering RFCs and ADRs">
            ${DATA.engineeringRfcs
              .map(
                (item, i) => `
                <button type="button" role="tab" aria-selected="${i === activeIdx}" class="rfc-nav-btn ${i === activeIdx ? "active" : ""}" data-rfc-idx="${i}">
                  <span class="rfc-id">${item.id} · ${item.status}</span>
                  <span class="rfc-nav-title">${item.title}</span>
                  <span class="rfc-nav-org">${item.org}</span>
                </button>`
              )
              .join("")}
          </div>

          <article class="card rfc-doc" role="tabpanel">
            <div class="rfc-doc-header">
              <div>
                <span class="tag tag-accent-rust">${rfc.id} · ${rfc.status}</span>
                <h3>${rfc.title}</h3>
                <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-emerald);font-weight:600;">${rfc.outcome}</div>
              </div>
              <span class="tag">${rfc.codeLang}</span>
            </div>

            <div class="rfc-columns">
              <div class="rfc-box">
                <h4>01 · Problem Context</h4>
                <p>${rfc.problem}</p>
              </div>
              <div class="rfc-box">
                <h4>02 · Constraints &amp; Invariants</h4>
                <p>${rfc.invariants}</p>
              </div>
              <div class="rfc-box">
                <h4>03 · Key Trade-Offs</h4>
                <p>${rfc.tradeoffs}</p>
              </div>
              <div class="rfc-box">
                <h4>04 · Verification &amp; Outcome</h4>
                <p>${rfc.verification}</p>
              </div>
            </div>

            <div class="code-block-wrap">
              <div class="code-block-head">
                <span>${rfc.codeFile}</span>
                <span>${rfc.codeLang}</span>
              </div>
              <pre class="code-block-pre">${rfc.codeHtml}</pre>
            </div>
          </article>
        </div>
      `;

      root.querySelectorAll("[data-rfc-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIdx = Number(btn.getAttribute("data-rfc-idx"));
          draw();
        });
      });
    }

    draw();
  }

  /* 6. Interactive Flagship Systems Explorer with Animated SVG Flow Graph */
  function renderSystemsExplorer(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;
    const systems = DATA.flagshipSystems;
    let activeId = systems[0].id;
    let focusedStep = 0;

    function accentHex(accent) {
      return {
        rust: "#f97316",
        violet: "#a78bfa",
        cyan: "#38bdf8",
        emerald: "#10b981"
      }[accent] || "#38bdf8";
    }

    function buildFlowSvg(sys) {
      const stroke = accentHex(sys.accent);
      const xs = [12, 146, 280, 414];
      return `
        <div class="arch-svg-wrap" aria-label="Interactive architecture flow diagram">
          <svg viewBox="0 0 536 86" width="100%" style="height:auto;display:block;" role="img">
            <defs>
              <linearGradient id="flowGrad-${sys.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#f97316" />
                <stop offset="50%" stop-color="${stroke}" />
                <stop offset="100%" stop-color="#10b981" />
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
                    <rect x="${xs[i]}" y="12" width="110" height="62" rx="10"
                      fill="${isFocused ? "rgba(249,115,22,0.14)" : "rgba(148,163,184,0.06)"}"
                      stroke="${isFocused ? stroke : "rgba(148,163,184,0.28)"}"
                      stroke-width="${isFocused ? "2" : "1"}" />
                    <text x="${xs[i] + 11}" y="33" fill="${stroke}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">STAGE ${node.step}</text>
                    <text x="${xs[i] + 11}" y="55" fill="currentColor" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">${shortName}</text>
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

  /* 7. Experience, Tech Stack & Education Snapshots on Home */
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

  function renderHomeTech() {
    const el = document.getElementById("homeTechGrid");
    if (!el) return;
    el.innerHTML = DATA.techStack
      .map(
        (group) => `
        <div class="card card-hover-lift reveal" style="padding: 22px;">
          <span class="tag tag-accent-${group.accent}" style="margin-bottom: 12px;">${group.category}</span>
          <p style="margin: 0 0 14px; color: var(--text-secondary); font-size: 0.88rem;">${group.tagline}</p>
          <div class="tag-row">
            ${group.items.map((item) => `<span class="tag">${item.name}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderHomeEducation() {
    const el = document.getElementById("homeEducationGrid");
    if (!el) return;
    el.innerHTML = DATA.education
      .map(
        (edu) => `
        <div class="card card-hover-lift reveal" style="padding: 20px; display:flex; gap:15px; align-items:flex-start;">
          <div class="edu-monogram ${edu.accent}">${edu.monogram}</div>
          <div>
            <div style="font-family: var(--font-mono); font-size: 0.76rem; color: var(--accent-cyan); margin-bottom: 4px;">${edu.period} · ${edu.location}</div>
            <h3 style="font-family: var(--font-display); font-size: 1.08rem; margin: 0 0 4px;">${edu.school}</h3>
            <div style="font-weight: 600; font-size: 0.92rem;">${edu.degree}</div>
            ${edu.minor ? `<div style="font-size: 0.84rem; color: var(--text-secondary);">${edu.minor}</div>` : ""}
          </div>
        </div>`
      )
      .join("");
  }

  window.renderSystemsExplorer = renderSystemsExplorer;

  document.addEventListener("DOMContentLoaded", () => {
    initTopologyCanvas();
    initHeroConsole();
    initFocusTyper();
    renderMetrics();
    renderRfcExplorer();
    renderSystemsExplorer("systemsExplorer");
    renderHomeExperience();
    renderHomeTech();
    renderHomeEducation();

    document.getElementById("heroCopyEmail")?.addEventListener("click", () => {
      window.SiteUI?.copyEmail();
    });
  });
})();
