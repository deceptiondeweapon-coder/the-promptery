import { useState } from "react";

const LEGAL_PROMPTS = [
  {id:210,name:"Contract Red Flag Review",desc:"Identify risky clauses and negotiation leverage in any contract.",tags:["contract","negotiation","risk"],text:"Contract type: [CONTRACT TYPE]\nMy role: [PARTY A / PARTY B]\nContext: [BRIEF CONTEXT]\n\nContract text:\n[PASTE CONTRACT OR DESCRIBE KEY CLAUSES]\n\nReview for:\n\n🔴 HIGH RISK CLAUSES:\n- [Clause] → Risk: [Specific danger] → Negotiate: [Proposed alternative]\n\n🟡 WATCH LIST:\n- [Clause] → Concern: [Issue] → Clarify: [What to ask]\n\n🟢 FAVORABLE TERMS:\n- [What's already good]\n\nMISSING PROTECTIONS: What standard clauses are absent?\n\nNEGOTIATION LEVERAGE: Your top 3 negotiating points\n\nDEAL BREAKERS: What would make you walk away?\n\n⚠️ Educational analysis only. Not legal advice. Consult a licensed attorney before signing."},
  {id:211,name:"Employment Law Analyzer",desc:"Analyze employment situations for legal risk and rights.",tags:["employment","HR","rights"],text:"Situation: [DESCRIBE THE EMPLOYMENT SITUATION]\nJurisdiction: [STATE/COUNTRY]\nRole: [Employee / Employer / HR]\n\nAnalyze:\n\n1. APPLICABLE LAWS: Relevant statutes and regulations\n2. RIGHTS ANALYSIS: What rights apply here?\n3. EMPLOYER OBLIGATIONS: What must the employer do?\n4. EMPLOYEE RIGHTS: What protections exist?\n5. RISK ASSESSMENT: Likelihood of legal exposure (Low/Medium/High)\n6. DOCUMENTATION CHECKLIST: What to document and preserve\n7. TIMELINE REQUIREMENTS: Any filing deadlines?\n8. RECOMMENDED ACTIONS: Next steps in priority order\n\nKey question to ask a labor attorney:\n\n⚠️ Not legal advice. Employment law varies by jurisdiction. Consult a licensed employment attorney."},
  {id:212,name:"IP Protection Strategy",desc:"Protect intellectual property across patents, trademarks, and copyright.",tags:["IP","patent","trademark"],text:"What I'm protecting: [DESCRIBE YOUR IP]\nBusiness context: [INDUSTRY, STAGE, GEOGRAPHY]\nBudget for IP protection: [ROUGH RANGE]\n\nStrategy:\n\n1. IP CLASSIFICATION: What type(s) of IP is this?\n2. PROTECTION OPTIONS:\n   - Patent: Eligible? Type? Cost/timeline?\n   - Trademark: What to register? Classes?\n   - Copyright: Automatic + registration value?\n   - Trade Secret: What qualifies? How to protect?\n3. PRIORITY ORDER: What to protect first?\n4. IMMEDIATE FREE ACTIONS: What you can do right now at no cost\n5. COMPETITOR RISKS: How could others copy or challenge this?\n6. LICENSING OPPORTUNITIES: Can this IP generate revenue?\n\n⚠️ Consult a registered patent attorney or IP counsel for formal filing."},
  {id:213,name:"Privacy Compliance Audit",desc:"Audit data practices for GDPR, CCPA, and privacy law compliance.",tags:["GDPR","CCPA","privacy","compliance"],text:"Business type: [SaaS / App / E-commerce / Service]\nData collected: [LIST TYPES OF USER DATA]\nAudience geography: [US / EU / Global]\nCurrent policies: [Do you have privacy policy / ToS?]\n\nAudit:\n\n1. REGULATIONS THAT APPLY: Which laws govern you?\n2. CONSENT REQUIREMENTS: What consent is needed?\n3. DISCLOSURE OBLIGATIONS: What must be in your privacy policy?\n4. DATA SUBJECT RIGHTS: What rights do users have?\n5. DATA RETENTION: How long can you keep data?\n6. THIRD-PARTY DATA SHARING: What disclosures are required?\n7. BREACH NOTIFICATION: What's required if data is compromised?\n8. GAPS IDENTIFIED: What's missing from current practices?\n9. PRIORITY FIXES: Top 3 actions ranked by risk\n\n⚠️ Not legal advice. Consult a privacy attorney."},
  {id:214,name:"Business Formation Guide",desc:"Choose the right business structure with legal and tax implications.",tags:["LLC","corporation","formation","startup"],text:"Business description: [WHAT THE BUSINESS DOES]\nFounders: [Number and their roles]\nRevenue model: [How you make money]\nExternal investment plans: [VC / Angel / Bootstrapped]\nGeography: [Where operating]\n\nStructure analysis:\n\n1. OPTIONS COMPARED:\n   Sole Prop | LLC | S-Corp | C-Corp\n   Liability / Taxes / Complexity / Best For\n\n2. RECOMMENDATION: Best structure + reasoning\n3. FORMATION STEPS: Exact steps and filing requirements\n4. OPERATING AGREEMENT: Key provisions to include\n5. TAX ELECTIONS: Deadlines and elections to make\n6. EARLY MISTAKES TO AVOID: Most common formation errors\n\n⚠️ Consult a business attorney and CPA before forming your entity."},
  {id:215,name:"Legal Dispute Strategist",desc:"Map all resolution options and strategy for any legal dispute.",tags:["litigation","dispute","negotiation","mediation"],text:"Dispute description: [DESCRIBE THE SITUATION]\nMy position: [YOUR ROLE]\nAmount at stake: [ESTIMATED VALUE]\nJurisdiction: [STATE/COUNTRY]\n\nStrategy analysis:\n\n1. LEGAL CLAIMS: What causes of action exist?\n2. STRENGTH ASSESSMENT: Your position (Weak/Moderate/Strong)\n3. RESOLUTION OPTIONS:\n   a) Negotiation: Likely range, approach\n   b) Mediation: Appropriate? Pros/cons\n   c) Arbitration: Applicable? Binding?\n   d) Litigation: Cost, timeline, realistic outcome\n4. EVIDENCE TO GATHER: What to preserve immediately\n5. LEVERAGE ANALYSIS: What do you have vs. them?\n6. NEGOTIATION STRATEGY: Opening, BATNA, walk-away point\n\n⚠️ Not legal advice. Consult a licensed attorney."},
  {id:216,name:"NDA Analyzer",desc:"Review and strengthen any non-disclosure agreement.",tags:["NDA","confidentiality","contract"],text:"NDA type: [Mutual / One-way]\nMy role: [Disclosing / Receiving / Both]\nContext: [Why this NDA is being signed]\n\nPaste NDA text:\n[PASTE NDA HERE]\n\nAnalyze:\n\n1. DEFINITION OF CONFIDENTIAL INFORMATION: Too broad? Too narrow?\n2. EXCLUSIONS: Standard carve-outs present?\n3. OBLIGATIONS: What am I required to do?\n4. TERM: How long does it last? Reasonable?\n5. RETURN/DESTRUCTION: Required upon termination?\n6. REMEDIES: What happens on breach?\n7. RED FLAGS: Unusual or aggressive provisions\n8. MISSING CLAUSES: What should be added?\n9. RECOMMENDED CHANGES: Specific language to negotiate\n\n⚠️ Have a licensed attorney review before signing."},
  {id:217,name:"Terms of Service Drafter",desc:"Draft clear, enforceable terms of service for any product.",tags:["ToS","terms","SaaS","platform"],text:"Product/service: [DESCRIBE WHAT YOU OFFER]\nBusiness model: [How you charge / operate]\nUser base: [Who uses it — consumers, businesses, both]\nKey risks: [What could go wrong]\nJurisdiction: [Where you're based]\n\nDraft Terms of Service covering:\n\n1. ACCEPTANCE OF TERMS: How users agree\n2. PERMITTED USE: What users can and cannot do\n3. INTELLECTUAL PROPERTY: Who owns what\n4. USER CONTENT: Rights to content users create\n5. PAYMENT TERMS: If applicable\n6. DISCLAIMERS & LIABILITY LIMITS: Protection clauses\n7. TERMINATION: Grounds and process\n8. DISPUTE RESOLUTION: Arbitration / jurisdiction\n9. CHANGES TO TERMS: How you update them\n\n⚠️ Have a licensed attorney review before publishing."},
  {id:218,name:"Real Estate Contract Review",desc:"Review property purchase agreements for hidden risks.",tags:["real estate","property","contract"],text:"Transaction type: [Buy / Sell / Lease]\nProperty type: [Residential / Commercial]\nMy role: [Buyer / Seller / Landlord / Tenant]\nJurisdiction: [STATE]\n\nContract to review:\n[PASTE OR DESCRIBE KEY TERMS]\n\nReview for:\n\n1. PRICE & FINANCING CONTINGENCIES: Adequately protected?\n2. INSPECTION CONTINGENCIES: Scope and timelines\n3. TITLE ISSUES: Clear title? Encumbrances?\n4. CLOSING CONDITIONS: What must happen before closing\n5. DEFAULT PROVISIONS: What happens if either party defaults\n6. REPRESENTATIONS & WARRANTIES: What's being promised\n7. HIDDEN COSTS: What's not included in the price\n8. RED FLAGS: Unusual or one-sided clauses\n\n⚠️ Always use a licensed real estate attorney for property transactions."},
  {id:219,name:"Regulatory Compliance Mapper",desc:"Map applicable regulations for any business or product.",tags:["compliance","regulation","industry"],text:"Business/product: [DESCRIBE]\nIndustry: [SECTOR]\nGeography: [COUNTRIES/STATES OF OPERATION]\nActivities: [WHAT YOU DO — collect data, handle money, provide advice, etc.]\n\nCompliance map:\n\n1. FEDERAL REGULATIONS: Applicable US federal laws\n2. STATE REGULATIONS: Key state-level requirements\n3. INDUSTRY-SPECIFIC: Sector regulations (HIPAA, SOX, FINRA, etc.)\n4. INTERNATIONAL: If operating globally (GDPR, etc.)\n5. LICENSING REQUIREMENTS: What licenses or permits needed\n6. REPORTING OBLIGATIONS: Mandatory disclosures or filings\n7. PRIORITY COMPLIANCE ITEMS: What to tackle first\n8. COMPLIANCE CALENDAR: Key deadlines\n\n⚠️ Consult specialized legal counsel for your industry."},
];

