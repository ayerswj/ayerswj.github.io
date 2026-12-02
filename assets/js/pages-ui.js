/**
 * Dedicated Page Renderers for Experience, Projects, Tech Stack, and Education.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;

  /* ---------------- EXPERIENCE PAGE ---------------- */
  function renderExperiencePage() {
    const railEl = document.getElementById("careerRail");
    if (railEl) {
      const milestones = [
        { year: "2017 – 2018", org: "Early Foundations", role: "Tech Support & Claims", color: "#94a3b8", target: "earlier-section" },
        { year: "Summer 2019", org: "CDK Global", role: "SWE Intern · Core API", color: "#a78bfa", target: "role-cdk" },
        { year: "2020 – 2025", org: "USAA", role: "SWE III / II · 100M+ Kafka", color: "#22d3ee", target: "role-usaa" },
        { year: "2026 – Present", org: "Root", role: "Senior SWE · Rust Pricing", color: "#fb923c", target: "role-root" }
      ];

      railEl.innerHTML = `
        <div class="card career-rail-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <span class="eyebrow" style="margin-bottom:0;">Career Progression Rail</span>
            <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--text-muted);">Click any milestone to jump</span>
          </div>
          <div class="career-rail">
            ${milestones
              .map(
                (m) => `
                <button type="button" class="career-node" data-jump-target="${m.target}">
                  <span class="career-node-dot" style="background:${m.color};box-shadow:0 0 0 4px ${m.color}33;"></span>
                  <span class="career-node-year">${m.year}</span>
                  <span class="career-node-org">${m.org}</span>
                  <span class="career-node-role">${m.role}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>
      `;

      railEl.querySelectorAll("[data-jump-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-jump-target");
          const target = document.getElementById(id);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        });
      });
    }

    const mainList = document.getElementById("experienceTimeline");
    if (mainList) {
      mainList.innerHTML = DATA.experience
        .map((role) => {
          const logo =
            role.logoType === "monogram"
              ? `<div class="exp-logo monogram">${role.logoText}</div>`
              : `<div class="exp-logo"><img src="${role.logoSrc}" alt="${role.company} logo" loading="lazy" /></div>`;

          return `
            <article class="card card-hover-lift exp-card reveal" id="role-${role.id}">
              <div class="exp-header">
                <div class="exp-brand">
                  ${logo}
                  <div>
                    <h2 class="exp-title">${role.title}</h2>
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
                ${role.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>

              <div class="tag-row">
                ${role.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
              </div>
            </article>
          `;
        })
        .join("");
    }

    const earlierEl = document.getElementById("earlierExperienceGrid");
    if (earlierEl) {
      earlierEl.innerHTML = DATA.earlierExperience
        .map(
          (item) => `
          <article class="card card-hover-lift compact-card reveal">
            <img src="${item.logoSrc}" alt="${item.company} logo" loading="lazy" />
            <div>
              <h3>${item.title}</h3>
              <div class="sub">${item.company} · ${item.team} · ${item.period}</div>
              <p>${item.summary}</p>
            </div>
          </article>`
        )
        .join("");
    }

    const researchEl = document.getElementById("researchGroupsGrid");
    if (researchEl) {
      researchEl.innerHTML = DATA.researchAndCommunity
        .map(
          (item) => `
          <article class="card card-hover-lift compact-card reveal">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div>
              <h3>${item.title}</h3>
              <div class="sub">${item.subtitle}</div>
              <p>${item.description}</p>
            </div>
          </article>`
        )
        .join("");
    }
  }

  /* ---------------- PROJECTS PAGE ---------------- */
  function renderProjectsPage() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const filterPillsEl = document.getElementById("projectFilterPills");
    const searchInput = document.getElementById("projectSearchInput");
    const categories = ["All", ...new Set(DATA.projects.map((p) => p.category))];
    let activeCat = "All";
    let query = "";

    function drawFilters() {
      if (!filterPillsEl) return;
      filterPillsEl.innerHTML = categories
        .map(
          (cat) => `
          <button type="button" class="filter-pill ${cat === activeCat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
        )
        .join("");

      filterPillsEl.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat");
          drawFilters();
          drawCards();
        });
      });
    }

    function drawCards() {
      const matches = DATA.projects.filter((p) => {
        const catOk = activeCat === "All" || p.category === activeCat;
        const hay = `${p.title} ${p.subtitle} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
        const qOk = !query || hay.includes(query);
        return catOk && qOk;
      });

      if (!matches.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;padding:36px;text-align:center;color:var(--text-secondary);">No projects match that filter.</div>`;
        return;
      }

      grid.innerHTML = matches
        .map((p) => {
          const isFeatured = p.featured && activeCat === "All" && !query;
          const externalAttrs = p.external ? 'target="_blank" rel="noopener noreferrer"' : "";
          return `
            <article class="card card-hover-lift project-card ${isFeatured ? "featured card-shimmer" : ""}">
              <div class="project-top">
                <div>
                  <span class="tag tag-accent-${p.accent}">${p.status} · ${p.category}</span>
                  <h2 class="project-title">${p.title}</h2>
                  <p class="project-subtitle">${p.subtitle}</p>
                </div>
                <a class="btn btn-secondary" href="${p.ctaHref}" ${externalAttrs} style="padding:9px 14px; font-size:0.86rem;">
                  ${p.ctaLabel}
                </a>
              </div>

              <div class="exp-badges" style="margin-bottom:0;">
                ${p.metrics.map((m) => `<span class="tag tag-accent-${p.accent}">${m}</span>`).join("")}
              </div>

              <p style="margin:0;color:var(--text-secondary);font-size:0.95rem;">${p.description}</p>

              <ul class="exp-bullets" style="margin-bottom:4px;">
                ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>

              <div class="project-footer">
                <div class="tag-row">
                  ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
                </div>
                ${p.githubUrl ? `<span class="gh-meta-row" data-gh-repo="${p.githubUrl}"></span>` : ""}
              </div>
            </article>`;
        })
        .join("");

      hydrateGitHubTelemetry();
    }

    async function hydrateGitHubTelemetry() {
      const slots = grid.querySelectorAll("[data-gh-repo]");
      if (!slots.length) return;
      const cacheKey = "ayerswj_gh_repos_v1";
      let repos = null;

      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) repos = JSON.parse(cached);
        else {
          const res = await fetch("https://api.github.com/users/ayerswj/repos?per_page=30");
          if (res.ok) {
            repos = await res.json();
            sessionStorage.setItem(cacheKey, JSON.stringify(repos));
          }
        }
      } catch (_err) {
        return;
      }

      if (!Array.isArray(repos)) return;
      const byUrl = new Map(repos.map((r) => [r.html_url.toLowerCase(), r]));

      slots.forEach((slot) => {
        const url = (slot.getAttribute("data-gh-repo") || "").toLowerCase();
        const repo = byUrl.get(url);
        if (!repo) return;
        const updated = repo.pushed_at
          ? new Date(repo.pushed_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })
          : "";
        slot.innerHTML = `
          ${repo.language ? `<span><span class="gh-lang-dot"></span> ${repo.language}</span>` : ""}
          ${updated ? `<span>Updated ${updated}</span>` : ""}
        `;
      });
    }

    searchInput?.addEventListener("input", () => {
      query = searchInput.value.trim().toLowerCase();
      drawCards();
    });

    drawFilters();
    drawCards();

    if (typeof window.renderSystemsExplorer === "function") {
      window.renderSystemsExplorer("projectsSystemsExplorer");
    }
  }

  /* ---------------- TECH STACK + RADAR PAGE ---------------- */
  function renderTechStackPage() {
    const radarRoot = document.getElementById("competencyRadar");
    const container = document.getElementById("techStackContainer");
    if (!container) return;

    const filterPillsEl = document.getElementById("stackFilterPills");
    const searchInput = document.getElementById("stackSearchInput");
    const categories = [{ id: "all", category: "All Stack" }, ...DATA.techStack];

    const axes = [
      { id: "systems", label: "Systems & Rust", depth: 96, metric: "384K+ Rates @ 0 Diffs", proof: "Ruby-to-Rust pricing cutover, 6 contract invariants, −5,994 LOC retired" },
      { id: "streaming", label: "Event Streaming", depth: 95, metric: "100M+ Msgs/Day", proof: "Java (Spring Boot) APIs & Kafka streams for 14M+ members at 0 downtime" },
      { id: "ai", label: "AI & MCP Tooling", depth: 92, metric: "20-Tool MCP", proof: "Read-only MCP server for rating-plan impact, triage agent & AI code review" },
      { id: "ml", label: "ML & PIT Data", depth: 92, metric: "1,100+ CI Tests", proof: "ParetoML ~2,500-equity point-in-time platform, PyTorch & 20-check gate" },
      { id: "cloud", label: "Cloud & Ops", depth: 91, metric: "−88% Daily Alerts", proof: "OpenShift migration, Kubernetes, Docker, AWS, Datadog & Splunk triage" },
      { id: "leadership", label: "Mentorship", depth: 93, metric: "Lead & Mentor", proof: "Led 3rd-party migration team, mentored engineers & Meeting of Minds OSS" }
    ];

    let activeCat = "all";
    let activeDomain = null; // null = show all, or domain id when radar vertex clicked
    let activeRadarIdx = 0;
    let query = "";

    const cx = 170;
    const cy = 165;
    const maxR = 110;

    function polar(idx, pct) {
      const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
      const r = (pct / 100) * maxR;
      return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
    }

    function drawRadar() {
      if (!radarRoot) return;
      const rings = [25, 50, 75, 100]
        .map((level) => {
          const pts = axes.map((_, i) => polar(i, level).join(",")).join(" ");
          return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1" />`;
        })
        .join("");

      const spokes = axes
        .map((_, i) => {
          const [x, y] = polar(i, 100);
          return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(148,163,184,0.16)" stroke-width="1" />`;
        })
        .join("");

      const dataPoints = axes.map((a, i) => polar(i, a.depth).join(",")).join(" ");

      const dots = axes
        .map((a, i) => {
          const [x, y] = polar(i, a.depth);
          const [lx, ly] = polar(i, 122);
          const active = i === activeRadarIdx;
          return `
            <g style="cursor:pointer;" data-radar-idx="${i}">
              <circle cx="${x}" cy="${y}" r="${active ? 7 : 4.5}" fill="${active ? "#22d3ee" : "#a78bfa"}" stroke="#07090f" stroke-width="2" />
              <text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle"
                fill="${active ? "#22d3ee" : "currentColor"}"
                font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="${active ? "700" : "500"}">${a.label}</text>
            </g>`;
        })
        .join("");

      const domainBadge = activeDomain
        ? `<button type="button" class="filter-pill active" id="clearDomainFilter" style="font-size:0.78rem;padding:6px 12px;">
             Highlighting: ${axes.find((a) => a.id === activeDomain)?.label} ✕
           </button>`
        : `<span class="tag tag-accent-cyan">Click any domain to highlight stack below</span>`;

      radarRoot.innerHTML = `
        <div class="card card-shimmer radar-card">
          <div class="section-header" style="margin-bottom:24px;">
            <div>
              <span class="eyebrow">6-Pillar Verified Systems Profile</span>
              <h2 class="section-title" style="font-size:1.75rem;">Engineering <span class="gradient-text">Competency Radar</span></h2>
            </div>
            ${domainBadge}
          </div>
          <div class="radar-grid">
            <svg viewBox="0 0 340 330" class="radar-svg" role="img" aria-label="6-axis engineering competency radar">
              <defs>
                <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.38" />
                  <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.28" />
                </linearGradient>
              </defs>
              ${rings}
              ${spokes}
              <polygon points="${dataPoints}" fill="url(#radarFill)" stroke="#22d3ee" stroke-width="2.2" />
              ${dots}
            </svg>

            <div class="radar-axis-list">
              ${axes
                .map(
                  (a, i) => `
                  <div class="radar-axis-item ${i === activeRadarIdx ? "active" : ""}" data-radar-idx="${i}">
                    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
                      <strong style="font-family:var(--font-display);font-size:0.96rem;">${a.label}</strong>
                      <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-cyan);font-weight:600;">${a.metric}</span>
                    </div>
                    <p style="margin:6px 0 0;font-size:0.82rem;color:var(--text-secondary);line-height:1.45;">${a.proof}</p>
                    <div class="radar-bar-track"><div class="radar-bar-fill" style="width:${a.depth}%;"></div></div>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

      radarRoot.querySelectorAll("[data-radar-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.getAttribute("data-radar-idx"));
          activeRadarIdx = idx;
          const clickedDomain = axes[idx].id;
          activeDomain = activeDomain === clickedDomain ? null : clickedDomain;
          drawRadar();
          drawStack();
        });
      });

      radarRoot.querySelector("#clearDomainFilter")?.addEventListener("click", () => {
        activeDomain = null;
        drawRadar();
        drawStack();
      });
    }

    function drawFilters() {
      if (!filterPillsEl) return;
      filterPillsEl.innerHTML = categories
        .map(
          (c) => `
          <button type="button" class="filter-pill ${c.id === activeCat ? "active" : ""}" data-stack-cat="${c.id}">${c.category}</button>`
        )
        .join("");

      filterPillsEl.querySelectorAll("[data-stack-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-stack-cat");
          drawFilters();
          drawStack();
        });
      });
    }

    function drawStack() {
      const groups = DATA.techStack
        .filter((g) => activeCat === "all" || g.id === activeCat)
        .map((g) => ({
          ...g,
          items: g.items.filter((item) => {
            if (!query) return true;
            return `${item.name} ${item.level} ${item.detail} ${item.usedAt} ${g.category}`.toLowerCase().includes(query);
          })
        }))
        .filter((g) => g.items.length > 0);

      if (!groups.length) {
        container.innerHTML = `<div class="card" style="padding:36px;text-align:center;color:var(--text-secondary);">No matching technologies found.</div>`;
        return;
      }

      container.innerHTML = groups
        .map(
          (g) => `
          <section>
            <div class="stack-group-header">
              <h3>${g.category}</h3>
              <p>${g.tagline}</p>
            </div>
            <div class="skill-cards-grid">
              ${g.items
                .map((item) => {
                  const isHighlighted = activeDomain && item.domain === activeDomain;
                  const dimmed = activeDomain && item.domain !== activeDomain ? "opacity:0.42;" : "";
                  return `
                    <article class="card card-hover-lift skill-card ${isHighlighted ? "domain-match" : ""}" style="${dimmed}">
                      <div class="skill-card-head">
                        <div class="skill-identity">
                          <span class="skill-monogram" style="color:${item.color};background:${item.color}1f;border-color:${item.color}44;">
                            ${item.badge}
                          </span>
                          <h4>${item.name}</h4>
                        </div>
                        <span class="tag tag-accent-${g.accent}">${item.level}</span>
                      </div>
                      <p>${item.detail}</p>
                      <div class="skill-card-foot">
                        <span>Shipped Context</span>
                        <span class="skill-used-at">${item.usedAt}</span>
                      </div>
                    </article>`;
                })
                .join("")}
            </div>
          </section>`
        )
        .join("");
    }

    searchInput?.addEventListener("input", () => {
      query = searchInput.value.trim().toLowerCase();
      drawStack();
    });

    drawRadar();
    drawFilters();
    drawStack();
  }

  /* ---------------- EDUCATION PAGE ---------------- */
  function renderEducationPage() {
    const timeline = document.getElementById("educationTimeline");
    if (timeline) {
      timeline.innerHTML = DATA.education
        .map(
          (edu) => `
          <article class="card card-hover-lift edu-item reveal">
            <div class="edu-header">
              <div style="display:flex; gap:16px; align-items:center;">
                <div class="edu-monogram ${edu.accent}">${edu.monogram}</div>
                <div>
                  <h2 style="font-family:var(--font-display); font-size:1.35rem; margin:0;">${edu.school}</h2>
                  <div style="font-weight:600; color:var(--text-primary); margin-top:3px;">${edu.degree}${edu.minor ? ` · <span style="color:var(--text-secondary);font-weight:500;">${edu.minor}</span>` : ""}</div>
                </div>
              </div>
              <div class="exp-meta">
                <span class="period">${edu.period}</span>
                <div>${edu.location}</div>
              </div>
            </div>
            <div class="exp-badges" style="margin-bottom:14px;">
              <span class="tag tag-accent-${edu.accent}">${edu.status}</span>
            </div>
            <ul class="exp-bullets" style="margin-bottom:0;">
              ${edu.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    const communityEl = document.getElementById("eduCommunityGrid");
    if (communityEl) {
      communityEl.innerHTML = DATA.researchAndCommunity
        .map(
          (item) => `
          <article class="card card-hover-lift compact-card reveal">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <div>
              <h3>${item.title}</h3>
              <div class="sub">${item.subtitle}</div>
              <p>${item.description}</p>
            </div>
          </article>`
        )
        .join("");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderExperiencePage();
    renderProjectsPage();
    renderTechStackPage();
    renderEducationPage();
  });
})();
