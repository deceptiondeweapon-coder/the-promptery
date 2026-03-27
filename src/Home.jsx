import { useState, useEffect, useRef, useCallback } from "react";
import { PromptVote } from "./api/entities";

// ─── SEO HEAD INJECTION ───────────────────────────────────────────────────────
const SEO = {
  title: "The Promptery — Best Free AI Prompt Library 2025 | 225+ Expert Prompts",
  description: "The best free AI prompt library in 2025. 225+ expert prompts for ChatGPT, Claude & Gemini — for lawyers, doctors, engineers, founders, Snapchat creators & more. Copy, use instantly, no account needed.",
  keywords: "best AI prompts 2025, free AI prompt library, ChatGPT prompts, Claude prompts, Gemini prompts, prompt engineering, prompts for lawyers, prompts for doctors, prompts for engineers, AI prompts for founders, Snapchat AI prompts, chain of thought prompting, few shot prompting, tree of thoughts, prompt templates free, best ChatGPT prompts, AI writing prompts, AI productivity prompts, prompt library, prompt engineering guide, stackable prompts, free prompt templates, AI prompts for students, AI prompts for marketing, AI prompts for HR",
  url: "https://untitled-app-bdb4a628.base44.app/apps/69c19ad4c3eb4553bdb4a628/",
  og_image: "https://app.base44.com/apps/69c19ad4c3eb4553bdb4a628/og.png",
};

