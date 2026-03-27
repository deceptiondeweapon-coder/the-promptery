import { useState } from "react";

const MEDICAL_PROMPTS = [
  {id:220,name:"Clinical Differential Diagnosis",desc:"Systematic differential diagnosis framework for any clinical presentation.",tags:["diagnosis","clinical","differential"],text:"Presentation: [SYMPTOMS, VITAL SIGNS, RELEVANT HISTORY]\nPatient: [Age, sex, relevant PMH, medications, allergies]\nSetting: [ED / Inpatient / Outpatient / ICU]\n\nDifferential Diagnosis:\n\n1. MOST LIKELY (>60% probability):\n   Diagnosis: [NAME]\n   Supporting evidence:\n   Against:\n   Next step:\n\n2. MUST NOT MISS (life-threatening):\n   Diagnosis: [NAME]\n   Why critical:\n   Rule-out test:\n\n3. LESS LIKELY BUT POSSIBLE:\n   [List 3–4 with brief rationale each]\n\nDIAGNOSTIC WORKUP:\n- Immediate labs:\n- Imaging:\n- Consults:\n\nRed flags requiring immediate escalation:\n\n⚠️ EDUCATIONAL ONLY. Not medical advice. Clinical decisions require qualified physicians with full patient assessment."},
  {id:221,name:"Treatment Protocol Builder",desc:"Build evidence-based treatment protocols for any condition.",tags:["treatment","protocol","evidence-based"],text:"Condition/Diagnosis: [DIAGNOSIS]\nPatient profile: [Age, weight, renal GFR, hepatic function, allergies]\nSeverity: [Mild/Moderate/Severe/Critical]\nSetting: [Inpatient/Outpatient]\n\nEvidence-based protocol:\n\n1. FIRST-LINE TREATMENT:\n   Drug/intervention:\n   Dose:\n   Duration:\n   Evidence level: (Grade A/B/C, guideline source)\n\n2. ALTERNATIVE if first-line fails:\n   [Second-line option with rationale]\n\n3. MONITORING:\n   - Labs: [Frequency and parameters]\n   - Clinical: [What to watch for]\n\n4. CONTRAINDICATIONS TO CHECK:\n\n5. DRUG INTERACTIONS: Key interactions\n\n6. PATIENT EDUCATION POINTS:\n\n7. FOLLOW-UP PLAN:\n\n⚠️ Educational reference only. All treatment decisions must be made by licensed clinicians with complete patient information."},
  {id:222,name:"Medical Evidence Appraiser",desc:"Critically appraise clinical studies using standard methodology.",tags:["research","evidence","critical appraisal"],text:"Study to appraise: [TITLE OR PASTE ABSTRACT]\nClinical question: [WHAT YOU'RE TRYING TO ANSWER]\n\nCritical appraisal:\n\n1. STUDY DESIGN: Type and evidence hierarchy level\n\n2. PICO:\n   Population:\n   Intervention:\n   Comparator:\n   Outcome:\n\n3. BIAS RISK:\n   - Selection bias:\n   - Performance bias:\n   - Detection bias:\n   - Attrition bias:\n\n4. STATISTICAL ANALYSIS:\n   - Effect size and clinical significance\n   - Confidence intervals\n   - P-value context\n   - NNT/NNH (if applicable)\n\n5. APPLICABILITY: Does this apply to your patient population?\n\n6. BOTTOM LINE: Clinical meaning of this study\n\n7. GRADE OF EVIDENCE: Strong / Moderate / Low / Very Low\n\n⚠️ Consult current clinical guidelines and qualified clinicians for treatment decisions."},
  {id:223,name:"Drug Interaction Analyzer",desc:"Systematic polypharmacy and drug interaction review.",tags:["pharmacology","drug interactions","safety"],text:"Medications to check:\n1. [Drug name] — dose — indication\n2. [Drug name] — dose — indication\n3. [Drug name] — dose — indication\n\nPatient: [Age, weight, renal GFR, hepatic function, relevant conditions]\n\nAnalysis:\n\n1. MAJOR INTERACTIONS (contraindicated or life-threatening):\n   [Drug A] + [Drug B]: Mechanism / Effect / Management\n\n2. MODERATE INTERACTIONS (monitor closely):\n   [Pair]: Effect / Monitoring parameters / Timing adjustments\n\n3. MINOR INTERACTIONS:\n\n4. MONITORING PLAN: Specific labs and frequency\n\n5. SAFER ALTERNATIVES: For any contraindicated combinations\n\n6. PATIENT COUNSELING POINTS:\n\n7. FOODS/OTC TO AVOID:\n\n⚠️ Always verify with Lexicomp, Micromedex, or a licensed pharmacist/physician."},
  {id:224,name:"Patient Communication Translator",desc:"Translate complex medical information into clear plain-language explanations.",tags:["patient education","communication","plain language"],text:"Medical information to explain:\n[PASTE DIAGNOSIS, TREATMENT PLAN, TEST RESULTS, OR PROCEDURE]\n\nPatient context: [Age, education level, primary concerns]\n\n1. WHAT THIS MEANS IN PLAIN ENGLISH:\n   (No jargon — explain as if to a curious 14-year-old)\n\n2. WHY THIS MATTERS:\n   What happens if untreated?\n\n3. WHAT WILL HAPPEN NEXT:\n   Step by step in plain terms\n\n4. WHAT THE PATIENT NEEDS TO DO:\n   Simple numbered action list\n\n5. WARNING SIGNS — SEEK CARE IF:\n   Specific symptoms requiring ER or urgent call\n\n6. QUESTIONS TO ASK YOUR DOCTOR:\n   3–5 empowering, specific questions\n\n7. RELIABLE RESOURCES:\n   Where to learn more (reputable sources only)"},
  {id:225,name:"Surgical Risk Stratification",desc:"Pre-operative risk assessment and optimization framework.",tags:["surgery","perioperative","risk"],text:"Proposed procedure: [SURGERY TYPE]\nPatient: [Age, BMI, functional status (METs)]\nComorbidities: [LIST ALL]\nCurrent medications: [INCLUDE ANTICOAGULANTS, ANTIPLATELETS]\nPrior anesthetic issues: [IF ANY]\n\nRisk stratification:\n\n1. CARDIAC RISK: RCRI score calculation + interpretation\n2. PULMONARY RISK: Factors and optimization\n3. RENAL RISK: AKI risk factors\n4. BLEEDING RISK: Medication management plan\n5. OVERALL RISK: Low / Intermediate / High\n\nPRE-OP OPTIMIZATION:\n- Labs needed:\n- Consults recommended:\n- Medication adjustments:\n- Patient preparation:\n\nINTRAOP CONSIDERATIONS:\nPOSTOP MONITORING:\n\n⚠️ Educational only. Perioperative decisions require anesthesiology and surgical expertise."},
  {id:226,name:"Radiology Report Interpreter",desc:"Structured interpretation of radiology reports for clinical context.",tags:["radiology","imaging","interpretation"],text:"Radiology report:\n[PASTE REPORT TEXT]\n\nClinical context: [WHY THIS IMAGING WAS ORDERED]\nPatient: [Age, sex, relevant history]\n\nInterpretation:\n\n1. KEY FINDINGS: What did the radiologist find?\n   - Primary finding:\n   - Incidental findings:\n   - Normal findings:\n\n2. CLINICAL SIGNIFICANCE: What does this mean for the patient?\n\n3. URGENT FLAGS: Anything requiring immediate action?\n\n4. DIFFERENTIAL FOR KEY FINDING: Most likely explanations\n\n5. RECOMMENDED NEXT STEPS:\n   - Additional imaging?\n   - Labs?\n   - Specialist referral?\n\n6. FOLLOW-UP RECOMMENDATIONS: As stated in report\n\n7. PATIENT EXPLANATION: How to explain this in plain language\n\n⚠️ Imaging interpretation requires a licensed radiologist. This is for educational context only."},
  {id:227,name:"Clinical Case Presentation",desc:"Structure a complete, professional clinical case presentation.",tags:["case presentation","clinical","teaching"],text:"Clinical scenario: [DESCRIBE THE PATIENT AND SITUATION]\n\nStructure a complete case presentation:\n\nCHIEF COMPLAINT:\nHISTORY OF PRESENT ILLNESS:\n- Onset, duration, character\n- Associated symptoms\n- Alleviating/aggravating factors\n- Pertinent positives and negatives\n\nPAST MEDICAL HISTORY:\nMEDICATIONS:\nALLERGIES:\nFAMILY HISTORY:\nSOCIAL HISTORY:\n\nREVIEW OF SYSTEMS:\n\nPHYSICAL EXAMINATION:\n- Vitals:\n- General:\n- System-by-system findings:\n\nASSESSMENT:\nPLAN:\n\nTEACHING POINTS: 3 key learning points from this case"},
  {id:228,name:"Medical Literature Search Strategy",desc:"Build a systematic literature search strategy for any clinical question.",tags:["research","literature review","PubMed"],text:"Clinical question: [WHAT YOU WANT TO KNOW]\nPurpose: [Systematic review / Clinical decision / Research / Education]\n\nSearch strategy:\n\n1. PICO FRAMEWORK:\n   P (Population):\n   I (Intervention):\n   C (Comparison):\n   O (Outcome):\n\n2. SEARCH TERMS:\n   MeSH terms:\n   Free text synonyms:\n   Boolean operators to use:\n\n3. DATABASE PRIORITY:\n   1. PubMed/MEDLINE\n   2. Cochrane Library\n   3. Embase\n   4. ClinicalTrials.gov\n\n4. FILTERS TO APPLY:\n   Study type / Date range / Language\n\n5. INCLUSION CRITERIA:\n6. EXCLUSION CRITERIA:\n7. QUALITY ASSESSMENT TOOL: Appropriate tool for study type\n\n8. EXPECTED YIELD: What type of evidence exists for this topic?"},
  {id:229,name:"Informed Consent Explainer",desc:"Create comprehensive, understandable informed consent explanations.",tags:["informed consent","patient communication","ethics"],text:"Procedure/Treatment: [WHAT IS BEING CONSENTED TO]\nPatient: [Age, health literacy level, primary language concerns]\n\nInformed consent explanation covering:\n\n1. WHAT WE ARE PROPOSING:\n   Plain-language description of the procedure/treatment\n\n2. WHY WE RECOMMEND THIS:\n   Medical rationale in accessible terms\n\n3. WHAT WILL HAPPEN:\n   Step-by-step process the patient will experience\n\n4. BENEFITS: Expected positive outcomes\n\n5. RISKS (in plain language):\n   - Common risks (>1%): [Frequency + what it means]\n   - Rare but serious: [What to watch for]\n\n6. ALTERNATIVES:\n   Other options including doing nothing\n\n7. QUESTIONS TO CHECK UNDERSTANDING:\n   'Teach-back' questions to confirm comprehension\n\n⚠️ Informed consent must be obtained by qualified healthcare providers in compliance with applicable law and institutional policy."},
  {id:230,name:"Clinical Quality Improvement",desc:"Design a QI project using established improvement methodology.",tags:["quality improvement","QI","PDSA","healthcare"],text:"Problem to address: [DESCRIBE THE QUALITY/SAFETY ISSUE]\nSetting: [Hospital unit, clinic, department]\nCurrent state: [Baseline data if available]\nGoal: [Target outcome]\n\nQI Project Design:\n\n1. AIM STATEMENT: Specific, measurable, achievable, relevant, time-bound\n\n2. ROOT CAUSE ANALYSIS:\n   Fishbone/Ishikawa categories:\n   - People:\n   - Process:\n   - Equipment:\n   - Environment:\n\n3. KEY DRIVER DIAGRAM:\n   Primary drivers → Secondary drivers → Interventions\n\n4. PDSA CYCLE 1:\n   Plan: [What change to test]\n   Do: [How to implement on small scale]\n   Study: [How to measure]\n   Act: [Decision criteria]\n\n5. METRICS:\n   Outcome measure:\n   Process measure:\n   Balancing measure:\n\n6. STAKEHOLDERS: Key people to engage"},
];

