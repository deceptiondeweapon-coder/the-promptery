import { useState } from "react";

const ENGINEERING_PROMPTS = [
  {id:230,name:"Code Review Analyzer",desc:"Thorough code review across correctness, performance, security, and maintainability.",tags:["code review","quality","security"],text:"Language/Framework: [LANGUAGE + FRAMEWORK]\nContext: [What this code does]\n\nCode:\n```\n[PASTE CODE HERE]\n```\n\nReview across all dimensions:\n\n1. CORRECTNESS:\n   - Logic errors:\n   - Edge cases not handled:\n   - Off-by-one errors:\n   - Race conditions:\n\n2. PERFORMANCE:\n   - Time complexity issues:\n   - Unnecessary iterations:\n   - Memory leaks:\n   - N+1 query problems:\n\n3. SECURITY:\n   - Injection vulnerabilities:\n   - Authentication/authorization gaps:\n   - Sensitive data exposure:\n   - Input validation:\n\n4. MAINTAINABILITY:\n   - Naming clarity:\n   - Single responsibility violations:\n   - Code duplication:\n   - Missing tests:\n\n5. PRIORITY FIXES: Top 3 changes ranked by impact\n\n6. IMPROVED VERSION: Rewrite the most critical section"},
  {id:231,name:"Performance Bottleneck Analyzer",desc:"Diagnose and systematically fix performance bottlenecks in any system.",tags:["performance","optimization","scalability"],text:"System: [WHAT IT DOES]\nPerformance problem: [WHAT IS SLOW OR EXPENSIVE]\nScale: [Requests/sec, data volume, users]\nStack: [TECH STACK]\nMetrics available: [WHAT YOU CAN MEASURE]\n\nOptimization analysis:\n\n1. BOTTLENECK LOCATION:\n   Where is the slowdown? Database / Network / CPU / Memory / I/O\n\n2. QUICK WINS (< 1 day):\n   [Optimization] → Expected improvement: [X%]\n\n3. MEDIUM EFFORT (1–5 days):\n   [Optimization] → Expected improvement: [X%]\n\n4. ARCHITECTURAL CHANGES:\n   [Change] → Impact + effort estimate\n\n5. CACHING STRATEGY: What to cache, TTL, invalidation approach\n\n6. DATABASE OPTIMIZATIONS: Indexes, query rewrites, connection pooling\n\n7. MONITORING PLAN: How to measure improvements\n\n8. LOAD TESTING: How to validate at scale"},
  {id:232,name:"System Architecture Designer",desc:"Design scalable, resilient cloud infrastructure for any application.",tags:["architecture","cloud","infrastructure","AWS"],text:"Application: [DESCRIBE THE APP]\nCloud provider: [AWS / GCP / Azure / Multi-cloud]\nScale requirements: [Traffic patterns, data volume, uptime SLA]\nTeam size: [Engineers managing this]\nBudget: [Monthly infrastructure target]\n\nArchitecture design:\n\n1. COMPUTE: Service selection and sizing\n2. DATABASE: Choice, configuration, replication strategy\n3. NETWORKING: VPC, subnets, security groups\n4. LOAD BALANCING & CDN:\n5. AUTO-SCALING: Triggers and bounds\n6. DISASTER RECOVERY: RTO/RPO targets\n7. SECRETS MANAGEMENT:\n8. OBSERVABILITY STACK: Metrics, logs, traces, alerts\n9. CI/CD PIPELINE: Build → test → staging → production\n10. IaC STRUCTURE: Terraform module organization\n\nEstimated monthly cost at target scale:\nTop 3 reliability risks to mitigate first:"},
  {id:233,name:"Security Threat Modeler",desc:"STRIDE-based threat modeling for any system or application.",tags:["security","STRIDE","threat model"],text:"System: [DESCRIBE THE SYSTEM]\nData handled: [Types of sensitive data]\nActors: [Who interacts with it]\nExternal integrations: [Third-party connections]\n\nSTRIDE Threat Model:\n\nS — Spoofing (Identity):\n   Threats:\n   Mitigations:\n\nT — Tampering (Data integrity):\n   Threats:\n   Mitigations:\n\nR — Repudiation:\n   Threats:\n   Mitigations:\n\nI — Information Disclosure:\n   Threats:\n   Mitigations:\n\nD — Denial of Service:\n   Threats:\n   Mitigations:\n\nE — Elevation of Privilege:\n   Threats:\n   Mitigations:\n\nTOP 5 RISKS by Likelihood × Impact:\nPENETRATION TESTING PRIORITY ORDER:"},
  {id:234,name:"Algorithm Designer",desc:"Design optimal algorithms with complexity analysis for any computational problem.",tags:["algorithms","complexity","data structures"],text:"Problem: [DESCRIBE PRECISELY]\nInput: [Type, size, constraints]\nOutput: [What must come out]\nComplexity requirements: [Time/space targets]\nEdge cases: [Known edge cases]\n\nAlgorithm design:\n\n1. PROBLEM CLASSIFICATION: What type is this?\n\n2. BRUTE FORCE: Simple O(n²+) baseline\n\n3. OPTIMIZED APPROACH: Better algorithm + reasoning\n\n4. OPTIMAL SOLUTION: Best known + complexity proof\n\n5. PSEUDOCODE:\n```\nfunction solve(input):\n  // Core logic here\n```\n\n6. COMPLEXITY:\n   Time: O( ) — why\n   Space: O( ) — why\n\n7. EDGE CASES HANDLED:\n\n8. TRADE-OFFS: Speed vs. space vs. readability\n\n9. ALTERNATIVE APPROACHES worth knowing:"},
  {id:235,name:"Test Strategy Designer",desc:"Design a comprehensive testing strategy for any system or codebase.",tags:["testing","QA","TDD","CI"],text:"System: [WHAT YOU'RE TESTING]\nStack: [LANGUAGE, FRAMEWORK, INFRA]\nRisk areas: [Most critical/fragile parts]\nCurrent coverage: [What testing exists]\n\nTesting strategy:\n\n1. TESTING PYRAMID:\n   - Unit tests: What to cover, tools, target coverage %\n   - Integration tests: Key integration points\n   - E2E tests: Critical user journeys only\n   - Performance: Load/stress scenarios\n\n2. CRITICAL PATH TESTS: 10 tests that must never fail\n\n3. MOCK STRATEGY: What to mock vs. real dependencies\n\n4. TEST DATA MANAGEMENT: How to handle fixtures and state\n\n5. CI PIPELINE: What runs at each stage\n\n6. CONTRACT TESTING: API contract verification approach\n\n7. CHAOS ENGINEERING: Failure scenarios to simulate\n\n8. COVERAGE TARGETS: By component type"},
  {id:236,name:"Database Schema Optimizer",desc:"Design and optimize database schemas for performance and scalability.",tags:["database","schema","SQL","optimization"],text:"App context: [WHAT THE APP DOES]\nEstimated data volume: [Rows per table at 1yr]\nQuery patterns: [Most common reads and writes]\nDatabase type: [PostgreSQL / MySQL / MongoDB / etc.]\n\nSchema review and optimization:\n\n1. SCHEMA DESIGN:\n   Table: [Name]\n   Fields: [name: type — purpose]\n   Indexes: [Field — type — why]\n\n2. NORMALIZATION CHECK: Redundancy to eliminate?\n\n3. DENORMALIZATION CASES: Where to break normal form for performance\n\n4. INDEX STRATEGY:\n   - Primary indexes:\n   - Composite indexes needed:\n   - Indexes to avoid:\n\n5. TOP 5 QUERY OPTIMIZATIONS: With EXPLAIN output analysis\n\n6. PARTITIONING: When and how to partition large tables\n\n7. SCALING BOTTLENECKS: What breaks at 10M rows?\n\n8. MIGRATION STRATEGY: How to evolve this schema safely"},
  {id:237,name:"API Design Review",desc:"Review and improve REST or GraphQL API design for consistency and usability.",tags:["API","REST","GraphQL","design"],text:"API purpose: [WHAT THIS API DOES]\nConsumers: [Who calls this]\nCurrent design or spec:\n[PASTE ENDPOINTS OR DESCRIBE]\n\nReview:\n\n1. RESOURCE MODELING: Are resources named correctly? Proper nouns?\n\n2. HTTP METHOD CORRECTNESS: Right verbs for each operation?\n\n3. STATUS CODE AUDIT: Appropriate codes being returned?\n\n4. AUTHENTICATION: Method appropriate? JWT/OAuth scopes correct?\n\n5. ERROR RESPONSE FORMAT: Consistent, actionable errors?\n\n6. PAGINATION: Strategy consistent and documented?\n\n7. VERSIONING: Strategy and breaking change policy?\n\n8. RATE LIMITING: Headers and limits communicated?\n\n9. IDEMPOTENCY: POST operations handle duplicate requests?\n\n10. DOCUMENTATION GAPS: What's missing for developers?\n\nTOP 3 IMPROVEMENTS ranked by developer experience impact:"},
  {id:238,name:"DevOps Pipeline Architect",desc:"Design a complete CI/CD pipeline with quality gates and deployment strategy.",tags:["DevOps","CI/CD","deployment","GitOps"],text:"Application type: [MONOLITH / MICROSERVICES / SERVERLESS]\nStack: [LANGUAGE, FRAMEWORK]\nCloud: [AWS / GCP / Azure]\nTeam size: [Engineers]\nDeployment frequency target: [DAILY / WEEKLY / ON-DEMAND]\n\nCI/CD Pipeline design:\n\nSTAGE 1 — BUILD:\n   Trigger: [Push to branch / PR / Tag]\n   Steps: Lint → Unit tests → Build artifact\n   Quality gate: [Pass criteria]\n\nSTAGE 2 — TEST:\n   Integration tests → Security scan → Coverage check\n   Quality gate: [Pass criteria]\n\nSTAGE 3 — STAGING:\n   Deploy → Smoke tests → Performance baseline\n   Approval: [Auto / Manual]\n\nSTAGE 4 — PRODUCTION:\n   Deployment strategy: [Blue-green / Canary / Rolling]\n   Rollback trigger: [Error rate / Latency threshold]\n   Post-deploy validation:\n\nSECRETS MANAGEMENT:\nMONITORING INTEGRATION:\nESTIMATED PIPELINE TIME:"},
  {id:239,name:"Technical Debt Auditor",desc:"Systematically identify, quantify, and prioritize technical debt.",tags:["technical debt","refactoring","architecture"],text:"System/codebase: [DESCRIBE]\nAge: [How old is this code]\nTeam size: [Who maintains it]\nKey pain points: [What slows development down]\n\nTechnical debt audit:\n\n1. DEBT TAXONOMY:\n   - Code debt: [Naming, structure, duplication]\n   - Design debt: [Architecture decisions that now hurt]\n   - Test debt: [Missing coverage, brittle tests]\n   - Dependency debt: [Outdated libraries, security issues]\n   - Documentation debt: [What's undocumented]\n\n2. IMPACT SCORING per debt item:\n   Severity (1–5) × Frequency affected × Effort to fix\n\n3. PRIORITIZED DEBT BACKLOG:\n   Must fix now / Should fix this quarter / Can live with\n\n4. REFACTORING STRATEGY:\n   - Strangler fig approach\n   - Boy scout rule implementation\n   - Dedicated sprint allocation\n\n5. PREVENTION PLAN:\n   Coding standards / Review gates / Architecture fitness functions\n\n6. ESTIMATED COST OF INACTION: Velocity impact per quarter"},
];

