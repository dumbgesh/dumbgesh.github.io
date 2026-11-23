export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  status: string;
  link: string;
  image?: string;
  imageAlt?: string;
}

export interface FlagshipProject {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  tagline: string;
  description: string;
  github: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  tags: string[];
  status: string;
}

export interface EditorialBlock {
  id: string;
  category: "Education" | "Experience" | "Recognition";
  title: string;
  entity: string;
  period?: string;
  summary: string;
  bullets?: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface SkillCategory {
  name: string;
  description: string;
  skills: string[];
}

export const PORTFOLIO_DATA = {
  identity: {
    name: "Durgesh Mishra",
    fullName: "Durgesh Pranendra Mishra",
    handle: "dumbgesh",
    role: "Data Science Student | Aspiring AI/ML Engineer",
    education: "B.Sc. Data Science @ SDBI",
    location: "Mumbai, India",
    heroHeadline:
      "Building systems, exploring intelligence, and figuring things out along the way.",
    heroBio:
      "I study Data Science, tinker with machine learning, and write code to see what actually works. Mostly interested in AI/ML engineering, backend plumbing, and building tools that make everyday work a little lighter.",
    statement:
      "I build with data, make things with code, and follow ideas that catch my attention.",
  },

  currentlyBuilding: {
    statusEmoji: "⚡",
    label: "Currently Building",
    project: "ERR — Air Quality Intelligence",
    summary:
      "Digging into 558 monitoring stations across India to see if we can reliably forecast particulate pollution before it hits your lungs.",
    lastUpdated: "November 2026",
    isManual: true,
  },

  flagshipProject: {
    id: "kya-ray",
    title: "Kya-Ray",
    category: "Desktop AI Application",
    subtitle: "Context-Aware AI Desktop Assistant for Windows",
    tagline: "Context-aware AI assistance without breaking your workflow",
    description:
      "Tired of copy-pasting text between desktop apps and a browser tab, so I built a native Windows tool that intercepts highlighted text via global hotkeys and streams AI explanations right over your active window.",
    github: "https://github.com/dumbgesh/kya-ray",
    image: "/images/kya-ray-real.png",
    imageAlt:
      "Real Kya-Ray Windows desktop interface demonstrating contextual explanation of selected text and the Explain action",
    highlights: [
      "Thread-safe Qt signals/slots connecting background LLM workers to GUI",
      "Low-footprint global hotkey capture (Ctrl + Alt + Space) with non-destructive clipboard interaction",
      "Streaming Groq API responses with instant user cancellation",
      "Automated binary hash verification and update recovery",
      "Packaged natively with PyInstaller",
    ],
    tags: [
      "Python",
      "PySide6",
      "Qt Signals/Slots",
      "Groq API",
      "Global Shortcuts",
      "PyInstaller",
    ],
    status: "Active Development",
  } satisfies FlagshipProject,

  projects: [
    {
      id: "asthma-attack-prediction",
      title: "Asthma Attack Prediction",
      category: "Machine Learning",
      description:
        "Academic classification project using pediatric clinical data to explore asthma exacerbation prediction. Evaluated against majority baseline with Power BI visualization.",
      tags: ["Scikit-learn", "Naive Bayes", "Pandas", "Power BI"],
      status: "Academic ML Study",
      link: "https://github.com/dumbgesh/asthma-attack-prediction",
      image: "/assets/asthma-nb-evaluation.svg",
      imageAlt:
        "Categorical Naive Bayes diagnostic evaluation panel comparing test accuracy against majority baseline across pediatric observations",
    },
    {
      id: "err-india",
      title: "ERR India",
      category: "Data Engineering / Air Quality",
      description:
        "An ongoing effort wrangling Indian air quality telemetry across 558 stations from the XKDR database to build ingestion pipelines, data quality checks, and forecast models.",
      tags: ["Python", "FastAPI", "Data Ingestion", "Time-Series"],
      status: "Research and Development",
      link: "https://github.com/dumbgesh/err-india",
      image: "/assets/err-india-stations.svg",
      imageAlt: "India air quality telemetry network and monitoring station architecture",
    },
    {
      id: "coact",
      title: "Coact",
      category: "Software / Collaboration",
      description:
        "A concept-stage project exploring real-time remote collaboration, isolated environment sharing, and controlled access to shared developer workspaces.",
      tags: ["Python", "WebSockets", "Systems", "Security"],
      status: "Yet to start (Upcoming)",
      link: "https://github.com/dumbgesh",
    },
    {
      id: "quickloan-nbfc-chatbot",
      title: "QuickLoan NBFC Chatbot",
      category: "AI Application / Fintech",
      description:
        "An AI-powered NBFC chatbot built to handle contextual financial queries and capture potential customer leads.",
      tags: ["Python", "Streamlit", "Groq API", "Llama 3.3 70B"],
      status: "Completed Prototype",
      link: "https://github.com/dumbgesh/ai-nbfc-chatbot",
    },
    {
      id: "credit-risk-engine",
      title: "Credit Risk Engine",
      category: "Backend / Fintech",
      description:
        "An explainable, rule-based credit scoring API that produces an objective score, risk category band, approval decision, and key decision drivers.",
      tags: ["FastAPI", "Python", "Rule Engine", "REST API"],
      status: "Completed API",
      link: "https://github.com/dumbgesh/Credit-Scoring-Engine",
    },
  ] satisfies ProjectItem[],

  experienceAndRecognition: [
    {
      id: "education",
      category: "Education",
      title: "B.Sc. in Data Science",
      entity: "SDBI",
      period: "Currently Pursuing",
      summary:
        "Learning the hard math and applied code: SQL transformations, relational databases, Power BI dashboards, classical machine learning, time-series forecasting, and big data fundamentals.",
      bullets: [
        "Relational database modeling and SQL query optimization",
        "Business intelligence dashboards and reporting with Power BI",
        "Classical machine learning algorithms, classification, and model evaluation",
        "Time-series forecasting and statistical modeling fundamentals",
      ],
    },
    {
      id: "experience",
      category: "Experience",
      title: "Brand Research Intern",
      entity: "Production Agency",
      period: "Internship",
      summary:
        "Dug into brand positioning, competitor moves, and managed an AI-assisted lead pipeline for ad-film pitches and brand partnerships.",
      bullets: [
        "Researched competitor campaigns, brand positioning, and audience demographics for ad-film pitches.",
        "Managed an AI-assisted lead pipeline that triaged inbound inquiries and shortlisted high-intent prospects for marketing.",
        "Wrote distilled briefing decks so creative teams and directors had clear brand context without wading through 40-page decks.",
      ],
    },
    {
      id: "recognition",
      category: "Recognition",
      title: "Third Place — NMIMS QuantFusion",
      entity: "NMIMS QuantFusion Symposium",
      period: "Symposium Award",
      summary:
        "Awarded third place for research on the 'Impact of Missing and Noisy Financial Data on Credit Risk Models and Probability of Default'.",
      bullets: [
        "Built baseline Logistic Regression scoring models and injected synthetic noise to find the exact breaking point where model reliability deteriorates.",
        "Led the credit risk theory, Probability of Default mechanics, and the implications of noisy balance-sheet data on real lending decisions.",
      ],
      link: {
        label: "View Research Codebase",
        url: "https://github.com/dumbgesh",
      },
    },
  ] satisfies EditorialBlock[],

  writingsArchive: {
    title: "Personal Journal & Essays",
    statusNote:
      "This private space hosts personal essays, notes, reflections, and photography independent of the engineering portfolio.",
    topics: [
      { name: "Software Craft", desc: "Desktop tooling, system reliability, and pragmatic AI integration." },
      { name: "Learning in Public", desc: "Observations on mathematics, statistics, and machine learning." },
      { name: "Data & Empirical Evaluation", desc: "Real-world experiments, noise sensitivity, and data quality." },
      { name: "Personal Reflections", desc: "Everyday questions, photography journals, and notes." },
      { name: "Markets & Domain Systems", desc: "Credit risk dynamics, environmental data, and media production." },
    ],
  },

  contact: {
    heading: "Have something interesting to build?",
    copy: "Open to internships, engineering roles, and collaborative projects. If you're building something thoughtful or curious, say hi.",
    email: "mishradurgeshpranendra@gmail.com",
    github: "https://github.com/dumbgesh",
    linkedin: "https://www.linkedin.com/in/dumbgesh/",
    location: "Mumbai, India",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};