const C = {
  bg: "#05050f", s1: "rgba(14,14,28,.92)", s2: "rgba(8,8,20,.85)",
  p: "#ef4444", p2: "#f87171", t: "#fff8f8", t2: "#a06060", t3: "#5a3030",
  bd: "rgba(239,68,68,.16)", g: "#10b981",
};

function useSEO() {
  const title = "AI Prompts for Doctors 2025 — Free Medical AI Prompt Library | The Promptery";
  const desc = "Free AI prompts for doctors and medical professionals. Clinical differential diagnosis, treatment protocols, drug interaction analysis, patient communication, evidence appraisal & more. Works with ChatGPT, Claude & Gemini. Not medical advice.";
  const kw = "AI prompts for doctors, medical AI prompts, ChatGPT for doctors, clinical AI prompts, differential diagnosis AI, AI for physicians, patient communication AI prompts, drug interaction AI, treatment protocol prompts, best medical AI prompts 2025, AI for healthcare professionals, ChatGPT medical use cases";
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
    can.href = "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Medical";
    setMeta("og:title", title, true);
    setMeta("og:description", desc, true);
    setMeta("og:type", "website", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);
    let ld = document.getElementById("ld-medical");
    if (!ld) { ld = document.createElement("script"); ld.id = "ld-medical"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "CollectionPage",
      "name": "AI Prompts for Doctors — The Promptery",
      "description": desc,
      "url": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Medical",
      "keywords": kw,
      "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "The Promptery", "item": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628" },
        { "@type": "ListItem", "position": 2, "name": "Medical AI Prompts", "item": "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/Medical" }
      ]},
      "about": [
        { "@type": "Thing", "name": "Medical AI Prompts" },
        { "@type": "Thing", "name": "Clinical Decision Support" },
        { "@type": "Thing", "name": "AI for Healthcare" }
      ],
      "mainEntity": { "@type": "FAQPage", "mainEntity": [
        { "@type": "Question", "name": "Can AI help with differential diagnosis?", "acceptedAnswer": { "@type": "Answer", "text": "AI prompts can help clinicians brainstorm and prioritize a differential diagnosis by analyzing presenting symptoms, history, and findings. The output must always be reviewed by a licensed physician and does not constitute medical advice." }},
        { "@type": "Question", "name": "What medical AI prompts are available for free?", "acceptedAnswer": { "@type": "Answer", "text": "The Promptery offers free medical AI prompts for differential diagnosis, treatment protocol review, drug interaction analysis, patient communication drafting, clinical note writing, and evidence-based medicine appraisal." }},
        { "@type": "Question", "name": "Do these medical prompts work with ChatGPT?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. All medical AI prompts on The Promptery are model-agnostic and work with ChatGPT, Claude, Gemini, and other large language models." }}
      ]}
    });
  }
}

