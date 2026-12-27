const envUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const site = {
  name: "Avilash Hazra",
  role: "AI Product Manager & AI Builder",
  url: envUrl.replace(/\/$/, ""),
  headline: "I turn product problems into AI-powered solutions.",
  intro:
    "I explore business opportunities, build AI-powered solutions, and evaluate AI systems to understand where they create meaningful user and business value.",
  /** Set NEXT_PUBLIC_CONTACT_EMAIL to show an email address in the contact section. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  github: "https://github.com/Avilash1212",
  linkedin: "https://www.linkedin.com/in/avilash-hazra-1a604943b/",
  resume: "/resume/Avilash-Hazra-Resume.pdf",
};

export const nav = [
  { href: "/products", label: "AI Products" },
  { href: "/product-thinking", label: "Product Thinking" },
  { href: "/evaluations", label: "AI Evaluations" },
  { href: "/about", label: "About" },
];

/** Each capability points to work on this site that shows it. */
export const capabilities = [
  {
    title: "Finding the problem",
    text: "Reading reviews, running small surveys and mapping journeys before choosing what to build.",
    proof: [
      { label: "156 labelled reviews", href: "/products/kyc-status-tracker-lab" },
      { label: "PhonePe user survey", href: "/product-thinking/phonepe-payment-trust" },
    ],
  },
  {
    title: "Deciding what matters",
    text: "Prioritisation, trade-offs, success metrics and the number that warns when something goes wrong.",
    proof: [
      { label: "RICE on Zomato", href: "/product-thinking/zomato-order-preview" },
      { label: "A full PRD", href: "/product-thinking/whatsapp-status-music-prd" },
    ],
  },
  {
    title: "Building with AI",
    text: "Retrieval, structured outputs, tool use, fallbacks and human approval, taken as far as a working prototype.",
    proof: [
      { label: "KnowledgeHub AI", href: "/products/knowledgehub-ai" },
      { label: "AI Property Manager", href: "/products/ai-property-manager" },
    ],
  },
  {
    title: "Evaluating AI",
    text: "Test sets, scoring rubrics, failure analysis and an honest account of what a score can’t show.",
    proof: [
      { label: "Perplexity evaluation", href: "/evaluations/perplexity-answer-engine" },
      { label: "RAG regression test", href: "/evaluations/knowledgehub-rag" },
    ],
  },
];

/** Work that is not a full evaluation. Shown separately so it is never mistaken for one. */
export const evaluationNotes = [
  {
    name: "AI Symptom Intake Assistant",
    state: "Small check",
    text: "10 scenarios, 8 met the expected behaviour. No detailed log is published, and clinical accuracy was not tested.",
    href: "/products/ai-symptom-intake-assistant",
  },
  {
    name: "AI Property Manager",
    state: "Rule checks",
    text: "65 scenario checks of database rules passed. The assistant’s answers have not been evaluated yet.",
    href: "/products/ai-property-manager",
  },
  {
    name: "AI Interview Coach",
    state: "Small check",
    text: "Scoring was checked against four categories of answer quality. The log still needs to be written up.",
    href: "/products/ai-interview-coach",
  },
  {
    name: "EvalForge AI",
    state: "In development",
    text: "My own evaluation tool. I haven’t completed a graded run worth reporting yet.",
    href: "/products/evalforge-ai",
  },
];

export const about = {
  experience: [
    {
      role: "Independent AI Product Builder",
      org: "Self-directed",
      period: "Sept 2026 to present",
      points: [
        "Take product problems from research to working prototypes, then test how the AI behaves.",
        "Write teardowns, PRDs, decision memos and evaluations alongside the builds.",
      ],
    },
    {
      role: "Operations & Customer Support",
      org: "Guna Solar Private Limited",
      period: "May to Sept 2026",
      points: [
        "Coordinated more than 60 customer projects.",
        "Identified recurring customer pain points and worked with sales on business opportunities.",
      ],
    },
  ],
  education: [
    { name: "MBA, Operations & Analytics", org: "Great Lakes Institute of Management", period: "2024 to 2026" },
    { name: "BBA", org: "NSHM School of Management and Technology", period: "2019 to 2022" },
  ],
  skills: [
    { title: "Product management", items: ["Problem discovery", "User journey mapping", "Roadmap prioritisation", "Success metrics and KPIs", "Stakeholder management"] },
    { title: "Generative AI", items: ["LLMs and prompt engineering", "RAG", "Agentic workflows", "Human-in-the-loop", "LLM evaluation", "Model routing", "Guardrails"] },
    { title: "Data", items: ["Python", "SQL", "Power BI", "Excel", "KPI analysis", "Dashboards"] },
    { title: "Tools", items: ["Claude Code", "Cursor", "Vercel", "PostHog", "Lovable", "Replit", "Google AI Studio", "Git and GitHub"] },
  ],
};