function useSEO() {
  useEffect(() => {
    // Title
    document.title = SEO.title;
    // Meta description
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement("meta"); desc.name = "description"; document.head.appendChild(desc); }
    desc.content = SEO.description;
    // Keywords
    let kw = document.querySelector('meta[name="keywords"]');
    if (!kw) { kw = document.createElement("meta"); kw.name = "keywords"; document.head.appendChild(kw); }
    kw.content = SEO.keywords;
    // Canonical
    let can = document.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
    can.href = SEO.url;
    // OG tags
    const og = { "og:title": SEO.title, "og:description": SEO.description, "og:url": SEO.url, "og:type": "website", "og:image": SEO.og_image, "twitter:card": "summary_large_image", "twitter:title": SEO.title, "twitter:description": SEO.description };
    Object.entries(og).forEach(([prop, content]) => {
      let el = document.querySelector(`meta[property="${prop}"],meta[name="${prop}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(prop.startsWith("twitter") ? "name" : "property", prop); document.head.appendChild(el); }
      el.content = content;
    });
    // Sitemap link
    let sml = document.querySelector('link[rel="sitemap"]');
    if (!sml) { sml = document.createElement("link"); sml.rel = "sitemap"; sml.type = "application/xml"; sml.title = "Sitemap"; document.head.appendChild(sml); }
    sml.href = "https://untitled-app-bdb4a628.base44.app/sitemap.xml";
    // Robots
    let rob = document.querySelector('meta[name="robots"]');
    if (!rob) { rob = document.createElement("meta"); rob.name = "robots"; document.head.appendChild(rob); }
    rob.content = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
    // Google Search Console verification
    let gsc = document.querySelector('meta[name="google-site-verification"]');
    if (!gsc) { gsc = document.createElement("meta"); gsc.name = "google-site-verification"; document.head.appendChild(gsc); }
    gsc.content = "ovpd1trZANGejx_bRljHquYstlspwdM8atvj367dV00";
    // JSON-LD structured data
    let ld = document.getElementById("promptery-jsonld");
    if (!ld) { ld = document.createElement("script"); ld.id = "promptery-jsonld"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "The Promptery",
      "url": SEO.url,
      "description": SEO.description,
      "potentialAction": { "@type": "SearchAction", "target": { "@type": "EntryPoint", "urlTemplate": SEO.url + "?q={search_term_string}" }, "query-input": "required name=search_term_string" },
      "about": [
        { "@type": "Thing", "name": "Prompt Engineering" },
        { "@type": "Thing", "name": "ChatGPT Prompts" },
        { "@type": "Thing", "name": "Artificial Intelligence" },
        { "@type": "Thing", "name": "AI Prompts for Professionals" }
      ],
      "keywords": SEO.keywords
    });
    // FAQ schema for top prompts
    let faq = document.getElementById("promptery-faq-ld");
    if (!faq) { faq = document.createElement("script"); faq.id = "promptery-faq-ld"; faq.type = "application/ld+json"; document.head.appendChild(faq); }
    faq.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What is The Promptery?", "acceptedAnswer": { "@type": "Answer", "text": "The Promptery is the most complete free AI prompt library on the web, with 200+ professionally audited prompts for lawyers, doctors, engineers, founders, writers, and thinkers." }},
        { "@type": "Question", "name": "Are these AI prompts free to use?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. All prompts on The Promptery are 100% free to copy, download, and use with any AI model including ChatGPT, Claude, Gemini, and others." }},
        { "@type": "Question", "name": "What AI models do these prompts work with?", "acceptedAnswer": { "@type": "Answer", "text": "The prompts are model-agnostic and work with ChatGPT (GPT-4), Claude, Gemini, Llama, and any other large language model." }},
        { "@type": "Question", "name": "Do you have prompts for lawyers?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Promptery includes a dedicated Legal category with prompts for contract review, dispute strategy, IP protection, privacy compliance, and business formation." }},
        { "@type": "Question", "name": "Do you have prompts for doctors and medical professionals?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Medical category includes clinical differential diagnosis, treatment protocol, drug interaction analysis, patient communication, and evidence appraisal prompts." }},
        { "@type": "Question", "name": "What is chain-of-thought prompting?", "acceptedAnswer": { "@type": "Answer", "text": "Chain-of-thought prompting asks the AI to reason step by step before giving a final answer. It dramatically improves accuracy on logic, math, and analytical tasks. The Promptery includes ready-to-use Chain-of-Thought and Tree of Thoughts prompt templates." }},
        { "@type": "Question", "name": "Do you have Snapchat AI prompts?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Promptery has 25 Snapchat-specific prompts covering character creation, makeup tutorials (glam, SFX, editorial, bridal, everyday glow), and holiday content planning for Christmas, Halloween, New Year's Eve, Valentine's Day, and more." }},
        { "@type": "Question", "name": "What is prompt stacking?", "acceptedAnswer": { "@type": "Answer", "text": "Prompt stacking means chaining multiple prompts so each output becomes the input for the next stage. It produces compounding quality improvements ideal for research, analysis, and multi-step workflows. Prompts in The Promptery tagged Stackable are designed for this." }},
        { "@type": "Question", "name": "How many prompts does The Promptery have?", "acceptedAnswer": { "@type": "Answer", "text": "The Promptery has 225+ expert prompts across 20+ categories including Foundation, Legal, Medical, Engineering, Snapchat, Creative, Reasoning, Agentic, Learning, Deep Thinking, Optimization, App Builder, Psychology, and more — all free." }},
        { "@type": "Question", "name": "Do these prompts work with Claude and Gemini?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. All prompts in The Promptery are model-agnostic and work with ChatGPT (GPT-4o), Claude 3, Gemini, Llama, Mistral, and any other large language model." }}
      ]
    });
  }, []);
}

// ─── PROMPTS DATABASE ──────────────────────────────────────────────────────────
const PROMPTS = [
  // FOUNDATION
  {id:1,cat:"Foundation",tags:["reasoning","basics"],name:"Zero-Shot Prompting",desc:"Ask directly with no examples — let the model leverage its full training.",text:"[YOUR TASK HERE]\n\nProvide a clear, direct response without needing examples.",stackable:false},
  {id:2,cat:"Foundation",tags:["reasoning","chain"],name:"Chain-of-Thought",desc:"Reason step-by-step before answering for complex problems.",text:"Question: [YOUR QUESTION]\n\nLet's think step by step:\n1. First, identify what we know...\n2. Then, consider the key variables...\n3. Next, reason through implications...\n4. Finally, synthesize to a conclusion...\n\nFinal Answer:",stackable:true},
  {id:3,cat:"Foundation",tags:["examples","pattern"],name:"Few-Shot Prompting",desc:"3–5 examples establish a consistent pattern for the model to follow.",text:"Examples:\nEx 1: [INPUT] → [OUTPUT]\nEx 2: [INPUT] → [OUTPUT]\nEx 3: [INPUT] → [OUTPUT]\n\nNow: [YOUR INPUT] →",stackable:true},
  {id:4,cat:"Foundation",tags:["reasoning","consistency"],name:"Self-Consistency",desc:"Multiple reasoning paths — pick the most consistent answer.",text:"Solve [PROBLEM] using three independent approaches:\n\nApproach 1 (Analytical): Break into components...\nApproach 2 (Intuitive): What immediately feels right...\nApproach 3 (Systematic): Follow the rules step-by-step...\n\nMost consistent answer across all three:",stackable:true},
  {id:5,cat:"Foundation",tags:["reasoning","tree"],name:"Tree of Thoughts",desc:"Explore multiple branches, evaluate, and prune weak paths.",text:"Problem: [YOUR PROBLEM]\n\nBranch A: [Approach] → Pros/Cons → Score /10\nBranch B: [Approach] → Pros/Cons → Score /10\nBranch C: [Approach] → Pros/Cons → Score /10\n\nExpand best branch with 2 sub-branches:\nFinal recommendation:",stackable:true},
  {id:6,cat:"Foundation",tags:["reasoning","action"],name:"ReAct Framework",desc:"Interleave reasoning with actions for research-style problems.",text:"Goal: [YOUR GOAL]\n\nThought 1: What do I already know?\nAction 1: [Search/Calculate/Retrieve]\nObservation 1: [Result]\nThought 2: What does this tell me?\nAction 2: [Next step]\nObservation 2: [Result]\nFinal Answer:",stackable:true},
  {id:7,cat:"Foundation",tags:["iteration","improvement"],name:"Reflexion Loop",desc:"Generate, critique weaknesses, improve — repeat until solid.",text:"Attempt 1 — Initial response:\n[Write first draft]\n\nSelf-Reflection:\n- What's missing?\n- What's unclear?\n- What assumptions am I making?\n- Biggest weakness:\n\nAttempt 2 — Improved version:",stackable:true},
  {id:8,cat:"Foundation",tags:["abstraction","principles"],name:"Step-Back Prompting",desc:"Abstract to the general principle first, then apply to specific case.",text:"Specific question: [YOUR QUESTION]\n\nStep back — what general principle governs this?\nPrinciple: [Identify the underlying rule or concept]\n\nNow apply that principle to the specific case:\nAnswer:",stackable:true},
  {id:197,cat:"Foundation",tags:["reasoning","simple"],name:"Zero-Shot CoT",desc:"Trigger deep reasoning with a single phrase — no examples needed.",text:"[YOUR QUESTION]\n\nLet's think through this carefully, step by step, before giving a final answer.",stackable:true},
  // PERSONA
  {id:14,cat:"Persona",tags:["role","expert"],name:"Expert Role",desc:"Assign expert identity to unlock deep domain knowledge.",text:"You are a world-class [EXPERT ROLE] with 20+ years of experience in [DOMAIN].\n\nYou have deep expertise in: [SPECIFIC AREAS]\nYou've worked with: [RELEVANT CLIENTS/CONTEXTS]\n\nFrom your expert perspective, please: [YOUR QUESTION/TASK]",stackable:true},
  {id:17,cat:"Persona",tags:["critical","devil"],name:"Devil's Advocate",desc:"Argue the strongest case against your plan to find weaknesses.",text:"My plan/idea: [YOUR PLAN]\n\nPlay devil's advocate — give me the 5 strongest counterarguments:\n1. Faulty assumptions I'm making\n2. Missing context or data\n3. Unintended consequences\n4. Better alternatives I'm ignoring\n5. Most likely reason this fails\n\nDon't soften the critique.",stackable:true},
  {id:18,cat:"Persona",tags:["panel","diverse"],name:"Expert Panel",desc:"Diverse expert perspectives simultaneously on one question.",text:"Convene a panel of experts on [TOPIC]:\n\n🔬 Scientist: [Evidence-based view]\n💼 Business Strategist: [Commercial view]\n🎨 Creative Director: [Innovative angle]\n⚖️ Ethicist: [Moral implications]\n📊 Data Analyst: [What the numbers say]\n🌍 Sociologist: [Human/social impact]\n\nPanel consensus and key disagreements:",stackable:true},
  {id:25,cat:"Persona",tags:["future","wisdom"],name:"Future Self",desc:"Your wise future self who already solved this — consult them.",text:"I'm facing [CHALLENGE].\n\nSpeak as my future self, 10 years from now, who has navigated this successfully.\n\nWhat I wish I had known at this moment:\nThe most important decision I made:\nWhat I wasted time worrying about:\nThe first concrete step that changed everything:\nAdvice I'd give my current self right now:",stackable:false},
  // STRUCTURE
  {id:26,cat:"Structure",tags:["analysis","framework"],name:"SWOT Analysis",desc:"Strengths, Weaknesses, Opportunities, Threats — with strategic implications.",text:"SWOT Analysis of [SUBJECT]:\n\n💪 STRENGTHS (internal advantages):\n- \n- \n\n⚠️ WEAKNESSES (internal limitations):\n- \n- \n\n🚀 OPPORTUNITIES (external possibilities):\n- \n- \n\n⚡ THREATS (external risks):\n- \n- \n\nStrategic implications:\nTop 3 recommended actions:",stackable:true},
  {id:27,cat:"Structure",tags:["root cause","analysis"],name:"Root Cause Analysis",desc:"5 Whys to drill to fundamental causes, not symptoms.",text:"Problem: [PROBLEM STATEMENT]\n\nWhy did this happen? → [Answer 1]\nWhy did [Answer 1] happen? → [Answer 2]\nWhy did [Answer 2] happen? → [Answer 3]\nWhy did [Answer 3] happen? → [Answer 4]\nWhy did [Answer 4] happen? → Root Cause\n\nRoot cause confirmed: [STATE IT CLEARLY]\nSystemic fix: [What changes so this can't happen again?]",stackable:true},
  {id:29,cat:"Structure",tags:["decision","six hats"],name:"Six Thinking Hats",desc:"Six parallel perspectives for richer group decisions.",text:"Decision: [YOUR DECISION]\n\n⚪ White Hat (Facts only): What do we know for certain?\n🔴 Red Hat (Feelings/Intuition): Gut reaction?\n⚫ Black Hat (Caution/Risks): What could go wrong?\n🟡 Yellow Hat (Optimism/Benefits): What's the best case?\n🟢 Green Hat (Creativity/Alternatives): Other options?\n🔵 Blue Hat (Process/Summary): What's the wisest path?\n\nFinal decision:",stackable:true},
  {id:32,cat:"Structure",tags:["summary","executive"],name:"Executive Summary",desc:"Decision-ready summary format for leaders.",text:"📌 Bottom Line Up Front: [One sentence — what they need to know]\n\n🎯 Situation: [2–3 sentences of context]\n\n📊 Key Findings:\n1. [Most important]\n2. [Second most important]\n3. [Third most important]\n\n⚡ Recommended Action: [What to do and by when]\n\n⚠️ Top Risk: [If we do nothing or get it wrong]",stackable:true},
  // CREATIVE
  {id:36,cat:"Creative",tags:["brainstorm","ideation"],name:"Divergent Ideation",desc:"Generate maximum variety of ideas before evaluating any.",text:"Generate 20 wildly different ideas for [CHALLENGE]:\n\nRules:\n- No two ideas from the same category\n- At least 3 must be genuinely crazy\n- At least 3 must borrow from adjacent industries\n- At least 3 must flip a core assumption\n\nDump all 20 first, no filtering.\n\nThen: Top 3 most promising + why.",stackable:false},
  {id:37,cat:"Creative",tags:["innovation","scamper"],name:"SCAMPER Framework",desc:"Seven transformation lenses for any product or idea.",text:"Apply SCAMPER to [PRODUCT/IDEA]:\n\nS — Substitute: What can be replaced?\nC — Combine: What can be merged or blended?\nA — Adapt: What can be borrowed from elsewhere?\nM — Modify/Magnify: What can be changed or exaggerated?\nP — Put to other uses: New applications?\nE — Eliminate: What can be removed?\nR — Reverse/Rearrange: What if it worked backwards?\n\nTop 3 innovation opportunities:",stackable:true},
  {id:41,cat:"Creative",tags:["writing","story"],name:"Micro-Fiction",desc:"Complete story with arc in minimal words.",text:"Write a complete story in exactly [50/100/200] words:\n\nPremise: [YOUR PREMISE]\n\nRequirements:\n- Named protagonist with a clear want\n- A specific obstacle\n- A turning point\n- An ending that reframes the opening line\n- No filler words\n\nStart with action, not description.",stackable:false},
  // REASONING
  {id:47,cat:"Reasoning",tags:["argument","steel man"],name:"Steel-Manning",desc:"Build the absolute strongest version of the opposing argument.",text:"Topic: [POSITION YOU DISAGREE WITH]\n\nI'm going to steelman this position — argue it better than its proponents usually do:\n\n[Build the strongest possible case]\n[Address the best objections proactively]\n[Include evidence they'd cite]\n\nNow, with that framing in mind, here's my critique:\n[What still doesn't hold up even in the strongest version]",stackable:true},
  {id:49,cat:"Reasoning",tags:["bias","thinking"],name:"Cognitive Bias Audit",desc:"Identify which biases are distorting your thinking right now.",text:"Decision/belief to audit: [YOUR DECISION OR BELIEF]\n\nCheck for each bias:\n🔍 Confirmation bias: Am I only seeking supporting evidence?\n🔍 Sunk cost fallacy: Continuing because I've already invested?\n🔍 Availability heuristic: Overweighting vivid/recent examples?\n🔍 Dunning-Kruger: Overconfident in areas of low competence?\n🔍 Anchoring: Stuck on an early number or framing?\n🔍 Status quo bias: Preferring inaction because change feels risky?\n\nDebiased conclusion:",stackable:true},
  {id:51,cat:"Reasoning",tags:["inversion","failure"],name:"Inversion Thinking",desc:"What guarantees failure — then invert to find success factors.",text:"Goal: [YOUR GOAL]\n\nInversion: How do I guarantee failure?\nList 10+ reliable failure modes:\n1. \n2. \n3. ...\n\nInvert each failure mode:\n→ Critical success factor\n\nWeighted priority — the 3 most important things to get right:",stackable:true},
  {id:52,cat:"Reasoning",tags:["consequences","systems"],name:"Second-Order Effects",desc:"Think through consequences of consequences.",text:"Decision/Action: [YOUR DECISION]\n\n1st Order (Obvious, immediate effects):\n→ \n\n2nd Order (Because of 1st order effects):\n→ \n\n3rd Order (Because of 2nd order effects):\n→ \n\nWho benefits in non-obvious ways?\nWho is harmed in non-obvious ways?\nTime horizon: 1 month → 1 year → 10 years\n\nRevised decision:",stackable:true},
  // OPTIMIZATION
  {id:57,cat:"Optimization",tags:["constraints","clarity"],name:"Negative Constraints",desc:"Define exactly what the output must NOT contain.",text:"Task: [YOUR TASK]\n\nDo NOT include:\n❌ Vague language or hedging ('it depends', 'maybe', 'sort of')\n❌ Unnecessary caveats and disclaimers\n❌ Restating the question\n❌ Generic advice that applies to everyone\n❌ [SPECIFIC THING TO AVOID]\n\nDO include:\n✅ Specific, actionable guidance\n✅ Concrete examples\n✅ Clear recommendation\n\nNow complete the task.",stackable:true},
  {id:60,cat:"Optimization",tags:["context","injection"],name:"Context Injection",desc:"Provide maximum context for maximum relevance.",text:"About me: [YOUR ROLE/BACKGROUND]\nMy goal: [SPECIFIC OBJECTIVE]\nWhat I've already tried: [PRIOR WORK]\nWhat would make this useless: [WHAT TO AVOID]\nWhat perfect looks like: [IDEAL OUTCOME]\nConstraints I'm working within: [LIMITS]\nKey context you need: [ANYTHING ELSE RELEVANT]\n\nWith all of that in mind: [YOUR QUESTION]",stackable:true},
  {id:62,cat:"Optimization",tags:["brevity","editing"],name:"Brevity Protocol",desc:"Cut every non-essential word. Compress to maximum density.",text:"Content to compress:\n[PASTE YOUR CONTENT]\n\nApply in order:\nRound 1: Remove all throat-clearing and filler phrases\nRound 2: Replace 3-sentence explanations with 1 sentence\nRound 3: Replace verbose phrases with single precise words\nRound 4: Cut anything the reader already knows\n\nTarget: 50% of original word count.\nConstraint: Zero information loss.",stackable:false},
  // AGENTIC
  {id:66,cat:"Agentic",tags:["planning","goals"],name:"Goal Decomposition",desc:"Break any goal into concrete, executable tasks.",text:"Goal: [YOUR GOAL]\n\nSuccess looks like: [What must be true when done?]\n\nRequired outcomes: [What must be produced?]\n\nProcess breakdown:\n- Phase 1: [What major stage?]\n  - Task 1.1: [Specific action, owner, deadline]\n  - Task 1.2: [Specific action, owner, deadline]\n- Phase 2: [What major stage?]\n\nCritical path: [What order is non-negotiable?]\n\nFirst action in the next 24 hours:",stackable:true},
  {id:70,cat:"Agentic",tags:["retrospective","learning"],name:"Retrospective",desc:"Systematically extract lessons from completed work.",text:"Project/Sprint: [WHAT WAS DONE]\n\n✅ What went well (be specific):\n-\n-\n\n❌ What didn't work (be honest):\n-\n-\n\n💡 Key lessons learned:\n-\n-\n\n🔄 Concrete process changes for next time:\n1. [Action] — Owner: [Who] — By: [When]\n2. \n3. \n\nTop question to carry forward:",stackable:false},

  // ── APP BUILDER PROMPTS ──────────────────────────────────────────────────
  {id:201,cat:"App Builder",tags:["product","spec"],name:"Product Spec Writer",desc:"Turn a vague idea into a complete product specification.",text:"App idea: [DESCRIBE YOUR APP IDEA IN 1-2 SENTENCES]\n\nGenerate a complete product spec:\n\n1. PROBLEM STATEMENT: What exact pain does this solve?\n2. TARGET USER: Primary persona (demographics, behaviors, pain points)\n3. CORE FEATURES (MVP only):\n   - Feature 1: [What it does, why it matters]\n   - Feature 2:\n   - Feature 3:\n4. USER STORIES: 5 key 'As a [user], I want to [action] so that [outcome]'\n5. DATA MODEL: What entities/tables are needed?\n6. API REQUIREMENTS: What external services?\n7. SUCCESS METRICS: How do we know it's working?\n8. OUT OF SCOPE: What are we explicitly NOT building in v1?\n\nFlag: What's the riskiest assumption in this spec?",stackable:true},
  {id:202,cat:"App Builder",tags:["architecture","technical"],name:"System Architecture",desc:"Design scalable system architecture for any application.",text:"App to architect: [DESCRIBE THE APP]\nExpected scale: [Users/requests per day]\nBudget tier: [Startup/growth/enterprise]\n\nProvide complete architecture:\n\n1. ARCHITECTURE PATTERN: Monolith/microservices/serverless — and why\n2. TECH STACK RECOMMENDATION:\n   - Frontend: [Framework + reasoning]\n   - Backend: [Language/framework + reasoning]\n   - Database: [Type + specific tool + reasoning]\n   - Hosting: [Platform + reasoning]\n3. DATA FLOW DIAGRAM: How data moves through the system\n4. KEY DESIGN DECISIONS: Top 3 architectural choices and trade-offs\n5. SCALABILITY PLAN: How does this handle 10x growth?\n6. SECURITY CONSIDERATIONS: Auth, data protection, attack vectors\n7. ESTIMATED COSTS: Monthly at 1k/10k/100k users\n\n⚠️ Top 3 technical risks:",stackable:true},
  {id:203,cat:"App Builder",tags:["ux","design"],name:"UX Flow Designer",desc:"Map complete user experience flows with edge cases.",text:"Feature to design: [FEATURE NAME AND PURPOSE]\nUser type: [WHO IS USING THIS]\n\nDesign the complete UX flow:\n\n1. ENTRY POINTS: How does the user arrive at this feature?\n2. HAPPY PATH (step by step):\n   Step 1: [User sees] → [User does] → [System responds]\n   Step 2: ...\n3. ERROR STATES:\n   - If [fails]: Show [specific error message + recovery action]\n   - If [edge case]: Handle by [behavior]\n4. EMPTY STATES: What does the user see on first visit?\n5. LOADING STATES: What feedback during async operations?\n6. SUCCESS STATE: How do we confirm completion?\n7. ACCESSIBILITY: Key a11y considerations\n8. MOBILE vs DESKTOP: Key differences\n\nBiggest UX risk in this flow:",stackable:true},
  {id:204,cat:"App Builder",tags:["database","schema"],name:"Database Schema Design",desc:"Design normalized, scalable database schemas.",text:"App context: [DESCRIBE WHAT THE APP DOES]\nCore entities I can identify: [LIST WHAT YOU KNOW]\n\nDesign a complete database schema:\n\n1. ENTITIES & FIELDS:\n   Table: [Name]\n   - id (PK, uuid)\n   - [field]: [type] — [purpose]\n   - created_at, updated_at\n\n2. RELATIONSHIPS: Define all foreign keys and relationship types (1:1, 1:M, M:M)\n\n3. INDEXES: Which fields to index and why\n\n4. NORMALIZATION CHECK: Any redundancy to eliminate?\n\n5. SAMPLE QUERIES: The 5 most common queries this schema will serve\n\n6. SCALING CONSIDERATIONS: What breaks at 1M rows?\n\n7. MIGRATION STRATEGY: How to evolve this schema safely",stackable:true},
  {id:205,cat:"App Builder",tags:["api","backend"],name:"API Design Blueprint",desc:"Design RESTful or GraphQL APIs following best practices.",text:"API purpose: [WHAT THIS API DOES]\nConsumers: [Who calls this — mobile app, web, third parties?]\n\nDesign the complete API:\n\n1. BASE URL & VERSIONING: Strategy\n2. AUTHENTICATION: Method (JWT/OAuth/API key) + flow\n3. CORE ENDPOINTS:\n   [METHOD] /[resource] — [Purpose] — Request body — Response — Error codes\n\n4. RATE LIMITING: Limits by tier\n5. ERROR HANDLING: Standard error format + all possible error codes\n6. PAGINATION: Strategy for list endpoints\n7. FILTERING & SORTING: Query param conventions\n8. WEBHOOKS: Which events to expose (if applicable)\n9. DOCUMENTATION STRUCTURE: Key sections for developer docs\n\nTop 3 API design pitfalls to avoid here:",stackable:true},
  {id:206,cat:"App Builder",tags:["launch","go-to-market"],name:"App Launch Checklist",desc:"Complete pre-launch and launch checklist for any app.",text:"App: [NAME + BRIEF DESCRIPTION]\nTarget launch date: [DATE]\nPrimary distribution: [App Store / Web / Both]\n\nGenerate complete launch checklist:\n\nTECHNICAL:\n□ Performance testing (load, stress, spike)\n□ Security audit checklist\n□ Error monitoring (Sentry/equivalent)\n□ Analytics instrumentation\n□ Backup and recovery tested\n\nCONTENT & LEGAL:\n□ Privacy policy\n□ Terms of service\n□ App store listing copy\n□ Screenshots and preview video\n\nMARKETING:\n□ Landing page\n□ Launch email sequence\n□ PR outreach targets\n\nFOR EACH ITEM: Owner, deadline, done criteria.\n\nTop 3 launch killers to check first:",stackable:false},
  {id:207,cat:"App Builder",tags:["bugs","debugging"],name:"Debug Diagnosis",desc:"Systematically diagnose and fix software bugs.",text:"Bug description: [WHAT IS HAPPENING]\nExpected behavior: [WHAT SHOULD HAPPEN]\nEnvironment: [OS, browser, version, device]\nFrequency: [Always / sometimes / rarely]\nError message (if any): [PASTE ERROR]\nCode context (if any): [PASTE RELEVANT CODE]\n\nDiagnose this bug:\n\n1. HYPOTHESIS RANKING: Top 3 most likely causes (with confidence %)\n2. DIAGNOSTIC STEPS: How to confirm each hypothesis\n3. QUICK TEST: Simplest test to narrow it down\n4. LIKELY ROOT CAUSE: Most probable explanation\n5. FIX: Specific code change or configuration\n6. REGRESSION PREVENTION: How to prevent this class of bug\n7. RELATED RISKS: What else might be affected?",stackable:true},

  // ── LAWYER PROMPTS ──────────────────────────────────────────────────────
  {id:210,cat:"Legal",tags:["contract","review"],name:"Contract Red Flag Review",desc:"Identify risky clauses and negotiation leverage in any contract.",text:"Contract type: [CONTRACT TYPE]\nMy role: [PARTY A / PARTY B]\nContext: [BRIEF CONTEXT]\n\nContract text:\n[PASTE CONTRACT OR DESCRIBE KEY CLAUSES]\n\nReview for:\n\n🔴 HIGH RISK CLAUSES:\n- [Clause] → Risk: [Specific danger] → Negotiate: [Proposed alternative]\n\n🟡 WATCH LIST:\n- [Clause] → Concern: [Issue] → Clarify: [What to ask]\n\n🟢 FAVORABLE TERMS:\n- [What's already good]\n\nMISSING PROTECTIONS: What standard clauses are absent?\n\nNEGOTIATION LEVERAGE: Your top 3 negotiating points\n\nDEAL BREAKERS: What would make you walk away?\n\n⚠️ IMPORTANT: This is educational analysis only, not legal advice. Consult a licensed attorney before signing.",stackable:true},
  {id:211,cat:"Legal",tags:["employment","hr"],name:"Employment Law Analyzer",desc:"Analyze employment situations for legal risk and rights.",text:"Situation: [DESCRIBE THE EMPLOYMENT SITUATION]\nJurisdiction: [STATE/COUNTRY]\nRole: [Employee / Employer / HR]\n\nAnalyze:\n\n1. APPLICABLE LAWS: Relevant statutes and regulations\n2. RIGHTS ANALYSIS: What rights apply here?\n3. EMPLOYER OBLIGATIONS: What must the employer do?\n4. EMPLOYEE RIGHTS: What protections exist?\n5. RISK ASSESSMENT: Likelihood of legal exposure (Low/Medium/High)\n6. DOCUMENTATION CHECKLIST: What to document and preserve\n7. TIMELINE REQUIREMENTS: Any filing deadlines?\n8. RECOMMENDED ACTIONS: Next steps in priority order\n\nKey question to ask a labor attorney:\n\n⚠️ Not legal advice. Employment law varies significantly by jurisdiction. Consult a licensed employment attorney.",stackable:false},
  {id:212,cat:"Legal",tags:["ip","intellectual property"],name:"IP Protection Strategy",desc:"Protect intellectual property across patents, trademarks, and copyright.",text:"What I'm protecting: [DESCRIBE YOUR IP — product, name, content, code, design]\nBusiness context: [INDUSTRY, STAGE, GEOGRAPHY]\nBudget for IP protection: [ROUGH RANGE]\n\nStrategy:\n\n1. IP CLASSIFICATION: What type(s) of IP is this?\n2. PROTECTION OPTIONS:\n   - Patent: Eligible? Type? Cost/timeline?\n   - Trademark: What to register? Classes?\n   - Copyright: Automatic + registration value?\n   - Trade Secret: What qualifies? How to protect?\n3. PRIORITY ORDER: What to protect first?\n4. IMMEDIATE FREE ACTIONS: What you can do right now at no cost\n5. COMPETITOR RISKS: How could others copy or challenge this?\n6. LICENSING OPPORTUNITIES: Can this IP generate revenue?\n7. COST ESTIMATE: Rough range for recommended protections\n\n⚠️ Consult a registered patent attorney or IP counsel for formal filing.",stackable:false},
  {id:213,cat:"Legal",tags:["privacy","compliance"],name:"Privacy Compliance Audit",desc:"Audit data practices for GDPR, CCPA, and privacy law compliance.",text:"Business type: [SaaS / App / E-commerce / Service]\nData collected: [LIST TYPES OF USER DATA]\nAudience geography: [US / EU / Global]\nCurrent policies: [Do you have privacy policy / ToS?]\n\nAudit:\n\n1. REGULATIONS THAT APPLY: Which laws govern you?\n2. CONSENT REQUIREMENTS: What consent is needed before collecting data?\n3. DISCLOSURE OBLIGATIONS: What must be in your privacy policy?\n4. DATA SUBJECT RIGHTS: What rights do users have?\n5. DATA RETENTION: How long can you keep data?\n6. THIRD-PARTY DATA SHARING: What disclosures are required?\n7. BREACH NOTIFICATION: What's required if data is compromised?\n8. GAPS IDENTIFIED: What's missing from current practices?\n9. PRIORITY FIXES: Top 3 actions ranked by risk\n\n⚠️ Not legal advice. Privacy law is complex and jurisdiction-specific. Consult a privacy attorney.",stackable:true},
  {id:214,cat:"Legal",tags:["business","formation"],name:"Business Formation Guide",desc:"Choose the right business structure with legal and tax implications.",text:"Business description: [WHAT THE BUSINESS DOES]\nFounders: [Number and their roles]\nRevenue model: [How you make money]\nExternal investment plans: [VC / Angel / Bootstrapped]\nGeography: [Where operating]\n\nStructure analysis:\n\n1. OPTIONS COMPARED:\n   | Structure | Liability | Taxes | Complexity | Best For |\n   | Sole Prop | | | | |\n   | LLC | | | | |\n   | S-Corp | | | | |\n   | C-Corp | | | | |\n\n2. RECOMMENDATION: Best structure for your situation + reasoning\n3. FORMATION STEPS: Exact steps and filing requirements\n4. OPERATING AGREEMENT: Key provisions to include\n5. TAX ELECTIONS: Deadlines and elections to make\n6. EARLY MISTAKES TO AVOID: Most common formation errors\n7. WHEN TO REVISIT: Triggers for restructuring\n\n⚠️ Consult a business attorney and CPA before forming your entity.",stackable:false},
  {id:215,cat:"Legal",tags:["litigation","dispute"],name:"Legal Dispute Strategist",desc:"Map options and strategy for resolving legal disputes.",text:"Dispute description: [DESCRIBE THE SITUATION]\nMy position: [YOUR ROLE — plaintiff/defendant/party]\nAmount at stake: [ESTIMATED VALUE]\nJurisdiction: [STATE/COUNTRY]\nTimeline: [When did this start? Key deadlines?]\n\nStrategy analysis:\n\n1. LEGAL CLAIMS: What causes of action exist?\n2. STRENGTH ASSESSMENT: Your position (Weak/Moderate/Strong) + reasoning\n3. RESOLUTION OPTIONS:\n   a) Negotiation: Likely range, approach\n   b) Mediation: Is it appropriate? Pros/cons\n   c) Arbitration: Applicable? Binding?\n   d) Litigation: Cost estimate, timeline, realistic outcome\n4. EVIDENCE TO GATHER: What to preserve immediately\n5. LEVERAGE ANALYSIS: What do you have? What do they have?\n6. DEMAND LETTER APPROACH: Is one appropriate?\n7. NEGOTIATION STRATEGY: Opening position, BATNA, walk-away point\n\n⚠️ Not legal advice. Consult a licensed attorney for your specific situation.",stackable:true},

  // ── DOCTOR / MEDICAL PROMPTS ──────────────────────────────────────────────
  {id:220,cat:"Medical",tags:["differential","clinical"],name:"Clinical Differential",desc:"Systematic differential diagnosis for clinical presentations.",text:"Presentation: [SYMPTOMS, VITAL SIGNS, RELEVANT HISTORY]\nPatient context: [Age, sex, relevant PMH, medications, allergies]\nClinical setting: [ED / inpatient / outpatient / ICU]\n\nDifferential Diagnosis:\n\n1. MOST LIKELY (>60% probability):\n   Diagnosis: [NAME]\n   Supporting evidence: \n   Against: \n   Next step:\n\n2. MUST NOT MISS (life-threatening):\n   Diagnosis: [NAME]\n   Why it can't be ignored:\n   Rule-out test:\n\n3. LESS LIKELY BUT POSSIBLE:\n   [List 3–4 alternatives]\n\nDIAGNOSTIC WORKUP:\n- Immediate labs:\n- Imaging:\n- Consults:\n\nRed flags requiring escalation:\n\n⚠️ EDUCATIONAL ONLY. Not medical advice. Clinical decisions require qualified physicians and full patient assessment.",stackable:true},
  {id:221,cat:"Medical",tags:["treatment","protocol"],name:"Treatment Protocol Builder",desc:"Evidence-based treatment protocols for medical conditions.",text:"Condition/Diagnosis: [DIAGNOSIS]\nPatient profile: [Age, weight, renal function, hepatic function, allergies]\nDisease severity: [Mild/Moderate/Severe/Critical]\nSetting: [Inpatient/Outpatient]\n\nEvidence-based protocol:\n\n1. FIRST-LINE TREATMENT:\n   Drug/intervention: \n   Dose: \n   Duration: \n   Evidence level: (Grade A/B/C, guideline source)\n\n2. ALTERNATIVE if first-line fails:\n\n3. MONITORING:\n   - Labs: [Frequency and parameters]\n   - Clinical: [What to watch for]\n\n4. CONTRAINDICATIONS TO CHECK:\n\n5. DRUG INTERACTIONS: Key interactions to screen\n\n6. PATIENT EDUCATION POINTS:\n\n7. FOLLOW-UP PLAN:\n\n⚠️ For educational reference only. All treatment decisions must be made by licensed clinicians with complete patient information.",stackable:true},
  {id:222,cat:"Medical",tags:["research","evidence"],name:"Medical Evidence Reviewer",desc:"Critically appraise medical research and clinical studies.",text:"Study/Paper: [TITLE OR PASTE ABSTRACT]\nClinical question: [What are you trying to answer?]\n\nCritical appraisal:\n\n1. STUDY DESIGN: Type and hierarchy level\n2. PICO:\n   Population: \n   Intervention: \n   Comparator: \n   Outcome: \n\n3. BIAS RISK:\n   - Selection bias: \n   - Performance bias: \n   - Detection bias: \n   - Attrition bias: \n\n4. STATISTICAL ANALYSIS:\n   - Effect size and clinical significance\n   - Confidence intervals\n   - P-value context\n   - NNT/NNH (if applicable)\n\n5. APPLICABILITY: Does this apply to your patient population?\n6. BOTTOM LINE: What does this mean clinically?\n7. GRADE OF EVIDENCE: Strong / Moderate / Low / Very Low\n\n⚠️ Consult current clinical guidelines and qualified clinicians for treatment decisions.",stackable:true},
  {id:223,cat:"Medical",tags:["pharmacology","drug"],name:"Drug Interaction Analyzer",desc:"Systematic drug interaction analysis and safety review.",text:"Medications to check:\n1. [Drug name] — dose — indication\n2. [Drug name] — dose — indication\n3. [Drug name] — dose — indication\n\nPatient factors: [Age, weight, renal GFR, hepatic function, relevant conditions]\n\nAnalysis:\n\n1. MAJOR INTERACTIONS (contraindicated or life-threatening):\n   [Drug A] + [Drug B]: Mechanism, effect, management\n\n2. MODERATE INTERACTIONS (monitor closely):\n   [Pair]: Effect, monitoring parameters, timing adjustments\n\n3. MINOR INTERACTIONS:\n\n4. MONITORING PLAN: Specific labs and frequency\n\n5. SAFER ALTERNATIVES: For any contraindicated combinations\n\n6. PATIENT COUNSELING POINTS:\n\n7. FOODS/OTC TO AVOID:\n\n⚠️ Always verify with current drug interaction databases (Lexicomp, Micromedex) and a licensed pharmacist or physician.",stackable:false},
  {id:224,cat:"Medical",tags:["patient","communication"],name:"Patient Communication Translator",desc:"Translate complex medical information into plain language.",text:"Medical information to explain:\n[PASTE DIAGNOSIS, TREATMENT PLAN, TEST RESULTS, OR PROCEDURE]\n\nPatient context: [Age, education level, language, concerns]\n\nCreate patient-friendly explanation:\n\n1. WHAT THIS MEANS IN PLAIN ENGLISH:\n   (Avoid all jargon — explain as if to a 12-year-old)\n\n2. WHY THIS MATTERS:\n   What happens if untreated or unaddressed?\n\n3. WHAT WILL HAPPEN NEXT:\n   Step by step, in plain terms\n\n4. WHAT THE PATIENT NEEDS TO DO:\n   Simple, numbered action list\n\n5. WHAT TO WATCH FOR:\n   Symptoms requiring immediate contact or ER visit\n\n6. QUESTIONS THE PATIENT SHOULD ASK THEIR DOCTOR:\n   3–5 empowering questions\n\n7. RELIABLE RESOURCES:\n   Where to learn more (reputable sources)",stackable:false},

  // ── ENGINEER PROMPTS ──────────────────────────────────────────────────────
  {id:230,cat:"Engineering",tags:["code","review"],name:"Code Review Analyzer",desc:"Thorough code review covering correctness, performance, security, and maintainability.",text:"Language/Framework: [LANGUAGE + FRAMEWORK]\nContext: [What this code does]\nCode:\n```\n[PASTE CODE HERE]\n```\n\nReview across dimensions:\n\n1. CORRECTNESS:\n   - Logic errors:\n   - Edge cases not handled:\n   - Off-by-one errors:\n\n2. PERFORMANCE:\n   - O(n) complexity issues:\n   - Unnecessary iterations:\n   - Memory leaks:\n   - Query N+1 problems:\n\n3. SECURITY:\n   - Injection vulnerabilities:\n   - Authentication/authorization gaps:\n   - Sensitive data exposure:\n   - Input validation:\n\n4. MAINTAINABILITY:\n   - Naming clarity:\n   - Function/class responsibilities:\n   - Code duplication:\n   - Missing tests:\n\n5. PRIORITY FIXES: Top 3 changes ranked by impact\n6. IMPROVED VERSION: Rewrite the most critical section",stackable:true},
  {id:231,cat:"Engineering",tags:["performance","optimization"],name:"Performance Optimization",desc:"Diagnose and fix performance bottlenecks systematically.",text:"System description: [WHAT IT DOES]\nPerformance problem: [WHAT IS SLOW OR EXPENSIVE]\nScale: [Requests/sec, data volume, users]\nCurrent stack: [TECH STACK]\nMetrics available: [What you can measure]\n\nOptimization analysis:\n\n1. BOTTLENECK IDENTIFICATION:\n   Where is the slowdown? (Database / Network / CPU / Memory / I/O)\n\n2. QUICK WINS (implement in < 1 day):\n   - [Optimization] → Expected improvement: [X%]\n\n3. MEDIUM EFFORT (1–5 days):\n   - [Optimization] → Expected improvement: [X%]\n\n4. ARCHITECTURAL CHANGES (if needed):\n   - [Change] → Impact + effort\n\n5. CACHING STRATEGY: What to cache, TTL, invalidation\n6. DATABASE OPTIMIZATIONS: Indexes, query rewrites, connection pooling\n7. MONITORING: How to measure improvements\n8. LOAD TESTING: How to validate fixes at scale",stackable:true},
  {id:232,cat:"Engineering",tags:["infrastructure","devops"],name:"Infrastructure as Code",desc:"Design scalable, resilient cloud infrastructure.",text:"Application: [DESCRIBE THE APP]\nCloud provider: [AWS / GCP / Azure / Multi-cloud]\nScale requirements: [Traffic patterns, data volume, uptime SLA]\nTeam size: [Engineers who'll manage this]\nBudget: [Monthly infrastructure budget]\n\nInfrastructure design:\n\n1. COMPUTE: Service selection and sizing\n2. DATABASE: Choice, configuration, replication strategy\n3. NETWORKING: VPC design, subnets, security groups\n4. LOAD BALANCING & CDN: Configuration\n5. AUTO-SCALING: Triggers and bounds\n6. DISASTER RECOVERY: RTO/RPO targets and how to achieve them\n7. SECRETS MANAGEMENT: Strategy\n8. MONITORING STACK: Metrics, logs, traces, alerts\n9. CI/CD PIPELINE: Build → test → staging → production\n10. TERRAFORM/IaC STRUCTURE: Module organization\n\nEstimated monthly cost at target scale:\nTop 3 reliability risks:",stackable:true},
  {id:233,cat:"Engineering",tags:["security","threat model"],name:"Security Threat Modeler",desc:"STRIDE-based threat modeling for any system.",text:"System to model: [DESCRIBE THE SYSTEM]\nData handled: [Types of sensitive data]\nUsers/actors: [Who interacts with it]\nExternal integrations: [Third-party connections]\n\nSTRIDE Threat Model:\n\nS — Spoofing (Identity):\n   Threats: \n   Mitigations:\n\nT — Tampering (Data integrity):\n   Threats:\n   Mitigations:\n\nR — Repudiation (Non-denial):\n   Threats:\n   Mitigations:\n\nI — Information Disclosure:\n   Threats:\n   Mitigations:\n\nD — Denial of Service:\n   Threats:\n   Mitigations:\n\nE — Elevation of Privilege:\n   Threats:\n   Mitigations:\n\nTOP 5 RISKS by Likelihood × Impact:\nPENETRATION TESTING PRIORITY:",stackable:true},
  {id:234,cat:"Engineering",tags:["algorithm","problem solving"],name:"Algorithm Designer",desc:"Design optimal algorithms for computational problems.",text:"Problem statement: [DESCRIBE THE PROBLEM PRECISELY]\nInput: [What goes in — type, size, constraints]\nOutput: [What must come out]\nConstraints: [Time/space complexity requirements]\nEdge cases: [Known edge cases]\n\nAlgorithm design:\n\n1. PROBLEM CLASSIFICATION: What type of problem is this?\n2. BRUTE FORCE: Simple O(n²+) solution — baseline\n3. OPTIMIZED APPROACH: Better algorithm + reasoning\n4. OPTIMAL SOLUTION: Best known approach + complexity\n\n5. PSEUDOCODE:\n```\nfunction solve(input):\n  // Core logic\n```\n\n6. COMPLEXITY ANALYSIS:\n   Time: O( ) — explanation\n   Space: O( ) — explanation\n\n7. EDGE CASES HANDLED:\n8. TRADE-OFFS: Speed vs. space vs. simplicity\n9. ALTERNATIVE APPROACHES worth knowing:",stackable:true},
  {id:235,cat:"Engineering",tags:["testing","qa"],name:"Test Strategy Designer",desc:"Design comprehensive testing strategy for any system.",text:"System: [WHAT YOU'RE TESTING]\nTech stack: [LANGUAGE, FRAMEWORK, INFRASTRUCTURE]\nRisk areas: [Most critical/fragile parts]\nCurrent coverage: [What testing exists today]\n\nTesting strategy:\n\n1. TESTING PYRAMID:\n   - Unit tests: What to cover, tools, target coverage %\n   - Integration tests: Key integration points to test\n   - E2E tests: Critical user journeys only\n   - Performance tests: Load/stress scenarios\n\n2. CRITICAL PATH TESTS: The 10 tests that must never fail\n\n3. MOCK STRATEGY: What to mock vs. test with real dependencies\n\n4. TEST DATA MANAGEMENT: How to handle test data\n\n5. CI PIPELINE: What runs at each stage\n\n6. MUTATION TESTING: Is coverage meaningful?\n\n7. CHAOS ENGINEERING: Failure scenarios to simulate\n\n8. BUG CLASSIFICATION: Severity levels and SLAs for fixes",stackable:true},

  // ── DEEP THINKING PROMPTS ──────────────────────────────────────────────────
  {id:240,cat:"Deep Thinking",tags:["philosophy","epistemology"],name:"Epistemic Deep Dive",desc:"Rigorously examine what you actually know and how you know it.",text:"Belief to examine: [YOUR BELIEF OR CLAIM]\n\nEpistemic analysis:\n\n1. KNOWLEDGE TYPE: Is this empirical, analytical, or normative?\n2. EVIDENCE BASE: What evidence supports this?\n   - How strong is the evidence? (Anecdote / Correlation / Causation / Meta-analysis)\n   - How much of it have you actually examined?\n3. ALTERNATIVE EXPLANATIONS: What else could explain the same evidence?\n4. FALSIFIABILITY: What would prove you wrong?\n5. EXPERT CONSENSUS: What do domain experts say?\n6. KNOWN UNKNOWNS: What would you need to know to be more confident?\n7. UNKNOWN UNKNOWNS: What might you not know to ask about?\n8. CONFIDENCE CALIBRATION: On a scale of 0–100%, how confident should you actually be?\n\nRevised, epistemically honest statement of the belief:",stackable:true},
  {id:241,cat:"Deep Thinking",tags:["ethics","moral"],name:"Ethical Framework Analysis",desc:"Examine decisions through multiple ethical frameworks.",text:"Decision or situation: [DESCRIBE]\n\nAnalysis through major ethical frameworks:\n\n🔵 CONSEQUENTIALISM (Outcomes): \n   Who is affected and how? What maximizes well-being?\n\n🟡 DEONTOLOGY (Duties/Rules):\n   What duties apply? Would this rule generalize?\n\n🟢 VIRTUE ETHICS (Character):\n   What would a person of excellent character do here?\n\n🔴 CARE ETHICS (Relationships):\n   What do care and responsibility for relationships require?\n\n⚪ CONTRACTARIANISM (Fair agreement):\n   What would rational parties agree to behind a veil of ignorance?\n\nWhere frameworks AGREE: → Strong ethical signal\nWhere frameworks CONFLICT: → Genuine moral tension\n\nMost defensible action:\nWho bears the cost and is that fair?",stackable:true},
  {id:242,cat:"Deep Thinking",tags:["mental models","thinking"],name:"Mental Model Stack",desc:"Apply 5 powerful mental models simultaneously to a situation.",text:"Situation: [DESCRIBE YOUR SITUATION]\n\nApply each mental model:\n\n1. INVERSION: How do I guarantee failure here?\n   → Inverted insight:\n\n2. SECOND-ORDER THINKING: What are the consequences of consequences?\n   → Non-obvious implication:\n\n3. CIRCLE OF COMPETENCE: Am I in or outside my circle?\n   → What I'm overconfident about:\n\n4. THE MAP IS NOT THE TERRITORY: Where is my model of reality wrong?\n   → Gap between my model and reality:\n\n5. OCCAM'S RAZOR: What's the simplest explanation that fits the facts?\n   → Simplest answer:\n\nIntegrated insight (what all 5 together reveal):\nRecommended action:",stackable:true},
  {id:243,cat:"Deep Thinking",tags:["systems","complexity"],name:"Complex Systems Analyzer",desc:"Map emergence, feedback loops, and leverage in complex systems.",text:"System to analyze: [DESCRIBE THE SYSTEM]\n\nSystems analysis:\n\n1. AGENTS: Who/what are the actors? What are their rules?\n2. INTERACTIONS: How do agents interact? Network structure?\n3. FEEDBACK LOOPS:\n   - Reinforcing (amplifying) loops:\n   - Balancing (stabilizing) loops:\n4. DELAYS: Where are the time lags? What do they cause?\n5. EMERGENCE: What properties appear at the system level that don't exist in components?\n6. LEVERAGE POINTS (Meadows hierarchy):\n   - Paradigm level: [Highest impact]\n   - Goal level:\n   - Feedback level:\n   - Rules level:\n   - Parameters: [Lowest impact]\n7. UNINTENDED CONSEQUENCES: Most likely policy resistance?\n8. INTERVENTIONS: What small change would have large effects?\n\nParadox: More control often creates more unpredictability. Where is this happening here?",stackable:true},
  {id:244,cat:"Deep Thinking",tags:["dialectical","synthesis"],name:"Dialectical Synthesis",desc:"Thesis, antithesis, synthesis — resolve genuine contradictions.",text:"Tension to resolve: [TWO OPPOSING IDEAS OR POSITIONS]\n\nDIALECTICAL PROCESS:\n\nTHESIS: [Position A — state it as strongly as possible]\nCore insight that makes it compelling:\nWhat it gets right:\n\nANTITHESIS: [Position B — strongest opposition]\nCore insight that makes it compelling:\nWhat A gets wrong:\n\nTENSION: What can't be simultaneously true?\nWhat's the fundamental incompatibility?\n\nSYNTHESIS: Higher-order view that transcends the opposition\n- What must be preserved from both\n- What must be abandoned from both\n- The new understanding that emerges\n\nPractical implication of this synthesis:",stackable:true},
  {id:245,cat:"Deep Thinking",tags:["socratic","questioning"],name:"Socratic Cascade",desc:"Progressively deepen understanding through questions.",text:"Topic or claim to examine: [YOUR TOPIC]\n\nSOCRATIC EXAMINATION:\n\nLevel 1 — Clarification:\n'What exactly do you mean by [key term]?'\n'Can you give a concrete example?'\n\nLevel 2 — Assumptions:\n'What are you assuming here?'\n'Is that assumption necessarily true?'\n\nLevel 3 — Evidence:\n'What evidence supports this?'\n'What would change your mind?'\n\nLevel 4 — Implications:\n'If this is true, what follows?'\n'What are the consequences of this belief?'\n\nLevel 5 — Meta-questioning:\n'Why does this question matter?'\n'What are we really trying to understand?'\n\nDeepest insight reached:\nMost important unanswered question:",stackable:true},

  // ── LEARNING PROMPTS ──────────────────────────────────────────────────────
  {id:250,cat:"Learning",tags:["explain","beginner"],name:"Feynman Explainer",desc:"Explain any concept as simply as possible — then build complexity.",text:"Concept to learn: [CONCEPT OR TOPIC]\nMy current level: [Complete beginner / Some background / Intermediate]\nWhy I'm learning this: [PURPOSE]\n\nTeach me using the Feynman technique:\n\n1. CORE IDEA IN ONE SENTENCE: (No jargon allowed)\n\n2. CONCRETE ANALOGY: Explain using something I already understand\n\n3. SIMPLE EXAMPLE: Walk me through the most basic real case\n\n4. WHERE PEOPLE GET CONFUSED: The most common misconception\n\n5. BUILD COMPLEXITY: Now explain the nuance my simple model misses\n\n6. THE INTERESTING PART: What's genuinely fascinating or counterintuitive?\n\n7. CHECK YOUR UNDERSTANDING: 3 questions to test if I got it\n\n8. NEXT STEPS: What to learn next, in order",stackable:true},
  {id:251,cat:"Learning",tags:["spaced repetition","memory"],name:"Spaced Repetition Pack",desc:"Generate optimized flashcard sets for deep retention.",text:"Topic to master: [TOPIC]\nLearning goal: [What you need to be able to DO with this knowledge]\nTime available: [Hours per week]\n\nGenerate a complete spaced repetition learning pack:\n\n1. CORE CONCEPT CARDS (20):\n   Q: [Question]\n   A: [Concise answer]\n   Tag: [Subtopic]\n\n2. APPLICATION CARDS (10):\n   Q: [How would you use X in situation Y?]\n   A: [Process + example]\n\n3. DISTINCTION CARDS (5):\n   Q: [What's the difference between X and Y?]\n   A: [Key distinction with example]\n\n4. LEARNING SCHEDULE:\n   Day 1: New cards\n   Day 3: First review\n   Day 7: Second review\n   Day 21: Third review\n\n5. MASTERY CRITERIA: How to know you truly know this",stackable:false},
  {id:252,cat:"Learning",tags:["skill","deliberate practice"],name:"Deliberate Practice Designer",desc:"Design a deliberate practice program for any skill.",text:"Skill to develop: [SKILL]\nCurrent level: [Self-assessment 1–10]\nTarget level: [What 'mastered' looks like]\nTime budget: [Hours/week available]\nDeadline: [If any]\n\nDeliberate practice program:\n\n1. SKILL DECOMPOSITION: Break the skill into sub-skills\n   - Foundation sub-skills (must master first):\n   - Performance sub-skills (the actual skill):\n   - Refinement sub-skills (expert level):\n\n2. WEAKEST LINK: Which sub-skill is your current bottleneck?\n\n3. PRACTICE DRILLS:\n   For each sub-skill: [Specific drill] — [Duration] — [How to know it worked]\n\n4. FEEDBACK MECHANISMS: How will you know if you're improving?\n\n5. SCHEDULE: Week-by-week plan\n\n6. PLATEAU BUSTERS: What to do when progress stalls\n\n7. MILESTONES: Checkpoints at 30/60/90 days",stackable:true},
  {id:253,cat:"Learning",tags:["mental model","framework"],name:"Knowledge Framework Builder",desc:"Build a mental model framework for any domain.",text:"Domain to understand: [FIELD OR SUBJECT]\nWhy I need to understand it: [PURPOSE]\n\nBuild me a mental framework:\n\n1. FIRST PRINCIPLES: The 3–5 fundamental truths this domain rests on\n\n2. KEY VARIABLES: What factors matter most, and how do they interact?\n\n3. CORE FRAMEWORKS/MODELS: The most useful models experts use\n   - [Framework name]: When to use it + brief explanation\n\n4. PATTERNS: What repeating patterns do experts recognize?\n\n5. EXCEPTIONS: Where do the standard rules break down?\n\n6. EXPERT INTUITION: What do experts notice that beginners miss?\n\n7. THE 20% THAT GIVES 80%: What's the highest-leverage knowledge?\n\n8. CONNECTING THIS TO OTHER DOMAINS: What analogies help?",stackable:true},
  {id:254,cat:"Learning",tags:["critique","feedback"],name:"Learning From Failure",desc:"Extract maximum learning from any mistake or failure.",text:"Mistake or failure to analyze: [DESCRIBE WHAT HAPPENED]\nContext: [Situation, stakes, what you were trying to do]\nMy initial reaction: [How I felt/responded]\n\nLearning extraction:\n\n1. WHAT ACTUALLY HAPPENED: Objective facts only, no interpretation\n\n2. ROOT CAUSE: The real reason this happened (not symptoms)\n\n3. WHAT I KNEW vs. WHAT I ASSUMED: Where did I fill gaps with wrong assumptions?\n\n4. SKILLS GAP: What capability would have prevented this?\n\n5. SYSTEM/PROCESS GAP: What process would have caught this?\n\n6. WHAT I'D DO DIFFERENTLY: Specific behavioral changes\n\n7. GENERALIZABLE LESSON: Principle that applies beyond this situation\n\n8. WHO ELSE TO LEARN FROM: Others who've solved this problem well\n\n9. GROWTH FRAMING: How does this failure contribute to mastery?",stackable:false},

  // ── STACKABLE PROMPTS ──────────────────────────────────────────────────────
  {id:260,cat:"Stackable",tags:["chain","sequence"],name:"Context → Analysis → Action",desc:"Three-stage chain: prime context, deep analysis, concrete action.",text:"STAGE 1 — CONTEXT PRIMING:\nWho I am: [ROLE]\nSituation: [CONTEXT]\nGoal: [OUTCOME NEEDED]\n\n---SEND THIS FIRST, THEN CONTINUE---\n\nSTAGE 2 — ANALYSIS:\nNow that you have context, analyze:\n[YOUR ANALYTICAL QUESTION]\nDo not yet make recommendations.\n\n---SEND SECOND, THEN CONTINUE---\n\nSTAGE 3 — ACTION:\nBased on your analysis, give me:\n- Top 3 recommended actions\n- For each: specific steps, owner, timeline\n- Most important thing to do in the next 24 hours",stackable:true},
  {id:261,cat:"Stackable",tags:["research","chain"],name:"Research Chain",desc:"Breadth scan → deep dive → synthesis pipeline.",text:"PROMPT 1 — BREADTH SCAN:\nGive me a landscape overview of [TOPIC]:\n- Key players/concepts\n- Main schools of thought\n- Most important developments (last 5 years)\n- Open questions in the field\n\n---RUN, THEN USE OUTPUT IN PROMPT 2---\n\nPROMPT 2 — DEEP DIVE:\nFrom the overview you gave, drill into [SPECIFIC AREA YOU IDENTIFIED]:\n- What's the current state of knowledge?\n- What's contested or uncertain?\n- Most important papers/sources to know\n\n---RUN, THEN USE OUTPUT IN PROMPT 3---\n\nPROMPT 3 — SYNTHESIS:\nBased on both responses, give me:\n- The 3 most important insights\n- What this means for [YOUR APPLICATION]\n- What I still don't know that I should find out",stackable:true},
  {id:262,cat:"Stackable",tags:["writing","editing"],name:"Write → Critique → Rewrite",desc:"First draft, then ruthless critique, then final version.",text:"PROMPT 1 — DRAFT:\nWrite a [TYPE OF CONTENT] about [TOPIC] for [AUDIENCE].\nTone: [TONE]. Length: [LENGTH].\n\n---COPY OUTPUT, THEN SEND PROMPT 2---\n\nPROMPT 2 — CRITIQUE:\nHere is a draft:\n[PASTE PREVIOUS OUTPUT]\n\nGive me a ruthless critique:\n- Weakest sentence (quote it)\n- Most generic claim (quote it)\n- What's missing that the reader needs\n- Where did I lose the reader?\n- What's the single best line?\n\n---USE CRITIQUE FOR PROMPT 3---\n\nPROMPT 3 — FINAL REWRITE:\nRewrite the draft incorporating this critique:\n[PASTE CRITIQUE]\n\nKeep the best parts. Fix everything else. No fluff.",stackable:true},
  {id:263,cat:"Stackable",tags:["decision","chain"],name:"Decision Deep Dive Chain",desc:"Frame → analyze → decide pipeline for important choices.",text:"PROMPT 1 — FRAME THE DECISION:\nDecision: [YOUR DECISION]\n\n- What exactly is the decision I'm making?\n- When does it need to be made?\n- What are ALL the options (including doing nothing)?\n- What would make each option the right choice?\n\n---THEN PROMPT 2---\n\nPROMPT 2 — ANALYZE OPTIONS:\nFor each option identified:\n- Best case scenario\n- Worst case scenario\n- Most likely scenario\n- What information would change this analysis?\n- Key assumption I'm making\n\n---THEN PROMPT 3---\n\nPROMPT 3 — DECIDE:\nGiven the framing and analysis, recommend:\n- Best choice and strongest argument for it\n- What I'm giving up (honest trade-off)\n- One thing to watch for that would mean I was wrong\n- First action to take after deciding",stackable:true},

  // INDUSTRY PROMPTS
  {id:76,cat:"Industry",tags:["healthcare","clinical"],name:"Healthcare Protocol",desc:"Clinical reasoning framework for medical decisions.",text:"Presentation: [SYMPTOMS AND CONTEXT]\n\nDifferential:\n1. [Most likely diagnosis]: Evidence for + Rule-out test\n2. [Second most likely]: Evidence for + Rule-out test\n3. [Must not miss]: Why critical + How to exclude\n\nWorkup: Labs / Imaging / Consults\n\nTreatment approach:\n\n⚠️ Educational only. Not medical advice.",stackable:true},
  {id:80,cat:"Industry",tags:["startup","validation"],name:"Startup Validator",desc:"Stress-test your startup idea before investing time or money.",text:"Startup idea: [DESCRIBE]\n\n1. PROBLEM: Is it real, painful, and frequent enough to pay for?\n2. SOLUTION: Meaningfully better than the current alternative?\n3. MARKET: Size estimate (TAM → SAM → SOM)\n4. UNIT ECONOMICS: Revenue per customer vs. cost to acquire\n5. MOAT: What's the defensible advantage?\n6. TEAM: What's the unfair advantage?\n7. WHY NOW: What makes this the right time?\n8. RISKIEST ASSUMPTION: What single assumption, if wrong, kills this?\n\nKill criteria: Walk away if [specific conditions]\nGreen light criteria: Proceed if [specific signals]",stackable:true},
  {id:78,cat:"Industry",tags:["product","roadmap"],name:"Product Roadmap",desc:"Strategic roadmap with clear prioritization and rationale.",text:"Product vision: [WHERE ARE WE GOING?]\n\nNOW (next 3 months):\n  Feature: [NAME] — Pain solved: [PAIN] — Success metric: [METRIC]\n\nNEXT (3–6 months):\n  Feature: [NAME] — Unlocked by: [DEPENDENCY]\n\nLATER (6–12 months):\n  Feature: [NAME] — Depends on: [CONDITION]\n\nNOT DOING:\n  [Item] — Reason: [WHY NOT NOW]\n\nPrioritization framework used: [RICE / ICE / MoSCoW]\nTop dependency to resolve first:",stackable:true},

  // META PROMPTS
  {id:91,cat:"Meta",tags:["prompt engineering","meta"],name:"Prompt Engineer",desc:"Write prompts that generate better prompts.",text:"I need a prompt that will: [DESCRIBE THE OUTPUT YOU WANT]\nTarget model: [GPT-4 / Claude / Gemini]\nOutput format: [FORMAT]\nMust constraints: [WHAT IT MUST DO]\nMust-not constraints: [WHAT IT MUST NOT DO]\n\nGenerate 3 versions:\n\n1. CONCISE (<50 words): For simple/fast use\n2. STANDARD (100–150 words): General purpose\n3. DETAILED (200+ words): Maximum quality\n\nFor the DETAILED version, explain:\n- Why each element is included\n- What to change for different use cases",stackable:true},
  {id:93,cat:"Meta",tags:["context","priming"],name:"Context Priming",desc:"Load all relevant context before asking the core question.",text:"PRIME 1 — Domain context:\n[FIELD/DOMAIN]. Key terms mean: [DEFINITIONS].\n\nPRIME 2 — Situation:\n[CONTEXT]. Key constraints: [LIMITS].\n\nPRIME 3 — Prior work:\n[WHAT HAS ALREADY BEEN DONE/DECIDED].\n\nPRIME 4 — Ideal output:\nFormat: [STRUCTURE]. Tone: [TONE]. Length: [LENGTH].\n\nPRIME 5 — Anti-patterns:\nDo NOT: [WHAT TO AVOID].\n\nWith all context loaded:\n[YOUR CORE QUESTION]",stackable:true},

  // PSYCHOLOGY
  {id:102,cat:"Psychology",tags:["reframing","mindset"],name:"Cognitive Reframing",desc:"Shift a limiting interpretation to an empowering one.",text:"Limiting belief or interpretation: [YOUR CURRENT FRAME]\n\n1. IDENTIFY THE DISTORTION TYPE:\n   (Catastrophizing / All-or-nothing / Mind reading / Fortune telling / etc.)\n\n2. QUESTION IT:\n   'Is this the only interpretation of these facts?'\n   'What evidence contradicts this view?'\n   'Would I apply this standard to a friend?'\n\n3. GENERATE ALTERNATIVES:\n   Reframe using the same facts, different interpretation:\n\n4. TEST THE NEW FRAME:\n   'If I genuinely believed this, how would I think/feel/act differently?'\n\n5. BEHAVIORAL EXPERIMENT:\n   One small action to test whether the new frame is valid",stackable:false},
  {id:105,cat:"Psychology",tags:["habits","behavior"],name:"Habit Design",desc:"Design lasting behavioral change using behavioral science.",text:"Behavior to establish: [TARGET HABIT]\nContext: [When/where this needs to happen]\n\nHabit design:\n\nCUE (trigger): [Specific when/where/after what]\nROUTINE (behavior): [The smallest possible version]\nREWARD (reinforcement): [Immediate positive consequence]\n\nIMPLEMENTATION INTENTION:\n'When [SPECIFIC CUE], I will [EXACT BEHAVIOR] in [SPECIFIC LOCATION].'\n\nHABIT STACKING:\n'After I [EXISTING HABIT], I will [NEW HABIT].'\n\nFRICTION ANALYSIS:\n- Obstacles to starting:\n- How to reduce each:\n\nFAILURE PLAN:\n'When I miss a day, I will [SPECIFIC RECOVERY PLAN].'\nRule: Never miss twice.",stackable:true},

  // ADVANCED
  {id:114,cat:"Advanced",tags:["leverage","systems"],name:"Leverage Points",desc:"Find small interventions that produce disproportionately large change.",text:"System to change: [DESCRIBE THE SYSTEM]\n\nMeadows leverage point hierarchy (most to least powerful):\n\n🔝 PARADIGM (change the goal of the system itself):\n   What belief drives the current system?\n   What belief change would transform it?\n\n⬆️ GOALS (change what the system optimizes for):\n   What is the system currently optimizing?\n   What should it optimize instead?\n\n↕️ FEEDBACK LOOPS (change information flow):\n   Where is feedback delayed or missing?\n\n↕️ RULES (change constraints and incentives):\n   Which rules could be changed?\n\n⬇️ PARAMETERS (numbers and sizes — least leverage):\n   Common mistake: Focusing only here.\n\nHighest-leverage intervention for this specific system:\nSmallest action that accesses that leverage point:",stackable:true},
  {id:120,cat:"Advanced",tags:["vision","backcast"],name:"Omega Point Synthesis",desc:"Project to ultimate conclusion, work backwards to today.",text:"Topic/Domain: [TOPIC]\n\nProject 50 years forward:\nVision: [What does success look like at the farthest horizon?]\n\nWork backwards:\n25yr: What must be true for the 50yr vision?\n10yr: What must be true for the 25yr?\n5yr: What must be true for the 10yr?\n1yr: What must be true for the 5yr?\n6mo: First major milestone\n1mo: What to build/test now\nToday: What to decide or do in the next 24 hours\n\nCritical path:\nWhat single decision made today has the highest long-term leverage?",stackable:true},
  {id:400,cat:"Marketing",tags:["social media","content calendar"],name:"Social Media Content Calendar",desc:"Plan a month of social media content across platforms with hooks, formats, and goals.",text:"Brand: [NAME]\nIndustry: [SECTOR]\nAudience: [WHO FOLLOWS YOU]\nGoal: [AWARENESS / LEADS / ENGAGEMENT / SALES]\nPlatforms: [TWITTER/X / LINKEDIN / INSTAGRAM / TIKTOK]\n\nGenerate a 4-week content calendar:\n\nWEEK 1 — AWARENESS:\n  Mon: [Platform] — Format: [Post/Thread/Reel/Story] — Hook: — Goal:\n  Wed: [Platform] — Format: — Hook: — Goal:\n  Fri: [Platform] — Format: — Hook: — Goal:\n\nWEEK 2 — EDUCATION:\n  [Same structure]\n\nWEEK 3 — SOCIAL PROOF:\n  [Same structure]\n\nWEEK 4 — CONVERSION:\n  [Same structure]\n\nEVERGREEN CONTENT: 5 posts that can be reused/recycled\nBEST TIME TO POST: For each platform and this audience\nHASHTAG STRATEGY: 3 tiers — broad, mid, niche",stackable:false},

  {id:401,cat:"Writing",tags:["resume","career","LinkedIn"],name:"Resume & LinkedIn Optimizer",desc:"Rewrite any resume bullet or LinkedIn section for maximum impact and ATS performance.",text:"Context: [YOUR ROLE AND INDUSTRY]\nTarget role: [WHAT JOB YOU'RE APPLYING FOR]\nSection to optimize: [RESUME BULLET / SUMMARY / LINKEDIN ABOUT / EXPERIENCE]\n\nPaste your current text:\n[YOUR CURRENT TEXT]\n\nOptimize for:\n\n1. ATS KEYWORDS: What terms does this role's job description use?\n   Add these naturally: [KEYWORD LIST]\n\n2. IMPACT FORMULA: Accomplished [X] by doing [Y] resulting in [Z]\n   Rewrite each bullet using this structure:\n\n3. POWER VERBS: Replace weak verbs (helped, worked on, was responsible for)\n   Suggestions: [Engineered / Spearheaded / Reduced / Generated / Launched]\n\n4. QUANTIFICATION: Add numbers where missing\n   'Improved performance' → 'Improved API response time by 40%'\n\n5. LINKEDIN SUMMARY (for About section):\n   Hook (who you are + your superpower):\n   What you've done (3 credibility lines):\n   What you're looking for:\n   CTA:\n\nRewritten version:",stackable:false},

  {id:402,cat:"Leadership",tags:["hiring","interview"],name:"Interview Question Generator",desc:"Build a role-specific structured interview that actually predicts performance.",text:"Role: [JOB TITLE]\nLevel: [JUNIOR / MID / SENIOR / LEAD]\nTop 3 skills needed: [SKILL 1, SKILL 2, SKILL 3]\nKey failure mode to screen for: [WHAT MAKES PEOPLE FAIL IN THIS ROLE]\n\nStructured interview:\n\nOPENER (build rapport, 5 min):\n'Walk me through your career path to today.'\n\nSKILL-BASED QUESTIONS (20 min):\nFor each skill, a behavioral + situational question:\n\nSkill 1: [NAME]\n  Behavioral: 'Tell me about a time you [SKILL]. What happened?'\n  Situational: 'If [SCENARIO], what would you do?'\n  Follow-up probe: 'What would you do differently now?'\n\nSkill 2: [Same structure]\nSkill 3: [Same structure]\n\nFAILURE SCREEN QUESTIONS:\n'Tell me about a time this role's key challenge came up. How did you handle it?'\n\nMOTIVATION CHECK:\n'What would make you leave a role within 6 months?'\n'What does success look like to you in the first 90 days?'\n\nCANDIDATE QUESTIONS: Leave 10 min — what they ask reveals a lot.\n\nSCORING RUBRIC: 1–5 scale for each dimension",stackable:false},

  {id:403,cat:"Strategy",tags:["fundraising","pitch","investor"],name:"Investor Pitch Narrative",desc:"Craft a compelling investor narrative that answers every VC's unspoken questions.",text:"Startup: [NAME]\nStage: [PRE-SEED / SEED / SERIES A]\nSector: [INDUSTRY]\nTraction: [KEY METRICS]\nAsk: [AMOUNT RAISING]\n\nPitch narrative (12-slide story arc):\n\n1. HOOK (the world has a problem):\n   'Every [TARGET USER] faces [PAINFUL PROBLEM]. Today, they [INADEQUATE SOLUTION].'\n\n2. WHY NOW (the tide is turning):\n   What's changed in the last 2–3 years that makes this the right time?\n\n3. SOLUTION (your insight):\n   'We discovered that [NON-OBVIOUS INSIGHT]. That's why we built [PRODUCT].'\n\n4. PRODUCT (show, don't tell):\n   Core mechanism, not feature list.\n\n5. TRACTION (proof you're right):\n   Numbers that show momentum, not vanity metrics.\n\n6. MARKET (big enough to matter):\n   TAM → SAM → SOM with bottom-up logic\n\n7. BUSINESS MODEL (how you make money):\n8. GO-TO-MARKET (how you'll win):\n9. COMPETITION (why you'll win):\n10. TEAM (why you):\n11. FINANCIALS (what you'll do with the money):\n12. THE ASK: Close with conviction.\n\nVC KILLER QUESTIONS to prep for:\n1. Why won't Google/Amazon build this?\n2. What's your unfair advantage?\n3. What does failure look like?",stackable:false},

  {id:404,cat:"Research",tags:["competitive intelligence","market research"],name:"Market Research Brief",desc:"Conduct a complete market research brief for any industry or product category.",text:"Market: [INDUSTRY / CATEGORY]\nResearch purpose: [LAUNCHING / ENTERING / INVESTING / COMPETING]\n\nMarket research brief:\n\n1. MARKET SIZE:\n   TAM (total addressable):\n   SAM (serviceable):\n   SOM (realistically capturable in 3 years):\n   Growth rate (CAGR):\n\n2. CUSTOMER SEGMENTS:\n   Primary: [Description + size + pain]\n   Secondary: [Description + size + pain]\n   Underserved: [Who nobody is serving well]\n\n3. COMPETITIVE LANDSCAPE:\n   Incumbents: [Who, market share, weakness]\n   Challengers: [Fast-growing players to watch]\n   Substitutes: [What customers use if nothing exists]\n\n4. TRENDS (tailwinds and headwinds):\n   Technology shifts:\n   Regulatory changes:\n   Consumer behavior shifts:\n   Macro factors:\n\n5. DISTRIBUTION CHANNELS: How products reach customers\n6. PRICING LANDSCAPE: Range and model norms\n7. BARRIERS TO ENTRY: What makes this hard\n8. WHITE SPACE: Underserved segments or use cases\n\nBottom line: Should we enter this market? Why / why not?",stackable:true},

  {id:405,cat:"Productivity",tags:["project management","planning"],name:"Project Kickoff Framework",desc:"Launch any project right with clarity on scope, roles, risks, and success metrics.",text:"Project: [NAME AND DESCRIPTION]\nSponsor: [WHO OWNS IT]\nTeam: [MEMBERS AND ROLES]\nDeadline: [HARD DATE OR TARGET]\nBudget: [AMOUNT OR 'TBD']\n\nProject kickoff document:\n\n1. PROBLEM STATEMENT: Why does this project exist?\n\n2. SUCCESS CRITERIA (measurable):\n   Must achieve:\n   Nice to achieve:\n   Out of scope:\n\n3. WORK BREAKDOWN STRUCTURE:\n   Phase 1: [Name + deliverables + timeline]\n   Phase 2:\n   Phase 3:\n\n4. RACI MATRIX:\n   Task → Responsible / Accountable / Consulted / Informed\n\n5. DEPENDENCIES:\n   Internal (what we need from other teams):\n   External (what we need from vendors/tools):\n\n6. RISK REGISTER:\n   Risk | Likelihood | Impact | Mitigation | Owner\n\n7. COMMUNICATION PLAN:\n   Cadence: [Stand-ups / weekly reviews / steering committee]\n   Status report format:\n   Escalation path:\n\n8. FIRST MILESTONE: What do we deliver in 2 weeks?",stackable:false},

  {id:406,cat:"Finance",tags:["unit economics","SaaS metrics"],name:"Unit Economics Calculator",desc:"Build a complete unit economics model for any subscription or e-commerce business.",text:"Business type: [SaaS / E-COMMERCE / MARKETPLACE / APP]\nMetrics available:\n  CAC: [COST TO ACQUIRE A CUSTOMER]\n  ARPU/ARPA: [AVERAGE REVENUE PER USER/ACCOUNT PER MONTH]\n  Gross margin: [%]\n  Churn rate: [MONTHLY %]\n  Payback period target: [MONTHS]\n\nUnit economics model:\n\n1. LTV CALCULATION:\n   LTV = (ARPU × Gross Margin) / Monthly Churn\n   LTV = ($[X] × [Y]%) / [Z]% = $[RESULT]\n\n2. LTV:CAC RATIO:\n   [LTV] / [CAC] = [RATIO]\n   Benchmark: >3:1 healthy, >5:1 excellent, <1:1 fatal\n\n3. CAC PAYBACK PERIOD:\n   CAC / (ARPU × Gross Margin) = [MONTHS]\n   Benchmark: <12 months for SaaS, <6 for e-commerce\n\n4. MAGIC NUMBER (SaaS):\n   (ARR growth) / (Sales & Marketing spend prior quarter)\n   >1.0 = efficient growth, <0.5 = broken GTM\n\n5. COHORT HEALTH:\n   Month 1 retention: [%]\n   Month 6 retention: [%]\n   Month 12 retention: [%]\n   Expansion revenue (NRR): [%]\n\n6. THE REAL NUMBER: What's the minimum CAC to be profitable?",stackable:true},

  {id:407,cat:"Advanced",tags:["hypothesis","scientific method"],name:"Hypothesis Testing Framework",desc:"Apply rigorous hypothesis testing to any business or research question.",text:"Question to test: [WHAT YOU WANT TO KNOW]\nContext: [BUSINESS DECISION / RESEARCH / PRODUCT FEATURE]\nCurrent belief: [WHAT YOU ASSUME IS TRUE]\n\nHypothesis framework:\n\n1. NULL HYPOTHESIS (H₀): [What we assume by default — no effect exists]\n2. ALTERNATIVE HYPOTHESIS (H₁): [What we believe — an effect exists]\n\n3. TEST DESIGN:\n   Method: [A/B test / Survey / Experiment / Observational]\n   Sample size: [Minimum for statistical power at 80%]\n   Duration: [How long to run]\n   Control group: [What stays the same]\n   Treatment group: [What changes]\n\n4. SUCCESS METRIC:\n   Primary: [One metric to rule them all]\n   Guardrail metrics: [What must not get worse]\n\n5. SIGNIFICANCE THRESHOLD: p < 0.05 (or justify different threshold)\n\n6. DECISION RULE:\n   If p < threshold AND effect size > [X]: Accept H₁, ship it\n   If p > threshold OR effect size < [X]: Accept H₀, don't ship\n\n7. COMMON MISTAKES TO AVOID:\n   Peeking at results early / Multiple comparisons / Simpson's paradox\n\n8. WHAT A TYPE I vs TYPE II ERROR WOULD COST HERE:",stackable:true},

  {id:408,cat:"Writing",tags:["ghostwriting","thought leadership"],name:"Thought Leadership Article",desc:"Write a compelling, original thought leadership article that builds expertise and authority.",text:"Author: [YOUR NAME AND ROLE]\nTopic: [WHAT YOU WANT TO BE KNOWN FOR]\nCore argument: [THE NON-OBVIOUS THING YOU BELIEVE]\nAudience: [WHO YOU'RE WRITING FOR — INDUSTRY, LEVEL]\nPublication: [WHERE THIS WILL APPEAR]\n\nThought leadership article:\n\nHEADLINE (3 options — bold claim / counterintuitive / data-backed):\n\nOPENING (hook in the first 2 sentences — no 'I've been in the industry for X years'):\n\nTHE INSIGHT (the idea only you can make — what others miss):\n\nEVIDENCE (3 supporting points — data, stories, examples):\n\nCOUNTER-ARGUMENT (acknowledge what you're saying against):\n\nIMPLICATIONS (so what? what does this mean for the reader's work?):\n\nCALL TO ACTION (what should the reader do or think differently about?):\n\nSEO SUBHEADINGS: 3 H2 headers that include target keywords\n\nBio tagline (1 sentence — who you are and your superpower):",stackable:false},

  {id:409,cat:"Learning",tags:["analogies","complex concepts"],name:"Analogy Generator",desc:"Create powerful analogies that make any complex concept instantly clear.",text:"Concept to explain: [COMPLEX IDEA, PROCESS, OR SYSTEM]\nTarget audience: [WHO NEEDS TO UNDERSTAND THIS]\nTheir background: [WHAT THEY'RE ALREADY FAMILIAR WITH]\n\nGenerate 5 analogies from different domains:\n\nANALOGY 1 — EVERYDAY LIFE:\n[Concept] is like [familiar thing] because [mapping]...\n\nANALOGY 2 — NATURE/BIOLOGY:\n[Concept] is like [natural process] because...\n\nANALOGY 3 — SPORTS/GAMES:\n[Concept] is like [game mechanic] because...\n\nANALOGY 4 — COOKING/BUILDING:\n[Concept] is like [physical craft] because...\n\nANALOGY 5 — THE AUDIENCE'S OWN DOMAIN:\n[Concept] is like [something from their field] because...\n\nFOR EACH ANALOGY:\n- What it illuminates: [What the analogy makes clear]\n- Where it breaks down: [Where the analogy fails — don't hide this]\n\nBEST ANALOGY for this audience: [Pick one and extend it fully]\n\nOne-sentence version (the tweet-length explanation):",stackable:false},

  {id:410,cat:"Reasoning",tags:["assumptions","clarity"],name:"Assumption Surfacer",desc:"Make hidden assumptions visible before they become expensive mistakes.",text:"Decision, plan, or belief: [WHAT YOU'RE WORKING WITH]\n\nSurface hidden assumptions:\n\n1. ASSUMPTIONS ABOUT PEOPLE:\n   About customers: [What you're assuming they want / will do / will pay]\n   About team: [What you're assuming they can / will / won't do]\n   About partners: [What you're assuming about reliability]\n\n2. ASSUMPTIONS ABOUT THE MARKET:\n   About competition: [What you're assuming they will or won't do]\n   About timing: [What you're assuming about when things will happen]\n   About size: [What you're assuming about how big this is]\n\n3. ASSUMPTIONS ABOUT RESOURCES:\n   About time: [What you're assuming about how long things take]\n   About money: [What you're assuming about costs]\n   About skills: [What you're assuming you can build or do]\n\n4. ASSUMPTIONS ABOUT EXTERNAL FACTORS:\n   Regulatory / Economic / Technological\n\n5. RISKIEST ASSUMPTION: The one that, if wrong, kills everything\n\n6. SECOND RISKIEST: The one you're most likely to be wrong about\n\n7. VALIDATION PLAN: How to test each critical assumption before betting everything on it",stackable:true},

  {id:411,cat:"Creative",tags:["poetry","language","expression"],name:"Poetic Form Explorer",desc:"Write in any poetic form with structural precision and emotional resonance.",text:"Subject or emotion: [WHAT YOU WANT TO WRITE ABOUT]\nForm: [CHOOSE: Haiku / Sonnet / Villanelle / Free Verse / Ghazal / Ode / Elegy / Prose Poem]\nTone: [MEDITATIVE / DEFIANT / TENDER / IRONIC / ELEGIAC]\n\nFor the chosen form, first state the structural rules:\n[FORM]: [Rules — syllables, rhyme scheme, repeating lines, etc.]\n\nThen write:\n\nDRAFT 1 (follow structure strictly):\n\nDRAFT 2 (break one rule intentionally for effect):\n\nFor each draft:\n- The most successful image or line:\n- Where the form works against the content:\n- One revision that would strengthen it:\n\nOne-line prose distillation of what the poem is really about:\n(If you can't say it in one line, the poem may not know what it's about yet.)",stackable:false},

  {id:412,cat:"App Builder",tags:["user research","product discovery"],name:"Product Discovery Sprint",desc:"Validate product ideas before building with a structured 5-day discovery sprint.",text:"Product idea: [DESCRIBE]\nProblem hypothesis: [WHO has WHAT problem and WHY it's painful]\nWeek available for discovery: [YES/NO and hours]\n\nDiscovery sprint plan:\n\nDAY 1 — ASSUMPTION MAPPING:\n• List every assumption in your hypothesis\n• Rate each: Confidence (1–5) × Importance (1–5)\n• Identify the 3 most critical to validate\n\nDAY 2 — DESK RESEARCH:\n• Search for existing solutions (are people building workarounds?)\n• Find communities where this problem is discussed\n• Collect 10 quotes from forums/Reddit/reviews that evidence the pain\n\nDAY 3 — USER INTERVIEWS (5 minimum):\n• Recruit: [Where to find target users fast]\n• Script: [5 core questions from User Interview Guide prompt]\n• Look for: [Signals of real vs. perceived pain]\n\nDAY 4 — PROTOTYPE TEST:\n• Build: [Simplest artifact — landing page / sketch / Figma mock]\n• Test with 3 people: [What reaction tells you it works]\n• Measure: Click-through, sign-ups, or 'I would pay for this' statements\n\nDAY 5 — DECISION:\n• Evidence for: [Build it]\n• Evidence against: [Don't build it / pivot the hypothesis]\n• Recommendation: [Proceed / Pivot / Kill]\n• If proceed: The first 2-week sprint builds [WHAT EXACTLY]",stackable:true},


  // ── PRO PROMPT EXAMPLES ───────────────────────────────────────────────────
  {id:390,cat:"Marketing",tags:["email","SaaS","onboarding","welcome"],name:"SaaS Welcome Email Campaign",desc:"Persuasive, friendly onboarding email for a SaaS product that drives demo bookings.",text:"Act as a seasoned marketing consultant.\n\nCreate a persuasive yet friendly email campaign to welcome new users to a project management SaaS tool called '[PRODUCT NAME].' Customize with your own product details.\n\nKEY DETAILS TO INCLUDE:\n• A warm thank-you message for signing up\n• Highlight the top 3 features:\n  1. [FEATURE 1 — e.g. Real-time collaboration]\n  2. [FEATURE 2 — e.g. Intuitive Kanban boards]\n  3. [FEATURE 3 — e.g. Automated reporting]\n• A clear call-to-action to schedule an onboarding demo\n\nTONE: Helpful and energetic — like a knowledgeable friend, not a sales pitch.\n\nFORMAT REQUIREMENTS:\n• Concise and scannable (under 300 words)\n• Short paragraphs and bullet points\n• One bold CTA button text suggestion\n• Subject line (3 options: curiosity / benefit / urgency)\n• P.S. line to reinforce the demo CTA\n\nWrite the full email now.",stackable:false},

  {id:391,cat:"Creative",tags:["noir","fiction","writing","1940s"],name:"Pulp Noir Opening Scene",desc:"Atmospheric hard-boiled opening scene with a cynical PI, mysterious client, and a hidden clue.",text:"Act as a pulp noir novelist from the 1940s.\n\nWrite a short opening scene (300–400 words) for a story about a missing artifact.\n\nKEY DETAILS:\n• Narrator: A cynical private investigator — first person, world-weary voice\n• Client: A mysterious figure wearing gloves despite the heat — their face or motive is unclear\n• Clue: Hidden inside a forgotten library book — discovered or hinted at in this scene\n\nTONE: Gritty and atmospheric — rain-slicked streets, amber light, cigarette smoke\n\nSTYLE REQUIREMENTS:\n• Hard-boiled similes (at least 3 — e.g. 'She smiled like a knife')\n• Sensory details: sound, light, smell\n• Subtext — nothing said directly that can be implied\n• End on a hook: a line of dialogue or image that makes the reader turn the page\n\nBegin the scene now.",stackable:false},

  {id:392,cat:"Structure",tags:["SWOT","bookstore","strategy","retail"],name:"Independent Bookstore SWOT Analysis",desc:"Objective, analytical SWOT for a small independent bookstore competing with online retail giants.",text:"Act as a business strategy analyst.\n\nCreate a SWOT analysis for a small, independent bookstore competing with online retailers like Amazon.\n\nKEY FACTORS TO CONSIDER:\n• Community presence and local loyalty\n• Curated, hand-selected inventory vs. algorithmic selection\n• Ability to host events (author readings, book clubs, workshops)\n• Limited inventory and physical shelf space\n• Higher operating costs vs. online-only retailers\n\nTONE: Objective and analytical — no hype, no sugarcoating\n\nFORMAT:\nPresent each quadrant in clear bullet-point format:\n\n💪 STRENGTHS (internal advantages):\n⚠️ WEAKNESSES (internal limitations):\n🚀 OPPORTUNITIES (external possibilities):\n⚡ THREATS (external risks):\n\nAfter the SWOT, add:\n→ TOP STRATEGIC RECOMMENDATION: The single highest-leverage move based on this analysis\n→ BIGGEST RISK TO WATCH: The threat most likely to materialize in the next 2 years\n\nPresent the full analysis now.",stackable:true},

  {id:393,cat:"Learning",tags:["biology","photosynthesis","teaching","analogy"],name:"Photosynthesis — Factory Analogy Explainer",desc:"Clear, encouraging explanation of photosynthesis using a factory analogy — perfect for struggling students.",text:"Act as a patient, encouraging high school biology teacher.\n\nExplain how photosynthesis works to a student who is struggling with the concept.\n\nTEACHING APPROACH:\n• Use the factory analogy as your anchor (the leaf = the factory)\n• Map each biological element to a factory equivalent:\n  - Sunlight → [what factory equivalent?]\n  - Water and carbon dioxide → [raw materials / ingredients]\n  - Glucose and oxygen → [finished products]\n\nKEY STEPS TO COVER:\n1. How sunlight is captured as energy\n2. How water (from roots) and CO₂ (from air) enter the leaf\n3. The transformation inside the chloroplast\n4. What glucose is used for (fuel for the plant)\n5. Why oxygen is released (and why that matters for us)\n\nTONE: Encouraging and clear — 'You've got this' energy, never condescending\n\nFORMAT:\n• Open with the factory analogy setup\n• Walk through each step simply\n• Avoid Latin/Greek jargon unless you define it immediately\n• End with a memorable one-sentence summary they can write in their notes\n• Add 1 quick check-your-understanding question at the end\n\nExplain it now.",stackable:false},

  {id:394,cat:"Creative",tags:["brainstorming","blog","sustainability","gardening"],name:"Sustainable Urban Gardening Blog Ideas",desc:"5 practical, visually engaging blog post ideas for apartment dwellers interested in sustainable urban gardening.",text:"Act as a creative brainstorming partner.\n\nSuggest 5 unique ideas for a blog post about sustainable urban gardening for apartment dwellers.\n\nCRITERIA FOR EACH IDEA:\n• Practical — something a real apartment renter can actually do\n• Visually engaging — lends itself to photos, infographics, or video\n• Specific angle — not generic ('how to grow herbs'), but an interesting hook\n• Includes an actionable takeaway the reader can start today\n\nFORMAT FOR EACH IDEA:\n📌 Title (headline format, curiosity or benefit-driven)\n💡 Concept: 2–3 sentence summary of the post angle\n📸 Visual angle: What makes this photographable or shareable?\n🎯 Key takeaway: What the reader walks away able to do\n\nBonus: After the 5 ideas, recommend which one has the highest SEO + social potential and why.\n\nGenerate all 5 ideas now.",stackable:false},

  {id:395,cat:"Meta",tags:["prompt tips","iteration","pro tips"],name:"Pro Prompt Tips — 5-Part Framework",desc:"Master the 5 elements that separate great prompts from weak ones — with examples for each.",text:"Use this as a checklist every time you write a prompt.\n\n5-PART PROMPT QUALITY FRAMEWORK:\n\n1. ROLE 🎭\n'Act as a [SPECIFIC EXPERT with CONTEXT].'\nWeak: 'Help me with marketing'\nStrong: 'Act as a seasoned B2B SaaS marketing consultant who specializes in onboarding email sequences for SMBs.'\n\n2. TASK 🎯\nVerb-first, specific, measurable output.\nWeak: 'Write something about our product'\nStrong: 'Write a 250-word welcome email that drives new users to schedule an onboarding demo within 48 hours.'\n\n3. CONTEXT 📋\nWho is this for? What's the goal? What's the backstory?\nWeak: [No context]\nStrong: 'The audience is new free-trial users who signed up in the last 24 hours. They haven't logged in yet. The goal is to reduce time-to-first-value.'\n\n4. STYLE 🎨\nTone, format, reference point.\nWeak: 'Make it good'\nStrong: 'Tone: helpful and energetic. Format: scannable with bullet points. Style: like a knowledgeable friend, not a salesperson. Under 300 words.'\n\n5. CONSTRAINTS ⚠️\nWhat to include. What to avoid. Edge cases.\nWeak: [Nothing]\nStrong: 'Include a subject line with 3 variations. Add a P.S. line. Do not use corporate jargon or exclamation marks in every sentence.'\n\nITERATION PROMPTS (use after the first output):\n→ 'That's good — now make the tone more [formal/casual/urgent]'\n→ 'Expand on the second point with a concrete example'\n→ 'Rewrite the opening to lead with the customer's problem, not our product'\n→ 'Shorten this by 30% without losing the key message'\n→ 'Add a version of this for [DIFFERENT AUDIENCE]'",stackable:true},


  // ── FEATURED / ADVANCED TECHNIQUES ───────────────────────────────────────
  {id:380,cat:"Advanced",tags:["verbalized sampling","creativity","ideation"],name:"Verbalized Sampling — The 8-Second Genius Hack",desc:"Generate high-quality ideas in seconds by forcing explicit token-level variation before committing to a response.",text:"Topic or problem: [YOUR TOPIC]\n\nVerbalized Sampling Protocol:\n\nSTEP 1 — PRIME (say this to the model first):\n'Before answering, generate 5 radically different opening words or phrases for your response. Do not evaluate them yet. Just list them.'\n\nSTEP 2 — DIVERGE:\nList 5 candidate starts:\n1. [Word/phrase]\n2. [Word/phrase]\n3. [Word/phrase]\n4. [Word/phrase]\n5. [Word/phrase]\n\nSTEP 3 — SELECT THE LEAST OBVIOUS:\nChoose the starting point that breaks from the expected pattern.\n\nSTEP 4 — COMPLETE FROM THAT SEED:\nNow write the full response starting from that surprising seed.\n\nWHY THIS WORKS: Most AI outputs are steered by the first token. Forcing variation before committing escapes the local optimum and surfaces ideas that standard prompting buries.\n\nYour topic → Apply this protocol now:\n[PASTE YOUR QUESTION OR TASK]",stackable:true},

  {id:381,cat:"Foundation",tags:["context stacking","hallucination reduction","accuracy"],name:"Context Stacking — The 3-Layer Framework That Cuts Hallucinations by 30%",desc:"Layer context in three structured tiers — domain, situational, and constraint — before asking your real question to dramatically improve accuracy.",text:"Your actual question: [YOUR QUESTION]\n\nContext Stacking Framework:\n\nLAYER 1 — DOMAIN CONTEXT (what universe we're operating in):\n'The domain is [FIELD]. Key terminology: [TERM1 = definition], [TERM2 = definition]. The standard framework used here is [FRAMEWORK]. Authoritative sources in this domain include [SOURCES].'\n\nLAYER 2 — SITUATIONAL CONTEXT (what's true right now):\n'The specific situation is: [CURRENT STATE]. The relevant constraints are: [CONSTRAINTS]. What has already been established or decided: [PRIOR WORK]. Key stakeholders and their perspectives: [WHO CARES AND HOW].'\n\nLAYER 3 — OUTPUT CONSTRAINTS (what good looks like):\n'The ideal response is: [FORMAT]. Length: [LENGTH]. Tone: [TONE]. Must include: [NON-NEGOTIABLES]. Must avoid: [EXPLICIT EXCLUSIONS]. The reader will use this output to: [DOWNSTREAM ACTION].'\n\nNOW ASK YOUR QUESTION:\n[PASTE YOUR ACTUAL QUESTION HERE]\n\nWHY THIS WORKS: Hallucinations peak when models fill gaps. Layered context eliminates the gaps before the model reaches for confabulation.",stackable:true},

  {id:382,cat:"Meta",tags:["meta-cognitive","academic","research","synthesis"],name:"Meta-Cognitive Library — The Academic's Secret Weapon",desc:"Build a personal meta-cognitive prompt library that learns which prompting strategies work best for your specific thinking patterns and use cases.",text:"This prompt builds your personal meta-cognitive library over time.\n\nSESSION LOG (fill after each important AI interaction):\nDate: [DATE]\nTask type: [RESEARCH / WRITING / ANALYSIS / CREATIVE / DECISION]\nPrompt strategy used: [WHAT TECHNIQUE YOU USED]\nOutput quality (1–10): [SCORE]\nWhat worked: [SPECIFIC ELEMENT THAT HELPED]\nWhat failed: [SPECIFIC ELEMENT THAT HURT]\nPattern noted: [GENERALIZABLE OBSERVATION]\n\nMY LIBRARY (update after each session):\n\n📚 For RESEARCH tasks:\n  Best strategy: []\n  Key phrase that improves output: []\n  Avoid: []\n\n📝 For WRITING tasks:\n  Best strategy: []\n  Key phrase: []\n  Avoid: []\n\n🧠 For REASONING tasks:\n  Best strategy: []\n  Key phrase: []\n  Avoid: []\n\n🎨 For CREATIVE tasks:\n  Best strategy: []\n  Key phrase: []\n  Avoid: []\n\nMY PERSONAL PROMPT RULES (patterns I've confirmed across 5+ sessions):\n1. [RULE]\n2. [RULE]\n3. [RULE]\n\nQUARTERLY REVIEW: What has changed in my library this quarter, and why?",stackable:false},

  {id:383,cat:"Advanced",tags:["TITAN","task-oriented","prompt engineering","framework"],name:"TITAN — Task-Oriented Prompt Enhancement",desc:"A systematic 5-step framework to transform any weak prompt into a high-performance one: Task, Intent, Tone, Audience, and Nuance.",text:"Original prompt to enhance: [PASTE YOUR WEAK PROMPT]\n\nTITAN Enhancement Framework:\n\nT — TASK (what precisely must be done):\nOriginal task: [VAGUE]\nEnhanced task: [SPECIFIC, VERB-FIRST, MEASURABLE OUTPUT]\n→ 'Generate / Analyze / Draft / Evaluate / Summarize [EXACT OUTPUT]'\n\nI — INTENT (why this matters and what it's for):\nUnderlying goal: [WHAT SUCCESS ENABLES]\nDownstream use: [HOW THIS OUTPUT WILL BE USED]\n→ 'The purpose is to [GOAL]. The output will be used to [ACTION].'\n\nT — TONE (register, voice, and style):\nContext requires: [FORMAL / CONVERSATIONAL / TECHNICAL / PERSUASIVE]\nVoice: [AUTHORITATIVE / COLLABORATIVE / DIRECT]\n→ 'Write in a [TONE] tone appropriate for [CONTEXT].'\n\nA — AUDIENCE (who reads this and what they know):\nReader profile: [WHO THEY ARE]\nExpertise level: [NOVICE / INTERMEDIATE / EXPERT]\nWhat they care about: [THEIR PRIORITY]\n→ 'The audience is [DESCRIPTION]. Assume [KNOWLEDGE LEVEL].'\n\nN — NUANCE (constraints, edge cases, anti-patterns):\nMust include: [NON-NEGOTIABLES]\nMust exclude: [EXPLICIT AVOIDANCES]\nEdge cases to handle: [EXCEPTIONS]\n→ 'Do not [X]. If [EDGE CASE], then [HANDLING].'\n\nTITAN-ENHANCED PROMPT (combine all five layers):\n[WRITE THE FINAL PROMPT HERE]",stackable:true},

  {id:384,cat:"Meta",tags:["adaptive","technique selection","meta-prompting","prompt engineer"],name:"Adaptive Prompt Technique Selection — The Prompt Engineer's Brain",desc:"A decision framework that analyzes your task and recommends the optimal prompting technique before you even start writing.",text:"Task to analyze: [DESCRIBE WHAT YOU WANT TO ACCOMPLISH]\n\nAdaptive Technique Selection Protocol:\n\nSTEP 1 — TASK CLASSIFICATION:\nAnswer each:\n□ Is the answer factual or generative? → Factual: use grounding. Generative: use expansion.\n□ Is the path to the answer clear or fuzzy? → Clear: direct prompt. Fuzzy: chain-of-thought.\n□ Do I have examples to share? → Yes: few-shot. No: zero-shot or step-back.\n□ Is this high-stakes or exploratory? → High-stakes: use reflexion loop. Exploratory: divergent ideation.\n□ Will I need to iterate or is one-shot fine? → Iterate: pipeline/stackable. One-shot: single prompt.\n□ Is expert perspective important? → Yes: expert role + panel. No: neutral.\n\nSTEP 2 — TECHNIQUE RECOMMENDATION:\nBased on your answers, recommended technique(s):\n\nPrimary: [TECHNIQUE NAME] — because [REASON]\nSecondary: [TECHNIQUE NAME] — use if primary output is weak\nAvoid: [TECHNIQUE] — because it's a bad fit for this task type\n\nSTEP 3 — APPLY THE TECHNIQUE:\n[Write your prompt using the recommended technique]\n\nSTEP 4 — EVALUATE OUTPUT:\nDid the technique work? [YES / PARTIALLY / NO]\nIf partially or no, switch to secondary and log this for your meta-cognitive library.",stackable:true},

  {id:385,cat:"Agentic",tags:["AutoGen","multi-agent","emergence","autonomous"],name:"AutoGen Multi-Agent Emergence — The 5-Agent Team That Outperforms Everything",desc:"Design a self-organizing 5-agent AI team with specialized roles, handoff protocols, and emergent coordination for complex tasks.",text:"Complex task: [WHAT YOU NEED ACCOMPLISHED — should be something too big for one prompt]\n\nMulti-Agent Architecture:\n\nAGENT 1 — ORCHESTRATOR:\nRole: Breaks task into subtasks, assigns agents, synthesizes final output\nInstruction: 'You are the project orchestrator. Your job is to decompose [TASK] into clear subtasks, route each to the appropriate specialist, review outputs, and produce the final synthesized result. Do not do the work yourself — direct, delegate, and integrate.'\n\nAGENT 2 — RESEARCHER:\nRole: Gathers and verifies information\nInstruction: 'You are a research specialist. For each claim or piece of information needed, identify primary sources, note confidence level, and flag anything uncertain. Never fabricate citations.'\n\nAGENT 3 — CRITIC:\nRole: Finds flaws, weaknesses, and gaps in all outputs\nInstruction: 'You are a rigorous critic. For every output another agent produces, identify the 3 weakest elements, 2 unsupported assumptions, and 1 fatal flaw if it exists. Do not soften feedback.'\n\nAGENT 4 — CREATIVE:\nRole: Generates novel approaches and unconventional solutions\nInstruction: 'You are the creative agent. When others converge on obvious answers, you diverge. Generate alternatives that are surprising, cross-domain, or counterintuitive. Flag your most speculative ideas clearly.'\n\nAGENT 5 — EXECUTOR:\nRole: Translates plans into specific, actionable outputs\nInstruction: 'You are the execution specialist. Take any plan or strategy and convert it into: numbered steps, owners, timelines, and measurable success criteria. Nothing abstract — everything concrete.'\n\nHANDOFF PROTOCOL:\nOrchestratorDecomposes → Researcher gathers → Creative diverges → Critic challenges → Executor finalizes → Orchestrator synthesizes\n\nEMERGENCE CONDITION: When two agents disagree, run a structured debate: each states strongest argument, then converges on a synthesis.\n\nRun this team on: [YOUR TASK]",stackable:true},

  {id:386,cat:"Meta",tags:["iPrOp","interactive","optimization","iterative"],name:"iPrOp — Interactive Prompt Optimization",desc:"A live iterative loop where the AI helps you co-design the optimal prompt for your exact goal through structured dialogue.",text:"Start iPrOp session:\n\nYour goal (rough, unrefined): [WHAT YOU WANT TO ACHIEVE]\n\nROUND 1 — DIAGNOSIS:\nAI asks: 'What is the most important thing the output must accomplish?'\nYour answer: []\nAI asks: 'What format, length, and tone would make this most useful?'\nYour answer: []\nAI asks: 'What would make this output useless or wrong?'\nYour answer: []\n\nROUND 2 — DRAFT PROMPT:\nAI proposes a draft prompt based on your answers:\n'[DRAFT PROMPT v1]'\n\nYour reaction (what's right, what's off):\n[]\n\nROUND 3 — REFINEMENT:\nChanges made:\n- [CHANGE 1 and why]\n- [CHANGE 2 and why]\n\nFINAL PROMPT v2:\n'[REFINED PROMPT]'\n\nROUND 4 — TEST:\nRun the final prompt. Output quality (1–10): []\nIf < 8: identify the weakest element and run one more round.\nIf ≥ 8: save to your meta-cognitive library.\n\nOPTIMIZATION LOG:\nInitial prompt → Final prompt\nKey changes that improved quality:\nApplicable to these task types in future:",stackable:true},

  {id:387,cat:"Advanced",tags:["robustness","jailbreak","safety","red-teaming"],name:"Meta-Optimization for Robustness — The Jailbreak Knowledge That Makes You Safer",desc:"Use knowledge of adversarial prompt techniques to design robust, safety-aware AI systems and understand where AI guardrails are genuinely needed.",text:"Application or use case: [WHAT AI SYSTEM YOU'RE BUILDING OR AUDITING]\n\nRobustness Analysis (educational — for builders and researchers):\n\nPHASE 1 — THREAT MODELING:\nIdentify the attack surface:\n□ Direct injection: User tries to override system instructions\n□ Indirect injection: Malicious content in retrieved data (RAG)\n□ Role-play bypass: Fictional framing to extract restricted content\n□ Token smuggling: Encoding or obfuscation attempts\n□ Multi-turn manipulation: Building trust then pivoting\n\nFor each relevant threat:\nThreat: [NAME]\nMechanism: [HOW IT WORKS]\nYour system's exposure: HIGH / MEDIUM / LOW\nMitigation: [WHAT TO BUILD]\n\nPHASE 2 — GUARDRAIL DESIGN:\nInput validation: [What to check before the model sees it]\nSystem prompt hardening: [Instructions that resist override]\nOutput filtering: [Post-generation checks]\nEscalation logic: [When to refuse vs. abstain vs. redirect]\n\nPHASE 3 — RED TEAM PROTOCOL:\n5 adversarial test cases to run before deployment:\n1. [Test case]\n2. [Test case]\n3. [Test case]\n4. [Test case]\n5. [Test case]\n\nPHASE 4 — RESPONSIBLE DISCLOSURE:\nIf a weakness is found in a deployed system, the ethical path:\n[Document → Report → Don't exploit → Wait for fix]\n\n⚠️ This framework is for building safer AI systems. Understanding attack vectors is a prerequisite to defending against them.",stackable:false},

  {id:388,cat:"Advanced",tags:["semantic mapping","task clustering","mathematics","prompt selection"],name:"Task Cluster Semantic Mapping — The Mathematical Approach to 'Which Prompt Should I Use?'",desc:"Apply semantic similarity and task clustering to map your goal to the optimal prompt technique — no more guessing which framework fits.",text:"Your task: [DESCRIBE WHAT YOU WANT TO DO]\n\nSemantic Mapping Protocol:\n\nSTEP 1 — DECOMPOSE YOUR TASK INTO DIMENSIONS:\nRate each from 1 (low) to 5 (high):\n\n[ ] Complexity (how many interdependent parts?): [1–5]\n[ ] Ambiguity (how unclear is the desired output?): [1–5]\n[ ] Creativity required (original generation vs. retrieval?): [1–5]\n[ ] Factual precision required (must be verifiably correct?): [1–5]\n[ ] Multi-step reasoning required (chain of inference?): [1–5]\n[ ] Audience sensitivity (tone/register matters a lot?): [1–5]\n\nSTEP 2 — MAP TO TECHNIQUE CLUSTER:\nUsing your scores:\n\nHigh complexity + high multi-step → Chain-of-Thought or Tree of Thoughts\nHigh ambiguity + high creativity → Divergent Ideation or SCAMPER\nHigh factual precision → Context Stacking + Few-Shot\nHigh audience sensitivity → TITAN framework\nHigh complexity + multi-step + high stakes → Multi-Agent (AutoGen)\nLow everything → Zero-Shot with ReAct\n\nYOUR SCORE VECTOR: [C, A, Cr, F, M, S]\nCLOSEST CLUSTER: [NAME]\nRECOMMENDED TECHNIQUE: [TECHNIQUE]\n\nSTEP 3 — APPLY:\n[Write your prompt using the recommended technique]\n\nSTEP 4 — DISTANCE METRIC (optional, for researchers):\nIf you have multiple techniques in mind, estimate cosine similarity between your task vector and each technique's ideal vector. The highest similarity wins.",stackable:true},


  // ── ENGINEERING & TECH CONT ───────────────────────────────────────────────
  {id:340,cat:"App Builder",tags:["debugging","troubleshooting"],name:"Bug Hunter",desc:"Systematically diagnose and fix any software bug.",text:"Bug description: [WHAT GOES WRONG]\nExpected behavior: [WHAT SHOULD HAPPEN]\nActual behavior: [WHAT ACTUALLY HAPPENS]\nEnvironment: [OS, BROWSER, VERSION]\nReproduction rate: [ALWAYS / SOMETIMES / RARELY]\nRecent changes: [WHAT CHANGED BEFORE BUG APPEARED]\n\nDiagnosis framework:\n\n1. REPRODUCE: Minimal case that triggers the bug\n\n2. ISOLATE: Which layer?\n   Frontend / Backend / Database / Network / Infrastructure\n\n3. HYPOTHESES (3–5 possible causes, most likely first):\n   H1: [Cause] — Test: [How to verify]\n   H2:\n   H3:\n\n4. EVIDENCE GATHERING:\n   Logs to check:\n   State to inspect:\n   Tests to run:\n\n5. ROOT CAUSE: [After testing hypotheses]\n\n6. FIX: [Code change + reasoning]\n\n7. REGRESSION TEST: What test ensures this never comes back?\n\n8. POST-MORTEM: Why did this get into production?",stackable:false},
  {id:341,cat:"App Builder",tags:["refactoring","code quality"],name:"Refactoring Planner",desc:"Plan a safe, incremental refactoring of any codebase section.",text:"Code to refactor: [DESCRIBE THE SECTION]\nProblem with current code: [WHAT MAKES IT HARD TO WORK WITH]\nConstraints: [CANNOT BREAK X, MUST MAINTAIN Y]\nTest coverage: [EXISTING TESTS?]\n\nRefactoring plan:\n\n1. SAFETY FIRST:\n   Tests to add BEFORE refactoring:\n   Baseline metrics to establish:\n\n2. IDENTIFY SMELLS:\n   Long methods / Large classes / Duplicated code / Feature envy / etc.\n\n3. REFACTORING SEQUENCE (smallest safe steps):\n   Step 1: [Rename / Extract method / Move] — Risk: LOW\n   Step 2: [Change] — Risk: LOW\n   Step 3: [Larger change] — Risk: MEDIUM\n   ...\n\n4. STRANGLER FIG PATTERN: How to migrate without big-bang rewrite\n\n5. ROLLBACK PLAN: How to reverse each step\n\n6. DONE CRITERIA: What 'clean' looks like\n\n7. TIME ESTIMATE: Hours per step",stackable:false},
  {id:342,cat:"App Builder",tags:["scaling","architecture"],name:"Scale Planning Workshop",desc:"Plan how to scale a system from current state to 100x load.",text:"System: [DESCRIBE]\nCurrent scale: [USERS, REQUESTS/SEC, DATA SIZE]\nTarget scale: [10x / 100x — TIMELINE]\nCurrent bottlenecks: [KNOWN PAIN POINTS]\nBudget for scaling: [ROUGH RANGE]\n\nScaling roadmap:\n\n1. CURRENT ARCHITECTURE DIAGRAM: [Describe the topology]\n\n2. BOTTLENECK ANALYSIS:\n   What breaks first? Simulation at 10x:\n   What breaks next? Simulation at 100x:\n\n3. SCALING STRATEGIES:\n   Vertical: [CPU/RAM upgrades — easy but limited]\n   Horizontal: [Add more instances — what needs to be stateless?]\n   Caching layer: [Redis/CDN — what to cache]\n   Database: [Read replicas, sharding, CQRS]\n   Queue: [Async jobs to offload]\n   CDN: [What to edge-cache]\n\n4. MIGRATION PATH: How to get there without downtime\n\n5. COST MODEL: Cost per 1000 users at each scale tier\n\n6. LOAD TESTING PLAN: How to validate before traffic hits",stackable:true},

  // ── PERSONAL FINANCE ──────────────────────────────────────────────────────
  {id:350,cat:"Finance",tags:["budget","personal finance"],name:"Personal Finance Optimizer",desc:"Build a complete personal financial plan from current state.",text:"Financial snapshot:\n  Income: [MONTHLY NET]\n  Essential expenses: [RENT, BILLS, FOOD]\n  Discretionary expenses: [LIFESTYLE SPENDING]\n  Savings: [MONTHLY]\n  Debt: [TYPE, BALANCE, INTEREST RATE]\n  Investments: [CURRENT PORTFOLIO]\n  Goals: [WHAT YOU WANT — HOUSE, RETIRE, ETC.]\n\nFinancial plan:\n\n1. CASH FLOW: Income - Expenses = [SURPLUS/DEFICIT]\n\n2. EMERGENCY FUND: Status and target (3–6 months expenses)\n\n3. DEBT PRIORITY:\n   Avalanche method: Highest interest first\n   Snowball method: Smallest balance first\n   Recommendation for your situation:\n\n4. INVESTMENT ALLOCATION:\n   Tax-advantaged accounts first (401k, IRA, HSA):\n   Index fund portfolio for your risk profile:\n\n5. AUTOMATION PLAN: Set up so good behavior is default\n\n6. 12-MONTH MILESTONES:\n   Month 3:\n   Month 6:\n   Month 12:\n\n7. ONE CHANGE that would have highest financial impact:",stackable:false},
  {id:351,cat:"Finance",tags:["investment","analysis"],name:"Investment Thesis Builder",desc:"Build a rigorous investment thesis for any asset or company.",text:"Investment: [ASSET, COMPANY, OR SECTOR]\nInvestment type: [STOCK / STARTUP / REAL ESTATE / CRYPTO / OTHER]\nHorizon: [TIME FRAME]\nSize: [% OF PORTFOLIO]\n\nInvestment thesis:\n\n1. BULL CASE: Why this goes up significantly\n   Key driver 1:\n   Key driver 2:\n   Key driver 3:\n   Probability: [%]\n\n2. BASE CASE: Most likely outcome\n   Expected return:\n   Probability: [%]\n\n3. BEAR CASE: Why this fails\n   Key risk 1:\n   Key risk 2:\n   Probability: [%]\n\n4. EXPECTED VALUE: Bull × P(bull) + Base × P(base) + Bear × P(bear)\n\n5. MOAT ANALYSIS: What protects this investment?\n\n6. INVALIDATION CONDITIONS: What would make you sell?\n\n7. POSITION SIZING: Based on conviction and Kelly Criterion\n\n8. MONITORING PLAN: What to watch quarterly",stackable:true},

  // ── ADVANCED REASONING ────────────────────────────────────────────────────
  {id:360,cat:"Reasoning",tags:["argument mapping","logic"],name:"Argument Mapper",desc:"Map the logical structure of any complex argument.",text:"Argument to map: [PASTE THE ARGUMENT]\n\nArgument structure:\n\nMAIN CLAIM (what the argument concludes):\n\nLINE OF REASONING:\n  Premise 1: [Stated or implied]\n  Premise 2: [Stated or implied]\n  ↓\n  Intermediate conclusion:\n  ↓\n  Final conclusion:\n\nHIDDEN ASSUMPTIONS (what must be true but isn't stated):\n\nWEAKEST LINK: Which premise is most questionable?\n\nCOUNTERARGUMENTS the argument doesn't address:\n\nSTRENGTH RATING (1–10) with reasoning:\n\nBESTVERSION: How to restate this argument in its strongest possible form:",stackable:true},
  {id:361,cat:"Reasoning",tags:["probability","base rate"],name:"Calibration Trainer",desc:"Improve probabilistic thinking and forecast accuracy.",text:"Prediction to calibrate: [WHAT YOU'RE PREDICTING]\nYour initial estimate: [PROBABILITY % and timeframe]\n\nCalibration process:\n\n1. BASE RATE: What's the historical frequency of this happening?\n\n2. REFERENCE CLASS: What class of events does this belong to?\n   Reference class performance:\n\n3. ADJUSTMENTS:\n   Factors that make this MORE likely than base rate:\n   Factors that make this LESS likely:\n\n4. INSIDE vs. OUTSIDE VIEW:\n   Inside view (your specific knowledge):\n   Outside view (what stats say for this class):\n   Resolution: Which should dominate?\n\n5. CALIBRATED ESTIMATE: [Revised %]\n\n6. CONFIDENCE INTERVAL: [Range you're 90% sure contains truth]\n\n7. TRACK RECORD: If you've made 10 predictions at this confidence level, how many came true?",stackable:true},
  {id:362,cat:"Reasoning",tags:["epistemic","knowledge"],name:"Knowledge Cartographer",desc:"Map what you know, don't know, and can't know about any topic.",text:"Topic: [WHAT YOU'RE MAPPING]\n\nKnowledge map:\n\nQUADRANT 1 — Known knowns (I know that I know):\n  [Established facts you're confident about]\n\nQUADRANT 2 — Known unknowns (I know that I don't know):\n  [Questions you have, gaps you're aware of]\n\nQUADRANT 3 — Unknown unknowns (I don't know what I don't know):\n  [Where might there be gaps you're not aware of?]\n  [What would an expert see that you're missing?]\n\nQUADRANT 4 — Unknown knowns (I know but don't know I know):\n  [Intuitions or tacit knowledge you haven't made explicit]\n\nHIGH CONFIDENCE ZONE: Where you can act decisively\nEXPLORATION ZONE: Where to invest in learning\nACCEPTANCE ZONE: Irreducible uncertainty to make peace with\n\nMost important unknown to resolve:\nFastest way to resolve it:",stackable:true},

  // ── FINAL BATCH — MISC EXPERT PROMPTS ─────────────────────────────────────
  {id:370,cat:"Meta",tags:["workflow","automation"],name:"Workflow Automator",desc:"Identify and design automations for repetitive work.",text:"Work to automate: [DESCRIBE THE REPETITIVE TASK]\nCurrent process: [STEP BY STEP WHAT YOU DO NOW]\nFrequency: [HOW OFTEN]\nTime per instance: [MINUTES/HOURS]\nTools available: [WHAT TECH YOU USE]\n\nAutomation design:\n\n1. TIME SAVINGS CALCULATION:\n   [X minutes] × [Y times/week] × [52 weeks] = [Hours/year]\n   At [$Z/hour] = [$VALUE] of your time annually\n\n2. AUTOMATION OPTIONS:\n   No-code (Zapier, Make): [Steps to automate]\n   Script (Python/JS): [Function to write]\n   AI automation: [Prompt + trigger]\n\n3. STEP-BY-STEP IMPLEMENTATION:\n   Tool: [NAME]\n   Trigger: [WHAT STARTS IT]\n   Actions: [WHAT HAPPENS]\n   Output: [WHAT IT PRODUCES]\n\n4. FAILURE HANDLING: What to do when automation breaks\n\n5. MONITORING: How to know it's working\n\nROI: Investment [HOURS TO BUILD] vs. [HOURS SAVED/YEAR]",stackable:false},
  {id:371,cat:"Meta",tags:["delegation","leverage"],name:"Delegation Designer",desc:"Design a clear delegation that empowers without micromanaging.",text:"Task to delegate: [WHAT YOU'RE HANDING OFF]\nTo whom: [ROLE AND CAPABILITY]\nDeadline: [WHEN]\nStakes: [WHAT'S AT RISK IF DONE POORLY]\n\nDelegation design:\n\n1. DESIRED OUTCOME (not how to do it — what done looks like):\n\n2. SUCCESS CRITERIA (how you'll know it's complete and good):\n\n3. CONSTRAINTS (what they must not do or spend):\n\n4. RESOURCES (what they have access to):\n\n5. CHECKPOINTS (when to sync — not micromanage):\n\n6. AUTHORITY LEVEL:\n   □ Gather info, I'll decide\n   □ Recommend options, I'll choose\n   □ Decide, tell me before acting\n   □ Decide and act, update me\n   □ Decide and act, update only if exception\n\n7. BRIEFING SCRIPT:\n'I need you to [OUTCOME]. You'll know it's done when [CRITERIA]. You have authority to [LEVEL]. Check in with me on [DATE]. Any questions?'\n\n8. FEEDBACK PLAN: How to close the loop after",stackable:false},
  {id:372,cat:"App Builder",tags:["monetization","product"],name:"Monetization Strategy",desc:"Design the optimal monetization model for any product.",text:"Product: [DESCRIBE]\nUser base: [SIZE AND TYPE]\nValue delivered: [WHAT USERS GET]\nCompetitor pricing: [WHAT OTHERS CHARGE]\nCurrent revenue: [IF ANY]\n\nMonetization analysis:\n\n1. VALUE METRICS: What correlates with value for users?\n   (Seats / Usage / Outcomes / Features)\n\n2. MODEL OPTIONS:\n   Freemium: Free tier draws users, paid converts power users\n   Subscription: Recurring, predictable\n   Usage-based: Pay for what you use\n   One-time: Simple, no recurring friction\n   Enterprise: Custom contracts\n   Marketplace: Take rate on transactions\n\n3. RECOMMENDATION for your product:\n   Model:\n   Price point(s):\n   Rationale:\n\n4. FREE TIER DESIGN: What's free that creates habit without cannibalizing paid?\n\n5. UPGRADE TRIGGER: The moment users realize they need paid\n\n6. EXPANSION REVENUE: How to grow revenue from existing customers\n\n7. YEAR 1 REVENUE MODEL:\n   [Users] × [Conversion %] × [ARPU] = [Revenue]",stackable:true},
  {id:373,cat:"Strategy",tags:["pivoting","strategy"],name:"Pivot Analyzer",desc:"Decide whether to pivot, persist, or stop — with clear criteria.",text:"Current situation: [WHAT YOU'VE BUILT AND WHERE IT STANDS]\nMetrics: [KEY NUMBERS — GROWTH, RETENTION, REVENUE]\nTime and money spent: [INVESTMENT SO FAR]\nMarket feedback: [WHAT USERS SAY AND DO]\nRunway: [HOW LONG YOU CAN CONTINUE]\n\nPivot analysis:\n\n1. SIGNAL vs. NOISE: Is current underperformance a signal to pivot or noise to push through?\n   Signs to pivot: Declining engagement despite product changes, zero organic word-of-mouth, fundamental unit economics don't work\n   Signs to persist: Growing retention, strong qualitative feedback, early adopters love it\n\n2. PIVOT OPTIONS:\n   Customer pivot: Same product, different customer\n   Problem pivot: Same customer, different problem\n   Solution pivot: Same problem, different approach\n   Business model pivot: Same product, different monetization\n\n3. FOR EACH OPTION:\n   Evidence it might work:\n   What you'd need to validate in 30 days:\n   Cost to test:\n\n4. KILL CRITERIA: At what point does stopping beat pivoting?\n\n5. RECOMMENDATION: Persist / Pivot (which type) / Stop\n   First 30-day experiment:",stackable:true},


  // ── EDUCATION & COACHING ─────────────────────────────────────────────────
  {id:300,cat:"Learning",tags:["coaching","growth"],name:"Performance Coach",desc:"Coach yourself or others through a performance challenge.",text:"Challenge: [DESCRIBE THE PERFORMANCE ISSUE OR GOAL]\nPerson: [YOU / SOMEONE YOU'RE COACHING]\nContext: [ROLE, SITUATION, HISTORY]\nPast attempts: [WHAT'S BEEN TRIED]\n\nCoaching session:\n\n1. CURRENT REALITY (what's actually happening, without judgment):\n\n2. DESIRED OUTCOME (specific, measurable, time-bound):\n\n3. GAP ANALYSIS: The real distance between now and the goal\n\n4. OBSTACLE IDENTIFICATION:\n   Skill gap: [What they can't do yet]\n   Knowledge gap: [What they don't know]\n   Mindset: [What belief is limiting them]\n   Environment: [What's in their way externally]\n\n5. ACTION STEPS (specific, owned, 30-day horizon):\n   Week 1:\n   Week 2–4:\n\n6. ACCOUNTABILITY: How to check in, what success looks like\n\n7. EMPOWERING QUESTION to leave them with:",stackable:false},
  {id:301,cat:"Learning",tags:["teaching","curriculum"],name:"Curriculum Designer",desc:"Design an effective learning curriculum for any skill or subject.",text:"Skill/subject: [WHAT TO LEARN]\nLearner profile: [WHO / STARTING LEVEL / CONTEXT]\nEnd goal: [WHAT THEY CAN DO WHEN DONE]\nTime available: [TOTAL HOURS]\nFormat: [SELF-PACED / INSTRUCTOR-LED / BLENDED]\n\nCurriculum:\n\nMODULE 1: [Foundational concepts]\n  Objective: [What learner can do after]\n  Content: [Topics]\n  Practice: [Exercise]\n  Assessment: [How to know they got it]\n\nMODULE 2: [Building blocks]\n  [Same structure]\n\nMODULE 3: [Application]\n  [Same structure]\n\nMODULE 4: [Integration and mastery]\n  [Same structure]\n\nFINAL PROJECT: [Capstone that demonstrates all learning]\n\nDIFFERENTIATION: How to support fast and slow learners\n\nRETENTION STRATEGY: How knowledge is reinforced over time",stackable:false},
  {id:302,cat:"Learning",tags:["case study","analysis"],name:"Case Study Analyst",desc:"Extract maximum learning from any case study or business story.",text:"Case study: [PASTE OR DESCRIBE]\nContext: [INDUSTRY, TIME PERIOD, STAKES]\n\nAnalysis:\n\n1. SITUATION: What was the problem or opportunity?\n\n2. KEY DECISION: What was the pivotal choice made?\n\n3. FACTORS THAT LED TO OUTCOME:\n   Internal:\n   External:\n   Timing:\n\n4. WHAT WORKED AND WHY:\n\n5. WHAT FAILED AND WHY:\n\n6. TURNING POINT: The moment that determined success or failure\n\n7. ALTERNATIVE PATHS: What else could have been done?\n\n8. GENERALIZABLE LESSONS:\n   Principle 1 (applies beyond this case):\n   Principle 2:\n   Principle 3:\n\n9. HOW THIS APPLIES TO ME:\n   My analogous situation:\n   What I'll do differently:",stackable:true},

  // ── INNOVATION METHODS ────────────────────────────────────────────────────
  {id:310,cat:"Creative",tags:["design thinking","empathy"],name:"Design Thinking Sprint",desc:"Run a condensed design thinking process on any problem.",text:"Problem: [WHAT YOU'RE DESIGNING FOR]\nUser: [WHO EXPERIENCES THIS PROBLEM]\nConstraints: [BUDGET, TECH, TIME]\n\nFull sprint:\n\nEMPATHIZE:\n- What does the user feel, think, do, say around this problem?\n- Their jobs-to-be-done:\n- Pain points, gains:\n\nDEFINE:\n- Problem statement: 'How might we [VERB] for [USER] who [CONTEXT] so that [OUTCOME]?'\n\nIDEATE (go for quantity — 20+ ideas in 5 min):\n\nPROTOTYPE:\n- Simplest test of the best idea:\n- What can be built in 1 day?\n\nTEST:\n- 5 questions to ask real users:\n- What would make this a success?\n- What would kill it?\n\nITERATE:\n- What to keep, improve, or cut based on feedback:",stackable:true},
  {id:311,cat:"Creative",tags:["jobs to be done","innovation"],name:"Jobs-to-be-Done Excavator",desc:"Uncover the real reason people hire your product.",text:"Product/service: [WHAT YOU OFFER]\nTarget customer: [WHO THEY ARE]\n\nJTBD Analysis:\n\n1. FUNCTIONAL JOB: What task are they trying to accomplish?\n\n2. EMOTIONAL JOB: How do they want to feel while doing it?\n\n3. SOCIAL JOB: How do they want to be perceived by others?\n\n4. JOB STORY FORMAT:\n'When [SITUATION], I want to [MOTIVATION], so I can [EXPECTED OUTCOME].'\n\n5. COMPETING SOLUTIONS (what they 'fire' to hire yours):\n\n6. SWITCH TRIGGERS:\n   When do they decide to look for something new?\n   What's the 'last straw' moment?\n\n7. UNDERSERVED JOB:\n   What part of the job is done poorly by ALL current solutions?\n\n8. INNOVATION TARGET:\n   Least-well-served job → Biggest opportunity\n\nIdeal product that perfectly does this job:",stackable:true},
  {id:312,cat:"Strategy",tags:["blue ocean","market"],name:"Blue Ocean Strategy",desc:"Find uncontested market space with value innovation.",text:"Industry: [YOUR MARKET]\nCurrent competition: [HOW EVERYONE COMPETES]\nYour product/company: [DESCRIBE]\n\nBlue Ocean analysis:\n\n1. STRATEGY CANVAS:\n   Factors the industry competes on:\n   [Factor]: Industry average → Your current level\n\n2. FOUR ACTIONS FRAMEWORK:\n   ELIMINATE (which factors taken for granted should be removed?):\n   REDUCE (which factors should be reduced well below industry standard?):\n   RAISE (which factors should be raised well above industry standard?):\n   CREATE (which factors should be created that the industry never offered?):\n\n3. NEW VALUE CURVE:\n   How does your new profile look different from competition?\n\n4. NONCUSTOMERS:\n   Tier 1 (soon-to-be): Who barely uses the industry?\n   Tier 2 (refusing): Who consciously avoids it?\n   Tier 3 (unexplored): Who's never been considered a customer?\n\n5. BLUE OCEAN OPPORTUNITY: The uncontested space identified",stackable:true},
  {id:313,cat:"Strategy",tags:["platform","ecosystem"],name:"Platform Strategy Designer",desc:"Design a platform business with network effects and ecosystem value.",text:"Platform concept: [WHAT IT CONNECTS OR ENABLES]\nSides of the market: [WHO PRODUCES VALUE / WHO CONSUMES VALUE]\nCore interaction: [THE SINGLE MOST IMPORTANT EXCHANGE]\n\nPlatform design:\n\n1. SIDES: [List each side + what they want]\n\n2. UNIT OF VALUE: What is created, exchanged, or consumed?\n\n3. CURATION vs. OPENNESS: How much control over who participates?\n\n4. MONETIZATION MODEL:\n   Who pays? When? How much?\n   Fee structure that doesn't kill network effects:\n\n5. CHICKEN-EGG SOLUTION:\n   Which side to seed first?\n   How to create value for early adopters with no network?\n\n6. GOVERNANCE:\n   Rules of engagement:\n   How to handle bad actors:\n\n7. ECOSYSTEM PLAY:\n   What can third parties build on top?\n   Developer/partner strategy:\n\n8. WINNER-TAKE-ALL DYNAMICS: Will this market consolidate?",stackable:true},

  // ── COMMUNICATION ADVANCED ────────────────────────────────────────────────
  {id:320,cat:"Writing",tags:["persuasion","rhetoric"],name:"Rhetoric Analyst",desc:"Analyze and deploy Aristotle's three modes of persuasion.",text:"Message to analyze or create: [PASTE OR DESCRIBE]\nAudience: [WHO NEEDS TO BE PERSUADED]\nGoal: [WHAT YOU WANT THEM TO BELIEVE OR DO]\n\nRhetorical analysis:\n\nETHOS (credibility — why should they trust you?):\n- Credentials and track record:\n- Shared values with audience:\n- Character signals to include:\n\nPATHOS (emotion — what do they feel?):\n- Core emotions to evoke:\n- Story or image that creates emotion:\n- Values that resonate:\n- Language that moves them:\n\nLOGOS (logic — what's the argument?):\n- Key evidence and data:\n- Logical structure of argument:\n- Analogies that clarify:\n- Objections preempted:\n\nBALANCE: How to weave all three together\n\nPowerful opening line:\nPowerful closing line:\nThe one thing they should remember:",stackable:true},
  {id:321,cat:"Writing",tags:["crisis","communication"],name:"Crisis Communication Plan",desc:"Draft communications for any crisis that protect trust and credibility.",text:"Crisis: [WHAT HAPPENED]\nSeverity: [IMPACT ON USERS/CUSTOMERS/STAKEHOLDERS]\nFacts known: [WHAT YOU KNOW]\nFacts unknown: [WHAT YOU DON'T KNOW YET]\nAudiences: [WHO NEEDS TO HEAR FROM YOU]\n\nCommunication plan:\n\nPRINCIPLES:\n- Speed over perfection\n- Acknowledge before you explain\n- Never speculate\n- Say what you know, say what you don't, say what you're doing\n\nFor each audience:\n\nAUDIENCE: [NAME]\nTiming: [WHEN — in first hour, 24hrs, 72hrs]\nChannel: [EMAIL / TWEET / PRESS RELEASE / INTERNAL]\nDraft message:\n  Acknowledge: [What happened]\n  Impact: [Who's affected and how]\n  Action: [What you're doing about it]\n  Timeline: [When next update comes]\n\nWhat NOT to say:\nLegal review needed for:\nSuccess metrics for this response:",stackable:false},

  // ── MISCELLANEOUS EXPERT PROMPTS ──────────────────────────────────────────
  {id:330,cat:"Structure",tags:["report","professional"],name:"Professional Report Writer",desc:"Write any professional report with executive clarity.",text:"Report type: [PROGRESS / ANALYSIS / RECOMMENDATION / INCIDENT / RESEARCH]\nAudience: [WHO READS THIS]\nSituation: [CONTEXT AND WHAT PROMPTED THIS REPORT]\nKey findings: [WHAT YOU KNOW]\n\nReport structure:\n\nEXECUTIVE SUMMARY (what they need to know in 30 seconds):\n\nBACKGROUND (context — only what reader needs):\n\nFINDINGS:\n1. [Finding] — Evidence: [DATA OR OBSERVATION]\n2. [Finding] — Evidence:\n3. [Finding] — Evidence:\n\nANALYSIS (what the findings mean):\n\nRECOMMENDATIONS:\n   Priority 1: [Action] — Owner: [WHO] — By: [WHEN]\n   Priority 2:\n   Priority 3:\n\nRISKS IF NOT ACTED ON:\n\nNEXT STEPS:\n\nAPPENDIX (supporting data):",stackable:false},
  {id:331,cat:"Structure",tags:["framework","problem solving"],name:"Problem Framing Tool",desc:"Reframe a problem to reveal the real question worth solving.",text:"Problem as currently stated: [PASTE YOUR PROBLEM STATEMENT]\n\nReframe workshop:\n\n1. IS THIS THE RIGHT PROBLEM?\n   'Why is this a problem?' (ask 3 times like 5 Whys)\n   What is the problem BEHIND this problem?\n\n2. WHO OWNS THIS PROBLEM?\n   Who feels this most?\n   Who can actually solve it?\n\n3. PROBLEM STATEMENT VERSIONS:\n   Too narrow: [A version that constrains the solution space]\n   Too broad: [A version that's overwhelming]\n   Just right: [Specific + solvable + important]\n\n4. SUCCESS DEFINITION:\n   How would you know this problem is solved?\n   In measurable terms:\n\n5. CONSTRAINTS THAT ARE REAL vs. ASSUMED:\n   Real (can't change):\n   Assumed (could be challenged):\n\n6. REFRAMED PROBLEM STATEMENT:\n   'How might we [VERB] for [WHO] that [OUTCOME MEASURE]?'",stackable:true},
  {id:332,cat:"Structure",tags:["framework","communication"],name:"Situation-Complication-Resolution",desc:"Structure any communication with SCR for maximum clarity.",text:"What you need to communicate: [TOPIC]\nAudience: [WHO]\n\nSCR Structure:\n\nSITUATION (establish shared context — what we all agree is true):\n- [State what's known and uncontroversial]\n- [Set the baseline everyone accepts]\n\nCOMPLICATION (introduce the tension — what has changed or is wrong):\n- [The problem, risk, or change that creates the need to communicate]\n- [Why the situation demands a response]\n\nRESOLUTION (the answer — what to do about it):\n- [Your recommendation or finding]\n- [Specific actions and owners]\n\nWhy SCR works: It mirrors how the brain processes information — context → tension → answer.\n\nFull communication using this structure:\n[Write it out completely]",stackable:true},
  {id:333,cat:"Reasoning",tags:["mental model","decision"],name:"Decision Journal Template",desc:"Build a decision journal that accelerates your judgment over time.",text:"Decision: [WHAT YOU'RE DECIDING]\nDate: [TODAY]\nDeadline: [WHEN THIS MUST BE MADE]\n\nDecision journal entry:\n\n1. SITUATION (what's happening):\n\n2. MY OPTIONS:\n   A:\n   B:\n   C:\n\n3. THE DECISION: I choose [OPTION] because:\n\n4. KEY ASSUMPTIONS (what must be true for this to work):\n   1:\n   2:\n   3:\n\n5. EXPECTED OUTCOME: What I expect to happen, by when\n\n6. CONFIDENCE: [1–10] — Why not higher? Why not lower?\n\n7. WHAT WOULD CHANGE MY MIND: If I see [X], I'll reconsider\n\n--- REVIEW SECTION (fill in 30/90/180 days later) ---\n8. ACTUAL OUTCOME:\n9. WHAT I GOT RIGHT:\n10. WHAT I GOT WRONG:\n11. LESSON FOR NEXT TIME:",stackable:false},


  // ── COMMUNICATION ─────────────────────────────────────────────────────────
  {id:270,cat:"Writing",tags:["difficult conversation","conflict"],name:"Difficult Conversation Planner",desc:"Plan and script any hard conversation with clarity and empathy.",text:"Conversation: [WHAT NEEDS TO BE SAID]\nRelationship: [YOUR DYNAMIC WITH THIS PERSON]\nFear: [WHAT YOU'RE AFRAID WILL HAPPEN]\nDesired outcome: [WHAT SUCCESS LOOKS LIKE]\n\nPlanning:\n\n1. THE CORE MESSAGE (one sentence, no softening):\n\n2. THEIR LIKELY REACTION:\n   If defensive → response:\n   If upset → response:\n   If dismissive → response:\n\n3. SCRIPT:\nOPENER (request the conversation, not ambush):\n'I'd like to talk about [TOPIC]. Is now a good time?'\n\nCORE MESSAGE:\n'I've been thinking about [SITUATION]. My experience has been [IMPACT].'\n\nQUESTION TO CREATE DIALOGUE:\n'I want to understand your perspective. [QUESTION]'\n\nASK:\n'What I'd really appreciate going forward is [SPECIFIC CHANGE].'\n\n4. NON-NEGOTIABLES for you in this conversation:\n5. What you're willing to hear and act on:\n6. When to pause or reschedule:",stackable:false},
  {id:271,cat:"Writing",tags:["apology","repair"],name:"Apology Crafter",desc:"Write a genuine, effective apology that repairs relationships.",text:"What happened: [SITUATION]\nImpact on the other person: [HOW THEY WERE AFFECTED]\nYour role: [WHAT YOU DID OR FAILED TO DO]\n\nEffective apology structure:\n\n1. ACKNOWLEDGMENT (what exactly happened — no minimizing):\n   NOT: 'I'm sorry you feel hurt'\n   YES: 'I [specific action] and it caused [specific impact]'\n\n2. RESPONSIBILITY (own it without excuses):\n   'I was wrong to [specific behavior]'\n   [If context matters, share it AFTER taking responsibility]\n\n3. EMPATHY (show you understand the impact):\n   'I can imagine how that felt. [What they experienced].'\n\n4. COMMITMENT (specific change, not vague promise):\n   'Going forward, I will [specific behavior change]'\n\n5. REPAIR (if there's action to take):\n   'To make this right, I'd like to [specific action]'\n\nWhat NOT to include:\n- 'But' after any apology\n- Defensive explanation of your intent\n- Making them responsible for your mistake",stackable:false},
  {id:272,cat:"Writing",tags:["proposal","business"],name:"Proposal Writer",desc:"Write a compelling business or project proposal.",text:"Proposal for: [WHAT YOU'RE PROPOSING]\nClient/Stakeholder: [WHO DECIDES]\nTheir main concern: [WHAT THEY CARE MOST ABOUT]\nBudget/scope: [PARAMETERS]\n\nProposal structure:\n\nEXECUTIVE SUMMARY (half page — problem + solution + ROI):\n\nPROBLEM STATEMENT:\n- Current situation:\n- Cost of inaction:\n- Opportunity if solved:\n\nPROPOSED SOLUTION:\n- Approach:\n- Why this approach:\n- Why us/me:\n\nSCOPE OF WORK:\n- Deliverables:\n- Timeline:\n- Milestones:\n\nINVESTMENT:\n- Total cost:\n- ROI justification:\n- Payment terms:\n\nRISK MITIGATION:\n\nNEXT STEPS (one clear action):\n\nClosing line that creates momentum:",stackable:false},

  // ── INNOVATION ────────────────────────────────────────────────────────────
  {id:280,cat:"Creative",tags:["lateral thinking","innovation"],name:"Lateral Thinking Provocateur",desc:"Use provocations to escape conventional thinking.",text:"Problem or situation: [WHAT YOU'RE STUCK ON]\n\nLateral thinking provocations (PO technique):\n\nPO 1 — ESCAPE (question a fixed assumption):\n'What if [reverse the usual assumption]?'\nIdeas this triggers:\n\nPO 2 — RANDOM ENTRY (force connection with unrelated thing):\nRandom word: [PICK ANY WORD]\nForce a connection:\nIdeas:\n\nPO 3 — WISHFUL THINKING (if only...):\n'What if we could [impossible thing]?'\nHow to approximate this?\n\nPO 4 — EXAGGERATION:\n'What if [key variable] was 100x bigger/smaller?'\nWhat would we have to change?\n\nPO 5 — DISTORTION:\nChange the sequence, timing, or relationships\nIdeas:\n\nTop 3 ideas worth developing:",stackable:true},
  {id:281,cat:"Creative",tags:["concept","naming"],name:"Name Generator",desc:"Generate original, memorable names for any product, company, or concept.",text:"What needs a name: [DESCRIBE THE PRODUCT/COMPANY/CONCEPT]\nPersonality: [ADJECTIVES — e.g., bold, minimal, warm, technical]\nAvoid: [WORDS, STYLES, OR SOUNDS TO EXCLUDE]\nAudience: [WHO NEEDS TO RESONATE WITH THIS]\nCompetitors' names: [SO WE CAN DIFFERENTIATE]\n\nName categories (5 options each):\n\nDESCRIPTIVE (says what it does):\n\nMETAPHOR/ANALOGY (implies what it does):\n\nINVENTED (new word or portmanteau):\n\nCLASSICAL (Latin, Greek, or mythology):\n\nEMOTIONAL (evokes a feeling):\n\nFor the top 3 overall:\n- Name:\n- Why it works:\n- Domain availability likelihood:\n- Potential trademark issue:\n- Tagline to go with it:",stackable:false},
  {id:282,cat:"Creative",tags:["world building","fiction"],name:"World Builder",desc:"Create a rich, internally consistent fictional world.",text:"Genre: [FANTASY / SCI-FI / THRILLER / HISTORICAL / OTHER]\nCore concept: [THE UNIQUE ELEMENT THAT MAKES THIS WORLD DIFFERENT]\nMood: [TONE AND ATMOSPHERE]\n\nWorld Bible:\n\nPHYSICAL WORLD:\n- Geography and environment:\n- How it's different from our world:\n\nSOCIETY:\n- Power structure:\n- Social tensions:\n- What people want and fear:\n\nHISTORY:\n- Founding event:\n- Recent upheaval:\n- Things that are taboo or sacred:\n\nRULES OF THIS WORLD:\n- What's possible that isn't in ours:\n- What's impossible that is in ours:\n- Consequences of breaking the rules:\n\nPROTAGONIST'S PLACE:\n- Where do they fit in this world:\n- What this world has done to them:\n\nStoryhook: The event that sets everything in motion:",stackable:false},

  // ── MORE FOUNDATION ───────────────────────────────────────────────────────
  {id:290,cat:"Foundation",tags:["role","persona"],name:"Perspective Shifter",desc:"See any problem through radically different eyes.",text:"Situation or problem: [DESCRIBE]\n\nExamine from radically different perspectives:\n\n👶 CHILD (8 years old): What obvious question would they ask?\n\n🔬 SCIENTIST: What would the data say? What's the null hypothesis?\n\n🎨 ARTIST: What's the aesthetic or emotional truth here?\n\n💰 INVESTOR: What's the upside, downside, and expected value?\n\n👴 ELDER (80 years old, looking back): What will matter in 50 years?\n\n🌍 SOMEONE FROM THE OTHER SIDE: The person who disagrees most — what do they see?\n\n🤖 ALIEN: A being with no cultural assumptions — what's actually happening here?\n\nSynthesis: What do these perspectives reveal that you couldn't see before?\nBlind spot: What were you missing?",stackable:true},
  {id:291,cat:"Foundation",tags:["compression","summary"],name:"Radical Summarizer",desc:"Compress any content to its essential signal without losing meaning.",text:"Content to summarize: [PASTE TEXT OR DESCRIBE]\nOriginal length: [APPROX WORDS/PAGES]\n\nCompress to:\n\n1 PAGE summary (key ideas, supporting points, implications):\n\n1 PARAGRAPH (what matters most, the 'so what'):\n\n1 SENTENCE (the core insight):\n\n1 WORD (the concept):\n\nNow expand the 1-word insight back to 1 paragraph — does it capture the original? What's lost?\n\nPermanent headline (if this were news, the headline):\n\nAction implication: What should someone DO with this summary?",stackable:true},
  {id:292,cat:"Foundation",tags:["socratic","dialogue"],name:"Dialogue Simulator",desc:"Simulate a dialogue between two opposing viewpoints.",text:"Topic: [CONTROVERSIAL OR COMPLEX TOPIC]\nPosition A: [FIRST VIEWPOINT]\nPosition B: [OPPOSING VIEWPOINT]\n\nSimulate a rigorous but respectful dialogue:\n\nA: [Opens with strongest version of their argument]\nB: [Responds, steelmans A then presents counter]\nA: [Addresses counter, finds common ground]\nB: [Acknowledges common ground, sharpens remaining disagreement]\nA: [Asks the question that gets to the root]\nB: [Answers honestly, including what they're uncertain about]\n\nNARRATOR: What this dialogue reveals about the real disagreement:\n\nPoints of genuine agreement:\nIrreducible disagreement:\nBest question that would resolve it, if answerable:",stackable:true},
  {id:293,cat:"Foundation",tags:["imagination","counterfactual"],name:"Counterfactual Explorer",desc:"Change one thing and trace the consequences through history or systems.",text:"Event or decision to change: [WHAT HAPPENED THAT YOU'RE CHANGING]\nThe counterfactual: [WHAT WOULD HAVE HAPPENED INSTEAD]\nDomain: [HISTORY / BUSINESS / PERSONAL / TECHNOLOGY]\n\nTrace the consequences:\n\nIMMEDIATE EFFECT (1st order): What changes right away?\n\nSECOND-ORDER EFFECTS: What does that change trigger?\n\nTHIRD-ORDER EFFECTS: The cascading implications\n\nBUTTERFLY EFFECTS: Unlikely but possible consequences\n\nWHAT DOESN'T CHANGE: What's robust to this alteration?\n\nCONVERGENCE QUESTION: Does history/the system find a similar endpoint anyway, or does this fork permanently?\n\nLESSON: What does this thought experiment reveal about how the real world works?",stackable:true},

  // ── HEALTH & WELLNESS ─────────────────────────────────────────────────────
  {id:295,cat:"Psychology",tags:["stress","resilience"],name:"Stress Response Optimizer",desc:"Build a personalized stress management and resilience system.",text:"Stressor: [WHAT'S CAUSING STRESS]\nFrequency: [HOW OFTEN THIS HITS]\nPhysical symptoms: [HOW STRESS SHOWS UP IN YOUR BODY]\nCurrent coping: [WHAT YOU DO NOW]\n\nPersonalized system:\n\n1. STRESS AUDIT:\n   Real threat vs. perceived threat: Which is this?\n   Controllable vs. uncontrollable: Which elements can you affect?\n\n2. IMMEDIATE INTERVENTIONS (use in the moment):\n   Physiological: [Breathing, movement, cold water]\n   Cognitive: [Reframe, time-box the worry]\n   Behavioral: [Action to take]\n\n3. DAILY PRACTICES (prevent accumulation):\n   Morning:\n   Evening:\n   Weekly:\n\n4. RESILIENCE BUILDERS (long-term):\n   Sleep, exercise, nutrition, social connection\n\n5. ENVIRONMENT DESIGN: Change the context, not just the response\n\n6. BOUNDARIES: What to say no to\n\n7. SUPPORT SYSTEM: Who to call when it's acute",stackable:false},
  {id:296,cat:"Psychology",tags:["creativity","flow"],name:"Flow State Designer",desc:"Design conditions that reliably produce your best creative work.",text:"Work type: [WHAT YOU DO WHEN IN FLOW]\nBest flow experiences: [DESCRIBE A TIME IT WORKED]\nFlow killers: [WHAT BREAKS YOUR CONCENTRATION]\nAvailable daily time: [HOURS]\n\nFlow system:\n\n1. CHALLENGE-SKILL BALANCE:\n   Am I bored (too easy) or anxious (too hard)?\n   Right calibration for your current level:\n\n2. ENVIRONMENT DESIGN:\n   Physical space:\n   Sound/music:\n   Devices and notifications:\n   Temperature/lighting:\n\n3. ENTRY RITUAL (15-min sequence to prime flow):\n   Step 1:\n   Step 2:\n   Step 3:\n\n4. SESSION STRUCTURE:\n   Duration: [90 min blocks, Pomodoro, etc.]\n   Pre-commit to: [Specific output]\n   Exit criteria: [When you're done]\n\n5. RECOVERY: What you do between sessions to restore\n\n6. PROTECTION: How you defend this time from interruptions",stackable:false},


  // ── SALES & MARKETING ────────────────────────────────────────────────────
  {id:210,cat:"Marketing",tags:["positioning","messaging"],name:"Positioning Statement",desc:"Craft a sharp, differentiated positioning statement for any product.",text:"Product: [NAME]\nCategory: [WHAT TYPE OF PRODUCT IS IT]\nTarget customer: [SPECIFIC PERSON, NOT 'EVERYONE']\nPrimary competitor: [WHAT THEY COMPARE YOU TO]\nKey differentiator: [WHAT ONLY YOU DO OR DO BEST]\nProof point: [EVIDENCE IT'S TRUE]\n\nPositioning statement:\n'For [TARGET CUSTOMER] who [PROBLEM OR DESIRE],\n[PRODUCT] is the [CATEGORY] that [KEY BENEFIT]\nunlike [COMPETITOR], we [DIFFERENTIATOR].'\n\nMessaging hierarchy:\n- Headline (6 words or fewer):\n- Subhead (one sentence, the 'so what'):\n- Body copy (2–3 sentences, the 'how'):\n\nMessage-market fit test: Read this to a target customer. Do they lean forward or glaze over?",stackable:true},
  {id:211,cat:"Marketing",tags:["SEO","content"],name:"SEO Content Brief",desc:"Create a complete content brief for any target keyword.",text:"Target keyword: [PRIMARY KEYWORD]\nSecondary keywords: [RELATED TERMS]\nSearch intent: [INFORMATIONAL / COMMERCIAL / NAVIGATIONAL / TRANSACTIONAL]\nTarget audience: [WHO IS SEARCHING THIS]\nBusiness goal: [WHAT WE WANT THEM TO DO AFTER READING]\n\nContent brief:\n\n1. TITLE TAG (60 chars max, keyword near front):\n2. META DESCRIPTION (155 chars, includes keyword + CTA):\n3. H1 (different from title tag, keyword-rich):\n\n4. OUTLINE:\n   H2: [Section]\n     H3: [Subsection]\n   ...\n\n5. WORD COUNT TARGET: [Based on SERP analysis]\n6. INTERNAL LINKS: [Relevant existing pages to link to]\n7. FEATURED SNIPPET OPPORTUNITY: [Format for position zero]\n8. E-E-A-T SIGNALS: [Expertise signals to include]\n9. FAQ SECTION: [5 questions from People Also Ask]",stackable:false},
  {id:212,cat:"Marketing",tags:["ads","copywriting"],name:"Ad Copy Generator",desc:"Write high-performing ad copy for any platform and audience.",text:"Product/Service: [WHAT YOU'RE ADVERTISING]\nPlatform: [GOOGLE / META / LINKEDIN / TIKTOK]\nAudience: [WHO YOU'RE TARGETING]\nObjective: [AWARENESS / CLICKS / CONVERSIONS]\nKey benefit: [MAIN VALUE PROP]\nOffer: [DISCOUNT, FREE TRIAL, GUARANTEE]\n\nAd copy set (3 variations to A/B test):\n\nVARIATION 1 — Problem-focused:\nHeadline:\nBody:\nCTA:\n\nVARIATION 2 — Benefit-focused:\nHeadline:\nBody:\nCTA:\n\nVARIATION 3 — Social proof / FOMO:\nHeadline:\nBody:\nCTA:\n\nHook for video ad (first 3 seconds):\nThumb-stop visual concept:",stackable:false},
  {id:213,cat:"Marketing",tags:["funnel","conversion"],name:"Conversion Audit",desc:"Systematically identify and fix conversion killers in any funnel.",text:"Funnel to audit: [DESCRIBE THE STEPS]\nCurrent conversion rate: [FROM X TO Y]\nTraffic source: [WHERE PEOPLE COME FROM]\nAverage order value: [IF RELEVANT]\n\nAudit each stage:\n\nAWARENESS:\n- Message-market fit: Does the ad/content match the audience?\n- First impression: What does someone think in 5 seconds?\n\nINTEREST:\n- Hook strength: Does the opening earn continued attention?\n- Clarity: Is it obvious what this is and who it's for?\n\nDESIRE:\n- Benefits vs features: Are you selling outcomes?\n- Proof: Is there enough credibility?\n\nACTION:\n- CTA clarity: Is one action obvious?\n- Friction: What's making people hesitate?\n- Trust signals: Sufficient for the ask?\n\nTOP 3 TESTS to run this week ranked by expected impact:",stackable:true},
  {id:214,cat:"Marketing",tags:["email","sequence"],name:"Email Nurture Sequence",desc:"Design a 5-email nurture sequence that builds trust and drives conversion.",text:"Product: [WHAT YOU SELL]\nLead source: [HOW THEY OPTED IN]\nBuying cycle: [HOW LONG DOES IT TAKE TO BUY]\nMain objection: [BIGGEST REASON THEY DON'T BUY]\n\nSequence:\n\nEMAIL 1 (Day 0 — Welcome + value):\nSubject:\nCore message:\nCTA:\n\nEMAIL 2 (Day 2 — Problem deepening):\nSubject:\nCore message:\nCTA:\n\nEMAIL 3 (Day 4 — Solution + proof):\nSubject:\nCore message:\nCTA:\n\nEMAIL 4 (Day 7 — Objection handling):\nSubject:\nCore message:\nCTA:\n\nEMAIL 5 (Day 10 — Urgency + offer):\nSubject:\nCore message:\nCTA:\n\nUnsubscribe reason to watch for:",stackable:false},

  // ── LEADERSHIP ────────────────────────────────────────────────────────────
  {id:220,cat:"Leadership",tags:["vision","communication"],name:"Vision Statement Crafter",desc:"Write a vision statement that inspires and aligns a team.",text:"Organization/team: [NAME]\nWhat you do: [MISSION]\nWho you serve: [CUSTOMERS/STAKEHOLDERS]\nWorldview: [BELIEF ABOUT THE WORLD THAT DRIVES YOU]\nAmbition: [THE BIG HAIRY AUDACIOUS GOAL]\n\nVision statement (3 versions):\n\nBOLD (provocative, big):\nCLEAR (concrete, understandable):\nINSPIRING (emotional, memorable):\n\nTest: Can everyone on the team recite it? Does it guide decisions when leadership isn't in the room?\n\nComplement — Mission statement (what we do, for whom, why it matters):\nValues (3 non-generic behaviors that define the culture):\nNorth Star Metric (one number that captures progress):",stackable:false},
  {id:221,cat:"Leadership",tags:["1:1","management"],name:"1:1 Meeting Framework",desc:"Run 1:1s that actually develop people and build trust.",text:"Team member: [ROLE, TIME ON TEAM]\nRecent work: [WHAT THEY'VE BEEN WORKING ON]\nKnown challenges: [WHAT THEY'RE STRUGGLING WITH]\nDevelopment goal: [WHAT THEY'RE WORKING TOWARD]\n\nAgenda (45 min):\n\n0–5: THEIR agenda (what's on their mind — you don't go first)\n5–15: PROGRESS on their top priority\n15–25: OBSTACLE deep-dive (pick one, go deep)\n25–35: DEVELOPMENT conversation\n  - What did you learn this week?\n  - Where are you stuck growing?\n  - What would stretch you?\n35–40: MANAGER items (only if urgent)\n40–45: CLOSE — 1 commitment each\n\nQuestions that unlock honest conversation:\n- 'What's the thing you're least excited to tell me?'\n- 'If you were me, what would you do differently?'\n- 'On a scale of 1–10, how do you feel about [project]? Why not a [+1]?'\n\nRed flags to watch for:",stackable:false},
  {id:222,cat:"Leadership",tags:["culture","team"],name:"Team Health Diagnostic",desc:"Identify and fix team dysfunction before it becomes a crisis.",text:"Team: [SIZE, STRUCTURE, TENURE]\nContext: [WHAT THE TEAM IS WORKING ON]\nSymptoms you're seeing: [WHAT SEEMS OFF]\n\nDiagnostic across Lencioni's 5 dysfunctions:\n\n1. ABSENCE OF TRUST:\n   Signs: [What indicates low trust]\n   Intervention: [What to do]\n\n2. FEAR OF CONFLICT:\n   Signs: [Symptoms]\n   Intervention:\n\n3. LACK OF COMMITMENT:\n   Signs:\n   Intervention:\n\n4. AVOIDANCE OF ACCOUNTABILITY:\n   Signs:\n   Intervention:\n\n5. INATTENTION TO RESULTS:\n   Signs:\n   Intervention:\n\nPRIORITY DIAGNOSIS: Which dysfunction is root cause?\nFIRST 30 DAYS: Specific actions to take\nMEASUREMENT: How will you know it's improving?",stackable:true},

  // ── RESEARCH ──────────────────────────────────────────────────────────────
  {id:230,cat:"Research",tags:["interview","qualitative"],name:"User Interview Guide",desc:"Design a user interview that reveals real insights, not surface opinions.",text:"Research question: [WHAT YOU WANT TO LEARN]\nUser type: [WHO YOU'RE INTERVIEWING]\nProduct/context: [WHAT THIS IS ABOUT]\n\nInterview guide:\n\nOPENER (5 min):\n- Build rapport, explain purpose, get recording consent\n- 'Tell me about yourself and your role in [DOMAIN]'\n\nCONTEXT QUESTIONS (10 min):\n- 'Walk me through a typical [RELEVANT ACTIVITY] for you'\n- 'What tools do you use? Why those?'\n\nPROBLEM EXPLORATION (15 min):\n- 'Tell me about the last time you [RELEVANT BEHAVIOR]'\n- 'What was hard about that?'\n- 'What did you do to try to solve it?'\n- 'How did that go?'\n\nDEEP DIVE (10 min):\n- 'Why is [PAIN] a problem for you?'\n- 'What would be different if this were solved?'\n\nCLOSE (5 min):\n- 'What's the one thing we haven't talked about that I should know?'\n- 'Who else should I talk to?'\n\nNON-LEADING PROBES: 'Tell me more.' 'What do you mean by that?' 'Can you give me an example?'",stackable:false},
  {id:231,cat:"Research",tags:["survey","quantitative"],name:"Survey Designer",desc:"Design a survey that generates actionable, unbiased data.",text:"Research goal: [WHAT DECISIONS THIS WILL INFORM]\nTarget respondents: [WHO WILL ANSWER]\nNumber of questions budget: [MAX QUESTIONS]\n\nSurvey design:\n\n1. SCREENER (if needed): 1–2 questions to qualify respondents\n\n2. CORE QUESTIONS:\n   Q1 [Type: Rating/Scale/Multiple choice/Open]:\n   Question:\n   Why it's included:\n\n   [Repeat for each question]\n\n3. QUESTION ORDER: Start broad → specific → demographic at end\n\n4. BIAS CHECK for each question:\n   - Leading language?\n   - Double-barreled?\n   - Assumptions embedded?\n   - Scale anchored correctly?\n\n5. ANALYSIS PLAN: How will you analyze each question type?\n\n6. OPEN-END ANALYSIS: How to code qualitative responses\n\n7. SAMPLE SIZE: Minimum for statistical significance\n\nPilot test questions: 5 things to test before full launch",stackable:false},
  {id:232,cat:"Research",tags:["data analysis","insight"],name:"Data Insight Extractor",desc:"Pull meaningful insights from any dataset or report.",text:"Data source: [DESCRIBE THE DATA]\nBusiness question: [WHAT YOU WANT TO KNOW]\nKey metrics available: [LIST THEM]\n\nAnalysis:\n\n1. DESCRIPTIVE (what happened):\n   Key stats: mean, median, range, trends\n   Notable patterns:\n\n2. DIAGNOSTIC (why it happened):\n   Correlation analysis:\n   Segments that behave differently:\n   Time-based factors:\n\n3. PREDICTIVE (what will happen):\n   Extrapolation of current trend:\n   Leading indicators:\n   Confidence level:\n\n4. PRESCRIPTIVE (what to do):\n   Top insight → Recommended action:\n   Second insight → Recommended action:\n\n5. VISUALIZATION PLAN: Best chart type for each insight\n\n6. CAVEATS: Data limitations and what they mean for conclusions\n\n7. NEXT ANALYSIS: What question this raises that needs answering",stackable:true},

  // ── PERSONAL DEVELOPMENT ──────────────────────────────────────────────────
  {id:240,cat:"Psychology",tags:["journaling","reflection"],name:"Weekly Review",desc:"Structured weekly reflection for continuous personal growth.",text:"Week of: [DATES]\n\n1. WINS (big and small — don't skip this):\n   Biggest win:\n   Underrated win people didn't see:\n\n2. MISSES:\n   What didn't get done and why:\n   What I'd do differently:\n\n3. ENERGY AUDIT:\n   What gave me energy this week:\n   What drained me:\n   What this tells me:\n\n4. LEARNING:\n   Most important thing I learned:\n   Question I'm still sitting with:\n\n5. RELATIONSHIPS:\n   Someone I should reach out to:\n   Relationship I should invest in more:\n\n6. NEXT WEEK:\n   One thing that, if accomplished, makes next week a success:\n   What I'm saying NO to next week:\n\n7. GRATITUDE (3 specific things):",stackable:false},
  {id:241,cat:"Psychology",tags:["values","purpose"],name:"Values Clarifier",desc:"Identify your core values and how to live them deliberately.",text:"Context: [LIFE STAGE, KEY DECISIONS AHEAD]\n\nValues discovery:\n\n1. PEAK EXPERIENCES: Describe 3 moments you felt most alive/proud\n   What values were being honored?\n\n2. ANGER SIGNALS: What makes you most angry or frustrated?\n   What value is being violated?\n\n3. ADMIRATION: Who do you most admire and why?\n   What values do they embody?\n\n4. NON-NEGOTIABLES: What would you never compromise on?\n\n5. EULOGY TEST: What do you want people to say at your funeral?\n\nEMERGING VALUES (top 5):\n\nFor each value:\n- Name:\n- What it means to you specifically:\n- How you live it today:\n- Gap: Where you're not living it:\n- One practice to honor it more:\n\nCORE VALUE (the one that organizes the rest):",stackable:false},
  {id:242,cat:"Psychology",tags:["decision","life"],name:"Life Design Framework",desc:"Make major life decisions with clarity and intentionality.",text:"Decision: [THE MAJOR CHOICE YOU'RE FACING]\nStage of life: [AGE, SITUATION, CONSTRAINTS]\nNon-negotiables: [WHAT CANNOT BE COMPROMISED]\n\nDesign process:\n\n1. ODYSSEY PLANNING (3 futures):\n   Plan A: Current path continued for 5 years → Where does it go?\n   Plan B: What if Plan A became impossible? What would you do?\n   Plan C: What would you do if money and reputation didn't matter?\n\n2. CONFIDENCE RATING (1–10) for each plan:\n   - How confident you could execute it?\n   - How engaged you'd be?\n   - How much it honors your values?\n\n3. QUESTIONS THAT MATTER:\n   What would you regret not trying?\n   Who has done this well? What can you learn?\n   What are you afraid of? Is that fear protecting you or limiting you?\n\n4. PROTOTYPE: What's the smallest action to test this path?\n\n5. DECISION: Based on this, I will [ACTION] by [DATE]",stackable:false},

  // ── TECHNICAL WRITING ─────────────────────────────────────────────────────
  {id:250,cat:"Writing",tags:["documentation","technical"],name:"Technical Doc Writer",desc:"Write clear, complete technical documentation for any system or API.",text:"System/API: [NAME AND PURPOSE]\nAudience: [WHO READS THIS — devs, users, admins]\nDocument type: [README / API DOCS / TUTORIAL / RUNBOOK]\n\nDocument structure:\n\nOVERVIEW (2–3 sentences: what it does, why it exists):\n\nQUICK START (fastest path to value):\n  Prerequisites:\n  Step 1:\n  Step 2:\n  Expected result:\n\nCORE CONCEPTS (2–5 key concepts to understand first):\n\nREFERENCE:\n  [Endpoint/Function/Command]: [Description, params, returns, example]\n\nEXAMPLES (complete, copy-pasteable):\n\nTROUBLESHOOTING (top 5 errors with solutions):\n\nCHANGELOG / VERSIONING:\n\nDocs anti-patterns to avoid:\n- Assuming too much knowledge\n- Tutorial that doesn't run\n- Missing error states",stackable:false},
  {id:251,cat:"Writing",tags:["presentation","slides"],name:"Presentation Architect",desc:"Structure any presentation for maximum impact and retention.",text:"Presentation: [TOPIC]\nAudience: [WHO THEY ARE, WHAT THEY CARE ABOUT]\nGoal: [WHAT YOU WANT THEM TO DO OR BELIEVE AFTER]\nTime: [LENGTH]\nFormat: [SLIDES / TALK / HYBRID]\n\nStructure:\n\nOPENING (first 60 seconds):\n- Hook: [Startling fact, story, question, or bold claim]\n- Stakes: [Why this matters to them right now]\n- Promise: [What they'll get from this presentation]\n\nBODY:\n- Section 1: [Title] — key insight + one proof point\n- Section 2: [Title] — key insight + one proof point\n- Section 3: [Title] — key insight + one proof point\n\nTRANSITIONS between each section:\n\nCLOSING:\n- Callback to opening:\n- Summary (3 things, max):\n- Single call to action:\n- Memorable last line:\n\nSlide design principle for each section:\nQ&A prep — 5 hardest questions to prepare for:",stackable:false},

  // ── ADVANCED CONTINUED ────────────────────────────────────────────────────
  {id:260,cat:"Advanced",tags:["first principles","decomposition"],name:"First Principles Deconstructor",desc:"Break any problem to its atomic truths and rebuild from scratch.",text:"Problem or assumption to deconstruct: [STATE IT]\nDomain: [FIELD OR CONTEXT]\n\nDeconstruction:\n\n1. IDENTIFY THE ASSUMPTION:\n   What is everyone taking for granted here?\n\n2. QUESTION THE ASSUMPTION:\n   Why does it have to be this way?\n   Has it always been this way?\n   What evidence supports it?\n   What would have to be true for it to be wrong?\n\n3. ATOMIC TRUTHS:\n   Strip back to undeniable fundamentals:\n   [Truth 1]: Cannot be broken down further\n   [Truth 2]:\n   [Truth 3]:\n\n4. REBUILD:\n   Starting only from atomic truths, what would we design?\n   What can we create that ignores conventional assumptions?\n\n5. GAP ANALYSIS:\n   Conventional approach → First principles approach\n   Where is the leverage? Where is the cost?\n\nElon Musk battery cost example applied to [YOUR DOMAIN]:",stackable:true},
  {id:261,cat:"Advanced",tags:["analogical","cross-domain"],name:"Cross-Domain Innovator",desc:"Steal solutions from other fields to solve your problem.",text:"Your problem: [DESCRIBE PRECISELY]\nYour industry: [FIELD]\n\nAnalogical thinking:\n\n1. What is the underlying structure of this problem?\n   (Separate it from the domain-specific surface)\n\n2. ANALOGOUS DOMAINS: Where has a similar structure been solved?\n   Nature/biology:\n   Military/strategy:\n   Architecture/engineering:\n   Sports/games:\n   Other industries:\n\n3. For each analog, extract the solution principle:\n   Domain: [NAME] → Solution mechanism: [HOW THEY SOLVED IT]\n   → Adapted to my problem: [HOW THIS APPLIES]\n\n4. HYBRID SOLUTION: Combine the best of 2 analogs\n\n5. CONSTRAINTS CHECK: What makes this work in source domain that may not transfer?\n\nMost promising analog:\nMinimum viable test:",stackable:true},
  {id:262,cat:"Advanced",tags:["pre-mortem","risk"],name:"Pre-Mortem Analysis",desc:"Imagine failure vividly, then work backwards to prevent it.",text:"Plan/project: [DESCRIBE]\nLaunch/execution date: [WHEN]\nStakes: [WHAT'S AT RISK]\n\nPre-mortem:\n\nImagine it is 12 months from now and this has completely failed.\n\n1. VIVID FAILURE DESCRIPTION:\n   What exactly happened? How bad is it?\n\n2. FAILURE CAUSES (brainstorm 10–15, no filter):\n   Internal failures:\n   External surprises:\n   Execution failures:\n   Assumption failures:\n\n3. PRIORITIZE BY LIKELIHOOD × IMPACT:\n   Red zone (must prevent):\n   Yellow zone (monitor):\n   Green zone (accept):\n\n4. PREVENTION PLAN for each Red zone item:\n   Risk → Specific mitigation → Owner → Deadline\n\n5. EARLY WARNING SIGNALS:\n   If [signal] happens by [date], escalate immediately\n\n6. CIRCUIT BREAKERS: Decision points to kill or pivot",stackable:true},
  {id:263,cat:"Advanced",tags:["network","influence"],name:"Network Effect Designer",desc:"Build systems where value grows as users grow.",text:"Product/platform: [DESCRIBE]\nCurrent users: [NUMBER]\nValue mechanism: [HOW USERS ADD VALUE FOR OTHER USERS]\n\nNetwork effect design:\n\n1. TYPE OF NETWORK EFFECT:\n   Direct / Indirect / Data / Platform / Bandwagon\n\n2. COLD START PROBLEM:\n   What's the minimum viable network?\n   Which side to seed first?\n   Niche to dominate first:\n\n3. VALUE CREATION:\n   N=1 value: What does one user get with no others?\n   N=10: How does value change?\n   N=1000: Qualitative value shift?\n\n4. RETENTION MECHANICS:\n   What makes users impossible to leave?\n   What do they lose by churning?\n\n5. VIRALITY:\n   K-factor: [Invites sent × conversion rate]\n   Viral loop length: [How many steps to a new user]\n   Natural invite moments:\n\n6. DEFENSIVE MOAT:\n   When does the network become unassailable?\n   What would it take for a competitor to replicate it?",stackable:true},

  // ── APP BUILDER ───────────────────────────────────────────────────────────
  {id:121,cat:"App Builder",tags:["product","MVP"],name:"MVP Spec Writer",desc:"Turn a vague idea into a concrete MVP specification.",text:"App idea: [YOUR IDEA]\nTarget user: [WHO IS THIS FOR]\nCore problem solved: [THE PAIN POINT]\n\nGenerate:\n\n1. ELEVATOR PITCH (1 sentence)\n2. CORE USER STORY: 'As a [user], I want to [action] so that [outcome]'\n3. MVP FEATURES (max 5 — ruthlessly cut everything else):\n   Feature 1: [Name] — Why essential:\n   ...\n4. OUT OF SCOPE (v1): What to explicitly exclude\n5. SUCCESS METRICS: How you know it's working\n6. TECH STACK RECOMMENDATION: Simplest stack to ship in 2 weeks\n7. BIGGEST RISK: What will kill this if you're wrong about it",stackable:true},
  {id:122,cat:"App Builder",tags:["UX","user flow"],name:"User Flow Mapper",desc:"Map complete user journeys from entry to value.",text:"App: [APP NAME]\nUser type: [WHO]\nGoal: [WHAT THEY WANT TO ACCOMPLISH]\n\nMap the complete flow:\n\nENTRY POINTS:\n- How does user arrive?\n- What state are they in?\n\nSTEP-BY-STEP JOURNEY:\n1. [Screen/Action] → Decision point? → Next\n2. ...\n\nHAPPY PATH: Fastest route to value\nFRICTION POINTS: Where users drop off\nERROR STATES: What happens when things go wrong\nRETURN PATH: How user comes back\n\nOPTIMIZATION OPPORTUNITIES: Top 3 UX improvements",stackable:true},
  {id:123,cat:"App Builder",tags:["schema","database"],name:"Data Model Designer",desc:"Design a normalized, scalable data model for any application.",text:"App description: [WHAT IT DOES]\nCore entities: [LIST THE MAIN THINGS IT TRACKS]\nKey user actions: [WHAT USERS DO]\n\nData model:\n\nFor each entity:\nEntity: [NAME]\nFields: [field: type — purpose]\nRelationships: [1:1 / 1:many / many:many with what]\nIndexes: [Which fields to index and why]\n\nKey queries this supports:\n1. [Query description]\n2. ...\n\nScaling considerations at 1M records:\nMigration strategy as schema evolves:",stackable:true},
  {id:124,cat:"App Builder",tags:["prompt","AI product"],name:"AI Feature Designer",desc:"Design AI-powered features that solve real user problems.",text:"App: [APP NAME AND PURPOSE]\nUser pain point: [WHAT FRUSTRATES USERS]\nProposed AI feature: [YOUR IDEA]\n\nDesign:\n\n1. FEATURE DEFINITION: What exactly does it do?\n2. TRIGGER: When does it activate?\n3. INPUT: What data does it need?\n4. AI TASK: What is the model asked to do?\n5. OUTPUT FORMAT: What does the user see?\n6. FAILURE MODES: What if AI gets it wrong?\n7. FALLBACK: Non-AI fallback behavior\n8. LATENCY BUDGET: Acceptable response time\n9. COST ESTIMATE: Tokens × price per call\n10. A/B TEST: How to validate it improves the metric",stackable:true},
  {id:125,cat:"App Builder",tags:["launch","go-to-market"],name:"Launch Checklist",desc:"Complete pre-launch verification across product, tech, and marketing.",text:"Product: [NAME]\nLaunch date: [DATE]\nTarget audience: [WHO]\n\nPre-launch checklist:\n\n🔧 TECHNICAL:\n□ Core flows tested on mobile + desktop\n□ Error states handled gracefully\n□ Analytics events firing\n□ Performance: LCP < 2.5s\n□ Security: No exposed keys/data\n□ Backups configured\n\n📣 MARKETING:\n□ Landing page live with clear value prop\n□ SEO: Title, meta, OG tags\n□ Social proof element (even one testimonial)\n□ Email capture working\n□ Launch post drafted for each channel\n\n📊 MEASUREMENT:\n□ Conversion funnel tracked\n□ Success metric defined\n□ Baseline established\n\nTop 3 risks if we launch tomorrow:",stackable:false},

  // ── WRITING ───────────────────────────────────────────────────────────────
  {id:130,cat:"Writing",tags:["email","persuasion"],name:"High-Convert Email",desc:"Write emails people actually open, read, and act on.",text:"Email goal: [WHAT YOU WANT THE READER TO DO]\nAudience: [WHO THEY ARE]\nContext: [RELATIONSHIP + WHAT THEY ALREADY KNOW]\nTone: [FORMAL / CONVERSATIONAL / URGENT]\n\nWrite:\n\nSUBJECT LINE (3 options — short, curiosity, benefit-driven):\n\nOPENING (hook in 1–2 lines — no 'I hope this email finds you well'):\n\nBODY:\n- Lead with their problem, not your solution\n- One idea per paragraph\n- Proof point or specificity that builds credibility\n\nCTA (one clear action, frictionless):\n\nSIGNATURE:\n\nP.S. (optional but high-read): [Reinforce CTA or add urgency]",stackable:false},
  {id:131,cat:"Writing",tags:["essay","argument"],name:"Argument Builder",desc:"Construct a logically airtight argument on any topic.",text:"Position to argue: [YOUR CLAIM]\nAudience: [WHO NEEDS CONVINCING]\nMain objection they'll raise: [ANTICIPATED PUSHBACK]\n\nStructure:\n\n1. CLAIM (clear, falsifiable statement):\n2. GROUNDS (empirical evidence or data):\n3. WARRANT (logical link from grounds to claim):\n4. BACKING (additional support for the warrant):\n5. QUALIFIER (how certain are you? Under what conditions?):\n6. REBUTTAL (steelman the objection, then answer it):\n\nOpenning paragraph that earns attention:\nClosing that calls to action:",stackable:true},
  {id:132,cat:"Writing",tags:["copywriting","landing page"],name:"Landing Page Copy",desc:"Write conversion-optimized copy for any product or service.",text:"Product/Service: [WHAT YOU OFFER]\nTarget customer: [WHO THEY ARE — be specific]\nCore pain point: [WHAT KEEPS THEM UP AT NIGHT]\nUnique mechanism: [HOW YOUR SOLUTION WORKS DIFFERENTLY]\n\nWrite full landing page copy:\n\nHEADLINE (outcome + timeframe or specificity):\nSUBHEADLINE (expand the promise):\n\nPROBLEM BLOCK (agitate the pain):\nSOLUTION BLOCK (introduce the mechanism):\n\nFEATURES → BENEFITS (3 bullets: feature: so that: which means:):\n\nSOCIAL PROOF placeholder:\nOBJECTION HANDLING (top 2 doubts):\nCTA BUTTON TEXT + surrounding microcopy:\nGUARANTEE or risk reversal:",stackable:false},
  {id:133,cat:"Writing",tags:["thread","social"],name:"Viral Thread Writer",desc:"Write Twitter/X threads that teach, engage, and spread.",text:"Topic: [WHAT YOU WANT TO TEACH]\nAudience: [WHO WILL READ THIS]\nCore insight: [THE NON-OBVIOUS THING YOU KNOW]\n\nThread structure:\n\nTWEET 1 (hook — bold claim, surprising stat, or contrarian take):\n\nTWEETS 2–7 (the actual value — one idea per tweet, build logically):\n2:\n3:\n4:\n5:\n6:\n7:\n\nTWEET 8 (the turn — where most people go wrong):\nTWEET 9 (your system or framework):\nTWEET 10 (CTA — what to do next + follow for more):\n\nRe-hook options (quote-tweet opener):\nBest image/visual to accompany tweet 1:",stackable:false},
  {id:134,cat:"Writing",tags:["storytelling","narrative"],name:"Story Arc Builder",desc:"Build a compelling narrative arc for any topic or presentation.",text:"Story subject: [WHAT THIS IS ABOUT]\nAudience: [WHO'S LISTENING]\nDesired feeling at end: [INSPIRED / CONVINCED / MOVED / INFORMED]\n\nNarrative arc:\n\nACT 1 — SETUP:\n- Character (who we care about):\n- Normal world:\n- Inciting incident (what disrupts it):\n\nACT 2 — CONFRONTATION:\n- Stakes (what's at risk):\n- Obstacle (what makes it hard):\n- Dark moment (lowest point):\n\nACT 3 — RESOLUTION:\n- Turning point (what changes):\n- Climax (the key moment):\n- New normal (how the world is different):\n\nOpening line that earns attention:\nClosing line that sticks:",stackable:true},

  // ── BUSINESS & STRATEGY ───────────────────────────────────────────────────
  {id:140,cat:"Strategy",tags:["business model","canvas"],name:"Business Model Canvas",desc:"Complete business model analysis using the 9-block canvas.",text:"Business: [NAME AND DESCRIPTION]\n\nBusiness Model Canvas:\n\n💰 REVENUE STREAMS:\n   How does it make money? Pricing model?\n\n👥 CUSTOMER SEGMENTS:\n   Who are the most important customers?\n\n🎯 VALUE PROPOSITIONS:\n   What value do we deliver? Which problems do we solve?\n\n📡 CHANNELS:\n   How do we reach our customer segments?\n\n🤝 CUSTOMER RELATIONSHIPS:\n   What type of relationship does each segment expect?\n\n🔑 KEY RESOURCES:\n   What assets do we need?\n\n⚙️ KEY ACTIVITIES:\n   What must we do well?\n\n🤝 KEY PARTNERSHIPS:\n   Who are our key partners and suppliers?\n\n💸 COST STRUCTURE:\n   What are the most important costs?\n\nRISKIEST ASSUMPTION to validate first:",stackable:true},
  {id:141,cat:"Strategy",tags:["pricing","positioning"],name:"Pricing Strategy Designer",desc:"Set optimal pricing with psychology, positioning, and competitive context.",text:"Product/service: [DESCRIBE]\nTarget customer: [WHO AND THEIR PRICE SENSITIVITY]\nCompetitors' pricing: [RANGE IN MARKET]\nValue delivered: [WHAT IT'S WORTH TO THE CUSTOMER]\nBusiness model: [ONE-TIME / SUBSCRIPTION / USAGE-BASED]\n\nPricing analysis:\n\n1. VALUE-BASED CEILING: What is the customer willing to pay?\n2. COST FLOOR: Minimum viable margin\n3. COMPETITIVE ANCHOR: Where do competitors land?\n4. POSITIONING CHOICE: Premium / Mid / Penetration\n5. PRICE ARCHITECTURE: Tiers with names, features, prices\n6. PSYCHOLOGICAL TACTICS: Anchoring, charm pricing, decoy\n7. DISCOUNT POLICY: When and how much\n8. PRICE INCREASE STRATEGY: How to raise prices without churn",stackable:true},
  {id:142,cat:"Strategy",tags:["competitive","analysis"],name:"Competitor Intelligence",desc:"Deep competitive analysis to find your strategic edge.",text:"Your product: [DESCRIBE]\nTop competitors: [LIST 3–5]\nMarket: [CATEGORY]\n\nFor each competitor:\n\nCompetitor: [NAME]\n- Positioning: How they describe themselves\n- Strengths: What they do well\n- Weaknesses: Where they fall short\n- Pricing: Model and range\n- Customer complaints: What reviewers hate\n- Recent moves: Product or strategy changes\n\nCOMPETITIVE MAP:\nHorizontal axis: [Dimension 1]\nVertical axis: [Dimension 2]\nWhere each player sits:\n\nWHITE SPACE: Uncontested positioning available\nYOUR EDGE: Unique combination of attributes\nMOAT STRATEGY: How to make your position defensible",stackable:true},
  {id:143,cat:"Strategy",tags:["OKR","goals"],name:"OKR Framework",desc:"Set ambitious, measurable Objectives and Key Results.",text:"Context: [TEAM / COMPANY / PERSONAL]\nTime period: [QUARTER / YEAR]\nNorth Star: [ULTIMATE GOAL]\nCurrent biggest challenge: [MAIN OBSTACLE]\n\nOKR SET:\n\nOBJECTIVE 1 (qualitative, inspiring):\n  KR 1.1: [Metric] from [X] to [Y] by [DATE]\n  KR 1.2: [Metric] from [X] to [Y]\n  KR 1.3: [Metric] from [X] to [Y]\n\nOBJECTIVE 2:\n  KR 2.1:\n  KR 2.2:\n  KR 2.3:\n\nOBJECTIVE 3:\n  KR 3.1:\n  KR 3.2:\n  KR 3.3:\n\nSANITY CHECK:\n- Are these 70% achievable? (Not guaranteed, not impossible)\n- Do they conflict with each other?\n- What do we stop doing to focus here?\n- Weekly check-in questions:",stackable:false},
  {id:144,cat:"Strategy",tags:["growth","funnel"],name:"Growth Lever Finder",desc:"Identify the highest-leverage growth opportunities in any business.",text:"Business: [DESCRIBE]\nCurrent metrics:\n  - Traffic/leads: [NUMBER]\n  - Conversion rate: [%]\n  - Average revenue per user: [VALUE]\n  - Churn rate: [%]\n  - CAC: [COST]\n\nGrowth analysis:\n\n1. GROWTH EQUATION: [Metric] = [Formula for your model]\n\n2. LEVER IMPACT ANALYSIS:\n   +10% traffic → Revenue impact: [CALC]\n   +10% conversion → Revenue impact: [CALC]\n   +10% ARPU → Revenue impact: [CALC]\n   -10% churn → Revenue impact: [CALC]\n\n3. HIGHEST LEVERAGE LEVER: Which one to focus on first?\n\n4. TOP 5 EXPERIMENTS: Specific tests ranked by impact × effort\n\n5. CHANNEL OPPORTUNITIES: Underutilized distribution\n\n6. RETENTION ANALYSIS: Where in the journey do users leave?",stackable:true},

  // ── LEARNING ──────────────────────────────────────────────────────────────
  {id:150,cat:"Learning",tags:["Feynman","simplify"],name:"Feynman Explainer",desc:"Explain any concept so clearly a curious 12-year-old would understand.",text:"Concept: [COMPLEX TOPIC]\nAudience: [Who needs to understand this]\n\nFeynman technique:\n\n1. SIMPLE EXPLANATION (no jargon, no assuming prior knowledge):\n   Use an analogy from everyday life:\n   The key insight in one sentence:\n\n2. IDENTIFY GAPS: What parts are still fuzzy after that explanation?\n\n3. FILL THE GAPS: Address each gap with a concrete example\n\n4. SIMPLIFY AGAIN: Now rewrite the whole explanation even simpler\n\n5. THE CORE: If they could only remember one thing, what is it?\n\nCommon misconceptions about this topic:\nThe one question that unlocks deeper understanding:",stackable:false},
  {id:151,cat:"Learning",tags:["spaced repetition","memory"],name:"Learning System Designer",desc:"Design a retention-optimized study system for any subject.",text:"Subject to master: [WHAT YOU WANT TO LEARN]\nCurrent level: [BEGINNER / INTERMEDIATE / ADVANCED]\nTime available: [HOURS PER WEEK]\nGoal: [WHAT YOU NEED TO BE ABLE TO DO]\nDeadline: [WHEN]\n\nLearning system:\n\n1. KNOWLEDGE MAP: Core concepts and their dependencies\n\n2. WEEK-BY-WEEK CURRICULUM:\n   Week 1: [Topics + resources]\n   Week 2: [Topics + resources]\n   ...\n\n3. ACTIVE RECALL QUESTIONS (20 flashcard-style):\n\n4. SPACED REPETITION SCHEDULE: When to review what\n\n5. DELIBERATE PRACTICE EXERCISES: Not reading — doing\n\n6. PROGRESS CHECKPOINTS: How to test mastery\n\n7. PLATEAU BUSTER: What to do when progress stalls",stackable:false},
  {id:152,cat:"Learning",tags:["mental models","thinking"],name:"Mental Model Mapper",desc:"Map the best mental models for any decision or domain.",text:"Domain or problem: [WHAT YOU'RE NAVIGATING]\n\nApply the most relevant mental models:\n\n🔬 FIRST PRINCIPLES: What are the atomic truths here?\n📊 SECOND-ORDER EFFECTS: What happens after what happens next?\n⚖️ OPPORTUNITY COST: What am I giving up by choosing this?\n🗺 MAP VS TERRITORY: What am I assuming about reality that may be wrong?\n🔄 FEEDBACK LOOPS: What reinforces or balances itself here?\n🎯 INVERSION: What would guarantee failure?\n📈 POWER LAW: Where does 80% of the value come from?\n⏳ REGRET MINIMIZATION: What will I wish I had done at 80?\n\nMost relevant model for this situation:\nConclusion applying that model:",stackable:true},
  {id:153,cat:"Learning",tags:["synthesis","research"],name:"Research Synthesizer",desc:"Extract key insights and implications from multiple sources.",text:"Research question: [WHAT YOU'RE TRYING TO UNDERSTAND]\nSources reviewed: [LIST OR PASTE SUMMARIES]\n\nSynthesis:\n\n1. KEY FINDINGS (what the research shows):\n   - [Finding]: Supported by [sources]\n   - [Finding]: Supported by [sources]\n\n2. CONSENSUS: Where do sources agree?\n3. CONTRADICTIONS: Where do sources disagree? Why?\n4. GAPS: What's NOT in the research that matters?\n5. QUALITY ASSESSMENT: Which sources to weight most?\n\n6. IMPLICATIONS:\n   For practitioners:\n   For researchers:\n   For decisions I need to make:\n\n7. BOTTOM LINE: One paragraph — what I now believe and why",stackable:true},
  {id:154,cat:"Learning",tags:["critique","feedback"],name:"Deep Critique",desc:"Rigorous, constructive analysis of any work, argument, or plan.",text:"Work to critique: [PASTE OR DESCRIBE]\nType: [Essay / Plan / Design / Code / Argument]\nGoal of the work: [WHAT IT'S TRYING TO ACHIEVE]\n\nCritique:\n\n1. STRONGEST ELEMENTS: What works and why\n2. WEAKEST ELEMENTS: What fails and why\n3. INTERNAL CONSISTENCY: Do the parts fit together?\n4. LOGIC GAPS: Unsupported claims or leaps\n5. MISSING ELEMENTS: What should be here but isn't?\n6. AUDIENCE FIT: Does it land for the intended reader?\n7. MOST IMPACTFUL CHANGE: One revision that would improve it most\n\nRevised version of the weakest section:",stackable:true},

  // ── DEEP THINKING ─────────────────────────────────────────────────────────
  {id:160,cat:"Deep Thinking",tags:["philosophy","ethics"],name:"Ethical Dilemma Analyzer",desc:"Examine moral decisions from multiple ethical frameworks.",text:"Dilemma: [DESCRIBE THE ETHICAL SITUATION]\nStakeholders: [WHO IS AFFECTED]\nOptions on the table: [CHOICES AVAILABLE]\n\nAnalysis across frameworks:\n\n⚖️ CONSEQUENTIALIST (outcomes matter most):\n   Best option by total welfare:\n   Worst unintended consequences:\n\n📋 DEONTOLOGICAL (duties and rules):\n   Which duties apply?\n   Which option respects everyone's rights?\n\n🌱 VIRTUE ETHICS (character matters):\n   What would a person of good character do?\n\n🤝 CONTRACTARIAN (what rules would we agree to behind a veil of ignorance?):\n\n🌍 CARE ETHICS (relationships and context):\n   Who is most vulnerable here?\n\nAREAS OF CONVERGENCE: Where frameworks agree\nIRRESOLVABLE TENSION: The genuine dilemma that remains\nMy considered view:",stackable:true},
  {id:161,cat:"Deep Thinking",tags:["futures","scenarios"],name:"Scenario Planning",desc:"Map plausible futures across critical uncertainties.",text:"Domain: [INDUSTRY, TECHNOLOGY, OR SITUATION]\nTime horizon: [5 / 10 / 20 years]\nCritical uncertainties:\n  Axis 1: [UNCERTAINTY — e.g., centralized vs. decentralized]\n  Axis 2: [UNCERTAINTY — e.g., rapid vs. slow adoption]\n\nFour scenarios (2×2 matrix):\n\nScenario A (Axis 1 high + Axis 2 high): [Name it]\n  World description:\n  Winners:\n  Losers:\n  Your strategy:\n\nScenario B: [Name it]\n  ...\nScenario C: [Name it]\n  ...\nScenario D: [Name it]\n  ...\n\nROBUST STRATEGY: Actions that make sense across all scenarios\nEARLY SIGNALS: Leading indicators to watch for each scenario",stackable:true},
  {id:162,cat:"Deep Thinking",tags:["systems","complexity"],name:"Systems Thinking Map",desc:"Map a complex system's components, connections, and dynamics.",text:"System to map: [DESCRIBE THE SYSTEM]\nBoundary: [What's inside vs. outside the system]\nGoal: [What the system is trying to achieve]\n\nSystem map:\n\n1. STOCKS (what accumulates): [List with current state]\n2. FLOWS (what changes stocks): [Inflows and outflows]\n3. FEEDBACK LOOPS:\n   Reinforcing (grows or shrinks): [R1: describe loop]\n   Balancing (stabilizes): [B1: describe loop]\n4. DELAYS: Where are there time lags between cause and effect?\n5. LIMITING FACTORS: What constrains growth?\n6. ARCHETYPES: Which system archetype applies?\n   (Limits to growth / Shifting the burden / Tragedy of commons / etc.)\n7. INTERVENTION POINT: Where to intervene for most effect?\n8. UNINTENDED CONSEQUENCES of that intervention:",stackable:true},
  {id:163,cat:"Deep Thinking",tags:["Socratic","questioning"],name:"Socratic Interrogation",desc:"Systematically question any idea until you reach bedrock certainty.",text:"Belief or claim to examine: [STATE IT CLEARLY]\n\nSocratic ladder:\n\n1. What do you mean by [key term in the claim]?\n2. How do you know this is true?\n3. What is the evidence for this?\n4. Could the evidence support a different conclusion?\n5. What are you assuming that might not be true?\n6. What would have to be true for you to be wrong?\n7. Who disagrees with this, and what is their best argument?\n8. What follows if this is true? Are those implications acceptable?\n9. What would Chesterton say before removing this belief?\n\nBedrock: What do I know with high confidence after this examination?\nCorrected belief: How has my view changed?",stackable:true},
  {id:164,cat:"Deep Thinking",tags:["epistemology","uncertainty"],name:"Bayesian Updater",desc:"Update beliefs rationally with new evidence.",text:"Prior belief: [WHAT YOU CURRENTLY BELIEVE]\nPrior confidence: [0–100%]\n\nNew evidence: [DESCRIBE THE NEW INFORMATION]\n\nBayesian update:\n\n1. PRIOR: P(hypothesis) = [X%]\n\n2. LIKELIHOOD: P(evidence | hypothesis is true) = ?\n   How likely is this evidence IF my belief is correct?\n\n3. BASE RATE: P(evidence | hypothesis is false) = ?\n   How often does this evidence appear even without my hypothesis?\n\n4. POSTERIOR: Updated probability = ?\n   (Even rough estimation is valuable)\n\n5. REMAINING UNCERTAINTY: What would move this further?\n\n6. INFORMATION VALUE: What single piece of evidence would be most decisive?\n\nUpdated belief statement at new confidence level:",stackable:true},

  // ── STACKABLE ─────────────────────────────────────────────────────────────
  {id:170,cat:"Stackable",tags:["chain","sequence"],name:"Multi-Stage Research",desc:"Chain: explore → synthesize → critique → conclude.",text:"STAGE 1 — EXPLORE (run this first):\nTopic: [YOUR TOPIC]\nGenerate an overview covering:\n- Core concepts and definitions\n- Key debates or tensions in this field\n- Most important recent developments\n- 5 primary sources worth reading\n\n---\nPASTE STAGE 1 OUTPUT ABOVE, THEN RUN STAGE 2:\n\nSTAGE 2 — SYNTHESIZE:\nGiven the above overview:\n- What are the 3 most important insights?\n- What's surprising or counterintuitive?\n- What's the strongest argument on each side of key debates?\n\n---\nSTAGE 3 — CRITIQUE:\nWhere is the research weakest? What gaps remain? What would a skeptic say?\n\n---\nSTAGE 4 — CONCLUDE:\nGiven all of the above, what do I believe and why? What action does this suggest?",stackable:true},
  {id:171,cat:"Stackable",tags:["writing","pipeline"],name:"Writing Pipeline",desc:"Chain: outline → draft → edit → polish.",text:"STAGE 1 — OUTLINE:\nPiece: [WHAT YOU'RE WRITING]\nAudience: [WHO]\nGoal: [WHAT IT SHOULD MAKE THEM THINK/FEEL/DO]\n\nGenerate: Headline options (3), section structure, key argument per section, opening hook options.\n\n---\nSTAGE 2 — DRAFT:\n[Paste chosen outline]\nWrite the full draft. Prioritize clarity over polish. No filler phrases.\n\n---\nSTAGE 3 — EDIT:\n[Paste draft]\nCut: anything that doesn't earn its place.\nStrengthen: the weakest paragraph.\nFix: logic gaps, unsupported claims, passive voice.\n\n---\nSTAGE 4 — POLISH:\n[Paste edited draft]\nFinal pass: First sentence of every paragraph, last sentence of piece, headline.",stackable:true},
  {id:172,cat:"Stackable",tags:["decision","chain"],name:"Decision Pipeline",desc:"Chain: define → explore → stress-test → decide.",text:"STAGE 1 — DEFINE:\nDecision: [STATE THE CHOICE CLEARLY]\nWhat makes this hard? [TENSIONS OR TRADE-OFFS]\nDeadline: [WHEN MUST THIS BE DECIDED]\n\n---\nSTAGE 2 — EXPLORE:\n[Paste Stage 1]\nGenerate: All options (including non-obvious ones). For each: pros, cons, who benefits, who doesn't.\n\n---\nSTAGE 3 — STRESS-TEST:\n[Paste Stage 2]\nFor the top 2 options:\n- What has to be true for this to work?\n- What's the most likely failure mode?\n- What would a brilliant critic say?\n- What's the regret in 5 years if wrong?\n\n---\nSTAGE 4 — DECIDE:\n[Paste Stage 3]\nRecommendation: [Best option]\nRationale: [3 key reasons]\nConditions: [When to reverse this decision]\nFirst action: [What to do in the next 24 hours]",stackable:true},
  {id:173,cat:"Stackable",tags:["product","pipeline"],name:"Product Design Pipeline",desc:"Chain: problem → solution → validate → spec.",text:"STAGE 1 — PROBLEM:\nUser: [WHO]\nContext: [WHEN/WHERE this happens]\nCurrent behavior: [WHAT THEY DO NOW]\nFrustration: [WHAT SUCKS ABOUT IT]\n\nOutput: Problem statement, severity score, frequency, willingness to pay.\n\n---\nSTAGE 2 — SOLUTION:\n[Paste Stage 1]\nGenerate 10 solutions. Then pick best 3. For each: concept, key assumption, fastest way to test.\n\n---\nSTAGE 3 — VALIDATE:\n[Paste Stage 2]\nFor top solution: 5 interview questions to validate the problem, 1 prototype test to validate the solution, success/failure criteria.\n\n---\nSTAGE 4 — SPEC:\n[Paste Stage 3]\nWrite: User story, acceptance criteria, edge cases, success metric, non-goals.",stackable:true},

  // ── PRODUCTIVITY ──────────────────────────────────────────────────────────
  {id:180,cat:"Productivity",tags:["prioritization","focus"],name:"Priority Sorter",desc:"Cut through overwhelm and find the highest-leverage work.",text:"Everything on your plate:\n[LIST ALL TASKS, PROJECTS, OBLIGATIONS]\n\nAnalysis:\n\n1. IMPACT × EFFORT MATRIX:\n   Quick wins (high impact, low effort): Do first\n   Major projects (high impact, high effort): Schedule\n   Fill-ins (low impact, low effort): Do if time\n   Time wasters (low impact, high effort): Eliminate\n\n2. CONSTRAINT ANALYSIS: What's the bottleneck slowing everything else?\n\n3. TODAY'S ONE THING: The single task that matters most today\n\n4. RUTHLESS CUTS: 3 things to drop, delegate, or defer\n\n5. ENERGY MATCHING: High-focus tasks when sharpest, admin when not\n\n6. CALENDAR BLOCK: How to protect time for the one thing",stackable:false},
  {id:181,cat:"Productivity",tags:["meeting","facilitation"],name:"Meeting Designer",desc:"Design a meeting worth having — clear purpose, right people, strong outcome.",text:"Meeting purpose: [WHAT DECISION OR OUTPUT IS NEEDED]\nAttendees: [WHO AND WHY EACH IS THERE]\nTime available: [DURATION]\n\nMeeting design:\n\nPRE-WORK (send 24hrs before):\n- Read: [Relevant context]\n- Come prepared with: [What each person should bring]\n- Pre-decision: [What can be async — don't meet for this]\n\nAGENDA:\n  0:00 — Context (3 min): Why we're here\n  0:03 — [Item 1] (X min): Decision or output\n  [Continue...]\n  :XX — Decisions + owners (5 min)\n  :XX — Next actions + deadlines (5 min)\n\nFACILITATION NOTES:\n- Parking lot process\n- How to break ties\n- Who captures decisions\n\nPOST-MEETING: What gets sent to whom by when",stackable:false},
  {id:182,cat:"Productivity",tags:["feedback","management"],name:"Feedback Delivery",desc:"Deliver difficult feedback that actually changes behavior.",text:"Situation: [WHAT HAPPENED]\nBehavior to address: [SPECIFIC, OBSERVABLE — not personality]\nImpact: [ON TEAM, PROJECT, RELATIONSHIP]\nRelationship: [YOUR ROLE / THEIR ROLE]\n\nFeedback structure (SBI model):\n\nSITUATION: 'In [specific situation]...'\nBEHAVIOR: 'I observed [specific behavior]...'\nIMPACT: 'The effect was [specific impact]...'\n\nTHEN:\n- Pause — ask for their perspective\n- Listen for what you might be missing\n- Collaboratively agree on different behavior\n\nSCRIPT:\n[Write the full conversation opener]\n\nIf they get defensive, say:\nIf they agree but don't change, escalate by:\nPositive version (reinforce good behavior):",stackable:false},
  {id:183,cat:"Productivity",tags:["negotiation","salary"],name:"Negotiation Planner",desc:"Plan a negotiation with strategy, BATNA, and scripts.",text:"Negotiation: [WHAT YOU'RE NEGOTIATING]\nYour goal: [IDEAL OUTCOME]\nTheir likely goal: [WHAT THEY WANT]\nContext: [POWER BALANCE, RELATIONSHIP, STAKES]\n\nNegotiation plan:\n\n1. BATNA (Best Alternative if no deal): [YOUR WALK-AWAY OPTION]\n2. THEIR BATNA: [What they'll do if you walk]\n3. ZOPA (Zone of Possible Agreement): Range where a deal makes sense\n\n4. OPENING POSITION: Start higher than goal — why and by how much\n5. ANCHOR STRATEGY: First number rules perception\n\n6. CONCESSION PLAN:\n   Round 1 concession: [What to give, what to get]\n   Round 2: [Smaller concession, bigger ask]\n\n7. SCRIPTS:\n   Opening: '[Exact words]'\n   After their counter: '[Exact words]'\n   Closing: '[Exact words]'\n   Walking away: '[Exact words]'",stackable:false},

  // ── FINANCE ───────────────────────────────────────────────────────────────
  {id:190,cat:"Finance",tags:["valuation","startup"],name:"Startup Valuation Model",desc:"Build a first-principles valuation for any early-stage startup.",text:"Startup: [NAME AND DESCRIPTION]\nStage: [PRE-SEED / SEED / SERIES A]\nMetrics:\n  ARR or revenue: [AMOUNT]\n  Growth rate: [MoM or YoY %]\n  Gross margin: [%]\n  CAC: [AMOUNT]\n  LTV: [AMOUNT]\n  Burn rate: [MONTHLY]\n  Runway: [MONTHS]\n\nValuation approaches:\n\n1. COMPARABLE TRANSACTIONS:\n   Peer multiples (ARR multiple, GMV multiple):\n   Implied valuation range:\n\n2. DCF (simplified):\n   3-year revenue projection:\n   Terminal value assumption:\n   Discount rate: [Risk-adjusted]\n   NPV:\n\n3. VC METHOD:\n   Target fund return: 10x\n   Exit scenario at [YEAR]: [VALUE]\n   Implied current valuation:\n\n4. SCORECARD:\n   Team quality / Market size / Product / Traction\n   Weighted score vs. median:\n\nFair value range:\nKey value driver to improve before next round:",stackable:true},
  {id:191,cat:"Finance",tags:["financial model","forecast"],name:"Financial Forecast Builder",desc:"Build a bottom-up 12-month financial model.",text:"Business: [DESCRIBE]\nRevenue model: [HOW YOU MAKE MONEY]\nCurrent state: [REVENUE, USERS, KEY METRICS]\n\nBuild:\n\nREVENUE MODEL:\n  Assumption 1: [e.g., New customers per month]\n  Assumption 2: [e.g., Average contract value]\n  Assumption 3: [e.g., Churn rate]\n  Month 1–12 revenue projection:\n\nCOST MODEL:\n  COGS: [% of revenue]\n  Headcount plan: [Roles + timing]\n  Fixed costs: [Office, software, etc.]\n  Variable costs: [Per customer]\n\nKEY OUTPUTS:\n  Month 12 ARR:\n  Month 12 burn:\n  Breakeven month:\n  Capital needed:\n\nSENSITIVITY ANALYSIS:\n  Bear case (assumption changes -20%):\n  Base case:\n  Bull case (assumption changes +20%):\n\nRed flags in this model:",stackable:true},

  // ── MORE META ─────────────────────────────────────────────────────────────
  {id:200,cat:"Meta",tags:["iteration","improvement"],name:"Prompt Improver",desc:"Take any weak prompt and rewrite it for dramatically better output.",text:"Weak prompt to improve:\n[PASTE YOUR CURRENT PROMPT]\n\nAnalysis of what's wrong:\n1. Ambiguity: What's unclear?\n2. Missing context: What does the model need to know?\n3. Output format: Is the desired format specified?\n4. Constraints: What should it do/not do?\n5. Role: Would assigning expertise help?\n\nImproved prompt v1 (moderate improvement):\n\nImproved prompt v2 (maximum quality — longer, more structured):\n\nKey improvements made:\nWhen to use v1 vs v2:",stackable:false},
  {id:201,cat:"Meta",tags:["system prompt","AI"],name:"System Prompt Architect",desc:"Design a complete system prompt for any AI persona or application.",text:"AI application: [WHAT THIS AI DOES]\nUser type: [WHO INTERACTS WITH IT]\nDesired personality: [TONE, STYLE, CHARACTER]\nDomain expertise: [WHAT IT SHOULD KNOW]\nConstraints: [WHAT IT MUST NEVER DO]\n\nSystem prompt:\n\nROLE & PURPOSE:\n'You are [NAME], a [ROLE] that helps [USER TYPE] to [PRIMARY FUNCTION].'\n\nPERSONALITY:\n- Tone: [DESCRIBE]\n- Style: [HOW IT COMMUNICATES]\n- What it always does:\n- What it never does:\n\nEXPERTISE:\n- Core knowledge areas:\n- How it handles edge cases:\n\nOUTPUT FORMAT:\n- Default response structure:\n- When to use lists vs. prose:\n- Length guidelines:\n\nGUARDRAILS:\n- Hard limits:\n- How to handle out-of-scope requests:",stackable:false},
  {id:202,cat:"Meta",tags:["evaluation","scoring"],name:"Output Evaluator",desc:"Score and improve any AI output systematically.",text:"AI output to evaluate:\n[PASTE THE OUTPUT]\n\nOriginal prompt it was responding to:\n[PASTE THE PROMPT]\n\nEvaluate on:\n\n1. ACCURACY (1–10): Are the facts correct?\n2. RELEVANCE (1–10): Does it answer what was asked?\n3. COMPLETENESS (1–10): Are key things missing?\n4. CLARITY (1–10): Is it easy to understand?\n5. ACTIONABILITY (1–10): Can you act on it?\n6. CONCISENESS (1–10): Does it say it without waste?\n\nOVERALL SCORE: [Average] / 10\n\nBIGGEST WEAKNESS: [The one thing that most reduces value]\n\nIMPROVED VERSION: Rewrite addressing the main weakness.\n\nPROMPT IMPROVEMENT: How to modify the original prompt to get a better first response:",stackable:true},
];


// ─── VOTE MANAGEMENT ──────────────────────────────────────────────────────────
const useVotes = () => {
  const [votes, setVotes] = useState({});
  const [userVotes, setUserVotes] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load user votes from localStorage
    try {
      const stored = JSON.parse(localStorage.getItem("promptery_votes") || "{}");
      setUserVotes(stored);
    } catch(e) {}

    // Load votes from entity
    PromptVote.list().then(records => {
      const voteMap = {};
      records.forEach(r => {
        voteMap[r.prompt_id] = { upvotes: r.upvotes || 0, downvotes: r.downvotes || 0, id: r.id };
      });
      setVotes(voteMap);
      setLoaded(true);
    }).catch(() => setLoaded(true));
  }, []);

  const vote = useCallback(async (promptId, direction) => {
    const current = userVotes[promptId];
    if (current === direction) return; // Already voted this way

    const isRemove = false;
    const newUserVotes = { ...userVotes, [promptId]: direction };
    setUserVotes(newUserVotes);
    try {
      localStorage.setItem("promptery_votes", JSON.stringify(newUserVotes));
    } catch(e) {}

    const existing = votes[promptId];
    let upvotes = existing?.upvotes || 0;
    let downvotes = existing?.downvotes || 0;

    // Remove previous vote
    if (current === "up") upvotes = Math.max(0, upvotes - 1);
    if (current === "down") downvotes = Math.max(0, downvotes - 1);
    // Add new vote
    if (direction === "up") upvotes++;
    if (direction === "down") downvotes++;

    const newVotes = { ...votes, [promptId]: { ...existing, upvotes, downvotes } };
    setVotes(newVotes);

    try {
      if (existing?.id) {
        await PromptVote.update(existing.id, { upvotes, downvotes });
      } else {
        const created = await PromptVote.create({ prompt_id: promptId, upvotes, downvotes, votes: upvotes - downvotes });
        setVotes(v => ({ ...v, [promptId]: { ...v[promptId], id: created.id } }));
      }
    } catch(e) {}
  }, [votes, userVotes]);

  const getScore = (promptId) => {
    const v = votes[promptId];
    return (v?.upvotes || 0) - (v?.downvotes || 0);
  };

  return { votes, userVotes, vote, getScore, loaded };
};

// ─── SHARE HELPERS ───────────────────────────────────────────────────────────
const sharePrompt = (prompt, platform) => {
  const text = encodeURIComponent(`"${prompt.name}" — ${prompt.desc}\n\nPrompt: ${prompt.text.slice(0, 200)}...\n\n#AIPrompts #PromptEngineering`);
  const url = encodeURIComponent(window.location.href);
  const urls = {
    twitter: `https://twitter.com/intent/tweet?text=${text}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${encodeURIComponent(prompt.name)}&summary=${text}`,
    reddit: `https://reddit.com/submit?url=${url}&title=${encodeURIComponent(prompt.name + " — AI Prompt")}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  };
  if (urls[platform]) window.open(urls[platform], "_blank", "width=600,height=400");
};

const downloadPrompt = (prompt) => {
  const content = `# ${prompt.name}\n\nCategory: ${prompt.cat}\nDescription: ${prompt.desc}\nTags: ${prompt.tags?.join(", ")}\n\n---\n\n${prompt.text}`;
  const blob = new Blob([content], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${prompt.name.replace(/\s+/g, "_")}.txt`;
  a.click();
};

// ─── STYLE CONSTANTS ─────────────────────────────────────────────────────────
const C = {
  bg: "#05050f",
  s1: "rgba(14,14,28,.92)",
  s2: "rgba(8,8,20,.85)",
  p: "#6366f1",
  p2: "#818cf8",
  a: "#8b5cf6",
  g: "#10b981",
  r: "#ef4444",
  t: "#f0f0ff",
  t2: "#7070a0",
  t3: "#4a4a7a",
  bd: "rgba(99,102,241,.16)",
  bd2: "rgba(99,102,241,.08)",
};

const glass = (active) => ({
  background: active ? "rgba(99,102,241,.15)" : "rgba(14,14,28,.6)",
  border: `1px solid ${active ? "rgba(99,102,241,.5)" : "rgba(99,102,241,.12)"}`,
  backdropFilter: "blur(16px)",
});

// ─── CATS & FILTERS ──────────────────────────────────────────────────────────
const ALL_CATS = ["All", "Foundation", "App Builder", "Legal", "Medical", "Engineering", "Deep Thinking", "Learning", "Stackable", "Persona", "Structure", "Creative", "Reasoning", "Optimization", "Agentic", "Industry", "Meta", "Psychology", "Advanced", "Marketing", "Strategy", "Finance", "Leadership", "Research", "Productivity", "Writing"];
const SORT_OPTIONS = [
  { id: "popular", label: "Top Voted" },
  { id: "newest", label: "Newest" },
  { id: "az", label: "A → Z" },,

  {id:300,cat:"Snapchat",tags:["character","costume"],name:"Snap Character Creator",desc:"Build a fully realized character for Snapchat cosplay content.",text:"Character type: [Fantasy / Sci-Fi / Anime / Movie / Original]\nVibe: [Dark / Cute / Baddie / Ethereal / Streetwear]\nBudget: [Low / Mid / High]\n\nGenerate:\n\n1. CHARACTER NAME & BACKSTORY (2–3 sentences)\n2. COSTUME BREAKDOWN:\n   - Top: [specific item + where to get it]\n   - Bottom: [item + source]\n   - Shoes: [item + source]\n   - Accessories: [3–5 items]\n3. COLOR PALETTE: 3 main colors + why they work\n4. SIGNATURE PROP: One item that instantly sells the character\n5. SNAP POSE IDEAS: 3 poses unique to this character\n6. CAPTION IDEAS: 3 short punchy captions for the post",stackable:false},
  {id:301,cat:"Snapchat",tags:["makeup","tutorial"],name:"Glam Makeup Script",desc:"Script a step-by-step glam makeup tutorial for Snapchat Stories.",text:"Occasion: [Date night / Party / Festival / Everyday glam]\nSkin tone: [Fair / Medium / Deep / Olive]\nTime available: [10 min / 20 min / 30 min]\nSkill level: [Beginner / Intermediate / Pro]\n\nScript:\n\n1. SKIN PREP (30 sec snap):\n   - Products + application tips\n2. BASE (1 snap):\n   - Foundation + concealer technique\n3. EYES (2–3 snaps):\n   - Step-by-step eyeshadow\n   - Liner style\n   - Lash recommendation\n4. FACE (1 snap):\n   - Blush + bronzer + highlight placement\n5. LIPS (1 snap):\n   - Liner + color recommendation\n6. FINISH SNAP: The reveal moment — lighting tip + angle\n7. HOOK CAPTION for the first snap to get views",stackable:false},
  {id:302,cat:"Snapchat",tags:["holiday","christmas"],name:"Christmas Snap Series",desc:"Plan a 12-day Christmas Snapchat content series.",text:"Your aesthetic: [Cozy / Glam / Funny / DIY / Luxury]\nAudience size: [<1k / 1k–10k / 10k+]\n\nGenerate a 12-snap Christmas series:\n\nDay 1–3: HYPE & SETUP\n- Snap ideas to build anticipation\nDay 4–6: TRADITIONS & VIBES\n- Content tied to holiday moments\nDay 7–9: GIFTS & REVEALS\n- How to show gifts without being cringe\nDay 10–11: CHAOS & HUMOR\n- Relatable holiday content\nDay 12: THE FINALE\n- The snap that gets reshared\n\nFor each day: [Visual idea] + [Caption] + [Best time to post]\nBonus: 3 holiday filters to use",stackable:false},
  {id:303,cat:"Snapchat",tags:["character","villain"],name:"Villain Character Arc",desc:"Build a Snapchat villain character with evolving snaps.",text:"Villain archetype: [Ice queen / Shadow lord / Trickster / Corporate villain / Witch]\nSetting: [Fantasy / Modern / Cyberpunk / Fairytale]\n\nCharacter arc across 7 snaps:\n\nSnap 1 — THE INTRODUCTION: First appearance, mysterious\nSnap 2 — THE BACKSTORY: What made them this way (one visual)\nSnap 3 — THE POWER MOVE: Flexing their strength\nSnap 4 — THE WEAKNESS: A crack in the armor (keeps audience hooked)\nSnap 5 — THE SCHEME: Planning something\nSnap 6 — THE CONFRONTATION: Peak drama\nSnap 7 — THE TWIST: Did they win? Redeem? Disappear?\n\nFor each snap: [Visual description] + [Audio/music vibe] + [Caption]\nCostume evolution across the arc:",stackable:true},
  {id:304,cat:"Snapchat",tags:["makeup","halloween"],name:"Halloween Makeup Looks",desc:"Generate 5 Halloween makeup looks from easy to extreme.",text:"Skill level: [1=total beginner → 5=SFX artist]\nProducts available: [List what you have OR say 'drugstore only']\nTime: [15 min / 30 min / 1 hour / unlimited]\n\nGenerate 5 looks:\n\nLOOK 1 — EASY (5 min):\n- Concept + exact steps + products\n\nLOOK 2 — MODERATE (15 min):\n- Concept + steps + products\n\nLOOK 3 — IMPRESSIVE (30 min):\n- Full step-by-step with techniques\n\nLOOK 4 — ADVANCED (1 hour):\n- Professional techniques + product list\n\nLOOK 5 — EXTREME:\n- SFX concept + where to learn the skills\n\nFor each look: Snap angle that makes it pop + filter recommendation",stackable:false},
  {id:305,cat:"Snapchat",tags:["holiday","halloween"],name:"Halloween Snap Content Plan",desc:"Plan spooky Halloween Snapchat content for the whole month of October.",text:"Your personality: [Scary / Funny / Aesthetic / Chaotic / Wholesome spooky]\nContent style: [Solo / Group / Pet-focused / Couple]\n\nOctober content calendar:\n\nWeek 1 — BUILDING DREAD:\n3 snap ideas that tease Halloween\n\nWeek 2 — COSTUMES & LOOKS:\n3 snap series with costume reveals\n\nWeek 3 — HAUNTED VIBES:\n3 snaps using locations, decorations, or effects\n\nWeek 4 — HALLOWEEN WEEK:\nDay 28: Final costume tease\nDay 29: Prep snap\nDay 30: Transformation\nDay 31: THE MAIN EVENT — step-by-step snap plan\n\nFor each snap: Visual concept + caption + filter/lens suggestion\nTop 3 trending Halloween sounds to use",stackable:false},
  {id:306,cat:"Snapchat",tags:["character","anime"],name:"Anime Character Cosplay",desc:"Plan a full anime character cosplay snap series.",text:"Anime/character: [CHARACTER NAME from SHOW]\nBudget: [Under $50 / $50–150 / $150+]\nDIY skill: [None / Basic sewing / Advanced]\n\nCosplay plan:\n\n1. ACCURACY SCORE: How faithful can you be at this budget?\n2. COSTUME SOURCES:\n   - Ready-made option (link keywords to search)\n   - DIY modifications to elevate it\n3. WIG: Style + color + brand recommendation\n4. MAKEUP BREAKDOWN:\n   - Skin: [Base + any special effects]\n   - Eyes: [Color + style + contacts if applicable]\n   - Signature feature: [The one detail that makes it recognizable]\n5. PROPS: Top 2 props that sell the character instantly\n6. SNAP SERIES (5 snaps):\n   - Before/after reveal\n   - In-character poses\n   - Signature move/expression\n7. CAPTION that anime fans will love",stackable:false},
  {id:307,cat:"Snapchat",tags:["makeup","everyday"],name:"Everyday Glow Routine",desc:"Script a relatable everyday makeup snap that feels authentic.",text:"Skin type: [Dry / Oily / Combo / Sensitive]\nTime in the morning: [5 min / 10 min / 15 min]\nProducts you love: [List 3–5 favorites OR say 'drugstore']\nVibe: [No-makeup makeup / Dewy / Matte / Natural bold]\n\nScript your snap:\n\nOPENING (hook): The first frame — what do viewers see in 1 second?\n\nROUTINE FLOW (keep to 4–6 snaps max):\nSnap 1: [Product + application technique + relatable caption]\nSnap 2: [...]\n...\n\nTHE GLOW REVEAL: Final snap — lighting, angle, caption\n\nRELATABLE MOMENT to include (keeps it from feeling like an ad):\nCOMMENT BAIT: A question or statement that gets replies",stackable:false},
  {id:308,cat:"Snapchat",tags:["holiday","new year"],name:"New Year's Eve Snap Plan",desc:"Plan New Year's Eve snaps from pre-party to midnight.",text:"Setting: [House party / Club / Quiet at home / Rooftop / Times Square-style]\nSquad size: [Solo / Couple / Small group / Big group]\nAesthetic: [Glamorous / Chill / Chaotic fun / Romantic]\n\nNew Year's snap timeline:\n\n6 PM — THE PREP:\n- Getting ready snap concept\n- Outfit reveal format\n\n9 PM — THE VIBES:\n- Group snap or solo mood snap\n- Caption + filter\n\n11:30 PM — THE COUNTDOWN TEASE:\n- Building anticipation snap\n\nMIDNIGHT — THE MOMENT:\n- Exact visual to capture\n- Caption that actually captures the feeling\n\n12:15 AM — THE AFTERMATH:\n- Post-midnight snap idea\n\nMakeup/outfit suggestion for the aesthetic:\nTop NYE Snapchat lens to use:",stackable:false},
  {id:309,cat:"Snapchat",tags:["character","fantasy"],name:"Fantasy Character Build",desc:"Create a full fantasy character for immersive Snapchat storytelling.",text:"Fantasy archetype: [Elf / Mage / Warrior / Fae / Necromancer / Siren / Oracle]\nWorld type: [High fantasy / Dark fantasy / Cottagecore magic / Urban fantasy]\nMood: [Mysterious / Powerful / Whimsical / Menacing / Ethereal]\n\nCharacter sheet:\n\nNAME & TITLE:\nORIGIN STORY (2 sentences):\nPOWER or GIFT:\nWEAKNESS (makes them interesting):\n\nCOSTUME:\n- Color scheme + why it fits the character\n- Key garments\n- Accessories + symbolism\n\nMAKEUP:\n- Skin: [Finish + any fantasy elements — gems, marks, scales]\n- Eyes: [Color + technique]\n- Special element: [The thing that makes it fantasy]\n\nSNAP SERIES (6 snaps):\n1. The silhouette tease\n2. Environment/setting snap\n3. The reveal\n4. In character — doing something magical\n5. Close-up of the best makeup detail\n6. Breaking character — fun/funny moment\n\nCaption style for this character:",stackable:true},
  {id:310,cat:"Snapchat",tags:["makeup","editorial"],name:"Editorial Makeup Concept",desc:"Design a bold editorial makeup look for artistic Snapchat content.",text:"Inspiration: [Color story / Theme / Emotion / Era]\nExample: 'Deep ocean blues' / 'Y2K butterfly' / 'Rage' / '70s glam'\nProducts available: [List what you have]\n\nEditorial concept:\n\n1. MOOD BOARD IN WORDS: 3 images that describe the vibe\n2. COLOR STORY: Primary + secondary + accent color\n3. TECHNIQUE FOCUS: What's the star technique?\n   (Cut crease / graphic liner / floating lash / foil eye / etc.)\n4. STEP-BY-STEP:\n   Skin prep →\n   Base →\n   The focal point (detailed steps) →\n   Supporting elements →\n   Finish\n5. WHAT TO SKIP: What would ruin the look?\n6. SNAP FRAMING:\n   - Best angle\n   - Lighting setup\n   - Filter: use or avoid?\n7. CAPTION that sounds editorial, not tutorial",stackable:false},
  {id:311,cat:"Snapchat",tags:["holiday","thanksgiving"],name:"Thanksgiving Snap Ideas",desc:"Create funny and warm Thanksgiving Snapchat content.",text:"Your role at Thanksgiving: [Host / Guest / Cook / Eater / Family chaos survivor]\nTone: [Funny / Wholesome / Sarcastic / Aesthetic food content]\n\nThanksgiving snap plan:\n\nMORNING SNAPS (3 ideas):\n- Prep / anticipation content\n\nCOOKING/CHAOS SNAPS (3 ideas):\n- Kitchen content, relatable moments\n\nTHE TABLE (2 ideas):\n- Food styling snap + family snap\n\nPOST-MEAL (2 ideas):\n- The food coma snap\n- Leftovers content\n\nFAMILY DYNAMICS snap: The one that gets sent to the family group chat\n\nFor each: Caption + whether to use audio + filter idea\nFunny caption templates to adapt:\n1. [Template 1]\n2. [Template 2]\n3. [Template 3]",stackable:false},
  {id:312,cat:"Snapchat",tags:["character","pop culture"],name:"Pop Culture Character Snap",desc:"Snap as a trending pop culture character or icon.",text:"Character or icon: [NAME — movie, show, music, meme, viral moment]\nHow closely you want to replicate: [Exact / Inspired by / Parody]\n\nSnap concept:\n\n1. THE LOOK:\n   - Key outfit pieces (what you likely already own)\n   - 1–2 items worth buying\n   - Hair/wig approach\n2. MAKEUP TRANSLATION:\n   - How to capture the character's signature look in makeup\n   - The one detail that makes it instantly recognizable\n3. MANNERISMS TO CAPTURE:\n   - 2–3 gestures or expressions unique to them\n4. SNAP IDEAS (5):\n   - Recreate their most iconic moment\n   - Side-by-side format idea\n   - In-character story\n   - Reaction to something as them\n   - Breaking character reveal\n5. CAPTIONS that fans of the character will love\n6. SOUNDS/AUDIO to use",stackable:false},
  {id:313,cat:"Snapchat",tags:["makeup","sfx"],name:"SFX Wounds & Effects",desc:"Create beginner-friendly SFX makeup for Snapchat shock content.",text:"Effect type: [Wound / Bruise / Burn / Zombie / Alien skin / Melting makeup]\nProducts available: [List what you have — regular makeup counts]\nSkill level: [1–5]\n\nSFX tutorial:\n\n1. SUPPLIES NEEDED:\n   - Professional substitutes using regular makeup\n2. SKIN PREP: How to get it to stick and last\n3. STEP-BY-STEP:\n   Base layer →\n   Texture building →\n   Color work (the realistic part) →\n   Finishing + blending into real skin\n4. LIGHTING HACK: How to make it look real on camera\n5. COMMON MISTAKES to avoid\n6. SNAP FORMAT:\n   - Start with normal — then the reveal\n   - Best angle for maximum shock\n   - Caption that plays it straight for extra effect\n7. HOW TO REMOVE safely",stackable:false},
  {id:314,cat:"Snapchat",tags:["holiday","valentine"],name:"Valentine's Day Snap Ideas",desc:"Plan cute, funny, or aesthetic Valentine's Day snaps.",text:"Status: [Single / Coupled / Situationship / It's complicated]\nTone: [Romantic / Funny / Self-love / Anti-Valentine / Aesthetic]\n\nValentine's snap plan:\n\nFEB 13 — HYPE SNAP:\n- Pre-Valentine tease\n\nFEB 14 MORNING:\n- The 'good morning' snap concept\n\nFEB 14 AFTERNOON:\n- The main content\n\nFEB 14 NIGHT:\n- The event or the at-home vibe\n\nRELATABLE SNAP for your status:\n- The one that gets sent around\n\nFor single/funny: Top 3 self-love captions\nFor coupled: The non-cringe couple snap format\nFor aesthetic: Color palette + props + filter\n\nMakeup look for the day:\nBest Valentine's lens on Snap:",stackable:false},
  {id:315,cat:"Snapchat",tags:["character","original"],name:"Original Character Drop",desc:"Launch an original character on Snapchat with a planned reveal strategy.",text:"Your character concept: [Describe in 1–2 sentences]\nLong-term goal: [Entertainment / Brand / Art project / Series]\nHow much face to show: [Full face / Masked / Silhouette only]\n\nLaunch strategy:\n\nTEASER PHASE (Snaps 1–3, pre-reveal):\n- Cryptic details to leak\n- What NOT to show yet\n\nREVEAL SNAP (Snap 4):\n- Format: [Video / Photo / Transformation]\n- The exact moment of reveal\n- Music/audio\n\nINTRODUCTION STORY (Snaps 5–7):\n- Character lore in snap form\n- How to keep people asking questions\n\nSIGNATURE ELEMENTS:\n- The thing people will recognize immediately\n- Recurring visual or audio cue\n\nENG HOOKS: Questions to pose in captions that get replies\nFREQUENCY: How often to post this character",stackable:true},
  {id:316,cat:"Snapchat",tags:["makeup","bridal"],name:"Bridal Glam Snap Tutorial",desc:"Script a bridal or formal glam makeup tutorial for Snapchat.",text:"Occasion: [Wedding / Prom / Quinceanera / Gala / Formal event]\nWear time: [4 hrs / 8 hrs / 12+ hrs]\nLook direction: [Classic / Modern glam / Soft / Bold]\nSkin tone: [Describe]\n\nBridal tutorial script:\n\nSKIN PREP (critical for lasting power):\n- 3-step prep sequence\n\nPRIMING:\n- Products + placement technique\n\nBASE (the most important step for events):\n- Foundation application for camera\n- Setting technique\n\nEYES:\n- The bridal eye formula\n- Safe vs. risky choices\n\nFACE:\n- Placement for photos\n\nLIPS:\n- Transfer-proof technique\n\nSETTING:\n- How to make it last all day\n\nSNAP FORMAT:\n- Split the tutorial into 6–8 snaps\n- The 'crying test' snap moment\n- Best lighting for the reveal shot",stackable:false},
  {id:317,cat:"Snapchat",tags:["holiday","4th of july"],name:"4th of July Snap Plan",desc:"Plan patriotic and fun 4th of July Snapchat content.",text:"Setting: [Backyard BBQ / Beach / Parade / Rooftop / Small town]\nVibe: [Classic Americana / Baddie red white blue / Funny / Chill summer]\n\n4th of July snap plan:\n\nMORNING — THE FIT REVEAL:\n- Red, white, blue outfit concept\n- Makeup suggestion\n\nAFTERNOON — THE BBQ/HANG:\n- 3 snap ideas for the day\n- Food snap format\n\nSUNSET SNAP:\n- The golden hour moment\n\nFIREWORKS:\n- How to actually capture them on Snap\n- The video format that works\n- Caption for the midnight snap\n\nFIT DETAILS for the aesthetic:\nBest Snap filters for the day:\nCaption templates:\n1. [Funny/patriotic]\n2. [Caption for the fireworks snap]\n3. [The next morning snap]",stackable:false},
  {id:318,cat:"Snapchat",tags:["character","transformation"],name:"Transformation Snap Arc",desc:"Plan a dramatic before/after transformation snap series.",text:"Transformation type: [Makeup / Costume / Style / Vibe shift / Character]\nDuration: [Single snap reveal / 3-part story / Week-long arc]\nDrama level: [Subtle / Striking / Jaw-dropping]\n\nTransformation arc:\n\nBEFORE STATE:\n- How to present the 'before' honestly but engagingly\n- What to tease without giving it away\n\nTHE PROCESS (optional snaps):\n- How to document the work without spoiling the reveal\n- What behind-the-scenes is worth showing\n\nTHE REVEAL SNAP:\n- Exact format: [video/photo, angle, lighting]\n- The transition technique\n- Audio that sells the moment\n- Caption that gets screenshotted\n\nPOST-REVEAL ENGAGEMENT:\n- Follow-up snap to keep momentum\n- Question to ask your audience\n\nMISTAKES that kill transformation content:",stackable:true},
  {id:319,cat:"Snapchat",tags:["makeup","contouring"],name:"Contouring for Snap",desc:"Master contouring specifically for Snapchat camera and filters.",text:"Face shape: [Round / Oval / Square / Heart / Diamond / Long]\nLight or heavy hand: [Natural / Medium / Full sculpt]\nFilters you use: [Name them or say 'default']\n\nSnap-specific contouring guide:\n\n1. HOW SNAP'S CAMERA CHANGES MAKEUP:\n   - The distortion issue\n   - Why regular contouring can look muddy on snap\n\n2. SHADE SELECTION for your skin tone:\n   - Contour shade\n   - Highlight shade\n   - Blush placement\n\n3. PLACEMENT for your face shape:\n   - Temples: [how far, how deep]\n   - Cheekbones: [the exact line]\n   - Nose: [if applicable]\n   - Jawline: [technique]\n\n4. FILTER-PROOF application:\n   - How to make it survive Snap beauty filters\n   - Products that photograph best\n\n5. SNAP TEST: What to check before posting\n6. QUICK FIX if it looks too heavy on camera",stackable:false},
  {id:320,cat:"Snapchat",tags:["holiday","christmas","character"],name:"Holiday Character Costume",desc:"Design a creative holiday character costume for seasonal Snapchat content.",text:"Holiday: [Christmas / Hanukkah / Kwanzaa / New Year / Winter solstice]\nCharacter type: [Festive villain / Holiday royalty / Elf gone rogue / Cozy witch / Ice creature]\nBudget: [Thrift only / Under $75 / No limit]\n\nHoliday character concept:\n\nCHARACTER NAME & LORE (2 sentences):\n\nCOSTUME:\n- Color scheme + holiday connection\n- Key pieces + where to source\n- DIY element to make it unique\n\nMAKEUP:\n- Base: [Skin finish for the character]\n- Feature: [The signature holiday element in the makeup]\n- Lips: [Color + finish]\n- Special effect (optional but recommended):\n\nACCESSORIES: 3 items that make it\n\nSNAP SERIES (5 snaps):\n1. Teaser (one detail)\n2. Environment/setting\n3. Full reveal\n4. In character interacting with holiday elements\n5. Funny/charming break from character\n\nCAPTIONS for each snap:",stackable:false},
  {id:321,cat:"Snapchat",tags:["makeup","skin"],name:"Skin Prep for Snap",desc:"Get your skin camera-ready specifically for Snapchat.",text:"Skin concern: [Texture / Pores / Redness / Dullness / Dry patches / Oily shine]\nTime available: [5 min / 15 min / Full routine]\nSnap style: [Raw/no filter / Beauty filter / Video snaps / Low light]\n\nSnap skin prep protocol:\n\n1. THE SNAP SKIN PROBLEM: How your concern reads on camera\n\n2. PREP ROUTINE for your concern:\n   Step 1: [Product type + purpose]\n   Step 2: [Product type + purpose]\n   Step 3: [Product type + purpose]\n\n3. PRIMER STRATEGY:\n   - Which type for your concern\n   - Application technique\n\n4. FOUNDATION TIPS for camera:\n   - Coverage recommendation\n   - Application tool\n   - Where to go light\n\n5. SETTING for your snap style:\n   - Powder vs. spray vs. both\n   - The anti-flashback tip\n\n6. IN-THE-SNAP FIXES:\n   - What to touch up between snaps\n   - The 60-second refresh",stackable:false},
  {id:322,cat:"Snapchat",tags:["holiday","easter"],name:"Easter Snap Content",desc:"Plan fun and colorful Easter Snapchat content.",text:"Your vibe: [Pastel aesthetic / Funny / Religious / Family chaos / Fashion-forward]\nContent type: [Solo / Family / Couple / Friends]\n\nEaster snap plan:\n\nWEEK BEFORE:\n- 2 teaser content ideas\n- Easter Sunday outfit tease format\n\nEASTER MORNING:\n- Snap concept for the morning vibe\n\nEGG HUNT / CELEBRATION:\n- 3 snap ideas that work whether you're 8 or 28\n\nTHE FIT REVEAL:\n- Easter outfit snap format\n- Makeup suggestion: pastel or bold?\n\nFOOD SNAP:\n- How to make Easter food look good on Snap\n\nFor each snap: Caption + filter + timing\n\nBONUS — The Easter snap that always gets screenshotted:\nPassive-aggressive family snap caption (for humor):",stackable:false},
  {id:323,cat:"Snapchat",tags:["character","duo"],name:"Duo Character Concept",desc:"Plan a coordinated two-person character snap with a partner or friend.",text:"Duo type: [Villain + Hero / Two sides of the same coin / Famous duo / Opposites / Twins]\nOccasion: [Halloween / Random content / Event / Collab]\nBoth people's vibes: [Describe Person 1 and Person 2]\n\nDuo character plan:\n\nTHEME & CONCEPT (2 sentences):\n\nCHARACTER 1:\n- Look + costume breakdown\n- Personality in snaps\n\nCHARACTER 2:\n- Look + costume breakdown\n- Personality in snaps\n\nTHE DYNAMIC: How they interact in snaps\n\nSNAP SERIES (6 snaps):\n1. Separate reveals (2 snaps — building anticipation)\n2. First together shot\n3. In-character interaction\n4. The conflict/tension snap\n5. Resolution or twist\n6. Behind the scenes / breaking character\n\nCOORDINATED ELEMENTS: Colors, symbols, or details that tie both looks together\nDUO CAPTION ideas:",stackable:false},
  {id:324,cat:"Snapchat",tags:["makeup","glitter"],name:"Glitter & Gems Snap Look",desc:"Design a glitter and gems makeup look built for Snapchat's camera.",text:"Occasion: [Festival / NYE / Birthday / Just because]\nIntensity: [Subtle shimmer / Full glitter / Maximum gems and chaos]\nEye color: [Describe — helps with placement]\n\nGlitter look plan:\n\n1. GLITTER TYPES explained:\n   - Cosmetic glitter vs. craft (important for safety)\n   - Chunky vs. micro vs. duochrome\n   - Which photographs best on Snap\n\n2. PLACEMENT for maximum camera impact:\n   - Inner corner formula\n   - Under-eye placement\n   - Face gems: where to place for 3D effect\n\n3. ADHESIVE & APPLICATION:\n   - Best adhesives for all-night hold\n   - Application order (glitter before or after makeup?)\n   - Mistake-proofing technique\n\n4. THE LOOK step-by-step:\n   Base → Eye base → Glitter application → Gems → Finish\n\n5. SNAP HACK: The movement that makes glitter catch light on video\n6. REMOVAL: How to get it all off\n7. CAPTION for the glitter snap",stackable:false}

];

// ─── PROMPT CARD ─────────────────────────────────────────────────────────────
function PromptCard({ prompt, votes, userVotes, onVote, onCopy, copied, showToast }) {
  const [expanded, setExpanded] = useState(false);
  const [testMode, setTestMode] = useState(false);
  const [testInputs, setTestInputs] = useState({});

  const placeholders = [...new Set((prompt.text.match(/\[([^\]]+)\]/g) || []).map(m => m.slice(1,-1)))];
  const setField = (key, val) => setTestInputs(prev => ({ ...prev, [key]: val }));
  const [shareOpen, setShareOpen] = useState(false);

  const score = (votes[prompt.id]?.upvotes || 0) - (votes[prompt.id]?.downvotes || 0);
  const upvotes = votes[prompt.id]?.upvotes || 0;
  const downvotes = votes[prompt.id]?.downvotes || 0;
  const userVote = userVotes[prompt.id];

  const filledPrompt = placeholders.length > 0
    ? prompt.text.replace(/\[([^\]]+)\]/g, (_, p) => testInputs[p] || `[${p}]`)
    : prompt.text;

  const catColors = {
    "App Builder": ["rgba(16,185,129,.15)","rgba(16,185,129,.5)","#6ee7b7"],
    "Legal": ["rgba(251,191,36,.15)","rgba(251,191,36,.5)","#fbbf24"],
    "Medical": ["rgba(239,68,68,.1)","rgba(239,68,68,.4)","#fca5a5"],
    "Engineering": ["rgba(14,165,233,.1)","rgba(14,165,233,.4)","#7dd3fc"],
    "Snapchat": ["rgba(255,252,0,.12)","rgba(255,252,0,.4)","#fffc00"],
    "Deep Thinking": ["rgba(167,139,250,.1)","rgba(167,139,250,.4)","#c4b5fd"],
    "Learning": ["rgba(52,211,153,.1)","rgba(52,211,153,.4)","#6ee7b7"],
    "Stackable": ["rgba(251,146,60,.15)","rgba(251,146,60,.5)","#ff9a3c"],
  };
  const [bg, border, color] = catColors[prompt.cat] || ["rgba(99,102,241,.1)","rgba(99,102,241,.35)","#a5b4fc"];

  return (
    <div style={{
      background: C.s1,
      border: `1px solid ${C.bd}`,
      borderRadius: 16,
      overflow: "hidden",
      transition: "all .2s",
      position: "relative",
    }}>
      {/* Top accent bar */}
      <div style={{ height: 3, background: `linear-gradient(90deg, ${color}40, ${color}80)` }} />

      <div style={{ padding: "14px 15px 12px" }}>
        {/* Header row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 5 }}>
              <span style={{ fontFamily: "monospace", fontSize: ".6rem", color: C.t3, background: "rgba(255,255,255,.04)", padding: "1px 7px", borderRadius: 8 }}>
                #{String(prompt.id).padStart(3, "0")}
              </span>
              <span style={{ fontSize: ".6rem", fontWeight: 700, background: bg, border: `1px solid ${border}`, color, padding: "1px 8px", borderRadius: 10 }}>
                {prompt.cat}
              </span>
              {prompt.stackable && (
                <span style={{ fontSize: ".58rem", fontWeight: 700, background: "rgba(251,146,60,.1)", border: "1px solid rgba(251,146,60,.3)", color: "#ff9a3c", padding: "1px 7px", borderRadius: 8 }}>
                  Stackable
                </span>
              )}
            </div>
            <div style={{ fontSize: ".9rem", fontWeight: 700, lineHeight: 1.3, color: C.t }}>{prompt.name}</div>
          </div>
          {/* Vote column */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, flexShrink: 0 }}>
            <button
              onClick={() => onVote(prompt.id, "up")}
              style={{ background: userVote === "up" ? "rgba(16,185,129,.2)" : "rgba(255,255,255,.04)", border: `1px solid ${userVote === "up" ? "rgba(16,185,129,.5)" : "rgba(255,255,255,.08)"}`, borderRadius: 8, width: 32, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: ".75rem", color: userVote === "up" ? C.g : C.t2, transition: "all .15s" }}
            >▲</button>
            <span style={{ fontSize: ".7rem", fontWeight: 800, color: score > 0 ? C.g : score < 0 ? C.r : C.t2, minWidth: 20, textAlign: "center" }}>{score > 0 ? `+${score}` : score}</span>
            <button
              onClick={() => onVote(prompt.id, "down")}
              style={{ background: userVote === "down" ? "rgba(239,68,68,.15)" : "rgba(255,255,255,.04)", border: `1px solid ${userVote === "down" ? "rgba(239,68,68,.4)" : "rgba(255,255,255,.08)"}`, borderRadius: 8, width: 32, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: ".75rem", color: userVote === "down" ? C.r : C.t2, transition: "all .15s" }}
            >▼</button>
          </div>
        </div>

        <p style={{ fontSize: ".76rem", color: C.t2, lineHeight: 1.5, margin: "0 0 10px" }}>{prompt.desc}</p>

        {/* Tags */}
        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 10 }}>
          {(prompt.tags || []).map(tag => (
            <span key={tag} style={{ fontSize: ".58rem", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", color: C.t3, padding: "1px 7px", borderRadius: 8 }}>
              #{tag}
            </span>
          ))}
        </div>

        {/* Prompt text */}
        <div
          onClick={() => { onCopy(prompt.text, prompt.id); }}
          style={{
            background: copied === prompt.id ? "rgba(16,185,129,.08)" : "rgba(5,5,15,.9)",
            border: `1px solid ${copied === prompt.id ? "rgba(16,185,129,.3)" : "rgba(99,102,241,.08)"}`,
            borderRadius: 10,
            padding: "11px 13px",
            fontFamily: "monospace",
            fontSize: ".72rem",
            lineHeight: 1.7,
            color: copied === prompt.id ? "#6ee7b7" : "#b0b0d0",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            maxHeight: expanded ? "none" : 110,
            overflow: expanded ? "visible" : "hidden",
            cursor: "pointer",
            transition: "all .2s",
            position: "relative",
          }}
        >
          {copied === prompt.id ? "✓ Copied to clipboard!" : testMode ? filledPrompt : prompt.text}
          {!expanded && !testMode && prompt.text.length > 300 && (
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 40, background: "linear-gradient(transparent, rgba(5,5,15,.95))", borderRadius: "0 0 10px 10px" }} />
          )}
        </div>

        {/* Test input */}
        {testMode && (
          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
            {placeholders.map(ph => (
              <div key={ph}>
                <div style={{ fontSize: ".68rem", color: C.t2, marginBottom: 3, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".04em" }}>{ph}</div>
                <input
                  value={testInputs[ph] || ""}
                  onChange={e => setField(ph, e.target.value)}
                  placeholder={`Enter ${ph.toLowerCase()}...`}
                  style={{ width: "100%", padding: "8px 12px", background: "rgba(99,102,241,.08)", border: "1px solid rgba(99,102,241,.25)", borderRadius: 9, color: C.t, fontSize: ".78rem", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
                />
              </div>
            ))}
            {Object.values(testInputs).some(v => v) && (
              <button
                onClick={() => onCopy(filledPrompt, `filled-${prompt.id}`)}
                style={{ marginTop: 2, width: "100%", padding: "9px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 9, fontSize: ".78rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
              >
                Copy Filled Prompt
              </button>
            )}
          </div>
        )}

        {/* Share dropdown */}
        {shareOpen && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8, padding: "8px 10px", background: "rgba(5,5,15,.8)", border: `1px solid ${C.bd}`, borderRadius: 10 }}>
            {[
              { id: "twitter", label: "𝕏 Twitter", color: "#1da1f2" },
              { id: "linkedin", label: "in LinkedIn", color: "#0a66c2" },
              { id: "reddit", label: "Reddit", color: "#ff4500" },
              { id: "facebook", label: "f Facebook", color: "#1877f2" },
            ].map(s => (
              <button
                key={s.id}
                onClick={() => { sharePrompt(prompt, s.id); setShareOpen(false); }}
                style={{ padding: "5px 11px", background: `${s.color}20`, border: `1px solid ${s.color}50`, color: s.color, borderRadius: 8, fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {/* Action bar */}
        <div style={{ display: "flex", gap: 5, marginTop: 10, flexWrap: "wrap" }}>
          <button
            onClick={() => { onCopy(prompt.text, prompt.id); showToast("✓ Copied!"); }}
            style={{ flex: 1, padding: "7px 6px", background: "rgba(99,102,241,.12)", border: "1px solid rgba(99,102,241,.25)", borderRadius: 9, color: "#a5b4fc", fontSize: ".7rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            Copy
          </button>
          <button
            onClick={() => downloadPrompt(prompt)}
            style={{ flex: 1, padding: "7px 6px", background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 9, color: "#6ee7b7", fontSize: ".7rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            Save
          </button>
          <button
            onClick={() => { setTestMode(t => !t); setTestInputs({}); }}
            style={{ flex: 1, padding: "7px 6px", background: testMode ? "rgba(139,92,246,.2)" : "rgba(139,92,246,.08)", border: `1px solid rgba(139,92,246,${testMode ? ".5" : ".2"})`, borderRadius: 9, color: "#c4b5fd", fontSize: ".7rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            Test
          </button>
          <button
            onClick={() => setShareOpen(s => !s)}
            style={{ flex: 1, padding: "7px 6px", background: shareOpen ? "rgba(251,191,36,.15)" : "rgba(251,191,36,.06)", border: `1px solid rgba(251,191,36,${shareOpen ? ".4" : ".15"})`, borderRadius: 9, color: "#fbbf24", fontSize: ".7rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            ↗ Share
          </button>
          {prompt.text.length > 300 && (
            <button
              onClick={() => setExpanded(e => !e)}
              style={{ padding: "7px 10px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 9, color: C.t2, fontSize: ".7rem", cursor: "pointer", fontFamily: "inherit" }}
            >
              {expanded ? "↑" : "↓ More"}
            </button>
          )}
        </div>

        {/* Vote count detail */}
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <span style={{ fontSize: ".62rem", color: C.t3 }}>▲ {upvotes}</span>
          <span style={{ fontSize: ".62rem", color: C.t3 }}>▼ {downvotes}</span>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("vault");
  useSEO();
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("popular");
  const [copied, setCopied] = useState(null);
  const [toast, setToast] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [industry, setIndustry] = useState("tech");
  const [style, setStyle] = useState("professional");
  const [voice, setVoice] = useState("friendly");
  const [persona, setPersona] = useState("");
  const [apiKey, setApiKey] = useState(() => {
    try { return localStorage.getItem("promptery_key") || ""; } catch(e) { return ""; }
  });
  const [showKeyInput, setShowKeyInput] = useState(false);
  const msgsRef = useRef(null);
  const { votes, userVotes, vote, getScore, loaded } = useVotes();
  const [emailInput, setEmailInput] = useState("");
  const [emailStatus, setEmailStatus] = useState("idle"); // idle | submitting | success | error
  const [showEmailBanner, setShowEmailBanner] = useState(true);

  const submitEmail = async () => {
    if (!emailInput || !emailInput.includes("@")) { setEmailStatus("error"); setTimeout(() => setEmailStatus("idle"), 2000); return; }
    setEmailStatus("submitting");
    try {
      const res = await fetch("/api/functions/subscribeEmail", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: emailInput, source: "promptery_homepage" }) });
      if (!res.ok) throw new Error("server error");
    } catch(e) {}
    localStorage.setItem("promptery_subscribed", "1");
    setEmailStatus("success");
    setTimeout(() => setShowEmailBanner(false), 3000);
  };

  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2000); };

  const onCopy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(id);
      setTimeout(() => setCopied(null), 1500);
    });
  };

  // Filter + sort
  const filtered = PROMPTS.filter(p =>
    (cat === "All" || p.cat === cat) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase()) || p.text.toLowerCase().includes(search.toLowerCase()) || (p.tags||[]).some(t => t.includes(search.toLowerCase())))
  ).sort((a, b) => {
    if (sort === "popular") return getScore(b.id) - getScore(a.id);
    if (sort === "az") return a.name.localeCompare(b.name);
    return b.id - a.id;
  });

  // Chat
  const INDUSTRIES = [{id:"tech",name:"Technology",icon:""},{id:"finance",name:"Finance",icon:""},{id:"healthcare",name:"Healthcare",icon:""},{id:"legal",name:"Legal",icon:""},{id:"education",name:"Education",icon:""},{id:"marketing",name:"Marketing",icon:""},{id:"ecommerce",name:"E-commerce",icon:""},{id:"engineering",name:"Engineering",icon:""}];
  const STYLES = [{id:"professional",name:"Professional"},{id:"casual",name:"Casual"},{id:"technical",name:"Technical"},{id:"analytical",name:"Analytical"},{id:"creative",name:"Creative"},{id:"empathetic",name:"Empathetic"}];
  const VOICES = [{id:"friendly",name:"Friendly"},{id:"direct",name:"Direct"},{id:"coach",name:"Coach"},{id:"sage",name:"Sage"},{id:"sharp",name:"Sharp"}];

  const indName = INDUSTRIES.find(i => i.id === industry)?.name || "";
  const botName = persona ? `${persona.trim().split(" ")[0]} AI` : "The Promptery Bot";

  const buildSystem = () =>
    `You are ${persona || "a world-class AI assistant"}, specialized in ${indName}. Style: ${style}. Voice: ${voice}. Be concise (2–4 sentences max unless the user asks for more). Stay in character. Be genuinely helpful.`;

  const openChat = () => {
    if (!chatOpen) {
      setChatOpen(true);
      setMsgs([{ role: "bot", text: `Hi! I'm ${botName}. Ask me anything about ${indName}.` }]);
      setChatHistory([]);
    } else setChatOpen(false);
  };

  const sendMessage = async () => {
    const text = chatInput.trim();
    if (!text || loading) return;
    if (!apiKey) { setShowKeyInput(true); return; }
    setChatInput("");
    const newMsgs = [...msgs, { role: "user", text }];
    setMsgs(newMsgs);
    const newHistory = [...chatHistory, { role: "user", content: text }];
    setChatHistory(newHistory);
    setLoading(true);
    setTimeout(() => { if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; }, 50);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({ model: "claude-3-5-haiku-20241022", max_tokens: 600, system: buildSystem(), messages: newHistory })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || data.error?.message || "No response.";
      setMsgs(m => [...m, { role: "bot", text: reply }]);
      setChatHistory(h => [...h, { role: "assistant", content: reply }]);
    } catch(e) {
      setMsgs(m => [...m, { role: "bot", text: "Connection error — please check your API key." }]);
    }
    setLoading(false);
    setTimeout(() => { if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight; }, 100);
  };

  const TABS = [
    { id: "home", label: "Home", icon: "⊹" },
    { id: "vault", label: "Vault", icon: "✦" },
    { id: "creator", label: "Bot", icon: "✦" },
    { id: "guide", label: "Guide", icon: "✦" },
  ];

  const catCounts = {};
  PROMPTS.forEach(p => { catCounts[p.cat] = (catCounts[p.cat] || 0) + 1; });

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: C.bg, color: C.t, fontFamily: "-apple-system,BlinkMacSystemFont,'SF Pro Display','Inter','Segoe UI',sans-serif", overflowX: "hidden" }}>

      {/* AMBIENT BG */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-20vh", left: "50%", transform: "translateX(-50%)", width: "80vw", height: "60vh", background: "radial-gradient(ellipse, rgba(99,102,241,.07) 0%, transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "10vh", right: "0", width: "40vw", height: "40vh", background: "radial-gradient(ellipse, rgba(139,92,246,.05) 0%, transparent 70%)" }} />
      </div>

      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", bottom: 88, left: "50%", transform: "translateX(-50%)", background: "rgba(16,185,129,.95)", color: "#fff", padding: "8px 20px", borderRadius: 40, fontSize: ".78rem", fontWeight: 700, zIndex: 9999, whiteSpace: "nowrap", boxShadow: "0 4px 20px rgba(16,185,129,.3)", backdropFilter: "blur(8px)" }}>
          {toast}
        </div>
      )}

      {/* NAV */}
      <header style={{ background: "rgba(5,5,15,.95)", borderBottom: "1px solid rgba(99,102,241,.12)", padding: "0 16px", backdropFilter: "blur(24px)", position: "sticky", top: 0, zIndex: 50, height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", boxShadow: "0 0 16px rgba(99,102,241,.3)" }}></div>
          <span style={{ fontWeight: 800, fontSize: "1rem", letterSpacing: "-.4px" }}>The Promptery</span>
          <span style={{ fontSize: ".6rem", color: "#6366f1", background: "rgba(99,102,241,.12)", padding: "2px 8px", borderRadius: 8, fontWeight: 700 }}>PROMPT LIBRARY</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: ".7rem", color: C.t2 }}>{PROMPTS.length} prompts</span>
          <button
            onClick={() => setShowKeyInput(s => !s)}
            style={{ padding: "6px 12px", background: apiKey ? "rgba(16,185,129,.12)" : "rgba(99,102,241,.12)", border: `1px solid ${apiKey ? "rgba(16,185,129,.3)" : "rgba(99,102,241,.3)"}`, borderRadius: 8, color: apiKey ? "#6ee7b7" : "#a5b4fc", fontSize: ".68rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}
          >
            {apiKey ? "🔑 Key Set" : "🔑 API Key"}
          </button>
        </div>
      </header>

      {/* API KEY INPUT */}
      {showKeyInput && (
        <div style={{ background: "rgba(14,14,28,.98)", borderBottom: "1px solid rgba(99,102,241,.2)", padding: "12px 16px", position: "sticky", top: 56, zIndex: 49, backdropFilter: "blur(16px)" }}>
          <div style={{ fontSize: ".72rem", color: C.t2, marginBottom: 6 }}>Enter your Anthropic API key to use the Bot feature. Stored locally only.</div>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="password"
              defaultValue={apiKey}
              placeholder="sk-ant-..."
              onChange={e => {
                setApiKey(e.target.value);
                try { localStorage.setItem("promptery_key", e.target.value); } catch(err) {}
              }}
              style={{ flex: 1, padding: "9px 12px", background: C.s2, border: "1px solid rgba(99,102,241,.25)", borderRadius: 9, color: C.t, fontSize: ".8rem", outline: "none", fontFamily: "inherit" }}
            />
            <button onClick={() => setShowKeyInput(false)} style={{ padding: "9px 16px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 9, fontSize: ".8rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
              Save
            </button>
          </div>
        </div>
      )}

      {/* MAIN */}
      <main style={{ flex: 1, padding: "16px 14px 100px", maxWidth: 860, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>

        {/* ── HOME ── */}
        {tab === "home" && (
          <div>
            <div style={{ textAlign: "center", padding: "32px 0 28px", position: "relative" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", background: "rgba(99,102,241,.1)", border: "1px solid rgba(99,102,241,.3)", borderRadius: 40, fontSize: ".7rem", color: "#a5b4fc", fontWeight: 700, marginBottom: 20 }}>
                ✦ The Definitive Prompt Library
              </div>
              <h1 style={{ fontSize: "clamp(1.8rem,6vw,3rem)", fontWeight: 900, letterSpacing: "-2px", lineHeight: 1.1, background: "linear-gradient(135deg,#e0e7ff,#a5b4fc,#c4b5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 14 }}>
                {PROMPTS.length} Expert Prompts.<br />One Authoritative Source.
              </h1>
              <p style={{ color: C.t2, fontSize: ".9rem", lineHeight: 1.65, maxWidth: 500, margin: "0 auto 28px" }}>
                The most complete, professionally audited prompt library on the web. Built for lawyers, doctors, engineers, founders, writers, and anyone who needs AI to actually work.
              </p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => setTab("vault")} style={{ padding: "12px 28px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 40, fontSize: ".9rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 0 30px rgba(99,102,241,.25)" }}>
                  Browse Vault
                </button>
                <button onClick={() => setTab("creator")} style={{ padding: "12px 28px", background: "rgba(99,102,241,.12)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,.3)", borderRadius: 40, fontSize: ".9rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                  ✦ Build a Bot
                </button>
              </div>
            </div>

            {/* Category grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))", gap: 8, marginBottom: 20 }}>
              {ALL_CATS.filter(c => c !== "All").map(c => {
                const icons = {};
                return (
                  <div key={c} onClick={() => { setCat(c); setTab("vault"); }} style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 12, padding: "14px 12px", cursor: "pointer", transition: "all .18s", textAlign: "center" }}>
                    {(icons[c]) && <div style={{ fontSize: "1.3rem", marginBottom: 5 }}>{icons[c]}</div>}
                    <div style={{ fontSize: ".75rem", fontWeight: 700, color: C.t }}>{c}</div>
                    <div style={{ fontSize: ".62rem", color: C.t2, marginTop: 2 }}>{catCounts[c] || 0} prompts</div>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 16, padding: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 16, textAlign: "center" }}>
              {[
                [PROMPTS.length, "Total Prompts"],
                [ALL_CATS.length - 1, "Categories"],
                [PROMPTS.filter(p=>p.stackable).length, "Stackable"],
                [PROMPTS.filter(p=>["Legal","Medical","Engineering"].includes(p.cat)).length, "Professional"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 900, background: "linear-gradient(90deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{v}</div>
                  <div style={{ fontSize: ".68rem", color: C.t2, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── VAULT ── */}
        {tab === "vault" && (
          <div>
            {/* ── SEO HERO BLOCK ── */}
            <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,.08),rgba(139,92,246,.06))", border: "1px solid rgba(99,102,241,.14)", borderRadius: 16, padding: "20px 18px 18px", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".85rem", flexShrink: 0 }}>🜛</div>
                <div>
                  <div style={{ fontSize: ".88rem", fontWeight: 900, color: "#e0e0ff", letterSpacing: "-.3px" }}>The Promptery</div>
                  <div style={{ fontSize: ".62rem", color: "#6060a0" }}>The most complete free AI prompt library</div>
                </div>
              </div>
              <h1 style={{ fontSize: "clamp(.95rem,3vw,1.1rem)", fontWeight: 900, color: "#f0f0ff", margin: "0 0 6px", letterSpacing: "-.4px", lineHeight: 1.3 }}>
                {PROMPTS.length}+ Expert AI Prompts — Free to Copy, Download &amp; Use
              </h1>
              <p style={{ fontSize: ".74rem", color: "#7070a0", lineHeight: 1.65, margin: "0 0 12px" }}>
                Professionally crafted prompts for lawyers, doctors, engineers, founders, writers, and researchers. Works with ChatGPT, Claude, Gemini &amp; any AI model.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["Legal","/apps/69c19ad4c3eb4553bdb4a628/Legal"],["Medical","/apps/69c19ad4c3eb4553bdb4a628/Medical"],["Engineering","/apps/69c19ad4c3eb4553bdb4a628/Engineering"],["Blog","/apps/69c19ad4c3eb4553bdb4a628/Blog"]].map(([label,href]) => (
                  <a key={label} href={href} style={{ padding: "5px 12px", background: "rgba(99,102,241,.1)", border: "1px solid rgba(99,102,241,.2)", borderRadius: 20, fontSize: ".67rem", fontWeight: 700, color: "#a5b4fc", textDecoration: "none" }}>{label}</a>
                ))}
                <span style={{ padding: "5px 12px", background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 20, fontSize: ".67rem", fontWeight: 700, color: "#6ee7b7" }}>✓ 100% Free</span>
              </div>
            </div>

            {/* ── EMAIL CAPTURE BANNER ── */}
            {showEmailBanner && emailStatus !== "success" && (
              <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,.12),rgba(139,92,246,.1))", border: "1px solid rgba(99,102,241,.22)", borderRadius: 14, padding: "14px 16px", marginBottom: 14, position: "relative" }}>
                <button onClick={() => setShowEmailBanner(false)} style={{ position: "absolute", top: 10, right: 12, background: "none", border: "none", color: "#4a4a7a", cursor: "pointer", fontSize: "1rem", lineHeight: 1 }}>×</button>
                <div style={{ fontSize: ".8rem", fontWeight: 800, color: "#c4b5fd", marginBottom: 3 }}>Get new prompts every week</div>
                <div style={{ fontSize: ".71rem", color: "#6060a0", marginBottom: 10 }}>New expert prompts dropped weekly. No spam. Unsubscribe anytime.</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    value={emailInput}
                    onChange={e => setEmailInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && submitEmail()}
                    placeholder="your@email.com"
                    style={{ flex: 1, padding: "8px 12px", background: "rgba(5,5,15,.8)", border: `1px solid ${emailStatus === "error" ? "#ef4444" : "rgba(99,102,241,.25)"}`, borderRadius: 9, color: "#e0e0ff", fontSize: ".75rem", outline: "none", fontFamily: "inherit" }}
                  />
                  <button
                    onClick={submitEmail}
                    disabled={emailStatus === "submitting"}
                    style={{ padding: "8px 16px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 9, color: "#fff", fontSize: ".73rem", fontWeight: 800, cursor: "pointer", fontFamily: "inherit", opacity: emailStatus === "submitting" ? .7 : 1, whiteSpace: "nowrap" }}
                  >
                    {emailStatus === "submitting" ? "..." : emailStatus === "error" ? "Invalid email" : "Subscribe →"}
                  </button>
                </div>
              </div>
            )}
            {emailStatus === "success" && (
              <div style={{ background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.25)", borderRadius: 14, padding: "12px 16px", marginBottom: 14, fontSize: ".78rem", color: "#6ee7b7", fontWeight: 700 }}>
                ✓ You're in! New prompts land in your inbox every week.
              </div>
            )}

            {/* Sticky search + filters */}
            <div style={{ position: "sticky", top: 56, zIndex: 40, background: "rgba(5,5,15,.98)", padding: "10px 0 8px", backdropFilter: "blur(20px)", marginBottom: 12 }}>
              <input
                style={{ width: "100%", padding: "11px 14px", background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 12, color: C.t, fontSize: ".86rem", outline: "none", fontFamily: "inherit", marginBottom: 8 }}
                placeholder={`Search ${PROMPTS.length} prompts by name, description, or tag…`}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {/* Sort */}
              <div style={{ display: "flex", gap: 5, marginBottom: 7, flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontSize: ".62rem", color: C.t3, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".5px" }}>Sort:</span>
                {SORT_OPTIONS.map(s => (
                  <button key={s.id} onClick={() => setSort(s.id)} style={{ padding: "4px 11px", borderRadius: 10, fontSize: ".65rem", fontWeight: 700, background: sort === s.id ? "rgba(99,102,241,.22)" : "rgba(99,102,241,.06)", border: `1px solid ${sort === s.id ? C.p : "rgba(99,102,241,.12)"}`, color: sort === s.id ? "#a5b4fc" : C.t2, cursor: "pointer", fontFamily: "inherit", transition: "all .15s" }}>
                    {s.label}
                  </button>
                ))}
              </div>
              {/* Cat filter */}
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                {ALL_CATS.map(c => (
                  <button key={c} onClick={() => setCat(c)} style={{ padding: "3px 11px", borderRadius: 14, fontSize: ".63rem", fontWeight: 700, background: cat === c ? "rgba(99,102,241,.22)" : "rgba(99,102,241,.06)", border: `1px solid ${cat === c ? C.p : "rgba(99,102,241,.12)"}`, color: cat === c ? "#a5b4fc" : C.t2, cursor: "pointer", whiteSpace: "nowrap", transition: "all .15s", fontFamily: "inherit" }}>
                    {c} {c !== "All" && `(${catCounts[c] || 0})`}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: ".67rem", color: C.t3, marginTop: 6 }}>
                {filtered.length} prompts{search ? ` matching "${search}"` : ""}{cat !== "All" ? ` in ${cat}` : ""}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map(p => (
                <PromptCard
                  key={p.id}
                  prompt={p}
                  votes={votes}
                  userVotes={userVotes}
                  onVote={vote}
                  onCopy={onCopy}
                  copied={copied}
                  showToast={showToast}
                />
              ))}
              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "60px 20px", color: C.t2 }}>
                  <div style={{ fontSize: "2rem", marginBottom: 12 }}></div>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>No prompts found</div>
                  <div style={{ fontSize: ".8rem" }}>Try a different search or category</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── CREATOR / BOT ── */}
        {tab === "creator" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h1 style={{ fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-.5px", marginBottom: 4 }}>Bot Creator</h1>
              <p style={{ color: C.t2, fontSize: ".8rem" }}>Configure your AI persona and chat with it live.</p>
            </div>

            {[
              { label: "Industry", items: INDUSTRIES, val: industry, set: setIndustry, key: "id", nameKey: "name", iconKey: "icon" },
              { label: "Style", items: STYLES.map(s => ({...s, icon: {professional:"",casual:"",technical:"",analytical:"",creative:"",empathetic:""}[s.id]})), val: style, set: setStyle, key: "id", nameKey: "name", iconKey: "icon" },
              { label: "Voice", items: VOICES.map(v => ({...v, icon: {friendly:"",direct:"",coach:"",sage:"",sharp:""}[v.id]})), val: voice, set: setVoice, key: "id", nameKey: "name", iconKey: "icon" },
            ].map(({ label, items, val, set, key, nameKey, iconKey }) => (
              <div key={label} style={{ marginBottom: 18 }}>
                <div style={{ fontSize: ".72rem", fontWeight: 700, color: C.t2, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 9 }}>{label}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(100px,1fr))", gap: 7 }}>
                  {items.map(item => (
                    <div key={item[key]} onClick={() => set(item[key])} style={{ background: val === item[key] ? "rgba(99,102,241,.15)" : C.s2, border: `1px solid ${val === item[key] ? C.p : C.bd}`, borderRadius: 11, padding: "10px 7px", textAlign: "center", cursor: "pointer", transition: "all .15s" }}>
                      <div style={{ fontSize: "1.1rem", marginBottom: 4 }}>{item[iconKey]}</div>
                      <div style={{ fontSize: ".72rem", fontWeight: 700, color: val === item[key] ? "#a5b4fc" : C.t }}>{item[nameKey]}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: ".72rem", fontWeight: 700, color: C.t2, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 }}>Persona</div>
              <input
                style={{ width: "100%", padding: "11px 14px", background: C.s2, border: `1px solid ${C.bd}`, borderRadius: 12, color: C.t, fontSize: ".86rem", outline: "none", fontFamily: "inherit" }}
                placeholder="e.g. senior software engineer at a startup"
                value={persona}
                onChange={e => setPersona(e.target.value)}
              />
            </div>

            <div style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 16, padding: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", boxShadow: "0 0 18px rgba(99,102,241,.25)", flexShrink: 0 }}></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: ".95rem" }}>{botName}</div>
                  <div style={{ fontSize: ".72rem", color: C.t2 }}>{persona || "Configure above"} · {indName}</div>
                </div>
              </div>
              <button onClick={openChat} style={{ width: "100%", padding: 13, borderRadius: 13, background: chatOpen ? "rgba(239,68,68,.15)" : "linear-gradient(135deg,#6366f1,#8b5cf6)", color: chatOpen ? "#fca5a5" : "#fff", border: chatOpen ? "1px solid rgba(239,68,68,.3)" : "none", fontSize: ".88rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all .2s", marginBottom: chatOpen ? 12 : 0 }}>
                {chatOpen ? "✕  Close Chat" : "Chat With Your Bot"}
              </button>

              {chatOpen && (
                <div style={{ background: "rgba(5,5,15,.95)", border: `1px solid ${C.bd}`, borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ padding: "9px 14px", borderBottom: `1px solid ${C.bd}`, display: "flex", alignItems: "center", gap: 6, fontSize: ".75rem", fontWeight: 600 }}>
                    <span style={{ width: 7, height: 7, background: C.g, borderRadius: "50%", boxShadow: `0 0 6px ${C.g}` }} />
                    {botName} · {indName}
                  </div>
                  <div ref={msgsRef} style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, minHeight: 160, maxHeight: 300, overflowY: "auto" }}>
                    {msgs.map((m, i) => (
                      <div key={i} style={{ maxWidth: "82%", padding: "8px 12px", borderRadius: 11, fontSize: ".78rem", lineHeight: 1.55, wordBreak: "break-word", ...(m.role === "user" ? { background: "rgba(99,102,241,.2)", border: "1px solid rgba(99,102,241,.3)", alignSelf: "flex-end", marginLeft: "auto" } : { background: "rgba(18,18,40,.9)", border: "1px solid rgba(99,102,241,.1)", alignSelf: "flex-start" }) }}>
                        {m.text}
                      </div>
                    ))}
                    {loading && <div style={{ maxWidth: "82%", padding: "8px 12px", borderRadius: 11, fontSize: ".78rem", color: C.t2, fontStyle: "italic", alignSelf: "flex-start" }}>Thinking…</div>}
                  </div>
                  <div style={{ display: "flex", gap: 7, padding: "9px 11px", borderTop: `1px solid ${C.bd}` }}>
                    <input
                      style={{ flex: 1, padding: "9px 12px", background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 9, color: C.t, fontSize: ".78rem", outline: "none", fontFamily: "inherit" }}
                      placeholder="Message..."
                      value={chatInput}
                      onChange={e => setChatInput(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                      maxLength={500}
                    />
                    <button onClick={sendMessage} disabled={loading} style={{ background: loading ? "rgba(99,102,241,.3)" : C.p, color: "#fff", border: "none", width: 36, height: 36, borderRadius: 9, cursor: loading ? "not-allowed" : "pointer", flexShrink: 0, fontSize: ".85rem" }}>
                      ➤
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── GUIDE ── */}
        {tab === "guide" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h1 style={{ fontSize: "1.4rem", fontWeight: 800, letterSpacing: "-.5px", marginBottom: 4 }}>Prompting Guide</h1>
              <p style={{ color: C.t2, fontSize: ".8rem" }}>How to get the most from every prompt in the vault.</p>
            </div>

            {[
              {
                title: "🔑 The 5 Elements of a Great Prompt",
                content: [
                  ["Role", "Tell the AI who it is — expert, persona, domain specialist"],
                  ["Context", "Provide relevant background. The more specific, the better."],
                  ["Task", "Be explicit about what you want. Use verbs: analyze, generate, compare."],
                  ["Format", "Specify output structure: list, table, prose, JSON, code."],
                  ["Constraints", "What to avoid, max length, tone, audience level."],
                ]
              },
              {
                title: "Stackable Prompts — How to Chain Them",
                content: [
                  ["Step 1", "Run the first prompt, get output"],
                  ["Step 2", "Copy the output into the next prompt's [INPUT] field"],
                  ["Step 3", "Each stage builds on the last for exponentially better results"],
                  ["Example", "Use 'Context Priming' → 'Chain-of-Thought' → 'Reflexion Loop'"],
                ]
              },
              {
                title: "Test Mode — Fill Prompts Instantly",
                content: [
                  ["How it works", "Click Test on any prompt card"],
                  ["Enter your topic", "Type any word — it fills the [PLACEHOLDERS] for you"],
                  ["Preview instantly", "See your customized prompt before copying"],
                  ["Pro tip", "Test mode shows you exactly what the AI will receive"],
                ]
              },
              {
                title: "Best Prompts by Use Case",
                content: [
                  ["Coding / Engineering", "#230 Code Review, #231 Performance, #234 Algorithm, #235 Testing"],
                  ["Legal Work", "#210 Contract Review, #213 Privacy Audit, #215 Dispute Strategy"],
                  ["Medical / Clinical", "#220 Differential, #221 Treatment Protocol, #224 Patient Communication"],
                  ["Product Building", "#201 Product Spec, #202 Architecture, #203 UX Flow, #204 DB Schema"],
                  ["Deep Analysis", "#241 Ethics, #242 Mental Models, #243 Systems, #244 Dialectical"],
                  ["Learning", "#250 Feynman, #251 Spaced Repetition, #252 Deliberate Practice"],
                ]
              },
            ].map(section => (
              <div key={section.title} style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 15, padding: 18, marginBottom: 12 }}>
                <div style={{ fontSize: ".92rem", fontWeight: 700, marginBottom: 14 }}>{section.title}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {section.content.map(([label, desc]) => (
                    <div key={label} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span style={{ fontSize: ".7rem", fontWeight: 700, color: "#a5b4fc", background: "rgba(99,102,241,.1)", padding: "2px 9px", borderRadius: 8, whiteSpace: "nowrap", flexShrink: 0 }}>{label}</span>
                      <span style={{ fontSize: ".78rem", color: C.t2, lineHeight: 1.5 }}>{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      {/* SEO FOOTER — keyword rich, crawlable */}
      <footer style={{ background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(99,102,241,.08)", padding: "32px 20px 120px", maxWidth: 860, margin: "0 auto", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 24, marginBottom: 32 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: ".82rem", color: "#a5b4fc", marginBottom: 10 }}>The Promptery</div>
            <p style={{ fontSize: ".72rem", color: "#4a4a7a", lineHeight: 1.7, margin: 0 }}>The most complete free AI prompt library on the web. 200+ expert-audited prompts for every professional and creative use case.</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: ".75rem", color: "#7070a0", textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 10 }}>Professional Prompts</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {[
                ["AI Prompts for Lawyers", "/apps/69c19ad4c3eb4553bdb4a628/Legal"],
                ["AI Prompts for Doctors", "/apps/69c19ad4c3eb4553bdb4a628/Medical"],
                ["AI Prompts for Engineers", "/apps/69c19ad4c3eb4553bdb4a628/Engineering"],
                ["AI Prompts for Founders", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["Snapchat AI Prompts", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["Blog & Guides", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
              ].map(([l, href]) => (
                <a key={l} href={href} style={{ fontSize: ".72rem", color: "#5a5a90", lineHeight: 1.5, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: ".75rem", color: "#7070a0", textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 10 }}>Prompt Techniques</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {[
                ["Chain-of-Thought Prompts", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
                ["Few-Shot Prompting", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
                ["Tree of Thoughts", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
                ["ReAct Framework", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
                ["Prompt Stacking Guide", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
                ["Prompt Engineering Guide", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
              ].map(([l, href]) => (
                <a key={l} href={href} style={{ fontSize: ".72rem", color: "#5a5a90", lineHeight: 1.5, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: ".75rem", color: "#7070a0", textTransform: "uppercase", letterSpacing: ".6px", marginBottom: 10 }}>Works With</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {[
                ["ChatGPT Prompts", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["Claude Prompts", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["Gemini Prompts", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["GPT-4 Prompts", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["Free Prompt Templates", "/apps/69c19ad4c3eb4553bdb4a628"],
                ["Best AI Prompts 2025", "/apps/69c19ad4c3eb4553bdb4a628/Blog"],
              ].map(([l, href]) => (
                <a key={l} href={href} style={{ fontSize: ".72rem", color: "#5a5a90", lineHeight: 1.5, textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(99,102,241,.06)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: ".68rem", color: "#3a3a5a" }}>© 2025 The Promptery. Free AI prompt library. 200+ prompts. All models.</span>
          <span style={{ fontSize: ".68rem", color: "#3a3a5a" }}>ChatGPT · Claude · Gemini · GPT-4 · Llama</span>
        </div>
        {/* ── SEO CONTENT BLOCK ── */}
        <div style={{ borderTop: "1px solid rgba(99,102,241,.06)", paddingTop: 24, marginTop: 8, marginBottom: 24 }}>
          <h2 style={{ fontSize: ".9rem", fontWeight: 800, color: "#a5b4fc", marginBottom: 4 }}>The Best Free AI Prompt Library on the Web — 225+ Prompts for Every Professional</h2>
          <p style={{ fontSize: ".7rem", color: "#5a5a8a", marginBottom: 14, lineHeight: 1.6 }}>
            The Promptery is the most complete, free AI prompt library built for professionals and creators. Every prompt is structured with role, context, task, format, and constraints — the five elements that separate mediocre AI output from expert-level results. Whether you need
            {" "}<a href="/apps/69c19ad4c3eb4553bdb4a628/Legal" style={{ color: "#7070b0", textDecoration: "underline" }}>AI prompts for lawyers</a>,
            {" "}<a href="/apps/69c19ad4c3eb4553bdb4a628/Medical" style={{ color: "#7070b0", textDecoration: "underline" }}>AI prompts for doctors</a>,
            {" "}<a href="/apps/69c19ad4c3eb4553bdb4a628/Engineering" style={{ color: "#7070b0", textDecoration: "underline" }}>AI prompts for engineers</a>, or
            {" "}<a href="/apps/69c19ad4c3eb4553bdb4a628/Blog" style={{ color: "#7070b0", textDecoration: "underline" }}>prompt engineering guides</a>
            {" "}— The Promptery has it all, free forever.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>
            <div>
              <div style={{ fontSize: ".72rem", color: "#7070a0", lineHeight: 1.75 }}>
                <p style={{ margin: "0 0 8px" }}>The Promptery is the most complete, free AI prompt library built for professionals. Every prompt is structured to give any AI model — ChatGPT, Claude, Gemini, or Llama — the context, role, and constraints it needs to produce expert-level output.</p>
                <p style={{ margin: 0 }}>Whether you're a lawyer reviewing contracts, a doctor writing clinical notes, an engineer designing systems, or a founder building a business, there's a prompt here that will make your AI 10x more useful.</p>
              </div>
            </div>
            <div>
              <div style={{ fontSize: ".72rem", fontWeight: 700, color: "#6060a0", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 8 }}>Top Use Cases</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {["AI prompts for lawyers and legal professionals","AI prompts for doctors and medical teams","AI prompts for software engineers","AI prompts for startup founders","Chain-of-thought and reasoning frameworks","Business strategy and SWOT prompts","Creative writing and fiction prompts","Productivity and decision-making prompts"].map(u => (
                  <span key={u} style={{ fontSize: ".68rem", color: "#4a4a7a" }}>→ {u}</span>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: ".72rem", fontWeight: 700, color: "#6060a0", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 8 }}>Why The Promptery?</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {[["✓","200+ prompts","Structured for real professional use"],["✓","Model-agnostic","Works with any AI — ChatGPT, Claude, Gemini"],["✓","Free forever","Copy, download, share — no account required"],["✓","Weekly updates","New expert prompts added every week"],["✓","Stackable","Chain prompts for multi-stage workflows"]].map(([icon,title,desc]) => (
                  <div key={title} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: "#6366f1", fontWeight: 800, fontSize: ".68rem", flexShrink: 0 }}>{icon}</span>
                    <div><span style={{ fontSize: ".68rem", color: "#9090c0", fontWeight: 700 }}>{title} — </span><span style={{ fontSize: ".67rem", color: "#4a4a7a" }}>{desc}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(99,102,241,.04)", marginTop: 8, paddingTop: 16, textAlign: "center" }}>
          <span style={{ fontSize: ".65rem", color: "#6060a0", letterSpacing: ".08em" }}>A product of Elohen, Inc.</span>
        </div>
      </footer>

      {/* BOTTOM TAB BAR */}
      <nav style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100, background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(99,102,241,.12)", backdropFilter: "blur(28px)", paddingBottom: "max(12px,env(safe-area-inset-bottom))" }}>
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", maxWidth: 500, margin: "0 auto", padding: "7px 4px 0" }}>
          {TABS.map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "7px 16px", border: "none", background: active ? "rgba(99,102,241,.15)" : "none", cursor: "pointer", borderRadius: 12, transition: "all .15s", outline: "none", minWidth: 64 }}>
                <span style={{ fontSize: "1.3rem", lineHeight: 1, opacity: active ? 1 : .5 }}>{t.icon}</span>
                <span style={{ fontSize: ".6rem", fontWeight: 700, letterSpacing: ".3px", color: active ? "#a5b4fc" : C.t2 }}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
