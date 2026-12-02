/**
 * Centralized portfolio data for Jackson W. Ayers
 * Single source of truth across Home, Experience, Projects, Tech Stack, and Education.
 * Every role, metric, date, degree, and project is verified against Jackson's resume,
 * original site history, and public GitHub repositories.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Jackson W. Ayers",
    shortName: "Jackson Ayers",
    initials: "JA",
    role: "Senior Software Engineer",
    headline: "Polyglot Systems Engineer building correctness-critical pricing, high-throughput streams & AI tooling.",
    subheadline:
      "6+ years architecting production systems across Java, Python/FastAPI, Ruby, and Rust — from zero-mismatch Ruby-to-Rust pricing migrations and 100M+ message/day Kafka streams to a 20-tool MCP server and a point-in-time market data platform.",
    location: "Remote (TX)",
    availability: "Senior Software Engineer @ Root · M.S. CS @ UT Austin",
    email: "AyersWJackson@gmail.com",
    github: "https://github.com/ayerswj",
    linkedin: "https://www.linkedin.com/in/ayerswj/",
    siteUrl: "https://ayerswj.github.io/",
    avatarUrl: "https://avatars.githubusercontent.com/u/44758998?v=4",
    formCarryEndpoint: "https://formcarry.com/s/wPX9MCBZEeC",
    rotatingFocus: [
      "Correctness-Critical Rust Pricing Systems",
      "100M+ Message/Day Apache Kafka Streams",
      "AI Triage Agents & 20-Tool MCP Servers",
      "Point-in-Time Market Data & PyTorch",
      "Zero-Downtime OpenShift Migrations",
      "Mentoring & Engineering Craft"
    ],
    quote: "Develop a passion for learning. If you do, you will never cease to grow."
  },

  metrics: [
    {
      value: 100,
      suffix: "M+",
      label: "Daily Kafka Messages",
      detail: "14M+ members · zero unplanned downtime over a full year",
      accent: "cyan"
    },
    {
      value: 384,
      suffix: "K+",
      label: "Rates Verified @ 0 Diffs",
      detail: "294 rating plans verified moving regulatory notices to Rust",
      accent: "rust"
    },
    {
      value: 6.9,
      decimals: 1,
      suffix: "x",
      label: "Rules Engine ROI",
      detail: "Co-developed centralized Personalization Rules Engine at USAA",
      accent: "violet"
    },
    {
      value: 88,
      suffix: "%",
      label: "Daily Alert Reduction",
      detail: "Traced & re-rated stuck-renewal backlog in production",
      accent: "emerald"
    },
    {
      value: 1100,
      suffix: "+",
      label: "Automated CI Tests",
      detail: "24 ADRs & 20-check release gate powering ParetoML",
      accent: "violet"
    }
  ],

  engineeringPrinciples: [
    {
      num: "01",
      title: "Prove Parity Before Cutover",
      body: "Define explicit contract invariants and verify calculations across live & historical data before committing a team to a rewrite."
    },
    {
      num: "02",
      title: "Zero-Downtime Operations",
      body: "Modernize legacy runtimes (WebSphere → OpenShift, Ruby → Rust) through backward-compatible interfaces and safe rolling drains."
    },
    {
      num: "03",
      title: "AI Tooling With Guardrails",
      body: "Encode domain review standards and expose read-only MCP impact tools so AI accelerates triage without mutating critical state."
    },
    {
      num: "04",
      title: "Tests & ADRs As First-Class Code",
      body: "Treat architecture decision records, feature-parity tests, and self-healing storage recovery as core engineering deliverables."
    }
  ],

  /**
   * Senior/Staff Engineering RFCs & ADRs (illustrative code patterns paired with verified outcomes)
   */
  engineeringRfcs: [
    {
      id: "RFC-001",
      status: "SHIPPED · ROOT",
      org: "Root · Pricing Team",
      title: "Proving Ruby-to-Rust Pricing Parity Across 7 Downstream Consumers",
      outcome: "0 diffs across 6,966 live events · 384K+ rates verified · −5,994 lines removed",
      problem:
        "Legacy Ruby pricing workflows coupled three separate abstractions and a duplicate calculator across 7 downstream consumers. Regulatory adverse action notices and rate-capping required exact numerical parity before any production cutover could be approved.",
      invariants:
        "Defined 6 formal contract invariants across 3 markets before the team committed. Matched Ruby/Rust floating-point rounding and coverage minimums across 384K+ rates in 294 rating plans.",
      tradeoffs:
        "Instead of a risky big-bang rewrite, consolidated 3 legacy abstractions into 1 backward-compatible interface so every existing caller kept working while retiring 5,994 duplicate lines.",
      verification:
        "Shadow parity verification confirmed 0 differences across 6,966 live rate-capping events and uncovered a previously hidden legacy logging defect that dropped coverage factors for one state.",
      codeFile: "parity_contract.rs (illustrative pattern)",
      codeLang: "Rust",
      codeHtml: `<span class="tok-com">// Illustrative shadow-parity invariant gate for Ruby -&gt; Rust cutover</span>
<span class="tok-kw">pub struct</span> <span class="tok-ty">ParityReport</span> {
    <span class="tok-kw">pub</span> plan_id: <span class="tok-ty">String</span>,
    <span class="tok-kw">pub</span> invariants_passed: <span class="tok-ty">u8</span>, <span class="tok-com">// 6/6 required across 7 consumers</span>
    <span class="tok-kw">pub</span> delta_cents: <span class="tok-ty">i64</span>,      <span class="tok-com">// exact 0 diff after float/min alignment</span>
}

<span class="tok-kw">pub fn</span> <span class="tok-fn">verify_rate_parity</span>(ruby: &amp;<span class="tok-ty">Quote</span>, rust: &amp;<span class="tok-ty">Quote</span>) -&gt; <span class="tok-ty">Result</span>&lt;<span class="tok-ty">ParityReport</span>, <span class="tok-ty">InvariantErr</span>&gt; {
    <span class="tok-fn">assert_coverage_minimums</span>(ruby, rust)?;
    <span class="tok-fn">assert_rounding_parity</span>(ruby.premium, rust.premium)?;
    <span class="tok-fn">assert_state_factors_logged</span>(rust)?; <span class="tok-com">// catches silent legacy log drop</span>
    <span class="tok-ty">Ok</span>(<span class="tok-ty">ParityReport</span> { plan_id: rust.plan.clone(), invariants_passed: <span class="tok-num">6</span>, delta_cents: <span class="tok-num">0</span> })
}`
    },
    {
      id: "RFC-002",
      status: "SHIPPED · ROOT",
      org: "Root · AI Engineering Tooling",
      title: "Read-Only 20-Tool MCP Server & Automated Pricing Triage Agent",
      outcome: "Uncovered silent policy-rewrite failure on Run #1 · −88% daily alerts",
      problem:
        "High-severity pricing alerts, credit-tier defects, and stuck-renewal backlogs required slow cross-service manual investigation across rating plans, logs, and pull requests.",
      invariants:
        "Strict read-only MCP boundary (zero mutating tools) for safe rating-plan impact analysis; pricing review standards encoded directly into an AI code-review workflow.",
      tradeoffs:
        "Chose 20 narrow, deterministic read-only MCP tools over a single unconstrained query tool so engineers and agents get auditable, low-hallucination blast-radius answers.",
      verification:
        "On its very first production run, the failure-triage agent grouped and ranked incidents and surfaced a previously silent failure in policy rewrite jobs; tracing discarded retryable renewal errors cut daily alerts by 88%.",
      codeFile: "mcp_tool_policy.json (illustrative schema)",
      codeLang: "MCP / JSON",
      codeHtml: `{
  <span class="tok-str">"server"</span>: <span class="tok-str">"pricing-impact-mcp"</span>,
  <span class="tok-str">"access_policy"</span>: <span class="tok-str">"READ_ONLY"</span>,
  <span class="tok-str">"registered_tools"</span>: <span class="tok-num">20</span>,
  <span class="tok-str">"triage_pipeline"</span>: {
    <span class="tok-str">"step_1"</span>: <span class="tok-str">"cluster_and_rank_pricing_failures"</span>,
    <span class="tok-str">"step_2"</span>: <span class="tok-str">"surface_silent_policy_rewrite_anomalies"</span>,
    <span class="tok-str">"step_3"</span>: <span class="tok-str">"enforce_pricing_pr_review_standards"</span>
  },
  <span class="tok-str">"verified_impact"</span>: <span class="tok-str">"Caught silent rewrite bug on run #1; mentored new SWE to independence"</span>
}`
    },
    {
      id: "RFC-003",
      status: "SHIPPED · USAA",
      org: "USAA · Personalization Team",
      title: "100M+ Daily Kafka Streams & Zero-Downtime OpenShift Modernization",
      outcome: "100M+ daily msgs · 14M+ members · 6.9x ROI · 0 unplanned downtime (1 yr+)",
      problem:
        "Legacy WebSphere infrastructure slowed deployments and complicated Kafka upgrades while personalization APIs had to serve 14M+ members with continuous reliability.",
      invariants:
        "Zero unplanned downtime across rolling infrastructure migrations, backward-compatible consumer upgrades, and a single source of truth for distributed front-end consumers.",
      tradeoffs:
        "Co-developed a centralized Personalization Rules Engine (6.9x ROI) alongside a configurable documentation-injection tool rather than duplicating business logic across front-end channels.",
      verification:
        "Led a third-party engineering team through the OpenShift migration, Kafka upgrades, and Java CI/CD modernization — retiring WebSphere while sustaining zero unplanned downtime over a full year.",
      codeFile: "personalization_stream.java (illustrative pattern)",
      codeLang: "Java / Spring Boot",
      codeHtml: `<span class="tok-com">// Illustrative Spring Boot + Kafka consumer pattern for 100M+ daily events</span>
<span class="tok-ty">@KafkaListener</span>(topics = <span class="tok-str">"member.personalization.events"</span>, concurrency = <span class="tok-str">"12"</span>)
<span class="tok-kw">public void</span> <span class="tok-fn">onMemberEvent</span>(<span class="tok-ty">ConsumerRecord</span>&lt;<span class="tok-ty">String</span>, <span class="tok-ty">Event</span>&gt; rec, <span class="tok-ty">Acknowledgment</span> ack) {
    <span class="tok-ty">Decision</span> decision = rulesEngine.<span class="tok-fn">evaluate</span>(rec.value()); <span class="tok-com">// 6.9x ROI rules core</span>
    docInjector.<span class="tok-fn">publishContract</span>(decision);                 <span class="tok-com">// single source of truth</span>
    ack.<span class="tok-fn">acknowledge</span>();                                    <span class="tok-com">// zero-downtime OpenShift drain</span>
}`
    },
    {
      id: "ADR-014",
      status: "SHIPPED · PARETOML",
      org: "Personal Project · ParetoML",
      title: "Restatement-Safe Point-in-Time Data & Self-Healing WAL SQLite Daemon",
      outcome: "~2,500 equities · 20-check release gate · 1,100+ CI tests · 24 ADRs",
      problem:
        "Multi-vendor equity datasets (SEC XBRL, WRDS, FINRA, FMP) suffer from identifier drift, survivorship bias, and financial restatements — while live trading daemons must survive database corruption and broker drift safely.",
      invariants:
        "Strict restatement-safe as-of joins with delisting history, train-vs-live feature parity tests, idempotent daily P&L, cash/drawdown guardrails, and an immediate kill switch.",
      tradeoffs:
        "Selected Dockerized APScheduler + WAL-mode SQLite with automatic corruption quarantine & rebuild over a heavy external cluster — minimizing ops footprint while keeping EOD broker reconciliation deterministic.",
      verification:
        "Every config-driven PyTorch multi-task artifact is versioned and gated by a 20-check evaluation suite, backed by 1,100+ automated tests in CI, 24 ADRs, and a FastAPI + React live dashboard.",
      codeFile: "pit_as_of_guard.py (illustrative pattern)",
      codeLang: "Python / SQLite WAL",
      codeHtml: `<span class="tok-com"># Illustrative restatement-safe point-in-time join &amp; WAL self-heal</span>
<span class="tok-kw">def</span> <span class="tok-fn">load_as_of_snapshot</span>(as_of_date, universe_parquet):
    <span class="tok-kw">return</span> (
        universe_parquet
        .<span class="tok-fn">filter</span>(filed_at &lt;= as_of_date)   <span class="tok-com"># zero look-ahead bias on restatements</span>
        .<span class="tok-fn">include_delisted</span>(as_of_date)     <span class="tok-com"># eliminates survivorship bias (~2,500 equities)</span>
        .<span class="tok-fn">verify_feature_parity</span>(live=True) <span class="tok-com"># gated by 20-check eval + 1,100+ CI tests</span>
    )

<span class="tok-kw">def</span> <span class="tok-fn">ensure_wal_integrity</span>(db_path, broker_eod):
    <span class="tok-kw">if not</span> <span class="tok-fn">pragma_integrity_ok</span>(db_path):
        <span class="tok-fn">quarantine_and_rebuild</span>(db_path, reconcile_with=broker_eod)`
    }
  ],

  /**
   * Interactive "Flagship Systems" architecture explorer on Home & Projects
   */
  flagshipSystems: [
    {
      id: "rust-pricing",
      badge: "Root · Jan 2026 – Present",
      title: "Ruby-to-Rust Pricing Migration & Parity Engine",
      tagline: "Zero-difference cutover across 7 downstream consumers, 3 markets, and 384K+ regulatory rates.",
      accent: "rust",
      summary:
        "Architected the legacy Ruby-to-Rust pricing migration affecting 7 downstream consumers, defining 6 contract invariants and proving calculation parity across 3 markets before team commitment. Shipped production cutover for rate-capping (0 differences across 6,966 live events), confirmed 0 mismatches across 384K+ rates in 294 rating plans for adverse action notices, consolidated 3 abstractions into 1 backward-compatible interface, and retired a duplicate calculator (−5,994 lines).",
      metrics: [
        { k: "Live Cutover Parity", v: "0 diffs / 6,966 events" },
        { k: "Regulatory Verification", v: "384K+ rates · 294 plans" },
        { k: "Code Retired", v: "−5,994 lines removed" },
        { k: "Alert Reduction", v: "−88% daily alerts" }
      ],
      pipeline: [
        { step: "01", name: "Contract Invariants", desc: "Defined 6 invariants across 7 downstream consumers & proved parity across 3 markets" },
        { step: "02", name: "Parity Harness", desc: "Resolved Rust/Ruby floating-point & coverage-minimum differences across 384K+ rates" },
        { step: "03", name: "Unified Interface", desc: "Replaced 3 abstractions with 1 backward-compatible interface; retired 5,994 duplicate lines" },
        { step: "04", name: "Production Cutover", desc: "0 diffs across 6,966 live events; exposed legacy logging defect dropping state coverage factors" }
      ],
      stack: ["Rust", "Ruby on Rails", "Parity Verification", "Production Triage", "Pricing Systems"]
    },
    {
      id: "ai-mcp-tooling",
      badge: "Root · AI Tooling",
      title: "Pricing AI Triage Agent & 20-Tool MCP Server",
      tagline: "Production AI engineering workflows encoding pricing standards and read-only impact analysis.",
      accent: "violet",
      summary:
        "Shipped AI tooling purpose-built for the pricing team: a triage agent that groups and ranks pricing failures (uncovering a previously silent failure in policy rewrite jobs on its first run), an AI code-review workflow encoding pricing review standards, and a 20-tool read-only Model Context Protocol (MCP) server for rating-plan impact analysis — while mentoring a new engineer to independent delivery.",
      metrics: [
        { k: "MCP Surface", v: "20 read-only tools" },
        { k: "First-Run Impact", v: "Caught silent rewrite bug" },
        { k: "Code Review", v: "Encoded pricing standards" },
        { k: "Team Growth", v: "Mentored to independence" }
      ],
      pipeline: [
        { step: "01", name: "Failure Triage Agent", desc: "Groups and ranks pricing failures; caught silent policy rewrite failure on first run" },
        { step: "02", name: "20-Tool MCP Server", desc: "Read-only Model Context Protocol server for safe rating-plan impact analysis" },
        { step: "03", name: "AI Code Review", desc: "Automated workflow encoding team-specific pricing review invariants and standards" },
        { step: "04", name: "Engineering Mentorship", desc: "Guided new engineer ramp-up to full independent production delivery" }
      ],
      stack: ["Model Context Protocol (MCP)", "AI Agents", "Rust", "Ruby", "CI/CD"]
    },
    {
      id: "kafka-personalization",
      badge: "USAA · Sep 2020 – Dec 2025",
      title: "100M+ Msg/Day Personalization & Kafka Platform",
      tagline: "Five years operating mission-critical Java/Kafka streams for 14M+ members with zero unplanned downtime.",
      accent: "cyan",
      summary:
        "Operated and extended Java (Spring Boot) APIs and Apache Kafka streams processing 100M+ daily messages for 14M+ members, sustaining zero unplanned downtime over a full year. Co-developed a centralized Personalization Rules Engine (6.9x ROI), built a configurable documentation-injection single source of truth for distributed front-end consumers, and led a third-party team through OpenShift migration, Kafka upgrades, and Java CI/CD modernization to retire WebSphere.",
      metrics: [
        { k: "Stream Throughput", v: "100M+ msgs / day" },
        { k: "Member Scale", v: "14M+ members" },
        { k: "Reliability", v: "0 unplanned downtime (1 yr+)" },
        { k: "Business Impact", v: "6.9x Rules Engine ROI" }
      ],
      pipeline: [
        { step: "01", name: "Kafka Event Streams", desc: "100M+ daily messages across upgraded Kafka clusters serving 14M+ members" },
        { step: "02", name: "Rules Engine Core", desc: "Centralized Personalization Rules Engine co-developed to deliver 6.9x ROI" },
        { step: "03", name: "Doc-Injection Tool", desc: "Configurable single source of truth for distributed front-end consumers" },
        { step: "04", name: "OpenShift Migration", desc: "Led 3rd-party team off legacy WebSphere with modernized Java CI/CD" }
      ],
      stack: ["Java", "Spring Boot", "Apache Kafka", "OpenShift", "Kubernetes", "Datadog", "Splunk"]
    },
    {
      id: "paretoml",
      badge: "Personal Project · Quantitative ML",
      title: "ParetoML — Point-in-Time Market Data & Trading Platform",
      tagline: "Restatement-safe equity platform (~2,500 equities), PyTorch multi-task model & self-healing daemon.",
      accent: "emerald",
      summary:
        "Designed a point-in-time market and reference data platform for ~2,500 equities joining SEC XBRL, WRDS, FINRA, and FMP via cross-vendor identifier mapping, delisting history, and restatement-safe as-of rules. Engineered a Dockerized APScheduler + WAL-mode SQLite trading daemon with EOD broker reconciliation, idempotent daily P&L, cash/drawdown limits, kill switch, auto-quarantine/rebuild on corruption, FastAPI + React dashboard, and a config-driven PyTorch multi-task model gated by a 20-check evaluation suite, 1,100+ CI tests, and 24 ADRs.",
      metrics: [
        { k: "Equity Universe", v: "~2,500 equities (PIT)" },
        { k: "Test & Design Rigor", v: "1,100+ CI tests · 24 ADRs" },
        { k: "Release Gate", v: "20-check evaluation suite" },
        { k: "Self-Healing DB", v: "Auto-quarantine & rebuild" }
      ],
      pipeline: [
        { step: "01", name: "Point-in-Time Data", desc: "Joins SEC XBRL, WRDS, FINRA & FMP into Parquet with restatement-safe as-of rules" },
        { step: "02", name: "PyTorch Multi-Task", desc: "Config-driven versioned artifacts, train-vs-live parity tests & 20-check eval gate" },
        { step: "03", name: "Resilient Daemon", desc: "Dockerized APScheduler + SQLite WAL, EOD broker reconciliation & kill switch" },
        { step: "04", name: "Observability UI", desc: "FastAPI + React dashboard monitoring idempotent P&L, cash & drawdown limits" }
      ],
      stack: ["Python", "PyTorch", "FastAPI", "React", "SQLite (WAL)", "Parquet", "Docker"]
    }
  ],

  experience: [
    {
      id: "root",
      company: "Root",
      team: "Pricing Team",
      title: "Senior Software Engineer",
      shortPeriod: "2026 – Present",
      period: "January 2026 – Present",
      location: "Remote",
      current: true,
      logoType: "monogram",
      logoText: "ROOT",
      accent: "rust",
      domains: ["systems", "ai", "leadership"],
      impactBadges: [
        "0 diffs / 6,966 live events",
        "384K+ rates verified",
        "−5,994 lines removed",
        "−88% daily alerts",
        "20-tool MCP server"
      ],
      highlights: [
        "Architected the legacy Ruby-to-Rust pricing migration affecting 7 downstream consumers, defining 6 contract invariants and proving calculation parity across 3 markets before the team committed, then shipped the production cutover for the rate-capping workflow (zero differences across 6,966 live events), exposing a legacy logging defect that dropped coverage factors for one state.",
        "Designed and built the parity verification for moving regulatory adverse action notices to Rust, including the shared services behind it, confirming zero mismatches across 384K+ rates in 294 rating plans, and resolved the Rust/Ruby numerical differences blocking cutover by matching floating-point behavior and coverage minimums.",
        "Re-architected a core pricing integration, replacing three abstractions with one backward-compatible interface so every existing caller kept working, and retired a duplicate calculator, removing 5,994 lines.",
        "Owned production pricing triage: unblocked a state rate filing, diagnosed a high-severity failure that blocked policy rating and a credit-tier pricing defect, and traced a stuck-renewal backlog to a discarded retryable error, then re-rated the stuck renewals to cut daily alerts by 88%.",
        "Shipped AI tooling for the pricing team: a triage agent that groups and ranks pricing failures and uncovered a previously silent failure in policy rewrite jobs on its first run, an AI code-review workflow that encodes pricing review standards, and a 20-tool read-only MCP server for rating-plan impact analysis. Mentored a new engineer to independent delivery."
      ],
      tags: ["Rust", "Ruby on Rails", "MCP", "AI Tooling", "Parity Verification", "Distributed Pricing"]
    },
    {
      id: "usaa",
      company: "USAA",
      team: "Personalization Team",
      title: "Software Engineer III / II",
      shortPeriod: "2020 – 2025",
      period: "September 2020 – December 2025",
      location: "San Antonio, TX",
      current: false,
      logoType: "image",
      logoSrc: "assets/images/experience-page/USAA-Symbol.png",
      accent: "cyan",
      domains: ["streaming", "cloud", "leadership"],
      impactBadges: [
        "100M+ daily Kafka msgs",
        "14M+ members",
        "0 unplanned downtime (1 yr+)",
        "6.9x ROI"
      ],
      highlights: [
        "Operated and extended Java (Spring Boot) APIs and Apache Kafka streams processing 100M+ daily messages for 14M+ members, sustaining zero unplanned downtime over a full year.",
        "Co-developed a centralized Personalization Rules Engine (6.9x ROI) and built a configurable documentation-injection tool serving as a single source of truth for distributed front-end consumers.",
        "Led a third-party engineering team through an OpenShift migration, Kafka upgrades, and Java CI/CD modernization to retire legacy WebSphere infrastructure, while mentoring interns and new hires."
      ],
      tags: ["Java", "Spring Boot", "Apache Kafka", "OpenShift", "Kubernetes", "CI/CD", "Datadog", "Splunk"]
    },
    {
      id: "cdk",
      company: "CDK Global",
      team: "Drive Flex Core API Team",
      title: "Software Engineer Intern",
      shortPeriod: "Summer 2019",
      period: "June 2019 – August 2019",
      location: "Software Engineering Internship",
      current: false,
      logoType: "image",
      logoSrc: "assets/images/experience-page/CDK-Global.png",
      accent: "violet",
      domains: ["systems"],
      impactBadges: ["Drive Flex Core API Team"],
      highlights: [
        "Worked on the Drive Flex Core API Team contributing to backend API development and testing for enterprise automotive software."
      ],
      tags: ["Backend APIs", "Java", "REST"]
    }
  ],

  earlierExperience: [
    {
      company: "Gym Launch Secrets",
      team: "Client Onboarding Team",
      title: "Technical Support Representative",
      period: "Feb 2018 – Aug 2018",
      logoSrc: "assets/images/experience-page/Gym-Launch.jpeg",
      summary: "Supported client onboarding workflows and technical troubleshooting for incoming customers."
    },
    {
      company: "Front Gate Tickets",
      team: "Claims Team",
      title: "Customer Service Representative",
      period: "Oct 2017 – Feb 2018",
      logoSrc: "assets/images/experience-page/FGT.jpeg",
      summary: "Handled customer claims and issue resolution on the Claims Team."
    }
  ],

  researchAndCommunity: [
    {
      title: "Texas State I-Corps",
      subtitle: "NSF-Funded STEM Entrepreneurship Program",
      image: "assets/images/experience-page/icorps_logo.jpeg",
      description:
        "National Science Foundation-funded entrepreneurial program for teams working on business concepts in the science, technology, mathematics, and engineering field."
    },
    {
      title: "Texas State 3 Day Startup",
      subtitle: "Cross-Campus Venture Sprint",
      image: "assets/images/experience-page/3DS.jpeg",
      description:
        "Worked with a diverse team of peers from across campus to pursue an entrepreneurial effort and received guidance from experienced faculty, entrepreneurs, and mentors."
    }
  ],

  projects: [
    {
      id: "paretoml",
      title: "ParetoML",
      subtitle: "Point-in-Time Market Data Platform, Multi-Task PyTorch Engine & Trading Daemon",
      category: "AI / ML & Systems",
      featured: true,
      accent: "emerald",
      status: "Flagship Personal System",
      ctaLabel: "Inspect Architecture ↓",
      ctaHref: "#architecture-deep-dive",
      external: false,
      metrics: ["~2,500 Equities", "1,100+ CI Tests", "24 ADRs", "20-Check Eval Gate"],
      description:
        "A production-grade quantitative research and execution platform built from first principles for point-in-time correctness, reproducibility, and operational resilience.",
      highlights: [
        "Designed a point-in-time market and reference data platform for ~2,500 equities, joining SEC XBRL, WRDS, FINRA, and FMP through cross-vendor identifier mapping, delisting history, and restatement-safe as-of rules.",
        "Engineered a Dockerized trading daemon on APScheduler and WAL-mode SQLite with end-of-day broker reconciliation, idempotent daily P&L, cash and drawdown limits, a kill switch, and automatic quarantine and rebuild of a corrupted database, plus a FastAPI and React dashboard.",
        "Developed a config-driven PyTorch multi-task model with versioned artifacts and train-vs-live feature parity tests, and gated releases on a 20-check evaluation suite, backed by 1,100+ automated tests in CI and 24 architecture decision records."
      ],
      tags: ["Python", "PyTorch", "FastAPI", "React", "SQLite (WAL)", "Parquet", "Docker"],
      githubUrl: ""
    },
    {
      id: "meeting-of-minds",
      title: "Meeting of Minds",
      subtitle: "Multi-Language Programming Curriculum (Python, Java, Go, Apache Kafka, Git)",
      category: "Mentoring & Education",
      featured: false,
      accent: "violet",
      status: "Open Source · GitHub",
      ctaLabel: "View Repo on GitHub ↗",
      ctaHref: "https://github.com/ayerswj/meeting-of-minds",
      external: true,
      metrics: ["5 Tech Tracks", "16-Week Modules", "Hands-On Projects"],
      description:
        "A repository to help inspire learning and facilitate growth — featuring structured curricula across Python, Java, Go, Apache Kafka, and Git.",
      highlights: [
        "Progressive beginner-to-expert tracks spanning fundamentals, APIs, database programming, system automation, and capstone projects.",
        "Built to support mentoring and accelerate ramp-up for new engineers."
      ],
      tags: ["Java", "Python", "Go", "Apache Kafka", "Git", "Mentoring"],
      githubUrl: "https://github.com/ayerswj/meeting-of-minds"
    },
    {
      id: "robinhood-list-sync",
      title: "Robinhood List Sync",
      subtitle: "Declarative YAML Stock Screener & Watchlist Sync CLI",
      category: "FinTech & Tooling",
      featured: false,
      accent: "cyan",
      status: "Open Source · GitHub",
      ctaLabel: "View Repo on GitHub ↗",
      ctaHref: "https://github.com/ayerswj/robinhood-list-sync",
      external: true,
      metrics: ["YAML Config", "FMP + yfinance Fallback", "Dry-Run Safety"],
      description:
        "A Python CLI tool that builds themed stock lists from YAML config, resolves screeners via Financial Modeling Prep (FMP) with a yfinance fallback, and syncs them with dry-run verification.",
      highlights: [
        "Clean pipeline: YAML config → optional screener resolution via FMP/yfinance → watchlist sync.",
        "Safety-first workflow supporting --dry-run previewing and isolated .env credentials."
      ],
      tags: ["Python", "YAML", "FMP API", "yfinance", "CLI"],
      githubUrl: "https://github.com/ayerswj/robinhood-list-sync"
    },
    {
      id: "trivia-backend",
      title: "CS3398 Trivia REST API",
      subtitle: "Django REST Framework Backend for Trivia Game Project",
      category: "Backend APIs",
      featured: false,
      accent: "rust",
      status: "Open Source · GitHub",
      ctaLabel: "View Repo on GitHub ↗",
      ctaHref: "https://github.com/ayerswj/backend",
      external: true,
      metrics: ["REST API", "Django REST Framework", "CS3398"],
      description:
        "REST API built for a university trivia game application with structured endpoints and interactive API documentation.",
      highlights: [
        "Built with Python, Django, and Django REST Framework for API CRUD operations and game state."
      ],
      tags: ["Python", "Django REST Framework", "JavaScript", "REST"],
      githubUrl: "https://github.com/ayerswj/backend"
    }
  ],

  education: [
    {
      school: "University of Texas at Austin",
      degree: "M.S., Computer Science",
      period: "2023 – Dec 2026",
      location: "Austin, TX",
      status: "Expected December 2026",
      accent: "rust",
      monogram: "UT",
      highlights: [
        "Pursuing Master of Science in Computer Science at UT Austin while working full-time as a Senior Software Engineer."
      ]
    },
    {
      school: "Texas State University",
      degree: "B.S., Computer Science",
      minor: "Minor: Applied Mathematics",
      period: "2018 – Aug 2020",
      location: "San Marcos, TX",
      status: "Graduated August 2020",
      accent: "violet",
      monogram: "TXST",
      highlights: [
        "Bachelor of Science in Computer Science with a Minor in Applied Mathematics.",
        "Participated in Texas State I-Corps (NSF STEM entrepreneurship program) and Texas State 3 Day Startup."
      ]
    },
    {
      school: "Austin Community College",
      degree: "A.S., Computer Science",
      period: "2017 – 2019",
      location: "Austin, TX",
      status: "Graduated 2019",
      accent: "cyan",
      monogram: "ACC",
      highlights: [
        "President and Founder of the ACC Computer Science Student Organization."
      ]
    }
  ],

  techStack: [
    {
      category: "Languages",
      id: "languages",
      accent: "rust",
      tagline: "Polyglot fluency across systems, backend services, data pipelines, and UI.",
      items: [
        { name: "Rust", badge: "RS", color: "#fb923c", domain: "systems", usedAt: "Root · Pricing", level: "Core Production", detail: "Correctness-critical pricing engines, numerical parity verification, and zero-mismatch Ruby-to-Rust production cutovers." },
        { name: "Python", badge: "PY", color: "#38bdf8", domain: "ml", usedAt: "ParetoML · OSS", level: "Core Production", detail: "FastAPI services, PyTorch multi-task ML pipelines, point-in-time market data ingestion, and financial automation CLIs." },
        { name: "Java", badge: "JV", color: "#f59e0b", domain: "streaming", usedAt: "USAA · 5+ yrs", level: "Core Production", detail: "Spring Boot microservices, Personalization Rules Engine (6.9x ROI), and 100M+ msg/day Kafka streams at zero unplanned downtime." },
        { name: "Ruby", badge: "RB", color: "#fb7185", domain: "systems", usedAt: "Root · Pricing", level: "Production", detail: "Legacy pricing workflows, contract invariant extraction, parity harnesses, and backward-compatible abstraction consolidation." },
        { name: "TypeScript / JavaScript", badge: "TS", color: "#60a5fa", domain: "ml", usedAt: "ParetoML · USAA", level: "Production", detail: "React observability dashboards, configurable front-end documentation tooling, and interactive web applications." },
        { name: "SQL", badge: "SQ", color: "#a78bfa", domain: "ml", usedAt: "Root · USAA · ParetoML", level: "Core Production", detail: "Relational modeling, WAL-mode SQLite ledger reconciliation, PostgreSQL, and restatement-safe as-of data queries." }
      ]
    },
    {
      category: "Frameworks & AI/ML",
      id: "frameworks",
      accent: "violet",
      tagline: "Modern web services, deep learning, and applied AI developer tooling.",
      items: [
        { name: "Model Context Protocol (MCP)", badge: "MC", color: "#a78bfa", domain: "ai", usedAt: "Root · AI Tooling", level: "AI Tooling", detail: "Built a 20-tool read-only MCP server for rating-plan impact analysis alongside an AI failure-triage agent and code-review workflow." },
        { name: "Spring Boot", badge: "SB", color: "#34d399", domain: "streaming", usedAt: "USAA · 14M+ members", level: "Core Production", detail: "High-throughput Java APIs and centralized personalization rules engines serving 14M+ members." },
        { name: "FastAPI", badge: "FA", color: "#2dd4bf", domain: "ml", usedAt: "ParetoML", level: "Production", detail: "Typed Python API layer powering ParetoML's live trading telemetry, risk guardrails, and P&L dashboard." },
        { name: "PyTorch", badge: "PT", color: "#fb923c", domain: "ml", usedAt: "ParetoML", level: "Applied ML", detail: "Config-driven multi-task models with versioned artifacts, train-vs-live feature parity tests, and a 20-check release gate." },
        { name: "Ruby on Rails", badge: "RR", color: "#f43f5e", domain: "systems", usedAt: "Root · Pricing", level: "Production", detail: "Enterprise insurance pricing systems, rating-plan integrations, and duplicate calculator retirement (−5,994 lines)." },
        { name: "React", badge: "RE", color: "#22d3ee", domain: "ml", usedAt: "ParetoML", level: "Production", detail: "Real-time operational dashboard for monitoring broker reconciliation, daily P&L, and drawdown limits." }
      ]
    },
    {
      category: "Data & Streaming",
      id: "data",
      accent: "cyan",
      tagline: "High-throughput event streams, columnar datasets, and resilient state stores.",
      items: [
        { name: "Apache Kafka", badge: "KF", color: "#22d3ee", domain: "streaming", usedAt: "USAA · 100M+/day", level: "Core Production", detail: "Operated and upgraded Kafka streams processing 100M+ daily messages for 14M+ members with zero unplanned downtime." },
        { name: "PostgreSQL", badge: "PG", color: "#60a5fa", domain: "systems", usedAt: "Production", level: "Production", detail: "Transactional relational storage, schema design, and correctness-critical enterprise data workflows." },
        { name: "SQLite (WAL)", badge: "SL", color: "#34d399", domain: "ml", usedAt: "ParetoML", level: "Production", detail: "WAL-mode operational ledger supporting idempotent daily P&L, EOD reconciliation, and automatic corruption quarantine & rebuild." },
        { name: "Parquet", badge: "PQ", color: "#a78bfa", domain: "ml", usedAt: "ParetoML", level: "Data Engineering", detail: "Columnar point-in-time market & reference datasets spanning ~2,500 equities across SEC XBRL, WRDS, FINRA, and FMP." },
        { name: "DynamoDB", badge: "DD", color: "#818cf8", domain: "cloud", usedAt: "AWS Production", level: "Production", detail: "Low-latency managed NoSQL storage for scalable cloud services." },
        { name: "Redis", badge: "RD", color: "#fb7185", domain: "streaming", usedAt: "Production", level: "Production", detail: "In-memory caching and fast state access for distributed backend APIs." },
        { name: "Amazon S3", badge: "S3", color: "#fbbf24", domain: "cloud", usedAt: "AWS · Artifacts", level: "Production", detail: "Durable object storage for versioned ML artifacts, Parquet datasets, and backups." }
      ]
    },
    {
      category: "Cloud & Observability",
      id: "cloud",
      accent: "emerald",
      tagline: "Container orchestration, CI/CD modernization, and production incident triage.",
      items: [
        { name: "AWS", badge: "AW", color: "#fb923c", domain: "cloud", usedAt: "Cloud Infra", level: "Production", detail: "Cloud infrastructure, storage, compute, and managed data services." },
        { name: "Kubernetes", badge: "K8", color: "#38bdf8", domain: "cloud", usedAt: "Cloud Native", level: "Production", detail: "Container orchestration, resilient deployments, and cloud-native service operations." },
        { name: "OpenShift", badge: "OS", color: "#f43f5e", domain: "cloud", usedAt: "USAA Migration", level: "Production", detail: "Led a third-party engineering team migrating off legacy WebSphere onto OpenShift." },
        { name: "Docker", badge: "DK", color: "#22d3ee", domain: "cloud", usedAt: "ParetoML · Prod", level: "Core Production", detail: "Containerized trading daemon, reproducible CI test suites (1,100+ tests), and local/prod parity." },
        { name: "CI/CD (GitHub & GitLab)", badge: "CI", color: "#a78bfa", domain: "leadership", usedAt: "Root · USAA · ParetoML", level: "Core Production", detail: "Java CI/CD modernization, 1,100+ automated test pipelines, and AI pricing code-review workflows." },
        { name: "Datadog", badge: "DG", color: "#c084fc", domain: "cloud", usedAt: "Observability", level: "Production", detail: "Production triage, alerting hygiene (−88% daily alerts), and real-time service telemetry." },
        { name: "Splunk", badge: "SP", color: "#34d399", domain: "cloud", usedAt: "Observability", level: "Production", detail: "Log investigation, root-cause diagnostics, and operational monitoring across distributed services." }
      ]
    }
  ]
};
