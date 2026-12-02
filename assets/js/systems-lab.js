/**
 * Interactive Live Systems Playground for Jackson W. Ayers
 * Four hands-on illustrative simulators modeled directly on verified production & personal systems:
 *  1. Ruby -> Rust Pricing Parity Verifier (Root)
 *  2. 20-Tool Read-Only MCP Server & AI Triage Console (Root)
 *  3. 100M+ Msg/Day Kafka & OpenShift Zero-Downtime Rolling Upgrade (USAA)
 *  4. ParetoML Point-in-Time As-Of Scrubber & Self-Healing Daemon (Personal Project)
 */
(function () {
  "use strict";

  function initSystemsLab(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    let activeTab = "parity";
    let parityScenario = "clean";
    let parityTimer = null;
    let labRafId = null;
    let pitStep = 2;

    let kafkaState = {
      migrating: false,
      stage: "OpenShift Production · Steady State",
      downtime: "0 unplanned downtime (1 yr+)",
      partitions: [
        { id: "P-01", platform: "OpenShift", status: "HEALTHY", load: 92 },
        { id: "P-02", platform: "OpenShift", status: "HEALTHY", load: 88 },
        { id: "P-03", platform: "OpenShift", status: "HEALTHY", load: 95 },
        { id: "P-04", platform: "OpenShift", status: "HEALTHY", load: 90 },
        { id: "P-05", platform: "OpenShift", status: "HEALTHY", load: 86 },
        { id: "P-06", platform: "OpenShift", status: "HEALTHY", load: 91 }
      ],
      log: "Java (Spring Boot) APIs + Apache Kafka streaming 100M+ daily messages for 14M+ members · Centralized Personalization Rules Engine (6.9x ROI)."
    };

    let daemonState = {
      status: "HEALTHY",
      accent: "emerald",
      killSwitch: false,
      drawdownGuard: "WITHIN LIMIT",
      dbHealth: "SQLite (WAL) · Integrity OK",
      log: "EOD broker reconciliation complete · Daily P&L idempotent · 20-check release evaluation suite & 1,100+ CI tests passing."
    };

    const mcpHistory = [
      { type: "ok", text: "pricing-mcp-server (illustrative sandbox) · 20 read-only tools mounted · mode: READ_ONLY" },
      { type: "json", text: 'Click a preset above or type a command (try: "triage --recent", "mcp.list_tools", or "mcp.impact --plan sample-plan").' }
    ];

    function stopParityTimer() {
      if (parityTimer) {
        clearInterval(parityTimer);
        parityTimer = null;
      }
      if (labRafId) {
        cancelAnimationFrame(labRafId);
        labRafId = null;
      }
    }

    function drawParityConvergenceCanvas(canvas, scenarioKey) {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 460;
      const h = rect.height || 118;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const midY = h * 0.52;
      ctx.clearRect(0, 0, w, h);

      // Zero-diff reference line
      ctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(12, midY);
      ctx.lineTo(w - 12, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Labels
      ctx.fillStyle = "rgba(161, 161, 170, 0.85)";
      ctx.font = "10px JetBrains Mono, monospace";
      ctx.fillText("Δ = 0.0000 (Exact Parity)", 14, 16);
      ctx.fillText(scenarioKey === "clean" ? "6,966 live events · 0 diffs" : scenarioKey === "float" ? "384K+ rates converged to 0" : "1 state log defect exposed", w - 190, 16);

      const count = 42;
      for (let i = 0; i < count; i++) {
        const x = 18 + (i / (count - 1)) * (w - 36);
        let offset = 0;
        let color = "#10b981";
        if (scenarioKey === "float" && i < 16) {
          offset = Math.sin(i * 1.3) * (18 * (1 - i / 16));
          color = "#f97316";
        } else if (scenarioKey === "defect" && i >= 18 && i <= 21) {
          offset = -24;
          color = "#f97316";
        }
        const y = midY + offset;
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.arc(x, y, offset !== 0 ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function startKafkaOscilloscope(canvas, getMigrating) {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 460;
      const h = rect.height || 118;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let phase = 0;

      function tick() {
        ctx.clearRect(0, 0, w, h);
        const migrating = getMigrating();

        // Grid lines
        ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
        ctx.lineWidth = 1;
        [0.28, 0.56, 0.84].forEach((r) => {
          ctx.beginPath();
          ctx.moveTo(0, h * r);
          ctx.lineTo(w, h * r);
          ctx.stroke();
        });

        // Kafka throughput stream wave
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, migrating ? "#f97316" : "#38bdf8");
        grad.addColorStop(1, "#10b981");

        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const amp = migrating ? 15 : 10;
          const y = h * 0.42 + Math.sin(x * 0.03 + phase) * amp + Math.cos(x * 0.07 - phase * 1.5) * 4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Zero-downtime flat line
        ctx.beginPath();
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 1.6;
        ctx.moveTo(0, h - 18);
        ctx.lineTo(w, h - 18);
        ctx.stroke();

        ctx.fillStyle = "rgba(161, 161, 170, 0.9)";
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText("THROUGHPUT: 100M+ MSGS/DAY (14M+ MEMBERS)", 12, 16);
        ctx.fillStyle = "#10b981";
        ctx.fillText("UNPLANNED DOWNTIME: 0.00%", 12, h - 6);

        if (!reduced) {
          phase += 0.055;
          labRafId = requestAnimationFrame(tick);
        }
      }

      tick();
    }

    function render() {
      stopParityTimer();
      root.innerHTML = `
        <div class="card card-shimmer lab-shell">
          <div class="lab-header">
            <div class="lab-tabs" role="tablist" aria-label="Interactive engineering simulators">
              <button type="button" role="tab" aria-selected="${activeTab === "parity"}" class="lab-tab ${activeTab === "parity" ? "active" : ""}" data-lab-tab="parity">
                <span>⚡</span> Ruby → Rust Parity
              </button>
              <button type="button" role="tab" aria-selected="${activeTab === "mcp"}" class="lab-tab ${activeTab === "mcp" ? "active" : ""}" data-lab-tab="mcp">
                <span>🤖</span> 20-Tool MCP &amp; Triage
              </button>
              <button type="button" role="tab" aria-selected="${activeTab === "kafka"}" class="lab-tab ${activeTab === "kafka" ? "active" : ""}" data-lab-tab="kafka">
                <span>🌊</span> 100M+ Kafka &amp; OpenShift
              </button>
              <button type="button" role="tab" aria-selected="${activeTab === "pareto"}" class="lab-tab ${activeTab === "pareto" ? "active" : ""}" data-lab-tab="pareto">
                <span>📈</span> ParetoML PIT &amp; Daemon
              </button>
            </div>
            <span class="tag tag-accent-emerald" title="Interactive browser simulation grounded in verified architecture & metrics">● Illustrative Sandbox</span>
          </div>
          <div class="lab-body" id="labBodyContent"></div>
        </div>
      `;

      root.querySelectorAll("[data-lab-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.getAttribute("data-lab-tab");
          render();
        });
      });

      const body = root.querySelector("#labBodyContent");
      if (activeTab === "parity") renderParityLab(body);
      else if (activeTab === "mcp") renderMcpLab(body);
      else if (activeTab === "kafka") renderKafkaLab(body);
      else renderParetoLab(body);
    }

    /* ---------------- MODE 1: RUBY -> RUST PARITY VERIFIER ---------------- */
    function renderParityLab(body) {
      const scenarios = {
        clean: {
          label: "Rate-Capping Cutover (3 Markets)",
          summary: "Models the Ruby-to-Rust pricing migration across 7 downstream consumers, 6 contract invariants, and 3 markets — culminating in 0 differences across 6,966 live events.",
          verifiedStats: [
            { label: "Live Rate-Capping Cutover", value: "0 diffs across 6,966 live events", pct: 100, cls: "rust" },
            { label: "Adverse Action Parity Verification", value: "0 mismatches across 384K+ rates (294 plans)", pct: 100, cls: "rust" }
          ],
          invariants: [
            ["6 Contract Invariants", true],
            ["7 Downstream Consumers", true],
            ["Floating-Point Parity", true],
            ["Coverage Minimums", true],
            ["Adverse Action Notices", true],
            ["Backward-Compat Interface", true]
          ],
          events: [
            { mkt: "MKT-1", desc: "Rate-capping parity verified across legacy Ruby & Rust", diff: "0 DIFFS", lat: "Verified", ok: true },
            { mkt: "MKT-2", desc: "Adverse action notices + shared services checked", diff: "0 DIFFS", lat: "294 plans", ok: true },
            { mkt: "MKT-3", desc: "3 abstractions consolidated → 1 backward-compatible API", diff: "7 callers", lat: "Compat OK", ok: true },
            { mkt: "CLEAN", desc: "Duplicate calculator retired from codebase", diff: "−5,994 LOC", lat: "Retired", ok: true },
            { mkt: "LIVE", desc: "Production rate-capping cutover complete", diff: "6,966/6,966", lat: "0 diffs", ok: true }
          ]
        },
        defect: {
          label: "Expose Legacy Logging Defect",
          summary: "Demonstrates how shadow parity verification uncovered a legacy logging defect that silently dropped coverage factors for one state.",
          verifiedStats: [
            { label: "Parity Detection Coverage", value: "100% live event comparison across cutover", pct: 100, cls: "rust" },
            { label: "Daily Production Alert Reduction", value: "−88% daily alerts after renewal triage & re-rating", pct: 88, cls: "ruby" }
          ],
          invariants: [
            ["6 Contract Invariants", true],
            ["7 Downstream Consumers", true],
            ["Floating-Point Parity", true],
            ["Coverage Minimums", true],
            ["Adverse Action Notices", true],
            ["Legacy State Factor Log", false]
          ],
          events: [
            { mkt: "MKT-1", desc: "Rate calculation output identical between Ruby & Rust", diff: "0 DIFFS", lat: "Pass", ok: true },
            { mkt: "STATE", desc: "EXPOSED: Legacy logger dropped coverage factors for 1 state", diff: "LEGACY BUG", lat: "Detected", ok: false },
            { mkt: "RUST", desc: "Rust path preserved full coverage factor audit trail", diff: "COMPLETE", lat: "Verified", ok: true },
            { mkt: "TRIAGE", desc: "Traced stuck-renewal backlog to discarded retryable error", diff: "−88% alerts", lat: "Resolved", ok: true }
          ]
        },
        float: {
          label: "Float & Coverage Min Parity",
          summary: "Illustrates resolving the Rust/Ruby numerical differences blocking regulatory cutover by matching floating-point behavior and coverage minimums.",
          verifiedStats: [
            { label: "Regulatory Rates Verified", value: "384K+ rates across 294 rating plans @ 0 mismatches", pct: 100, cls: "rust" },
            { label: "Contract Invariants Enforced", value: "6/6 invariants proven before team commitment", pct: 100, cls: "rust" }
          ],
          invariants: [
            ["6 Contract Invariants", true],
            ["7 Downstream Consumers", true],
            ["Floating-Point Parity", true],
            ["Coverage Minimums", true],
            ["Adverse Action Notices", true],
            ["Backward-Compat Interface", true]
          ],
          events: [
            { mkt: "PLAN", desc: "Identified Ruby vs. Rust floating-point boundary delta", diff: "BLOCKER", lat: "Diagnosed", ok: false },
            { mkt: "FIX", desc: "Matched floating-point rounding & coverage minimum rules", diff: "ALIGNED", lat: "Patched", ok: true },
            { mkt: "SUITE", desc: "Re-verified 384K+ regulatory rates across 294 plans", diff: "0 DIFFS", lat: "Passed", ok: true },
            { mkt: "READY", desc: "Adverse action notices & shared services cleared for Rust", diff: "APPROVED", lat: "Cutover", ok: true }
          ]
        }
      };

      const sc = scenarios[parityScenario];

      body.innerHTML = `
        <div class="lab-grid">
          <div class="lab-controls">
            <div>
              <h3 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.3rem;">Shadow Parity Verification Harness</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${sc.summary}</p>
            </div>

            <div class="mcp-presets" style="margin-bottom:0;">
              ${Object.entries(scenarios)
                .map(
                  ([key, item]) => `
                  <button type="button" class="filter-pill ${key === parityScenario ? "active" : ""}" data-parity-sc="${key}">${item.label}</button>`
                )
                .join("")}
            </div>

            <div class="lab-panel">
              <div class="lab-panel-title">
                <span>Production Verification Checks</span>
                <span style="color:${sc.invariants.every((i) => i[1]) ? "var(--accent-emerald)" : "var(--accent-rust)"};">
                  ${sc.invariants.filter((i) => i[1]).length}/6 PASS
                </span>
              </div>
              <div class="invariants-grid">
                ${sc.invariants
                  .map(
                    ([name, pass]) => `
                    <div class="invariant-pill">
                      <span>${name}</span>
                      <span class="${pass ? "ok" : "fail"}">${pass ? "PASS" : "EXPOSED"}</span>
                    </div>`
                  )
                  .join("")}
              </div>

              <div class="latency-compare">
                ${sc.verifiedStats
                  .map(
                    (st) => `
                    <div class="latency-bar-wrap">
                      <div style="display:flex;justify-content:space-between;gap:8px;">
                        <span>${st.label}</span>
                        <span style="color:var(--accent-emerald);font-weight:600;">${st.value}</span>
                      </div>
                      <div class="latency-track"><div class="latency-fill ${st.cls}" style="width:${st.pct}%;"></div></div>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>

            <div>
              <button type="button" class="btn btn-primary" id="replayParityBtn" style="padding:10px 16px;font-size:0.88rem;">
                Replay Verification Stream ▶
              </button>
            </div>
          </div>

          <div class="lab-panel">
            <div class="lab-panel-title">
              <span>Parity Convergence Plot &amp; Audit Log</span>
              <span id="parityCounter" style="color:var(--accent-cyan);">0 / ${sc.events.length} checks</span>
            </div>
            <canvas id="parityPlotCanvas" class="lab-canvas" aria-label="Ruby vs Rust parity convergence scatter plot"></canvas>
            <div class="parity-stream" id="parityStreamBox"></div>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-parity-sc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          parityScenario = btn.getAttribute("data-parity-sc");
          renderParityLab(body);
        });
      });

      const streamBox = body.querySelector("#parityStreamBox");
      const counterEl = body.querySelector("#parityCounter");

      function playStream() {
        stopParityTimer();
        streamBox.innerHTML = "";
        let idx = 0;

        function pushRow() {
          const ev = sc.events[idx];
          if (!ev) {
            stopParityTimer();
            return;
          }
          streamBox.insertAdjacentHTML(
            "beforeend",
            `
            <div class="parity-row ${ev.ok ? "pass" : "warn"}">
              <span style="color:var(--accent-cyan);font-weight:700;">${ev.mkt}</span>
              <span>${ev.desc}</span>
              <span style="color:${ev.ok ? "var(--accent-emerald)" : "var(--accent-rust)"};font-weight:700;">${ev.diff}</span>
              <span class="parity-latency" style="color:var(--text-muted);">${ev.lat}</span>
            </div>`
          );
          idx++;
          counterEl.textContent = `${idx} / ${sc.events.length} checks`;
          streamBox.scrollTop = streamBox.scrollHeight;
        }

        pushRow();
        parityTimer = setInterval(pushRow, 340);
      }

      body.querySelector("#replayParityBtn").addEventListener("click", playStream);
      drawParityConvergenceCanvas(body.querySelector("#parityPlotCanvas"), parityScenario);
      playStream();
    }

    /* ---------------- MODE 2: 20-TOOL MCP & AI TRIAGE CONSOLE ---------------- */
    function renderMcpLab(body) {
      const presets = [
        { cmd: "triage --recent", label: "triage --recent" },
        { cmd: "mcp.list_tools", label: "mcp.list_tools (20)" },
        { cmd: "mcp.impact --plan sample-plan", label: "mcp.impact --plan sample-plan" },
        { cmd: "review --pr pricing-cutover", label: "review --pr pricing-cutover" },
        { cmd: "whoami", label: "whoami" }
      ];

      body.innerHTML = `
        <div class="lab-controls">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <h3 style="font-family:var(--font-display);margin:0 0 4px;font-size:1.3rem;">Pricing AI Triage &amp; 20-Tool Read-Only MCP Server</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">Interactive simulation of the pricing AI tooling shipped at Root — failure clustering, 20-tool read-only MCP impact analysis, and pricing code-review standards.</p>
            </div>
            <button type="button" class="btn btn-secondary" id="mcpClearBtn" style="padding:7px 12px;font-size:0.8rem;">Clear Console</button>
          </div>

          <div class="mcp-presets">
            ${presets.map((p) => `<button type="button" class="mcp-chip" data-mcp-cmd="${p.cmd}">$ ${p.label}</button>`).join("")}
          </div>

          <div class="mcp-console">
            <div class="mcp-output" id="mcpOutput"></div>
            <form class="mcp-input-row" id="mcpForm">
              <span style="color:#34d399;font-weight:700;">mcp&gt;</span>
              <input type="text" id="mcpInput" placeholder="Try: triage --recent, mcp.list_tools, mcp.impact --plan sample-plan, help" autocomplete="off" />
              <button type="submit" class="mcp-chip" style="padding:5px 10px;">Run ↵</button>
            </form>
          </div>
        </div>
      `;

      const outEl = body.querySelector("#mcpOutput");
      const inputEl = body.querySelector("#mcpInput");

      function paintHistory() {
        outEl.innerHTML = mcpHistory
          .map((item) => `<div class="mcp-line ${item.type}">${item.text}</div>`)
          .join("");
        outEl.scrollTop = outEl.scrollHeight;
      }

      function executeCmd(raw) {
        const cmd = raw.trim();
        if (!cmd) return;
        const lower = cmd.toLowerCase();
        mcpHistory.push({ type: "cmd", text: `$ ${cmd}` });

        if (lower === "clear") {
          mcpHistory.length = 0;
          mcpHistory.push({ type: "ok", text: "Console cleared. 20 read-only MCP tools ready." });
        } else if (lower.startsWith("triage")) {
          mcpHistory.push({
            type: "warn",
            text: "[RANK #1 · FIRST-RUN DISCOVERY] Previously silent failure uncovered in policy rewrite jobs"
          });
          mcpHistory.push({
            type: "json",
            text: JSON.stringify(
              {
                tool: "pricing-failure-triage-agent",
                mode: "group_and_rank",
                highlighted_findings: [
                  { rank: 1, workflow: "policy_rewrite_jobs", status: "PREVIOUSLY_SILENT_UNCOVERED_FIRST_RUN" },
                  { rank: 2, workflow: "renewal_backlog", root_cause: "discarded retryable error", outcome: "re-rated → −88% daily alerts" },
                  { rank: 3, workflow: "policy_rating & credit_tier", status: "DIAGNOSED_AND_RESOLVED" }
                ]
              },
              null,
              2
            )
          });
        } else if (lower.includes("list_tools")) {
          mcpHistory.push({
            type: "ok",
            text: "Illustrative 20-Tool Read-Only MCP Surface (rating-plan impact analysis, zero writes):"
          });
          mcpHistory.push({
            type: "json",
            text:
              "Rating Plans (5):    plan_metadata · plan_diff · active_markets · factor_lookup · coverage_minimums\n" +
              "Parity & Audit (5):  contract_invariants · rate_cap_sim · adverse_action_audit · float_check · consumer_map\n" +
              "Triage & Ops (5):    failure_clusters · rewrite_job_status · renewal_backlog · alert_trends · filing_checks\n" +
              "Change Impact (5):   blast_radius · caller_compat · pr_standards_check · calculator_refs · parity_summary"
          });
        } else if (lower.includes("impact")) {
          mcpHistory.push({
            type: "ok",
            text: "MCP read-only impact analysis complete (illustrative output modeled on real cutover metrics):"
          });
          mcpHistory.push({
            type: "json",
            text: JSON.stringify(
              {
                access_mode: "READ_ONLY",
                downstream_consumers_mapped: 7,
                contract_invariants: "6 / 6 VERIFIED",
                regulatory_parity_scope: "384K+ rates across 294 rating plans (0 mismatches)",
                live_rate_cap_cutover: "0 differences across 6,966 live events",
                duplicate_calculator_retired: "-5,994 lines",
                status: "VERIFIED_BACKWARD_COMPATIBLE"
              },
              null,
              2
            )
          });
        } else if (lower.startsWith("review")) {
          mcpHistory.push({
            type: "ok",
            text: "AI Code-Review Workflow — Encoded Pricing Review Standards:"
          });
          mcpHistory.push({
            type: "json",
            text:
              "✓ Backward-compatible interface maintained for all 7 downstream consumers\n" +
              "✓ Rust/Ruby floating-point rounding and coverage minimums verified\n" +
              "✓ Retryable errors preserved (no silent discards)\n" +
              "✓ Coverage factor audit logging verified across states\n" +
              "✓ Parity invariants checked before cutover commitment"
          });
        } else if (lower === "whoami") {
          mcpHistory.push({
            type: "json",
            text: "Jackson W. Ayers — Polyglot Senior Software Engineer (Java, Python/FastAPI, Ruby, Rust) | Root Pricing Team | Ex-USAA (100M+ msg/day Kafka) | UT Austin M.S. CS (Expected Dec 2026)"
          });
        } else if (lower === "help") {
          mcpHistory.push({
            type: "ok",
            text: "Available commands: triage --recent | mcp.list_tools | mcp.impact --plan sample-plan | review --pr pricing-cutover | whoami | clear"
          });
        } else {
          mcpHistory.push({
            type: "warn",
            text: `Unknown command "${cmd}". Type "help" or click one of the preset chips above.`
          });
        }

        paintHistory();
      }

      body.querySelectorAll("[data-mcp-cmd]").forEach((btn) => {
        btn.addEventListener("click", () => executeCmd(btn.getAttribute("data-mcp-cmd")));
      });
      body.querySelector("#mcpClearBtn").addEventListener("click", () => executeCmd("clear"));
      body.querySelector("#mcpForm").addEventListener("submit", (e) => {
        e.preventDefault();
        executeCmd(inputEl.value);
        inputEl.value = "";
      });

      paintHistory();
    }

    /* ---------------- MODE 3: 100M+ KAFKA & OPENSHIFT MIGRATION ---------------- */
    function renderKafkaLab(body) {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="lab-controls">
            <div>
              <h3 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.3rem;">100M+ Msg/Day Kafka &amp; OpenShift Migration</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">
                Models the USAA Personalization platform (Sep 2020 – Dec 2025): Java (Spring Boot) APIs, Apache Kafka streams for 14M+ members, centralized Rules Engine (6.9x ROI), and retiring legacy WebSphere onto OpenShift with zero unplanned downtime.
              </p>
            </div>

            <div class="system-kpis" style="margin-bottom:0;">
              <div class="kpi-box">
                <span class="k">Daily Volume</span>
                <span class="v" style="color:var(--accent-cyan);">100M+ msgs / day</span>
              </div>
              <div class="kpi-box">
                <span class="k">Members Served</span>
                <span class="v">14M+ members</span>
              </div>
              <div class="kpi-box">
                <span class="k">Rules Engine ROI</span>
                <span class="v" style="color:var(--accent-violet);">6.9x ROI</span>
              </div>
              <div class="kpi-box">
                <span class="k">Availability</span>
                <span class="v" style="color:var(--accent-emerald);">0 unplanned downtime</span>
              </div>
            </div>

            <div class="daemon-switches" style="margin-top:0;">
              <button type="button" class="btn btn-primary" id="btnSimulateRollout" style="padding:10px 16px;font-size:0.86rem;">
                ${kafkaState.migrating ? "Rolling Upgrade in Progress..." : "Simulate WebSphere → OpenShift Cutover ▶"}
              </button>
              <button type="button" class="mcp-chip" id="btnDocInject">Inspect Doc-Injection Single Source of Truth</button>
            </div>
          </div>

          <div class="lab-panel">
            <div class="lab-panel-title">
              <span>${kafkaState.stage}</span>
              <span class="tag tag-accent-emerald">${kafkaState.downtime}</span>
            </div>
            <canvas id="kafkaScopeCanvas" class="lab-canvas" aria-label="Kafka stream throughput oscilloscope"></canvas>

            <div class="kafka-partitions">
              ${kafkaState.partitions
                .map(
                  (p) => `
                  <div class="partition-tile ${p.status === "MIGRATING" ? "upgrading" : "healthy"}">
                    <div style="display:flex;justify-content:space-between;">
                      <strong>${p.id}</strong>
                      <span style="color:${p.status === "MIGRATING" ? "var(--accent-cyan)" : "var(--accent-emerald)"};">${p.status}</span>
                    </div>
                    <div style="color:var(--text-secondary);">${p.platform}</div>
                    <div class="partition-bar"><span style="width:${p.load}%;"></span></div>
                  </div>`
                )
                .join("")}
            </div>

            <div class="mcp-line json" style="margin-top:14px;font-size:0.78rem;">${kafkaState.log}</div>
          </div>
        </div>
      `;

      body.querySelector("#btnSimulateRollout").addEventListener("click", () => {
        if (kafkaState.migrating) return;
        kafkaState.migrating = true;
        kafkaState.stage = "Draining WebSphere → OpenShift + Kafka Upgrade";
        kafkaState.partitions = kafkaState.partitions.map((p, i) => ({
          ...p,
          platform: i < 3 ? "WebSphere → OpenShift" : "OpenShift",
          status: i < 3 ? "MIGRATING" : "HEALTHY",
          load: i < 3 ? 64 : 94
        }));
        kafkaState.log = "Step 1/2: Rolling partition consumers off legacy WebSphere onto OpenShift with modernized Java CI/CD while sustaining 100M+ daily Kafka throughput...";
        renderKafkaLab(body);

        setTimeout(() => {
          kafkaState.migrating = false;
          kafkaState.stage = "OpenShift Production · WebSphere Retired";
          kafkaState.partitions = kafkaState.partitions.map((p) => ({
            ...p,
            platform: "OpenShift · Kafka",
            status: "HEALTHY",
            load: 92
          }));
          kafkaState.log = "Step 2/2: Legacy WebSphere infrastructure retired, Kafka clusters upgraded, and third-party engineering team transitioned cleanly with zero unplanned downtime.";
          if (activeTab === "kafka") renderKafkaLab(body);
        }, 950);
      });

      body.querySelector("#btnDocInject").addEventListener("click", () => {
        kafkaState.log = "Configurable Documentation-Injection Tool: serves as a single source of truth for distributed front-end consumers alongside the 6.9x ROI Personalization Rules Engine.";
        renderKafkaLab(body);
      });

      startKafkaOscilloscope(body.querySelector("#kafkaScopeCanvas"), () => kafkaState.migrating);
    }

    /* ---------------- MODE 4: PARETOML PIT & SELF-HEALING DAEMON ---------------- */
    function renderParetoLab(body) {
      const timeline = [
        {
          date: "Stage 1 · Cross-Vendor Mapping",
          event: "Joining SEC XBRL, WRDS, FINRA, and FMP across ~2,500 equities.",
          pit: "Cross-vendor identifier mapping aligns filings, prices, and reference records with strict as-of timestamps.",
          naive: "Unaligned vendor symbols drop corporate actions and corrupt historical joins."
        },
        {
          date: "Stage 2 · Delisting History",
          event: "Issuer exits exchange and enters delisting history.",
          pit: "Retains complete delisting history across the ~2,500-equity universe to prevent survivorship bias.",
          naive: "Excludes delisted equities from historical datasets, distorting evaluation metrics."
        },
        {
          date: "Stage 3 · Restatement-Safe As-Of Rules",
          event: "Historical financial statement restated in a subsequent filing.",
          pit: "Point-in-time as-of rules keep prior snapshots immutable and apply restatements only after filing date.",
          naive: "Overwrites historical rows in-place, introducing look-ahead bias and train-vs-live drift."
        },
        {
          date: "Stage 4 · 20-Check Release Gate",
          event: "Config-driven PyTorch multi-task model packaged as a versioned artifact.",
          pit: "Train-vs-live feature parity tests + 20-check evaluation suite + 1,100+ CI tests + 24 ADRs gate every release.",
          naive: "Unverified artifacts shipped without parity checks or architecture decision records."
        }
      ];

      const cur = timeline[pitStep];

      body.innerHTML = `
        <div class="lab-grid">
          <div class="lab-controls">
            <div>
              <h3 style="font-family:var(--font-display);margin:0 0 6px;font-size:1.3rem;">Point-in-Time Data Platform (~2,500 Equities)</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">Scrub through the four ParetoML data &amp; modeling invariants to compare restatement-safe engineering against naive pipelines.</p>
            </div>

            <div class="lab-panel pit-slider-wrap">
              <div class="lab-panel-title">
                <span>Invariant Walkthrough</span>
                <span style="color:var(--accent-emerald);font-weight:700;">${cur.date}</span>
              </div>
              <input type="range" min="0" max="${timeline.length - 1}" value="${pitStep}" class="pit-range" id="pitSlider" aria-label="Point-in-time stage scrubber" />
              <div style="font-size:0.88rem;color:var(--text-primary);font-weight:500;">${cur.event}</div>
            </div>

            <div class="pit-compare">
              <div class="pit-box safe">
                <div style="color:var(--accent-emerald);font-weight:700;margin-bottom:6px;">✓ ParetoML Architecture</div>
                <div style="color:var(--text-secondary);">${cur.pit}</div>
              </div>
              <div class="pit-box leaked">
                <div style="color:#fb7185;font-weight:700;margin-bottom:6px;">✕ Naive Pipeline</div>
                <div style="color:var(--text-secondary);">${cur.naive}</div>
              </div>
            </div>

            <div class="lab-panel">
              <div class="lab-panel-title">
                <span>2D Bitemporal Matrix (Knowledge Date vs. Effective Period)</span>
                <span style="color:var(--accent-emerald);">As-Of Safe</span>
              </div>
              <div class="bitemporal-grid" aria-label="Bitemporal point-in-time matrix">
                <div class="bt-head"></div>
                <div class="bt-head">Q1 Eff</div>
                <div class="bt-head">Q2 Eff</div>
                <div class="bt-head">Q3 Eff</div>
                <div class="bt-head">Q4 Eff</div>

                <div class="bt-row-label">Know T1</div>
                <div class="bt-cell valid">v1 OK</div>
                <div class="bt-cell blocked">future</div>
                <div class="bt-cell blocked">future</div>
                <div class="bt-cell blocked">future</div>

                <div class="bt-row-label">Know T2</div>
                <div class="bt-cell valid">v1 OK</div>
                <div class="bt-cell valid">v1 OK</div>
                <div class="bt-cell blocked">future</div>
                <div class="bt-cell blocked">future</div>

                <div class="bt-row-label">Know T3</div>
                <div class="bt-cell restated">v2 Rest.</div>
                <div class="bt-cell valid">v1 OK</div>
                <div class="bt-cell valid">Delist OK</div>
                <div class="bt-cell blocked">future</div>
              </div>
            </div>
          </div>

          <div class="lab-panel">
            <div class="lab-panel-title">
              <span>Dockerized Trading Daemon · Fault Lab</span>
              <span class="tag tag-accent-${daemonState.accent}" id="daemonBadge">${daemonState.status}</span>
            </div>

            <div style="display:grid;gap:10px;">
              <div class="daemon-status-bar">
                <span style="color:var(--text-muted);">storage_engine</span>
                <span>${daemonState.dbHealth}</span>
              </div>
              <div class="daemon-status-bar">
                <span style="color:var(--text-muted);">cash_&_drawdown_limits</span>
                <span style="color:${daemonState.drawdownGuard === "LIMIT TRIPPED" ? "var(--accent-rust)" : "var(--accent-emerald)"};">
                  ${daemonState.drawdownGuard}
                </span>
              </div>
              <div class="daemon-status-bar">
                <span style="color:var(--text-muted);">kill_switch</span>
                <span style="color:${daemonState.killSwitch ? "var(--accent-rust)" : "var(--accent-emerald)"};">
                  ${daemonState.killSwitch ? "ENGAGED (HALTED)" : "ARMED · STANDBY"}
                </span>
              </div>
              <div class="mcp-line json" style="font-size:0.78rem;">${daemonState.log}</div>
            </div>

            <div class="daemon-switches">
              <button type="button" class="mcp-chip" id="btnKillSwitch">
                ${daemonState.killSwitch ? "Disarm Kill Switch" : "Trigger Kill Switch"}
              </button>
              <button type="button" class="mcp-chip" id="btnDrawdown">Test Drawdown Limit</button>
              <button type="button" class="mcp-chip" id="btnCorruptDb">Inject SQLite WAL Corruption</button>
              <button type="button" class="mcp-chip" id="btnResetDaemon">Reset Healthy</button>
            </div>
          </div>
        </div>
      `;

      body.querySelector("#pitSlider").addEventListener("input", (e) => {
        pitStep = Number(e.target.value);
        renderParetoLab(body);
      });

      body.querySelector("#btnKillSwitch").addEventListener("click", () => {
        daemonState.killSwitch = !daemonState.killSwitch;
        daemonState.status = daemonState.killSwitch ? "HALTED" : "HEALTHY";
        daemonState.accent = daemonState.killSwitch ? "rust" : "emerald";
        daemonState.log = daemonState.killSwitch
          ? "Kill switch engaged · Order execution halted while preserving idempotent daily P&L and EOD broker reconciliation."
          : "Kill switch disarmed · APScheduler + WAL-mode SQLite daemon resumed normally.";
        renderParetoLab(body);
      });

      body.querySelector("#btnDrawdown").addEventListener("click", () => {
        daemonState.drawdownGuard = "LIMIT TRIPPED";
        daemonState.killSwitch = true;
        daemonState.status = "GUARDRAIL TRIPPED";
        daemonState.accent = "rust";
        daemonState.log = "Cash & drawdown limit guardrail triggered → Automatically engaged kill switch and surfaced alert to FastAPI + React dashboard.";
        renderParetoLab(body);
      });

      body.querySelector("#btnCorruptDb").addEventListener("click", () => {
        daemonState.status = "QUARANTINING...";
        daemonState.accent = "rust";
        daemonState.dbHealth = "Corruption detected → Quarantining";
        daemonState.log = "Step 1/2: Corrupted SQLite WAL database detected → Automatically quarantining corrupt file...";
        renderParetoLab(body);

        setTimeout(() => {
          daemonState.status = "REBUILT & HEALTHY";
          daemonState.accent = "emerald";
          daemonState.dbHealth = "SQLite (WAL) · Auto-Rebuilt OK";
          daemonState.killSwitch = false;
          daemonState.drawdownGuard = "WITHIN LIMIT";
          daemonState.log = "Step 2/2: Automatic quarantine and rebuild complete — clean WAL-mode SQLite reconciled with end-of-day broker state & idempotent daily P&L.";
          if (activeTab === "pareto") renderParetoLab(body);
        }, 900);
      });

      body.querySelector("#btnResetDaemon").addEventListener("click", () => {
        daemonState = {
          status: "HEALTHY",
          accent: "emerald",
          killSwitch: false,
          drawdownGuard: "WITHIN LIMIT",
          dbHealth: "SQLite (WAL) · Integrity OK",
          log: "EOD broker reconciliation complete · Daily P&L idempotent · 20-check release evaluation suite & 1,100+ CI tests passing."
        };
        renderParetoLab(body);
      });
    }

    // Allow external jump (e.g. from ⌘K Command Palette) to switch tab + scroll smoothly
    window.openSystemsLabTab = function (tabName) {
      activeTab = tabName;
      render();
      document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
    };

    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSystemsLab("liveSystemsLab");
  });
})();