export default function Medical() {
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
    const blob = new Blob([`# ${p.name}\n\nCategory: Medical\nDescription: ${p.desc}\nTags: ${p.tags.join(", ")}\n\n---\n\n${p.text}`], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `${p.name.replace(/\s+/g, "_")}.txt`; a.click();
  };

  const share = (p, platform) => {
    const text = encodeURIComponent(`❤️ "${p.name}" — Free AI prompt for medical professionals\n${p.desc}\n\n#MedTwitter #AIinMedicine #PromptEngineering`);
    const url = encodeURIComponent(window.location.href);
    const urls = { twitter: `https://twitter.com/intent/tweet?text=${text}`, linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${encodeURIComponent(p.name)}&summary=${text}`, reddit: `https://reddit.com/submit?url=${url}&title=${encodeURIComponent("Free AI Prompts for Doctors — The Promptery")}` };
    if (urls[platform]) window.open(urls[platform], "_blank", "width=600,height=400");
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.t, fontFamily: "-apple-system,BlinkMacSystemFont,'Inter','Segoe UI',sans-serif" }}>

      {toast && <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "rgba(16,185,129,.95)", color: "#fff", padding: "8px 20px", borderRadius: 40, fontSize: ".78rem", fontWeight: 700, zIndex: 9999 }}>{toast}</div>}

      <nav style={{ background: "rgba(5,5,15,.97)", borderBottom: "1px solid rgba(239,68,68,.12)", padding: "0 20px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)" }}>
        <a href="/apps/69c19ad4c3eb4553bdb4a628" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".9rem" }}>🜛</div>
          <span style={{ color: "#f0f0ff", fontWeight: 800, fontSize: ".95rem" }}>The Promptery</span>
        </a>
        <div style={{ display: "flex", gap: 8 }}>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Legal" style={{ padding: "5px 12px", background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 8, color: "#fbbf24", fontSize: ".68rem", fontWeight: 700, textDecoration: "none" }}>Legal</a>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Engineering" style={{ padding: "5px 12px", background: "rgba(14,165,233,.1)", border: "1px solid rgba(14,165,233,.2)", borderRadius: 8, color: "#7dd3fc", fontSize: ".68rem", fontWeight: 700, textDecoration: "none" }}>Engineering</a>
        </div>
      </nav>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "0 16px 80px" }}>

        <header style={{ padding: "48px 0 36px", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.3)", borderRadius: 40, fontSize: ".7rem", color: "#f87171", fontWeight: 700, marginBottom: 18 }}>
            ❤️ Medical Prompt Library
          </div>
          <h1 style={{ fontSize: "clamp(1.8rem,5vw,2.8rem)", fontWeight: 900, letterSpacing: "-1.5px", lineHeight: 1.1, color: "#fff8f8", marginBottom: 14 }}>
            AI Prompts for Doctors<br />
            <span style={{ background: "linear-gradient(135deg,#ef4444,#f87171)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>& Medical Professionals</span>
          </h1>
          <p style={{ color: C.t2, fontSize: ".95rem", lineHeight: 1.7, maxWidth: 580, margin: "0 auto 20px" }}>
            {MEDICAL_PROMPTS.length} free AI prompts for clinical practice, medical education, research, and patient communication. Works with ChatGPT, Claude, and Gemini.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[["❤️", `${MEDICAL_PROMPTS.length} Medical Prompts`], ["📋", "Free to Copy & Download"], ["🤖", "Works with Any AI Model"]].map(([icon, label]) => (
              <span key={label} style={{ padding: "6px 14px", background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.2)", borderRadius: 20, fontSize: ".72rem", color: "#f87171", fontWeight: 600 }}>{icon} {label}</span>
            ))}
          </div>
        </header>

        <section style={{ background: "rgba(14,14,28,.8)", border: "1px solid rgba(239,68,68,.1)", borderRadius: 16, padding: 20, marginBottom: 32 }}>
          <h2 style={{ fontSize: ".85rem", fontWeight: 700, color: C.t2, textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 14 }}>What These Prompts Cover</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 10 }}>
            {[["🔍","Differential Diagnosis","Systematic clinical reasoning frameworks"],["💊","Treatment Protocols","Evidence-based management plans"],["📊","Evidence Appraisal","Critical review of clinical studies"],["⚕️","Drug Interactions","Polypharmacy safety analysis"],["🗣","Patient Communication","Plain-language explanations"],["🏥","Surgical Risk","Pre-operative risk stratification"],["🖼","Radiology Reports","Structured imaging interpretation"],["📋","Case Presentations","Complete clinical case structure"],["📚","Literature Search","Systematic PubMed search strategies"],["✅","Quality Improvement","PDSA-based QI project design"]].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", background: "rgba(5,5,15,.6)", borderRadius: 10, border: "1px solid rgba(239,68,68,.07)" }}>
                <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{icon}</span>
                <div><div style={{ fontSize: ".76rem", fontWeight: 700, color: C.t, marginBottom: 2 }}>{title}</div><div style={{ fontSize: ".68rem", color: C.t2 }}>{desc}</div></div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 16 }}>All {MEDICAL_PROMPTS.length} Medical AI Prompts — Free to Use</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {MEDICAL_PROMPTS.map(p => {
              const isExpanded = expanded[p.id];
              const isCopied = copied === p.id;
              return (
                <article key={p.id} style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 16, overflow: "hidden" }}>
                  <div style={{ height: 3, background: "linear-gradient(90deg,rgba(239,68,68,.4),rgba(248,113,113,.6))" }} />
                  <div style={{ padding: "15px 16px 14px" }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                      {p.tags.map(tag => (<span key={tag} style={{ fontSize: ".6rem", background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.15)", color: "#dc2626", padding: "1px 8px", borderRadius: 8 }}>#{tag}</span>))}
                    </div>
                    <h3 style={{ fontSize: ".95rem", fontWeight: 800, marginBottom: 5, color: C.t }}>{p.name}</h3>
                    <p style={{ fontSize: ".78rem", color: C.t2, lineHeight: 1.55, marginBottom: 12 }}>{p.desc}</p>
                    <div onClick={() => copy(p.text, p.id)} style={{ background: isCopied ? "rgba(16,185,129,.08)" : "rgba(5,5,15,.9)", border: `1px solid ${isCopied ? "rgba(16,185,129,.3)" : "rgba(239,68,68,.08)"}`, borderRadius: 10, padding: "12px 14px", fontFamily: "monospace", fontSize: ".71rem", lineHeight: 1.7, color: isCopied ? "#6ee7b7" : "#d4a0a0", whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: isExpanded ? "none" : 120, overflow: isExpanded ? "visible" : "hidden", cursor: "pointer", transition: "all .2s", position: "relative" }}>
                      {isCopied ? "✓ Copied to clipboard!" : p.text}
                      {!isExpanded && p.text.length > 300 && !isCopied && (<div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 36, background: "linear-gradient(transparent,rgba(5,5,15,.95))", borderRadius: "0 0 10px 10px" }} />)}
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                      <button onClick={() => copy(p.text, p.id)} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(239,68,68,.1)", border: "1px solid rgba(239,68,68,.22)", borderRadius: 9, color: "#f87171", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>📋 Copy</button>
                      <button onClick={() => download(p)} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 9, color: "#6ee7b7", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>⬇ Download</button>
                      <button onClick={() => share(p, "twitter")} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(29,161,242,.08)", border: "1px solid rgba(29,161,242,.2)", borderRadius: 9, color: "#7dd3fc", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>𝕏 Share</button>
                      <button onClick={() => share(p, "linkedin")} style={{ flex: 1, minWidth: 70, padding: "7px 8px", background: "rgba(10,102,194,.1)", border: "1px solid rgba(10,102,194,.25)", borderRadius: 9, color: "#93c5fd", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>in Share</button>
                      {p.text.length > 300 && (<button onClick={() => setExpanded(e => ({ ...e, [p.id]: !e[p.id] }))} style={{ padding: "7px 12px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 9, color: "#7070a0", fontSize: ".68rem", cursor: "pointer", fontFamily: "inherit" }}>{isExpanded ? "↑ Less" : "↓ More"}</button>)}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section style={{ marginTop: 48, padding: "32px 24px", background: "rgba(14,14,28,.6)", border: "1px solid rgba(239,68,68,.08)", borderRadius: 16 }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 16 }}>How to Use AI Prompts in Clinical Practice</h2>
          <div style={{ fontSize: ".82rem", color: C.t2, lineHeight: 1.8 }}>
            <p style={{ marginBottom: 12 }}>AI language models can augment clinical workflows — from literature review and case presentation structuring to patient education and quality improvement planning. The key is providing structured, context-rich prompts that give the model the clinical information it needs to produce organized, relevant output.</p>
            <p style={{ marginBottom: 12 }}>Each prompt in this library is designed with clinical specificity in mind: they ask for patient demographics, severity indicators, relevant comorbidities, and jurisdiction — the variables that determine appropriate clinical response.</p>
            <p style={{ color: "#ef4444", fontSize: ".75rem", fontStyle: "italic" }}>⚠️ Critical Disclaimer: All prompts are for educational and research purposes only. They do not constitute medical advice and must never replace clinical judgment. All patient care decisions must be made by licensed healthcare professionals with direct patient assessment.</p>
          </div>
        </section>

        <section style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Legal" style={{ flex: 1, minWidth: 200, padding: "16px 18px", background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 14, textDecoration: "none" }}>
            <div style={{ fontSize: ".7rem", color: "#fbbf24", fontWeight: 700, marginBottom: 4 }}>⚖️ Also in The Promptery</div>
            <div style={{ fontSize: ".88rem", fontWeight: 800, color: "#fffaf0" }}>AI Prompts for Lawyers →</div>
            <div style={{ fontSize: ".72rem", color: "#c9a060", marginTop: 3 }}>Contract review, dispute strategy, IP protection</div>
          </a>
          <a href="/apps/69c19ad4c3eb4553bdb4a628/Engineering" style={{ flex: 1, minWidth: 200, padding: "16px 18px", background: "rgba(14,165,233,.08)", border: "1px solid rgba(14,165,233,.2)", borderRadius: 14, textDecoration: "none" }}>
            <div style={{ fontSize: ".7rem", color: "#7dd3fc", fontWeight: 700, marginBottom: 4 }}>⚙️ Also in The Promptery</div>
            <div style={{ fontSize: ".88rem", fontWeight: 800, color: "#f0f8ff" }}>AI Prompts for Engineers →</div>
            <div style={{ fontSize: ".72rem", color: "#607090", marginTop: 3 }}>Code review, architecture, debugging, security</div>
          </a>
        </section>
      </main>

      <footer style={{ background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(239,68,68,.06)", padding: "24px 20px", textAlign: "center" }}>
        <a href="/apps/69c19ad4c3eb4553bdb4a628" style={{ color: "#6366f1", fontSize: ".78rem", fontWeight: 700, textDecoration: "none" }}>← Back to The Promptery — Full AI Prompt Library</a>
        <p style={{ color: "#3a3a5a", fontSize: ".65rem", marginTop: 8 }}>Free AI prompts for doctors · Medical AI prompts · ChatGPT for physicians · Clinical AI prompts · AI differential diagnosis</p>

        <p style={{ color: "#6060a0", fontSize: ".65rem", letterSpacing: ".08em", marginTop: 8 }}>A product of Elohen, Inc.</p>
      </footer>
    </div>
  );
}