const C = {
  bg: "#05050f", s1: "rgba(14,14,28,.92)", s2: "rgba(8,8,20,.85)",
  p: "#0ea5e9", p2: "#38bdf8", t: "#f0f8ff", t2: "#607090", t3: "#304060",
  bd: "rgba(14,165,233,.16)", g: "#10b981",
};

function useSEO() {
  const title = "AI Prompts for Engineers 2025 — Free Software Engineering AI Prompt Library | The Promptery";
  const desc = "Free AI prompts for software engineers and developers. Code review, system architecture, performance debugging, security audits, API design, algorithm optimization, and technical documentation prompts. Works with ChatGPT, Claude & Gemini.";
  const kw = "AI prompts for engineers, software engineering AI prompts, ChatGPT code review prompt, system architecture AI, code review AI, AI for developers, security audit prompt AI, algorithm optimization AI prompts, technical documentation AI, best engineering AI prompts 2025, ChatGPT for software engineers, AI debugging prompts";
  if (typeof document !== "undefined") {
    document.title = title;
    const setMeta = (name, content, prop = false) => {
      let el = document.querySelector(`meta[${prop ? "property" : "name"}="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(prop ? "property" : "name", name); document.head.appendChild(el); }
      el.content = content;
    };
    setMeta("description", desc);
    setMeta("keywords", kw);
    let can = document.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
    can.href = "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Engineering";
    setMeta("og:title", title, true);
    setMeta("og:description", desc, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);
    let ld = document.getElementById("ld-engineering");
    if (!ld) { ld = document.createElement("script"); ld.id = "ld-engineering"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "CollectionPage",
      "name": "AI Prompts for Engineers — The Promptery",
      "description": desc,
      "url": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Engineering",
      "keywords": kw,
      "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "The Promptery", "item": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628" },
        { "@type": "ListItem", "position": 2, "name": "Engineering AI Prompts", "item": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Engineering" }
      ]},
      "about": [
        { "@type": "Thing", "name": "Software Engineering AI Prompts" },
        { "@type": "Thing", "name": "Code Review AI" },
        { "@type": "Thing", "name": "System Architecture AI" }
      ],
      "mainEntity": { "@type": "FAQPage", "mainEntity": [
        { "@type": "Question", "name": "Can AI help with code review?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Structured AI prompts for code review analyze readability, performance, security vulnerabilities, and edge cases when given the code, language, framework, and intended behavior. The Promptery has a dedicated Code Review prompt template." }},
        { "@type": "Question", "name": "What engineering AI prompts are free?", "acceptedAnswer": { "@type": "Answer", "text": "The Promptery offers free AI prompts for code review, system architecture design, performance optimization, security auditing, algorithm analysis, API design, and technical documentation — all free to use." }},
        { "@type": "Question", "name": "Do these engineering prompts work with GitHub Copilot and ChatGPT?", "acceptedAnswer": { "@type": "Answer", "text": "These prompts are optimized for conversational AI models like ChatGPT, Claude, and Gemini. They work as chat-based prompts you paste into any AI interface." }}
      ]}
    });
  }
}

export default function Engineering() {
  useSEO();
  const [copied, setCopied] = useState(null);
  const [toast, setToast] = useState("");
  const [expanded, setExpanded] = useState({});

  const copy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(id); setToast("✓ Copied!");
      setTimeout(() => { setCopied(null); setToast(""); }, 1800);
    });
  };

  const download = (p) => {
    const blob = new Blob([`# ${p.name}\n\nCategory: Engineering\nDescription: ${p.desc}\nTags: ${p.tags.join(", ")}\n\n---\n\n${p.text}`], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `${p.name.replace(/\s+/g, "_")}.txt`; a.click();
  };

  const share = (p, platform) => {
    const text = encodeURIComponent(`⚙️ "${p.name}" — Free AI prompt for software engineers\n${p.desc}\n\n#SoftwareEngineering #AIPrompts #PromptEngineering`);
    const url = encodeURIComponent(window.location.href);
    const urls = { twitter: `https://twitter.com/intent/tweet?text=${text}`, linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${encodeURIComponent(p.name)}&summary=${text}`, reddit: `https://reddit.com/submit?url=${url}&title=${encodeURIComponent("Free AI Prompts for Software Engineers — The Promptery")}` };
    if (urls[platform]) window.open(urls[platform], "_blank", "width=600,height=400");
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.t, fontFamily: "-apple-system,BlinkMacSystemFont,'Inter','Segoe UI',sans-serif" }}>

      {toast && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "rgba(16,185,129,.95)", color: "#fff", padding: "8px 20px", borderRadius: 40, fontSize: ".78rem", fontWeight: 700, zIndex: 9999 }}>{toast}</div>}

      <nav style={{ background: "rgba(5,5,15,.97)", borderBottom: "1px solid rgba(14,165,233,.12)", padding: "0 20px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)" }}>
        <a href="/apps/69c19ad4c3eb4553bdb4a628" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".9rem" }}>🜛</div>
          <span style={{ color: "#f0f0ff", fontWeight: 800, fontSize: ".95rem" }}>The Promptery</span>
        </a>
        <div style={{ display: "flex", gap: 8 }}>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Legal" style={{ padding: "5px 12px", background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 8, color: "#fbbf24", fontSize: ".68rem", fontWeight: 700, textDecoration: "none" }}>Legal</a>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Medical" style={{ padding: "5px 12px", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 8, color: "#fca5a5", fontSize: ".68rem", fontWeight: 700, textDecoration: "none" }}>Medical</a>
        </div>
      </nav>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "0 16px 80px" }}>

        <header style={{ padding: "48px 0 36px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", background: "rgba(14,165,233,.1)", border: "1px solid rgba(14,165,233,.3)", borderRadius: 40, fontSize: ".7rem", color: "#38bdf8", fontWeight: 700, marginBottom: 18 }}>
            ⚙️ Engineering Prompt Library
          </div>
          <h1 style={{ fontSize: "clamp(1.8rem,5vw,2.8rem)", fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1, color: "#f0f8ff", marginBottom: 14 }}>
            AI Prompts for Engineers<br />
            <span style={{ background: "linear-gradient(135deg,#0ea5e9,#38bdf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>& Software Developers</span>
          </h1>
          <p style={{ color: C.t2, fontSize: ".95rem", lineHeight: 1.7, maxWidth: 580, margin: "0 auto 20px" }}>
            {ENGINEERING_PROMPTS.length} free AI prompts for code review, system design, security, algorithms, testing, and DevOps. Works with ChatGPT, Claude, and Gemini.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[["⚙️", `${ENGINEERING_PROMPTS.length} Engineering Prompts`], ["📋", "Free to Copy & Download"], ["🤖", "Works with Any AI Model"]].map(([icon, label]) => (
              <span key={label} style={{ padding: "6px 14px", background: "rgba(14,165,233,.08)", border: "1px solid rgba(14,165,233,.2)", borderRadius: 20, fontSize: ".72rem", color: "#38bdf8", fontWeight: 600 }}>{icon} {label}</span>
            ))}
          </div>
        </header>

        <section style={{ background: "rgba(14,14,28,.8)", border: "1px solid rgba(14,165,233,.1)", borderRadius: 16, padding: 20, marginBottom: 32 }}>
          <h2 style={{ fontSize: ".85rem", fontWeight: 700, color: C.t2, textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 14 }}>What These Prompts Cover</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
            {[["👁","Code Review","Correctness, security, performance, maintainability"],["🚀","Performance","Bottleneck diagnosis and systematic optimization"],["🏗","Architecture","Cloud infrastructure design and trade-offs"],["🛡","Security","STRIDE threat modeling and vulnerability analysis"],["🧮","Algorithms","Optimal solutions with complexity analysis"],["🧪","Testing","Comprehensive test strategy and coverage"],["🗄","Database","Schema design and query optimization"],["🔌","API Design","REST/GraphQL review and improvement"],["🔄","CI/CD","Pipeline design and deployment strategy"],["💳","Tech Debt","Audit, prioritize, and eliminate technical debt"]].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", background: "rgba(5,5,15,.6)", borderRadius: 10, border: "1px solid rgba(14,165,233,.07)" }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{icon}</span>
                <div><div style={{ fontSize: ".76rem", fontWeight: 700, color: C.t, marginBottom: 2 }}>{title}</div><div style={{ fontSize: ".68rem", color: C.t2 }}>{desc}</div></div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 16 }}>All {ENGINEERING_PROMPTS.length} Engineering AI Prompts — Free to Use</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ENGINEERING_PROMPTS.map(p => {
              const isExpanded = expanded[p.id];
              const isCopied = copied === p.id;
              return (
                <article key={p.id} style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 16, overflow: "hidden" }}>
                  <div style={{ height: 3, background: "linear-gradient(90deg,rgba(14,165,233,.4),rgba(56,189,248,.6))" }} />
                  <div style={{ padding: "15px 16px 14px" }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                      {p.tags.map(tag => (<span key={tag} style={{ fontSize: ".6rem", background: "rgba(14,165,233,.08)", border: "1px solid rgba(14,165,233,.15)", color: "#0284c7", padding: "1px 8px", borderRadius: 8 }}>#{tag}</span>))}
                    </div>
                    <h3 style={{ fontSize: ".95rem", fontWeight: 800, marginBottom: 5, color: C.t }}>{p.name}</h3>
                    <p style={{ fontSize: ".78rem", color: C.t2, lineHeight: 1.55, marginBottom: 12 }}>{p.desc}</p>
                    <div onClick={() => copy(p.text, p.id)} style={{ background: isCopied ? "rgba(16,185,129,.08)" : "rgba(5,5,15,.9)", border: `1px solid ${isCopied ? "rgba(16,185,129,.3)" : "rgba(14,165,233,.08)"}`, borderRadius: 10, padding: "12px 14px", fontFamily: "monospace", fontSize: ".71rem", lineHeight: 1.7, color: isCopied ? "#6ee7b7" : "#90c4d8", whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: isExpanded ? "none" : 120, overflow: isExpanded ? "visible" : "hidden", cursor: "pointer", transition: "all .2s", position: "relative" }}>
                      {isCopied ? "✓ Copied to clipboard!" : p.text}
                      {!isExpanded && p.text.length > 300 && !isCopied && (<div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 36, background: "linear-gradient(transparent,rgba(5,5,15,.95))", borderRadius: "0 0 10px 10px" }} />)}
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                      <button onClick={() => copy(p.text, p.id)} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(14,165,233,.1)", border: "1px solid rgba(14,165,233,.22)", borderRadius: 9, color: "#38bdf8", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>📋 Copy</button>
                      <button onClick={() => download(p)} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 9, color: "#6ee7b7", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>⬇ Download</button>
                      <button onClick={() => share(p, "twitter")} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(29,161,242,.08)", border: "1px solid rgba(29,161,242,.2)", borderRadius: 9, color: "#7dd3fc", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>𝕏 Share</button>
                      <button onClick={() => share(p, "reddit")} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(255,69,0,.08)", border: "1px solid rgba(255,69,0,.2)", borderRadius: 9, color: "#fb923c", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>Reddit</button>
                      {p.text.length > 300 && (<button onClick={() => setExpanded(e => ({ ...e, [p.id]: !e[p.id] }))} style={{ padding: "7px 12px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 9, color: "#7070a0", fontSize: ".68rem", cursor: "pointer", fontFamily: "inherit" }}>{isExpanded ? "↑ Less" : "↓ More"}</button>)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section style={{ marginTop: 48, padding: "32px 24px", background: "rgba(14,14,28,.6)", border: "1px solid rgba(14,165,233,.08)", borderRadius: 16 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 16 }}>How Engineers Get the Most from AI Prompts</h2>
          <div style={{ fontSize: ".82rem", color: C.t2, lineHeight: 1.8 }}>
            <p style={{ marginBottom: 12 }}>Software engineers who use AI tools effectively aren't just asking "fix this bug" — they're providing structured context: the language, framework, scale, constraints, and desired output format. These prompts are designed exactly that way. Each one gives the AI the technical context it needs to produce precise, production-aware output.</p>
            <p style={{ marginBottom: 12 }}>Whether you're doing a code review, designing a system, or auditing technical debt, the structure in each prompt ensures you get a thorough, organized response rather than generic advice. Copy any prompt, fill in the brackets, and paste into ChatGPT, Claude, or Gemini.</p>
            <p style={{ color: "#0ea5e9", fontSize: ".75rem" }}>💡 Pro tip: Use the "Stackable" prompts in The Promptery main vault to chain these engineering prompts together — e.g., Architecture → Security Threat Model → Test Strategy as a three-stage pipeline.</p>
          </div>
        </section>

        <section style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Legal" style={{ flex: 1, minWidth: 200, padding: "16px 18px", background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 14, textDecoration: "none" }}>
            <div style={{ fontSize: ".7rem", color: "#fbbf24", fontWeight: 700, marginBottom: 4 }}>⚖️ Also in The Promptery</div>
            <div style={{ fontSize: ".88rem", fontWeight: 800, color: "#fffaf0" }}>AI Prompts for Lawyers →</div>
            <div style={{ fontSize: ".72rem", color: "#c9a060", marginTop: 3 }}>Contract review, dispute strategy, IP protection</div>
          </a>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Medical" style={{ flex: 1, minWidth: 200, padding: "16px 18px", background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 14, textDecoration: "none" }}>
            <div style={{ fontSize: ".7rem", color: "#fca5a5", fontWeight: 700, marginBottom: 4 }}>❤️ Also in The Promptery</div>
            <div style={{ fontSize: ".88rem", fontWeight: 800, color: "#fff8f8" }}>AI Prompts for Doctors →</div>
            <div style={{ fontSize: ".72rem", color: "#a06060", marginTop: 3 }}>Clinical diagnosis, treatment protocols, patient communication</div>
          </a>
        </section>
      </main>

      <footer style={{ background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(14,165,233,.06)", padding: "24px 20px", textAlign: "center" }}>
        <a href="/apps/69c19ad4c3eb4553bdb4a628" style={{ color: "#6366f1", fontSize: ".78rem", fontWeight: 700, textDecoration: "none" }}>← Back to The Promptery — Full AI Prompt Library</a>
        <p style={{ color: "#3a3a5a", fontSize: ".65rem", marginTop: 8 }}>Free AI prompts for engineers · Software engineering prompts · Code review AI prompt · System design prompts · ChatGPT for developers</p>

        <p style={{ color: "#6060a0", fontSize: ".65rem", letterSpacing: ".08em", marginTop: 8 }}>A product of Elohen, Inc.</p>
      </footer>
    </div>
  );
}
