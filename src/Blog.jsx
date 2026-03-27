import { useEffect, useState } from "react";

const BASE = "https://untitled-app-bdb4a628.base44.app";
const APP = "/apps/69c19ad4c3eb4553bdb4a628";

const POSTS = [
  {
    slug: "best-chatgpt-prompts-2025",
    title: "The 25 Best ChatGPT Prompts of 2025 (That Actually Work)",
    desc: "Most ChatGPT prompts are vague and produce mediocre output. These 25 are the exceptions — tested, structured, and built to get expert-level results every time.",
    category: "Foundation",
    keywords: "best ChatGPT prompts 2025, ChatGPT prompt templates, best AI prompts",
    date: "March 18, 2025",
    readTime: "8 min read",
    body: [
      { h2: "Why Most ChatGPT Prompts Fail" },
      { p: "The average person types a one-line question into ChatGPT and gets a one-line answer. That's not a prompt — that's a search query. The difference between a mediocre AI response and an expert-level one is almost entirely in how you frame the request." },
      { p: "After analyzing thousands of prompts, the best ones share five elements: a defined role, rich context, a precise task, a specified output format, and explicit constraints. Leave any one out and the quality drops." },
      { h2: "The Top 5 Frameworks That Consistently Outperform" },
      { p: "1. Chain-of-Thought: Forces the model to reason step-by-step before concluding. 2. Few-Shot: Give 2-3 examples and the model locks into your exact pattern. 3. Role + Expertise: transforms generic advice into industry-specific insight. 4. Constraint Stacking: Layer what to include, what to exclude, length, tone, and audience. 5. Output Specification: Tell the model exactly what structure the answer should take." },
      { h2: "Internal Resources", links: [
        { text: "Browse the full Foundation prompt library", href: APP },
        { text: "Chain-of-Thought prompts", href: APP },
        { text: "Try the Prompt Vault", href: APP },
      ]},
      { h2: "The Bottom Line" },
      { p: "ChatGPT is only as good as the prompts you give it. The gap between a beginner and an expert user is prompt structure. Use The Promptery vault to start with expert-grade templates." },
    ],
  },
  {
    slug: "ai-prompts-for-lawyers",
    title: "AI Prompts for Lawyers: Contract Review, Legal Research & More",
    desc: "How legal professionals are using structured AI prompts to accelerate contract review, legal research, compliance audits, and client communication — without sacrificing accuracy.",
    category: "Legal",
    keywords: "AI prompts for lawyers, ChatGPT for legal work, contract review prompts, legal AI prompts",
    date: "March 15, 2025",
    readTime: "10 min read",
    body: [
      { h2: "The Legal AI Revolution Is Already Here" },
      { p: "Law firms using AI tools report 30-60% reductions in first-pass document review time. The firms not using them are competing against those that are. The question is no longer whether to use AI — it's how to use it without sacrificing the professional judgment that clients pay for." },
      { h2: "5 High-Value Use Cases for Legal AI Prompts" },
      { p: "Contract Red Flag Review: Paste any contract and get structured analysis of risky clauses, missing protections, and negotiation leverage — sorted by severity. Jurisdiction Research: Frame a legal question with jurisdiction and fact pattern for rapid case law orientation. Employment Disputes: Analyze situations across applicable statutes before choosing a strategy." },
      { h2: "Important Disclaimer" },
      { p: "AI prompts are research and drafting accelerators, not replacements for legal judgment. All AI output must be reviewed by a licensed attorney before reliance or distribution. Nothing on this page constitutes legal advice." },
      { h2: "Related Resources", links: [
        { text: "Full Legal Prompt Library", href: APP + "/Legal" },
        { text: "Contract Review Prompt", href: APP + "/Legal" },
        { text: "Privacy Compliance Audit Prompt", href: APP + "/Legal" },
        { text: "Employment Law Analyzer", href: APP + "/Legal" },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-doctors",
    title: "AI Prompts for Doctors: Clinical Decision Support Without the Risk",
    desc: "Medical professionals are using AI prompts to think through differentials, review treatment protocols, and improve patient communication — here is how to do it safely.",
    category: "Medical",
    keywords: "AI prompts for doctors, ChatGPT medical prompts, clinical AI prompts, differential diagnosis AI",
    date: "March 12, 2025",
    readTime: "9 min read",
    body: [
      { h2: "Where AI Adds Value in Clinical Practice" },
      { p: "AI is not a diagnostician. But it is an extraordinarily fast literature-synthesis engine, a tireless differential-brainstorming partner, and a patient-communication drafter that never gets tired at 2am. Clinicians getting the most from it use it to think — not to decide." },
      { h2: "The Differential Diagnosis Prompt Framework" },
      { p: "The highest-value clinical prompt structure: Presenting complaint, relevant history, physical findings, labs/imaging — then ask the model to generate a prioritized differential with key differentiating features. Use the output to stress-test your own thinking, not replace it." },
      { h2: "Patient Communication: A High-Leverage Use Case" },
      { p: "Translating clinical language into plain English is time-consuming and undervalued. A well-structured prompt can draft a patient-education note in seconds that a nurse or MA can review and send." },
      { h2: "Related Resources", links: [
        { text: "Full Medical Prompt Library", href: APP + "/Medical" },
        { text: "Differential Diagnosis Prompts", href: APP + "/Medical" },
        { text: "Patient Communication Prompts", href: APP + "/Medical" },
        { text: "Drug Interaction Analysis Prompt", href: APP + "/Medical" },
      ]},
    ],
  },
  {
    slug: "prompt-engineering-guide",
    title: "Prompt Engineering: The Complete Beginner to Advanced Guide",
    desc: "Everything you need to know about prompt engineering — from basic structure to advanced reasoning frameworks like Chain-of-Thought, Tree of Thoughts, and ReAct.",
    category: "Foundation",
    keywords: "prompt engineering guide, how to write prompts, prompt engineering tutorial, advanced prompting",
    date: "March 10, 2025",
    readTime: "14 min read",
    body: [
      { h2: "What Is Prompt Engineering?" },
      { p: "Prompt engineering is the practice of designing inputs to AI language models to reliably produce high-quality, specific outputs. It sits at the intersection of linguistics, UX design, and machine learning intuition. You do not need to know how models work internally — you need to understand how they interpret instructions." },
      { h2: "Level 1: Basic Structure" },
      { p: "Every effective prompt has: a role, a task, context, format, and constraints. Nail these five and your baseline quality improves immediately." },
      { h2: "Level 2: Reasoning Frameworks" },
      { p: "Chain-of-Thought: Ask the model to think step by step. Tree of Thoughts: Explore multiple solution branches. Reflexion: Ask the model to critique its own answer. These frameworks are especially powerful for complex analytical tasks." },
      { h2: "Level 3: Agentic Prompting" },
      { p: "Agentic prompts break a complex task into sub-tasks, with each output feeding the next. A well-designed prompt chain can produce research, analysis, recommendations, and a final report with no human in the loop until the end." },
      { h2: "Resources", links: [
        { text: "Browse all Foundation Prompts", href: APP },
        { text: "Reasoning Framework Prompts", href: APP },
        { text: "Agentic Prompt Templates", href: APP },
        { text: "Prompting Guide (Interactive)", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-engineers",
    title: "AI Prompts for Software Engineers: Code Review, Architecture & More",
    desc: "How software engineers are using structured AI prompts for code review, system design, performance debugging, security audits, and technical documentation.",
    category: "Engineering",
    keywords: "AI prompts for engineers, ChatGPT code prompts, software engineering AI prompts, code review prompt",
    date: "March 8, 2025",
    readTime: "9 min read",
    body: [
      { h2: "AI Is the Senior Engineer Who Always Has Time" },
      { p: "The best engineers use AI as a force multiplier. Code review, architecture critique, performance analysis, security auditing: all benefit from a structured prompt that gives the model the right context to provide expert feedback." },
      { h2: "The Code Review Prompt That Works" },
      { p: "Paste the code, specify the language and framework, describe what it is supposed to do, and ask for structured feedback across readability, performance, security, and edge cases — separately. A single generic review prompt produces noise. A structured one produces signal." },
      { h2: "System Design: Architecture for Real Scale" },
      { p: "The best system design prompts specify scale, constraints, and trade-off preferences upfront. Design a URL shortener for 1B daily requests, prioritizing read performance over write latency produces a completely different answer than design a URL shortener." },
      { h2: "Resources", links: [
        { text: "Full Engineering Prompt Library", href: APP + "/Engineering" },
        { text: "Code Review Prompt", href: APP + "/Engineering" },
        { text: "System Architecture Prompt", href: APP + "/Engineering" },
        { text: "Security Audit Prompt", href: APP + "/Engineering" },
      ]},
    ],
  },
  {
    slug: "chain-of-thought-prompting",
    title: "Chain-of-Thought Prompting: How to Make AI Reason Like an Expert",
    desc: "Chain-of-thought prompting is one of the most powerful techniques in AI prompting. Learn exactly how to use it, when it works best, and how to combine it with other frameworks.",
    category: "Reasoning",
    keywords: "chain of thought prompting, CoT prompting, AI reasoning prompts, step by step AI prompts",
    date: "March 5, 2025",
    readTime: "7 min read",
    body: [
      { h2: "What Chain-of-Thought Actually Does" },
      { p: "When you ask a language model to think step by step, it generates an intermediate reasoning chain that genuinely improves the final output. The model's probability distribution over the next token shifts when it is mid-reasoning-chain." },
      { h2: "Zero-Shot vs. Few-Shot CoT" },
      { p: "Zero-shot CoT: Add think step by step to your prompt. Few-shot CoT: Include 2-3 examples of the reasoning pattern before posing your actual question. The few-shot version is significantly more powerful for high-stakes tasks." },
      { h2: "When CoT Works Best" },
      { p: "Multi-step math and logic. Causal reasoning. Comparative analysis. Strategic decision-making. Where it helps less: simple factual recall, creative generation, summarization." },
      { h2: "Resources", links: [
        { text: "Chain-of-Thought Prompt Template", href: APP },
        { text: "Tree of Thoughts Prompt", href: APP },
        { text: "Reflexion Loop Prompt", href: APP },
        { text: "All Reasoning Framework Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "chatgpt-vs-claude-prompts",
    title: "ChatGPT vs. Claude: Do Prompts Work Differently?",
    desc: "A practical comparison of how the same prompts perform on ChatGPT and Claude — and what to adjust when switching between models.",
    category: "Foundation",
    keywords: "ChatGPT vs Claude prompts, best AI model prompts, Claude prompting tips, GPT-4 prompts",
    date: "March 3, 2025",
    readTime: "8 min read",
    body: [
      { h2: "The Model-Agnostic Reality" },
      { p: "Most prompt libraries claim to be model-agnostic. The Promptery templates genuinely are — but that does not mean all models respond identically to the same prompt. Understanding the nuances helps you get 20-30% better output with zero extra effort." },
      { h2: "Key Differences in Practice" },
      { p: "Claude tends to be more literal and follows format instructions more precisely. GPT-4 tends to be more creative with loose prompts. Claude handles very long context windows better. GPT-4 performs better on multi-step coding tasks. Gemini excels at integrating information across many documents." },
      { h2: "What Stays Constant" },
      { p: "Role specification, explicit output format, and clear constraints improve performance on every model. The five-element prompt structure is genuinely universal." },
      { h2: "Resources", links: [
        { text: "Browse Model-Agnostic Prompt Library", href: APP },
        { text: "Foundation Framework Prompts", href: APP },
        { text: "Test Any Prompt Live", href: APP },
      ]},
    ],
  },
  {
    slug: "few-shot-prompting-guide",
    title: "Few-Shot Prompting: The Technique That Makes AI Match Your Style",
    desc: "Few-shot prompting is how professionals get AI to match their exact tone, format, and style. Here is the complete guide with templates.",
    category: "Foundation",
    keywords: "few shot prompting, few-shot learning, AI style matching prompts, prompt examples technique",
    date: "February 28, 2025",
    readTime: "6 min read",
    body: [
      { h2: "What Few-Shot Prompting Is" },
      { p: "Include 2-5 examples of your desired input-output pattern before asking the model your actual question. The model extrapolates the pattern and applies it to your new input. It is the fastest way to teach an AI your voice, format preferences, or domain conventions." },
      { h2: "The 3-Example Rule" },
      { p: "Research suggests 3 examples is the sweet spot — enough to establish a pattern, not so many that you burn through context. Choose examples varied enough to cover edge cases but consistent in the output pattern you want." },
      { h2: "Resources", links: [
        { text: "Few-Shot Prompt Template", href: APP },
        { text: "All Foundation Prompts", href: APP },
        { text: "Prompt Chaining Guide", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-founders",
    title: "AI Prompts for Startup Founders: Strategy, Hiring, and Fundraising",
    desc: "The AI prompts that founders actually use — from market analysis and competitive positioning to investor pitch critique and hiring frameworks.",
    category: "App Builder",
    keywords: "AI prompts for founders, startup AI prompts, ChatGPT for entrepreneurs, business strategy AI prompts",
    date: "February 25, 2025",
    readTime: "10 min read",
    body: [
      { h2: "The Founder AI Stack" },
      { p: "The most effective founder use of AI is structured thinking at scale — using AI to pressure-test assumptions, map competitive landscapes, stress-test financial models, and sharpen messaging. These are high-value, high-leverage activities that AI dramatically accelerates." },
      { h2: "5 Prompts Every Founder Should Use Weekly" },
      { p: "1. The Pre-Mortem: Imagine your startup failed. Work backwards to causes — then fix them now. 2. Second-Order Effects: Trace the consequences of consequences. 3. Competitor Mental Model: Build a complete mental model of your biggest competitor. 4. Investor Objection Map: Generate every objection an investor will raise. 5. ICP Sharpener: Force precision on your ideal customer profile." },
      { h2: "Resources", links: [
        { text: "App Builder Prompt Library", href: APP },
        { text: "Pre-Mortem Analysis Prompt", href: APP },
        { text: "Competitive Analysis Prompt", href: APP },
        { text: "Business Strategy Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "best-free-ai-prompt-library",
    title: "The Best Free AI Prompt Library in 2025 (Ranked & Reviewed)",
    desc: "We reviewed every major free AI prompt library in 2025. Here is what separates the best from the rest — and why structured professional-grade prompts outperform generic lists.",
    category: "Meta",
    keywords: "best free AI prompt library, free prompt templates, AI prompt database, best prompt library 2025",
    date: "February 22, 2025",
    readTime: "8 min read",
    body: [
      { h2: "What Makes a Prompt Library Actually Useful?" },
      { p: "Most prompt libraries online are SEO-optimized lists of simple one-liners that produce mediocre output. A genuinely useful prompt library has structured templates with placeholders, categorization by use case, prompts built for professional domains, and regular updates as models evolve." },
      { h2: "What Separates The Promptery" },
      { p: "Every prompt follows the five-element structure: role, context, task, format, constraints. The library is organized by professional domain, technique type, and use case — not arbitrary buckets." },
      { h2: "Resources", links: [
        { text: "Browse The Full Promptery Vault", href: APP },
        { text: "Professional Prompt Categories", href: APP },
        { text: "Prompting Guide", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-writing-prompts",
    title: "AI Writing Prompts That Actually Produce Good Writing",
    desc: "Most AI writing prompts produce generic forgettable text. These structured prompts force the model to write with specificity, voice, and purpose.",
    category: "Creative",
    keywords: "AI writing prompts, ChatGPT creative writing prompts, AI content prompts, writing with AI",
    date: "February 20, 2025",
    readTime: "7 min read",
    body: [
      { h2: "The Problem With Generic Writing Prompts" },
      { p: "Ask an AI to write a blog post about productivity and you will get 800 words of obvious advice with a listicle structure and zero original thought. The problem is the prompt, not the model. Specificity is the cure." },
      { h2: "The Specificity Formula" },
      { p: "The best AI writing prompts specify: who is speaking, who is being addressed, what argument or emotional journey the piece should take, what concrete examples to use, and what the reader should think or feel at the end." },
      { h2: "Resources", links: [
        { text: "Creative Writing Prompt Templates", href: APP },
        { text: "Persona Prompt Library", href: APP },
        { text: "Storytelling Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "react-prompting-framework",
    title: "The ReAct Prompting Framework: Reasoning + Action for Complex Tasks",
    desc: "ReAct is the prompting framework behind most advanced AI agents. Learn how it works, when to use it, and how to implement it in your own prompts.",
    category: "Agentic",
    keywords: "ReAct prompting, reasoning and acting prompts, agentic AI prompts, AI agent prompting",
    date: "February 18, 2025",
    readTime: "7 min read",
    body: [
      { h2: "What Is ReAct Prompting?" },
      { p: "ReAct interleaves the model reasoning process with discrete actions. The model thinks out loud, takes an action, observes the result, thinks again, and continues. This loop produces dramatically better results on tasks that require information-gathering before concluding." },
      { h2: "The ReAct Loop" },
      { p: "Thought: What do I know and what do I need to find out? Action: specific action. Observation: result. Thought: Based on this, what now? Each iteration narrows the problem. The model stops when it has enough information to answer confidently." },
      { h2: "Resources", links: [
        { text: "ReAct Framework Prompt", href: APP },
        { text: "All Agentic Prompts", href: APP },
        { text: "Prompt Chaining Templates", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-productivity",
    title: "15 AI Prompts That Will 10x Your Daily Productivity",
    desc: "The AI prompts that actually save time in a workday — from meeting prep and email drafting to decision frameworks and priority matrices.",
    category: "Optimization",
    keywords: "AI productivity prompts, ChatGPT productivity, AI prompts for work, productivity with AI",
    date: "February 15, 2025",
    readTime: "9 min read",
    body: [
      { h2: "Where AI Saves Real Time" },
      { p: "Email: 15 minutes to 90 seconds. Meeting prep: 30 minutes to 5 minutes. Decision frameworks: hours of deliberation to a structured 10-minute analysis. The time savings are real — but only with structured prompts." },
      { h2: "The Meeting Prep Prompt" },
      { p: "Give the AI the meeting agenda, attendees, and your goal. Ask for: three questions you should ask, potential objections to your position, and the one thing you need to walk away with decided. 3 minutes of prep makes you the most prepared person in the room." },
      { h2: "Resources", links: [
        { text: "Productivity Prompt Templates", href: APP },
        { text: "Decision Framework Prompts", href: APP },
        { text: "Optimization Category Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "system-prompt-engineering",
    title: "System Prompt Engineering: How to Build Custom AI Personas",
    desc: "System prompts are the foundation of every custom AI product. Learn how to architect system prompts that reliably produce consistent on-brand AI behavior.",
    category: "Meta",
    keywords: "system prompt engineering, custom AI persona, ChatGPT system prompt, Claude system prompt",
    date: "February 12, 2025",
    readTime: "8 min read",
    body: [
      { h2: "What System Prompts Do" },
      { p: "A system prompt defines the AI persona, expertise, behavioral constraints, output format preferences, and guardrails. Well-engineered system prompts are the difference between a generic AI assistant and a specialized professional tool." },
      { h2: "The 6-Part System Prompt Architecture" },
      { p: "1. Identity: Who is this AI and what is its purpose? 2. Expertise: What does it know? 3. Personality: Tone, formality, length defaults. 4. Behavioral rules: What it always does and never does. 5. Output format: Default structure. 6. Guardrails: Hard limits and how to handle edge cases." },
      { h2: "Resources", links: [
        { text: "System Prompt Architect Template", href: APP },
        { text: "AI Persona Builder", href: APP },
        { text: "Bot Creator Tool", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-education",
    title: "AI Prompts for Teachers and Students: Learning at Any Level",
    desc: "How educators and students are using AI prompts to accelerate learning, improve explanations, create lesson plans, and practice complex concepts.",
    category: "Learning",
    keywords: "AI prompts for teachers, AI prompts for students, educational AI prompts, learning with AI",
    date: "February 10, 2025",
    readTime: "8 min read",
    body: [
      { h2: "The Feynman Technique, Supercharged" },
      { p: "Ask the AI to explain a concept as if you were 12, then as if you were a domain expert, then identify the gaps between your understanding and the expert version. This surfaces exactly what you do not know without requiring you to know what you do not know." },
      { h2: "For Teachers: Lesson Plan and Differentiation" },
      { p: "Give the learning objective, student age/level, available time, and any accommodation needs, then ask for a lesson plan with three differentiation levels. This takes 3 minutes to generate what used to take 45." },
      { h2: "Resources", links: [
        { text: "Learning Prompt Library", href: APP },
        { text: "Feynman Technique Prompt", href: APP },
        { text: "Spaced Repetition Prompt", href: APP },
      ]},
    ],
  },
  {
    slug: "snapchat-ai-prompts",
    title: "25 AI Prompts for Snapchat Creators: Characters, Makeup & Holidays",
    desc: "Snapchat creators are using AI prompts to plan character arcs, script makeup tutorials, and build holiday content series. Here are the templates that work.",
    category: "Snapchat",
    keywords: "Snapchat AI prompts, AI prompts for content creators, makeup tutorial AI prompts, Snapchat character prompts",
    date: "March 20, 2025",
    readTime: "8 min read",
    body: [
      { h2: "Why Snapchat Creators Need AI Prompts" },
      { p: "Snapchat content lives or dies on a 3-second hook. Scripting transformation reveals, character arcs, and tutorial flows manually is time-consuming. AI prompts let creators batch-plan their content calendar in an hour instead of a week." },
      { h2: "The Character Arc Prompt" },
      { p: "The most engaging Snapchat content is a narrative. A villain arc, fantasy character build, or transformation series keeps viewers coming back. The character prompts give you the full arc: reveal structure, costume breakdown, caption style, and engagement hooks." },
      { h2: "Holiday Content Planning" },
      { p: "Holiday content is the highest-engagement window of the year. Planning a 12-day Christmas series or full October Halloween calendar in advance means you are consistent when competitors go silent." },
      { h2: "Resources", links: [
        { text: "Snapchat Prompt Library", href: APP },
        { text: "Character Creation Prompts", href: APP },
        { text: "Makeup Tutorial Prompts", href: APP },
        { text: "Holiday Content Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "tree-of-thoughts-prompting",
    title: "Tree of Thoughts Prompting: When to Branch Your Reasoning",
    desc: "Tree of Thoughts is one of the most powerful advanced prompting techniques. Learn when to use it, how to structure it, and when simpler methods are better.",
    category: "Reasoning",
    keywords: "tree of thoughts prompting, ToT prompting, branching AI reasoning, advanced prompt engineering",
    date: "February 8, 2025",
    readTime: "6 min read",
    body: [
      { h2: "Beyond Linear Thinking" },
      { p: "Chain-of-thought is linear: one path from question to answer. Tree of Thoughts expands this into multiple branches — generating several reasoning paths, evaluating each, and pursuing the most promising. For complex problems it produces qualitatively better answers." },
      { h2: "The ToT Structure" },
      { p: "Branch A: approach, develop 2-3 steps, evaluate strengths weaknesses score 10. Branch B: different approach, same structure. Branch C: third approach. Then expand the highest-scoring branch and commit to a final recommendation." },
      { h2: "Resources", links: [
        { text: "Tree of Thoughts Prompt", href: APP },
        { text: "All Reasoning Prompts", href: APP },
        { text: "Chain-of-Thought Prompt", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-marketing",
    title: "AI Prompts for Marketers: Copy, Strategy, and Campaign Planning",
    desc: "How marketing teams are using structured AI prompts to write better copy, build content strategies, analyze competitors, and plan campaigns in a fraction of the time.",
    category: "Industry",
    keywords: "AI prompts for marketers, marketing AI prompts, ChatGPT copywriting prompts, content strategy AI",
    date: "February 5, 2025",
    readTime: "9 min read",
    body: [
      { h2: "The Marketing Use Cases That Actually Move Metrics" },
      { p: "Copy variants for A/B testing. Competitive positioning analysis. Audience persona development. Content calendar planning. Email sequence drafting. These are the marketing tasks where AI reduces hours to minutes." },
      { h2: "The ICP Sharpener Prompt" },
      { p: "Most marketing fails because the audience is too vague. The ICP Sharpener prompt forces precision: start broad, then apply five rounds of constraint — job title, company stage, specific pain point, day-before-hiring-you scenario, and the specific outcome they are desperate for. The result is a character, not a category." },
      { h2: "Resources", links: [
        { text: "Industry Prompt Library", href: APP },
        { text: "Marketing Strategy Prompts", href: APP },
        { text: "Creative Writing Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-decision-making",
    title: "AI Prompts for Better Decision Making: Frameworks That Work",
    desc: "From second-order effects to pre-mortem analysis, these structured AI prompts help you make better decisions by forcing rigorous thinking before you commit.",
    category: "Deep Thinking",
    keywords: "AI decision making prompts, decision framework prompts, AI critical thinking prompts, second order effects prompt",
    date: "February 3, 2025",
    readTime: "8 min read",
    body: [
      { h2: "Why Most Decisions Are Made With Too Little Analysis" },
      { p: "Not because the information does not exist — but because structured analysis takes time most people will not spend. AI can run a full second-order effects analysis, pre-mortem, inversion, and SWOT in the time it takes to read this introduction." },
      { h2: "The Pre-Mortem" },
      { p: "Before any major commitment, imagine it is 12 months later and the decision was catastrophic. Generate 15 failure scenarios. Rank by likelihood times impact. Build specific mitigations for the top three. Then make your decision with open eyes." },
      { h2: "Resources", links: [
        { text: "Pre-Mortem Analysis Prompt", href: APP },
        { text: "Second-Order Effects Prompt", href: APP },
        { text: "Deep Thinking Prompt Library", href: APP },
        { text: "Decision Framework Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-hr",
    title: "AI Prompts for HR and People Operations Teams",
    desc: "How HR professionals are using AI prompts for job description writing, interview question design, performance review frameworks, and employment policy drafting.",
    category: "Industry",
    keywords: "AI prompts for HR, HR AI prompts, ChatGPT HR prompts, people operations AI",
    date: "January 30, 2025",
    readTime: "7 min read",
    body: [
      { h2: "The HR Tasks Most Improved by AI Prompts" },
      { p: "Job description writing is the highest-leverage starting point. Interview question design, performance frameworks, and policy drafting follow close behind." },
      { h2: "The Competency-Based Interview Question Prompt" },
      { p: "Specify the role, the 3 competencies you are hiring for, and the level of evidence you need. Ask for a behavioral question, a technical scenario, and a culture-fit situation test for each competency — plus follow-ups. This produces 9 questions worth asking, not 20 generic ones." },
      { h2: "Resources", links: [
        { text: "Industry Prompt Library", href: APP },
        { text: "Employment Law Analyzer Prompt", href: APP + "/Legal" },
        { text: "Business Formation Prompts", href: APP + "/Legal" },
      ]},
    ],
  },
  {
    slug: "prompt-stacking-guide",
    title: "Prompt Stacking: How to Chain Prompts for Multi-Stage AI Workflows",
    desc: "Prompt stacking turns a single AI session into a full workflow — each output feeding the next prompt for compounding quality. Here is how to build your first stack.",
    category: "Foundation",
    keywords: "prompt stacking, prompt chaining, multi-step AI prompts, stackable prompts, AI workflow prompts",
    date: "January 28, 2025",
    readTime: "7 min read",
    body: [
      { h2: "Why Single Prompts Hit a Quality Ceiling" },
      { p: "A single prompt asks the model to do too much at once: research, analyze, structure, write, and revise in one step. Prompt stacking breaks this into dedicated stages where each output becomes the input of the next — compounding quality at every step." },
      { h2: "A 4-Stage Research Stack" },
      { p: "Stage 1: Establish the domain. Stage 2: Apply a reasoning framework to Stage 1. Stage 3: Identify patterns and gaps from Stage 2. Stage 4: Generate the final deliverable from Stage 3." },
      { h2: "Resources", links: [
        { text: "Browse Stackable Prompts", href: APP },
        { text: "Prompt Chaining Templates", href: APP },
        { text: "Agentic Workflow Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-content-creation-prompts",
    title: "AI Content Creation Prompts: Blog Posts, Social, and Video Scripts",
    desc: "The structured AI prompts that content creators, social media managers, and video producers use to go from blank page to finished content faster.",
    category: "Creative",
    keywords: "AI content creation prompts, content creator AI prompts, ChatGPT blog prompts, social media AI prompts",
    date: "January 25, 2025",
    readTime: "8 min read",
    body: [
      { h2: "Content at Scale Without Losing Quality" },
      { p: "The content creators producing the highest-quality AI-assisted work use detailed prompts that specify voice, audience, argument, examples, and emotional target — not just topic." },
      { h2: "The Blog Post Prompt That Works" },
      { p: "Specify: persona, audience, core argument, evidence, emotional target, and CTA. Give the model all six and you will get a draft worth editing, not one worth deleting." },
      { h2: "Resources", links: [
        { text: "Creative Writing Prompts", href: APP },
        { text: "Storytelling Framework Prompts", href: APP },
        { text: "Snapchat Creator Prompts", href: APP },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-finance",
    title: "AI Prompts for Finance Professionals: Analysis, Modeling & Reports",
    desc: "How finance teams are using AI prompts to accelerate financial analysis, build model narratives, write investor reports, and pressure-test assumptions.",
    category: "Industry",
    keywords: "AI prompts for finance, financial analysis AI prompts, ChatGPT finance prompts, investment analysis prompts",
    date: "January 22, 2025",
    readTime: "8 min read",
    body: [
      { h2: "Where AI Adds Real Value in Finance" },
      { p: "Not in the numbers — AI cannot replace a properly built model. But in the narrative around the numbers, AI is transformative. Market commentary, management discussion and analysis, investor letters, scenario narratives: all benefit from structured AI drafting." },
      { h2: "Due Diligence Question Generator" },
      { p: "Specify the company, sector, deal stage, and your investment thesis. Ask for 30 due diligence questions organized by category: financial, operational, competitive, management, and regulatory." },
      { h2: "Resources", links: [
        { text: "Industry Prompt Library", href: APP },
        { text: "Business Strategy Prompts", href: APP },
        { text: "SWOT Analysis Prompt", href: APP },
      ]},
    ],
  },
  {
    slug: "privacy-compliance-ai-prompts",
    title: "GDPR & Privacy Compliance: Using AI Prompts to Audit Your Data Practices",
    desc: "How legal and compliance teams are using AI prompts to audit GDPR, CCPA, and privacy law compliance — and where the limits of AI-assisted legal analysis are.",
    category: "Legal",
    keywords: "GDPR AI prompts, privacy compliance prompts, CCPA compliance AI, data privacy AI prompts",
    date: "January 20, 2025",
    readTime: "9 min read",
    body: [
      { h2: "The Privacy Compliance Problem" },
      { p: "Most small and mid-size companies operate in a state of privacy law uncertainty. An AI-assisted audit does not replace a privacy attorney, but it surfaces 80% of the obvious issues in 20 minutes." },
      { h2: "The Privacy Audit Prompt Framework" },
      { p: "Input: business type, data collected, audience geography, existing policies. Output: applicable regulations, consent requirements, disclosure obligations, data subject rights, retention policies, breach notification obligations, and a prioritized fix list." },
      { h2: "Important Limitations" },
      { p: "AI privacy analysis is a starting point, not a conclusion. Use these prompts to prepare for a conversation with a privacy attorney — not to replace one." },
      { h2: "Resources", links: [
        { text: "Privacy Compliance Audit Prompt", href: APP + "/Legal" },
        { text: "Full Legal Prompt Library", href: APP + "/Legal" },
      ]},
    ],
  },
  {
    slug: "ai-prompts-for-designers",
    title: "AI Prompts for UX Designers: Research, Flows, and Critique",
    desc: "How UX and product designers use AI prompts for user research synthesis, flow mapping, design critique, and accessibility review.",
    category: "App Builder",
    keywords: "AI prompts for designers, UX design AI prompts, ChatGPT design prompts, product design AI",
    date: "January 18, 2025",
    readTime: "7 min read",
    body: [
      { h2: "AI as a Design Thinking Partner" },
      { p: "AI accelerates the analytical parts of design work. User research synthesis, persona development, information architecture, UX copy, and design critique are all areas where structured prompts reduce the time from research to decision." },
      { h2: "The UX Flow Mapping Prompt" },
      { p: "Input: feature, user type, goal. Output: entry points, happy path, error states, empty states, loading states, success state, accessibility considerations, and the biggest UX risk. This 10-minute exercise surfaces more edge cases than most design reviews." },
      { h2: "Resources", links: [
        { text: "App Builder Prompt Library", href: APP },
        { text: "UX Flow Designer Prompt", href: APP },
        { text: "Product Spec Prompt", href: APP },
      ]},
    ],
  },
  {
    slug: "using-ai-prompts-for-research",
    title: "How to Use AI Prompts for Research: A Framework That Actually Works",
    desc: "AI is a powerful research accelerator when prompted correctly. This guide covers the prompt structures that produce reliable and well-organized research output.",
    category: "Learning",
    keywords: "AI research prompts, ChatGPT research prompts, AI for academic research, research AI prompts",
    date: "January 15, 2025",
    readTime: "8 min read",
    body: [
      { h2: "The Research Quality Problem With AI" },
      { p: "AI language models do not look things up — they generate plausible text based on training data. Unstructured research prompts produce confident-sounding hallucinations. The solution is prompts that force the model to distinguish what it knows from what it is inferring." },
      { h2: "Using AI for Research Structure, Not Facts" },
      { p: "The highest-reliability AI research use case: give it a topic and ask for the key questions any thorough researcher should answer, the main schools of thought, the methodologies used in this field, and the most cited thinkers. Use this as your research roadmap — then fill it with verified sources." },
      { h2: "Resources", links: [
        { text: "Research Framework Prompts", href: APP },
        { text: "Learning Prompt Library", href: APP },
        { text: "Feynman Technique Prompt", href: APP },
        { text: "Evidence Appraisal Prompt", href: APP + "/Medical" },
      ]},
    ],
  },
];

const C = {
  bg: "#070712", s1: "rgba(255,255,255,.03)", bd: "rgba(99,102,241,.12)",
  t: "#f0f0ff", t2: "#8888bb", t3: "#5555aa", acc: "#818cf8",
};
const CAT_COLOR = {
  "Foundation": "#a5b4fc", "Legal": "#fbbf24", "Medical": "#fca5a5",
  "Engineering": "#7dd3fc", "Reasoning": "#c084fc", "Agentic": "#34d399",
  "Meta": "#fb923c", "Creative": "#f472b6", "Learning": "#86efac",
  "Industry": "#fde68a", "Deep Thinking": "#c4b5fd", "Optimization": "#67e8f9",
  "App Builder": "#6ee7b7", "Snapchat": "#fffc00",
};

function useBlogSEO(post) {
  useEffect(() => {
    if (!post) {
      document.title = "The Promptery Blog — AI Prompting Guides & Tutorials";
      let desc = document.querySelector('meta[name="description"]');
      if (!desc) { desc = document.createElement("meta"); desc.name = "description"; document.head.appendChild(desc); }
      desc.content = "Expert guides on prompt engineering, professional AI workflows, and techniques behind The Promptery — the best free AI prompt library.";
      let kw = document.querySelector('meta[name="keywords"]');
      if (!kw) { kw = document.createElement("meta"); kw.name = "keywords"; document.head.appendChild(kw); }
      kw.content = "prompt engineering blog, AI prompts guide, ChatGPT prompting tips, best AI prompts, prompt library blog, AI prompts for lawyers, AI prompts for doctors, chain of thought prompting, few shot prompting, tree of thoughts, free AI prompt templates 2025";
      let can = document.querySelector('link[rel="canonical"]');
      if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
      can.href = BASE + APP + "/Blog";
      let ld = document.getElementById("blog-jsonld");
      if (!ld) { ld = document.createElement("script"); ld.id = "blog-jsonld"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org", "@type": "Blog",
        "name": "The Promptery Blog",
        "description": "Expert guides on prompt engineering, AI workflows, and professional AI use cases — from The Promptery, the best free AI prompt library in 2025.",
        "url": BASE + APP + "/Blog",
        "publisher": { "@type": "Organization", "name": "The Promptery", "url": BASE + APP },
        "blogPost": POSTS.slice(0,10).map(p => ({
          "@type": "BlogPosting",
          "headline": p.title,
          "description": p.desc,
          "datePublished": p.date,
          "keywords": p.keywords,
          "url": BASE + APP + "/Blog#" + p.slug
        }))
      });
      return;
    }
    document.title = post.title + " | The Promptery";
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) { desc = document.createElement("meta"); desc.name = "description"; document.head.appendChild(desc); }
    desc.content = post.desc;
    let kw = document.querySelector('meta[name="keywords"]');
    if (!kw) { kw = document.createElement("meta"); kw.name = "keywords"; document.head.appendChild(kw); }
    kw.content = post.keywords;
    let can = document.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement("link"); can.rel = "canonical"; document.head.appendChild(can); }
    can.href = BASE + APP + "/Blog#" + post.slug;
    let ld = document.getElementById("blog-jsonld");
    if (!ld) { ld = document.createElement("script"); ld.id = "blog-jsonld"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org","@type": "Article",
      "headline": post.title,"description": post.desc,
      "author": { "@type": "Organization","name": "The Promptery" },
      "publisher": { "@type": "Organization","name": "The Promptery","url": BASE + APP },
      "datePublished": post.date,"keywords": post.keywords,
      "mainEntityOfPage": BASE + APP + "/Blog#" + post.slug,
      "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "The Promptery", "item": BASE + APP },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": BASE + APP + "/Blog" },
        { "@type": "ListItem", "position": 3, "name": post.title, "item": BASE + APP + "/Blog#" + post.slug }
      ]}
    });
  }, [post]);
}

export default function Blog() {
  const [active, setActive] = useState(null);
  useBlogSEO(active);
  if (active) return <PostView post={active} onBack={() => { setActive(null); window.scrollTo(0,0); }} />;
  return <PostList posts={POSTS} onSelect={p => { setActive(p); window.scrollTo(0,0); }} />;
}

function PostList({ posts, onSelect }) {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter',system-ui,sans-serif", color: C.t }}>
      <nav style={{ background: "rgba(5,5,15,.97)", borderBottom: "1px solid rgba(99,102,241,.12)", padding: "0 20px", height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)" }}>
        <a href={APP} style={{ fontWeight: 900, fontSize: ".95rem", color: "#a5b4fc", textDecoration: "none", letterSpacing: "-.3px" }}>The Promptery</a>
        <a href={APP} style={{ fontSize: ".72rem", color: "#6366f1", fontWeight: 700, textDecoration: "none", background: "rgba(99,102,241,.1)", padding: "5px 13px", borderRadius: 20 }}>Prompt Vault</a>
      </nav>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 20px 80px" }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 14px", background: "rgba(99,102,241,.1)", border: "1px solid rgba(99,102,241,.25)", borderRadius: 40, fontSize: ".7rem", color: "#818cf8", fontWeight: 700, marginBottom: 16 }}>THE PROMPTERY BLOG</div>
          <h1 style={{ fontSize: "clamp(1.5rem,4vw,2.2rem)", fontWeight: 900, letterSpacing: "-.5px", marginBottom: 10, lineHeight: 1.2 }}>AI Prompting Guides, Tutorials & Expert Tips</h1>
          <p style={{ color: C.t2, fontSize: ".88rem", lineHeight: 1.65, maxWidth: 600, marginBottom: 0 }}>Deep-dive guides on prompt engineering, professional AI workflows, and the techniques behind The Promptery catalog — the best free AI prompt library in 2025.</p>
        </div>
        <div style={{ background: "rgba(99,102,241,.04)", border: "1px solid rgba(99,102,241,.1)", borderRadius: 14, padding: "16px 20px", marginBottom: 32 }}>
          <div style={{ fontSize: ".68rem", fontWeight: 800, color: C.t3, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 10 }}>Topics Covered in This Blog</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {["ChatGPT Prompts 2025","Prompt Engineering","AI for Lawyers","AI for Doctors","AI for Engineers","Chain-of-Thought Prompting","Few-Shot Prompting","Tree of Thoughts","ReAct Framework","Prompt Stacking","AI Productivity","System Prompts","AI for Founders","Creative Writing Prompts","Snapchat AI Prompts","AI Content Creation","Learning with AI","Decision Frameworks","GDPR & Privacy AI","UX Design Prompts","AI for HR Teams","AI for Finance","Free Prompt Templates","Best AI Prompts","Prompt Library Reviews"].map(k => (
              <span key={k} style={{ fontSize: ".65rem", fontWeight: 600, color: "#7070b0", background: "rgba(99,102,241,.06)", border: "1px solid rgba(99,102,241,.1)", padding: "3px 9px", borderRadius: 20 }}>{k}</span>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(255px,1fr))", gap: 14 }}>
          {posts.map(post => (
            <article key={post.slug} onClick={() => onSelect(post)} style={{ background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 16, padding: 18, cursor: "pointer", transition: "all .18s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(99,102,241,.35)"; e.currentTarget.style.background = "rgba(99,102,241,.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.bd; e.currentTarget.style.background = C.s1; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
                <span style={{ fontSize: ".6rem", fontWeight: 700, color: CAT_COLOR[post.category] || "#818cf8", background: `${CAT_COLOR[post.category] || "#818cf8"}18`, padding: "2px 8px", borderRadius: 8 }}>{post.category}</span>
                <span style={{ fontSize: ".58rem", color: C.t3 }}>{post.readTime}</span>
              </div>
              <h2 style={{ fontSize: ".85rem", fontWeight: 800, lineHeight: 1.35, marginBottom: 7, color: C.t }}>{post.title}</h2>
              <p style={{ fontSize: ".73rem", color: C.t2, lineHeight: 1.55, marginBottom: 12 }}>{post.desc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: ".6rem", color: C.t3 }}>{post.date}</span>
                <span style={{ fontSize: ".68rem", fontWeight: 700, color: "#818cf8" }}>Read</span>
              </div>
            </article>
          ))}
        </div>
        <div style={{ background: "rgba(99,102,241,.04)", border: "1px solid rgba(99,102,241,.1)", borderRadius: 14, padding: "20px 20px", marginTop: 40 }}>
          <div style={{ fontSize: ".75rem", fontWeight: 800, color: "#a5b4fc", marginBottom: 14 }}>Explore The Promptery</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 10 }}>
            {[
              { label: "Full Prompt Vault", href: APP, desc: "225+ prompts across all categories" },
              { label: "Legal AI Prompts", href: APP + "/Legal", desc: "Contract review, compliance & IP" },
              { label: "Medical AI Prompts", href: APP + "/Medical", desc: "Clinical, diagnosis & patient comms" },
              { label: "Engineering Prompts", href: APP + "/Engineering", desc: "Code review, architecture, security" },
              { label: "Prompting Guide", href: APP, desc: "Master the 5-element framework" },
              { label: "Bot Creator", href: APP, desc: "Build a custom AI persona in minutes" },
            ].map(l => (
              <a key={l.label} href={l.href} style={{ display: "block", padding: "10px 13px", background: "rgba(5,5,15,.5)", border: "1px solid rgba(99,102,241,.12)", borderRadius: 10, textDecoration: "none", transition: "border-color .15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(99,102,241,.3)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(99,102,241,.12)"}>
                <div style={{ fontSize: ".75rem", fontWeight: 700, color: "#818cf8", marginBottom: 3 }}>{l.label}</div>
                <div style={{ fontSize: ".65rem", color: C.t3 }}>{l.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
      <footer style={{ background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(99,102,241,.06)", padding: "24px 20px", textAlign: "center" }}>
        <a href={APP} style={{ color: "#6366f1", fontSize: ".78rem", fontWeight: 700, textDecoration: "none" }}>Back to The Promptery — Full AI Prompt Library</a>
        <p style={{ color: "#6060a0", fontSize: ".65rem", marginTop: 8, letterSpacing: ".08em" }}>A product of Elohen, Inc.</p>
      </footer>
    </div>
  );
}

function PostView({ post, onBack }) {
  const related = POSTS.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3);
  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter',system-ui,sans-serif", color: C.t }}>
      <nav style={{ background: "rgba(5,5,15,.97)", borderBottom: "1px solid rgba(99,102,241,.12)", padding: "0 20px", height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(20px)" }}>
        <button onClick={onBack} style={{ fontWeight: 700, fontSize: ".8rem", color: "#818cf8", background: "none", border: "none", cursor: "pointer", padding: 0 }}>Back to Blog</button>
        <a href={APP} style={{ fontSize: ".72rem", color: "#6366f1", fontWeight: 700, textDecoration: "none", background: "rgba(99,102,241,.1)", padding: "5px 13px", borderRadius: 20 }}>Prompt Vault</a>
      </nav>
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "36px 20px 80px" }}>
        <div style={{ marginBottom: 26 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 14, flexWrap: "wrap" }}>
            <span style={{ fontSize: ".63rem", fontWeight: 700, color: CAT_COLOR[post.category] || "#818cf8", background: `${CAT_COLOR[post.category] || "#818cf8"}18`, padding: "3px 10px", borderRadius: 8 }}>{post.category}</span>
            <span style={{ fontSize: ".63rem", color: C.t3 }}>{post.date}</span>
            <span style={{ fontSize: ".63rem", color: C.t3 }}>{post.readTime}</span>
          </div>
          <h1 style={{ fontSize: "clamp(1.3rem,4vw,1.9rem)", fontWeight: 900, letterSpacing: "-.4px", lineHeight: 1.25, marginBottom: 14 }}>{post.title}</h1>
          <p style={{ fontSize: ".88rem", color: C.t2, lineHeight: 1.65, borderLeft: "3px solid rgba(99,102,241,.4)", paddingLeft: 14, margin: 0 }}>{post.desc}</p>
        </div>
        <div style={{ marginBottom: 36 }}>
          {post.body.map((block, i) => {
            if (block.h2 && !block.links) return <h2 key={i} style={{ fontSize: "1.05rem", fontWeight: 800, color: "#c4c4f8", marginTop: 26, marginBottom: 10, letterSpacing: "-.2px" }}>{block.h2}</h2>;
            if (block.p) return <p key={i} style={{ fontSize: ".84rem", color: "#b0b0d8", lineHeight: 1.78, marginBottom: 14 }}>{block.p}</p>;
            if (block.links) return (
              <div key={i} style={{ background: "rgba(99,102,241,.05)", border: "1px solid rgba(99,102,241,.15)", borderRadius: 12, padding: "14px 18px", marginTop: 18, marginBottom: 18 }}>
                <div style={{ fontSize: ".66rem", fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: ".7px", marginBottom: 10 }}>{block.h2 || "Related Prompts"}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  {block.links.map(l => <a key={l.text} href={l.href} style={{ fontSize: ".78rem", color: "#818cf8", fontWeight: 600, textDecoration: "none" }}>→ {l.text}</a>)}
                </div>
              </div>
            );
            return null;
          })}
        </div>
        <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,.12),rgba(139,92,246,.08))", border: "1px solid rgba(99,102,241,.2)", borderRadius: 16, padding: 22, marginBottom: 32, textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: ".95rem", marginBottom: 8 }}>Use These Prompts Now — Free</div>
          <p style={{ fontSize: ".78rem", color: C.t2, marginBottom: 16, lineHeight: 1.55 }}>The Promptery has 225+ professional prompts ready to copy and use with any AI model — ChatGPT, Claude, Gemini, and more.</p>
          <a href={APP} style={{ display: "inline-block", padding: "10px 24px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", fontWeight: 700, fontSize: ".82rem", borderRadius: 24, textDecoration: "none" }}>Browse the Prompt Vault</a>
        </div>
        {related.length > 0 && (
          <div>
            <div style={{ fontSize: ".68rem", fontWeight: 700, color: C.t3, textTransform: "uppercase", letterSpacing: ".7px", marginBottom: 10 }}>More from {post.category}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {related.map(r => (
                <button key={r.slug} onClick={() => { onBack(); setTimeout(() => {}, 10); }}
                  style={{ display: "flex", gap: 12, alignItems: "center", background: C.s1, border: `1px solid ${C.bd}`, borderRadius: 12, padding: "12px 15px", cursor: "pointer", textAlign: "left", width: "100%", color: C.t }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: ".8rem", fontWeight: 700, marginBottom: 2 }}>{r.title}</div>
                    <div style={{ fontSize: ".67rem", color: C.t3 }}>{r.readTime}</div>
                  </div>
                  <span style={{ fontSize: ".75rem", color: "#818cf8", flexShrink: 0 }}>→</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <footer style={{ background: "rgba(5,5,15,.98)", borderTop: "1px solid rgba(99,102,241,.06)", padding: "24px 20px", textAlign: "center" }}>
        <a href={APP} style={{ color: "#6366f1", fontSize: ".78rem", fontWeight: 700, textDecoration: "none" }}>Back to The Promptery — Full AI Prompt Library</a>
        <p style={{ color: "#6060a0", fontSize: ".65rem", marginTop: 8, letterSpacing: ".08em" }}>A product of Elohen, Inc.</p>
      </footer>
    </div>
  );
}