const C = {
  bg: "#05050f", s1: "rgba(14,14,28,.92)", s2: "rgba(8,8,20,.85)",
  p: "#f59e0b", p2: "#fbbf24", t: "#fff8e7", t2: "#c9a87c", t3: "#8a6a50",
  bd: "rgba(245,158,11,.16)", g: "#10b981", r: "#ef4444",
};

function useSEO() {
  const title = "AI Prompts for Lawyers 2025 — Free Legal AI Prompt Library | The Promptery";
  const desc = "Free AI prompts for lawyers and legal professionals. Contract red flag review, employment law analysis, IP protection strategy, GDPR privacy audit, business formation, dispute strategy & more. Works with ChatGPT, Claude & Gemini. Not legal advice.";
  const kw = "AI prompts for lawyers, legal AI prompts, ChatGPT for lawyers, AI contract review prompt, legal prompt engineering, free legal prompts, GDPR AI prompts, employment law AI, IP protection prompts, AI for law firms, ChatGPT legal research, contract analysis AI, best legal AI prompts 2025";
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
    can.href = "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Legal";
    setMeta("og:title", title, true);
    setMeta("og:description", desc, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);
    let ld = document.getElementById("ld-legal");
    if (!ld) { ld = document.createElement("script"); ld.id = "ld-legal"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "CollectionPage",
      "name": "AI Prompts for Lawyers — The Promptery",
      "description": desc,
      "url": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Legal",
      "numberOfItems": LEGAL_PROMPTS.length,
      "keywords": kw,
      "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "The Promptery", "item": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628" },
        { "@type": "ListItem", "position": 2, "name": "Legal AI Prompts", "item": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Legal" }
      ]},
      "about": [
        { "@type": "Thing", "name": "Legal AI Prompts" },
        { "@type": "Thing", "name": "Contract Review AI" },
        { "@type": "Thing", "name": "GDPR Compliance AI" }
      ],
      "mainEntity": { "@type": "FAQPage", "mainEntity": [
        { "@type": "Question", "name": "Can AI help lawyers review contracts?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. AI prompts for contract review can identify red flag clauses, missing protections, and negotiation leverage when given the full contract text. The output should always be reviewed by a licensed attorney." }},
        { "@type": "Question", "name": "What legal AI prompts are free?", "acceptedAnswer": { "@type": "Answer", "text": "The Promptery offers free AI prompts for contract review, employment law analysis, IP protection strategy, GDPR privacy audit, business formation guidance, and dispute strategy — all free to copy and use." }},
        { "@type": "Question", "name": "Do these legal prompts work with ChatGPT and Claude?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. All legal AI prompts on The Promptery are model-agnostic and work with ChatGPT (GPT-4o), Claude 3, Gemini, and other large language models." }}
      ]}
    });
  }
}

export default function Legal() {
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
    const blob = new Blob([`# ${p.name}\n\nCategory: Legal\nDescription: ${p.desc}\nTags: ${p.tags.join(", ")}\n\n---\n\n${p.text}`], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `${p.name.replace(/\s+/g, "_")}.txt`; a.click();
  };

  const share = (p, platform) => {
    const text = encodeURIComponent(`⚖️ "${p.name}" — Free AI prompt for lawyers\n${p.desc}\n\n#AIPrompts #LegalAI #PromptEngineering`);
    const url = encodeURIComponent(window.location.href);
    const urls = { twitter: `https://twitter.com/intent/tweet?text=${text}`, linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${encodeURIComponent(p.name)}&summary=${text}`, reddit: `https://reddit.com/submit?url=${url}&title=${encodeURIComponent("Free AI Prompts for Lawyers — The Promptery")}` };
    if (urls[platform]) window.open(urls[platform], "_blank", "width=600,height=400");
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.t, fontFamily: "-apple-system,BlinkMacSystemFont,'Inter','Segoe UI',sans-serif" }}>

      {toast && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "rgba(16,185,129,.95)", color: "#fff", padding: "8px 20px", borderRadius: 40, fontSize: ".78rem", fontWeight: 700, zIndex: 9999, boxShadow: "0 4px 20px rgba(16,185,129,.3)" }}>{toast}</div>}

      {/* NAV */}
      <nav style={{ background: "rgba(5,5,15,.97)", borderBottom: "1px solid rgba(245,158,11,.12)", padding: "0 20px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)" }}>
        <a href="/apps/69c19ad4c3eb4553bdb4a628" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".9rem" }}>🜛</div>
          <span style={{ color: "#f0f0ff", fontWeight: 800, fontSize: ".95rem" }}>The Promptery</span>
        </a>
        <div style={{ display: "flex", gap: 8 }}>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Medical" style={{ padding: "5px 12px", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 8, color: "#fca5a5", fontSize: ".68rem", fontWeight: 700, textDecoration: "none" }}>Medical</a>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Engineering" style={{ padding: "5px 12px", background: "rgba(14,165,233,.1)", border: "1px solid rgba(14,165,233,.2)", borderRadius: 8, color: "#7dd3fc", fontSize: ".68rem", fontWeight: 700, textDecoration: "none" }}>Engineering</a>
        </div>
      </nav>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "0 16px 80px" }}>

        {/* HERO */}
        <header style={{ padding: "48px 0 36px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.3)", borderRadius: 40, fontSize: ".7rem", color: "#fbbf24", fontWeight: 700, marginBottom: 18 }}>
            ⚖️ Legal Prompt Library
          </div>
          <h1 style={{ fontSize: "clamp(1.8rem,5vw,2.8rem)", fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1, color: "#fff8e7", marginBottom: 14 }}>
            AI Prompts for Lawyers<br />
            <span style={{ background: "linear-gradient(135deg,#f59e0b,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>& Legal Professionals</span>
          </h1>
          <p style={{ color: C.t2, fontSize: ".95rem", lineHeight: 1.7, maxWidth: 580, margin: "0 auto 20px" }}>
            {LEGAL_PROMPTS.length} free, professionally crafted AI prompts for contract review, dispute strategy, IP protection, compliance, and more. Works with ChatGPT, Claude, and Gemini.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[["⚖️", `${LEGAL_PROMPTS.length} Legal Prompts`], ["📋", "Free to Copy & Download"], ["🤖", "Works with Any AI Model"]].map(([icon, label]) => (
              <span key={label} style={{ padding: "6px 14px", background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 20, fontSize: ".72rem", color: "#fbbf24", fontWeight: 600 }}>
                {icon} {label}
              </span>
            ))}
          </div>
        </header>

        {/* USE CASES */}
        <section style={{ background: "rgba(14,14,28,.8)", border: "1px solid rgba(245,158,11,.12)", borderRadius: 16, padding: 20, marginBottom: 32 }}>
          <h2 style={{ fontSize: ".85rem", fontWeight: 700, color: C.t2, textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 14 }}>What These Prompts Cover</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
            {[
              ["📄","Contract Review","Spot risky clauses before you sign"],
              ["⚖️","Dispute Strategy","Map litigation vs. settlement options"],
              ["🔐","IP Protection","Patents, trademarks, trade secrets"],
              ["🛡","Privacy & GDPR","CCPA, GDPR compliance audits"],
              ["🏢","Business Formation","LLC vs. C-Corp vs. S-Corp analysis"],
              ["🤝","NDA Analysis","Review and strengthen NDAs"],
              ["📋","Terms of Service","Draft enforceable ToS documents"],
              ["🏠","Real Estate","Property contract red flags"],
              ["👷","Employment Law","Rights, obligations, and risk"],
              ["📊","Regulatory Mapping","Industry compliance requirements"],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", background: "rgba(5,5,15,.6)", borderRadius: 10, border: "1px solid rgba(245,158,11,.07)" }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: ".76rem", fontWeight: 700, color: C.t, marginBottom: 2 }}>{title}</div>
                  <div style={{ fontSize: ".68rem", color: C.t2 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROMPTS */}
        <section>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 16, letterSpacing: "-.3px" }}>
            All {LEGAL_PROMPTS.length} Legal AI Prompts — Free to Use
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {LEGAL_PROMPTS.map(p => {
              const isExpanded = expanded[p.id];
              const isCopied = copied === p.id;
              return (
                <article key={p.id} style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 16, overflow: "hidden" }}>
                  <div style={{ height: 3, background: "linear-gradient(90deg,rgba(245,158,11,.4),rgba(251,191,36,.6))" }} />
                  <div style={{ padding: "15px 16px 14px" }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                      {p.tags.map(tag => (
                        <span key={tag} style={{ fontSize: ".6rem", background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.15)", color: "#f59e0b", padding: "1px 8px", borderRadius: 8 }}>#{tag}</span>
                      ))}
                    </div>
                    <h3 style={{ fontSize: ".95rem", fontWeight: 800, marginBottom: 5, color: C.t }}>{p.name}</h3>
                    <p style={{ fontSize: ".78rem", color: C.t2, lineHeight: 1.55, marginBottom: 12 }}>{p.desc}</p>

                    <div
                      onClick={() => copy(p.text, p.id)}
                      style={{ background: isCopied ? "rgba(16,185,129,.08)" : "rgba(5,5,15,.9)", border: `1px solid ${isCopied ? "rgba(16,185,129,.3)" : "rgba(245,158,11,.08)"}`, borderRadius: 10, padding: "12px 14px", fontFamily: "monospace", fontSize: ".71rem", lineHeight: 1.7, color: isCopied ? "#6ee7b7" : "#c8b88a", whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: isExpanded ? "none" : 120, overflow: isExpanded ? "visible" : "hidden", cursor: "pointer", transition: "all .2s", position: "relative" }}
                    >
                      {isCopied ? "✓ Copied to clipboard!" : p.text}
                      {!isExpanded && p.text.length > 300 && !isCopied && (
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 36, background: "linear-gradient(transparent,rgba(5,5,15,.95))", borderRadius: "0 0 10px 10px" }} />
                      )}
                    </div>

                    <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                      <button onClick={() => { copy(p.text, p.id); }} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(245,158,11,.12)", border: "1px solid rgba(245,158,11,.25)", borderRadius: 9, color: "#fbbf24", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>📋 Copy</button>
                      <button onClick={() => download(p)} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 9, color: "#6ee7b7", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>⬇ Download</button>
                      <button onClick={() => share(p, "twitter")} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(29,161,242,.08)", border: "1px solid rgba(29,161,242,.2)", borderRadius: 9, color: "#7dd3fc", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>𝕏 Share</button>
                      <button onClick={() => share(p, "linkedin")} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(10,102,194,.1)", border: "1px solid rgba(10,102,194,.25)", borderRadius: 9, color: "#93c5fd", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>in Share</button>
                      {p.text.length > 300 && (
                        <button onClick={() => setExpanded(e => ({ ...e, [p.id]: !e[p.id] }))} style={{ padding: "7px 12px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 9, color: "#7070a0", fontSize: ".68rem", cursor: "pointer", fontFamily: "inherit" }}>
                          {isExpanded ? "↑ Less" : "↓ More"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SEO CONTENT BLOCK */}
        <section style={{ marginTop: 48, padding: "32px 24px", background: "rgba(14,14,28,.6)", border: "1px solid rgba(245,158,11,.08)", borderRadius: 16 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 16 }}>How to Use AI Prompts for Legal Work</h2>
          <div style={{ fontSize: ".82rem", color: C.t2, lineHeight: 1.8 }}>
            <p style={{ marginBottom: 12 }}>AI tools like ChatGPT, Claude, and Gemini can significantly accelerate legal research, contract drafting, compliance review, and client communication — when given the right prompts. The prompts in this library are designed specifically for legal professionals who want to get precise, structured, legally-aware outputs from any AI model.</p>
            <p style={{ marginBottom: 12 }}>Each prompt uses a structured format that specifies the legal context, jurisdiction, party roles, and analysis framework. This gives the AI the information it needs to produce useful, organized output — rather than generic advice.</p>
            <p style={{ marginBottom: 0, color: "#f59e0b", fontSize: ".75rem", fontStyle: "italic" }}>⚠️ Important: All prompts on this page are for educational and research purposes only. They do not constitute legal advice. Always consult a licensed attorney for specific legal matters.</p>
          </div>
        </section>

        {/* RELATED LINKS */}
        <section style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Medical" style={{ flex: 1, minWidth: 200, padding: "16px 18px", background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 14, textDecoration: "none", display: "block" }}>
            <div style={{ fontSize: ".7rem", color: "#fca5a5", fontWeight: 700, marginBottom: 4 }}>❤️ Also in The Promptery</div>
            <div style={{ fontSize: ".88rem", fontWeight: 800, color: "#fff8f8" }}>AI Prompts for Doctors →</div>
            <div style={{ fontSize: ".72rem", color: "#a06060", marginTop: 3 }}>Clinical diagnosis, treatment protocols, patient communication</div>
          </a>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Engineering" style={{ flex: 1, minWidth: 200, padding: "16px 18px", background: "rgba(14,165,233,.08)", border: "1px solid rgba(14,165,233,.2)", borderRadius: 14, textDecoration: "none", display: "block" }}>
            <div style={{ fontSize: ".7rem", color: "#7dd3fc", fontWeight: 700, marginBottom: 4 }}>⚙️ Also in The Promptery</div>
            <div style={{ fontSize: ".88rem", fontWeight: 800, color: "#f0f8ff" }}>AI Prompts for Engineers →</div>
            <div style={{ fontSize: ".72rem", color: "#607090", marginTop: 3 }}>Code review, architecture, debugging, security</div>
          </a>
        </section>

      </main>

      {/* FOOTER */}
      <footer style={{ background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(245,158,11,.06)", padding: "24px 20px", textAlign: "center" }}>
        <a href="/apps/69c19ad4c3eb4553bdb4a628" style={{ color: "#6366f1", fontSize: ".78rem", fontWeight: 700, textDecoration: "none" }}>← Back to The Promptery — Full AI Prompt Library</a>
        <p style={{ color: "#3a3a5a", fontSize: ".65rem", marginTop: 8 }}>Free AI prompts for lawyers · Contract review prompts · Legal AI prompts ChatGPT · Claude legal prompts · GDPR compliance prompts</p>

        <p style={{ color: "#6060a0", fontSize: ".65rem", letterSpacing: ".08em", marginTop: 8 }}>A product of Elohen, Inc.</p>
      </footer>
    </div>
  );
}
