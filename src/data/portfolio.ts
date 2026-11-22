export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  github: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  tags: string[];
  status: string;
}

export interface CatalogueProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: string;
  link: string;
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
    name: "Durgesh Pranendra Mishra",
    handle: "dumbgesh",
    education: "B.Sc. Data Science @ SDBI",
    location: "Mumbai, India",
    roleSummary:
      "I am a student building across data science, machine learning and AI engineering while exploring different domains.",
    statement:
      "I build with data, make things with code, and follow ideas that catch my attention.",
  },

  currentlyBuilding: {
    statusEmoji: "⚡",
    label: "Currently Building",
    project: "ERR — Air Quality Intelligence",
    summary:
      "Building an India-wide air-quality intelligence platform. Developing data pipelines for air-quality and weather data, alongside station-level machine learning models to forecast PM2.5 and PM10 concentrations over the next 72 hours.",
    lastUpdated: "November 2026",
    isManual: true,
  },

  featuredProjects: [
    {
      id: "kya-ray",
      title: "Kya-Ray",
      subtitle: "Context-Aware AI Desktop Assistant for Windows",
      description:
        "Kya-Ray helps you understand things without leaving the app you're working in. Select text, invoke a keyboard shortcut, and receive contextual AI assistance without switching applications.",
      github: "https://github.com/dumbgesh/kya-ray",
      image: "/images/kya-ray-real.png",
      imageAlt:
        "Real Kya-Ray Windows desktop interface demonstrating contextual explanation of selected text and the Explain action",
      highlights: [
        "Global keyboard shortcut (Ctrl + Alt + Space) for instant desktop context",
        "Captures highlighted text without switching applications",
        "Contextual explanations and synthesis powered by Groq API",
        "Built natively for Windows with Python and PySide6",
      ],
      tags: ["Python", "PySide6", "FastAPI", "Groq API", "PyInstaller", "Git"],
      status: "Active Project",
    },
    {
      id: "asthma-prediction",
      title: "Asthma Exacerbation Risk Prediction",
      subtitle: "Pediatric Risk Classification Study",
      description:
        "A machine learning project using Categorical Naive Bayes to explore asthma exacerbation prediction in a pediatric cohort.",
      github: "https://github.com/dumbgesh/asthma-attack-prediction",
      image: "/assets/asthma-nb-evaluation.svg",
      imageAlt:
        "Categorical Naive Bayes diagnostic evaluation panel comparing test accuracy against majority baseline",
      highlights: [
        "195 observations across 65 pediatric patients",
        "22 categorical clinical and environmental features",
        "Patient-level 80/20 train/test evaluation split",
        "Documented baseline comparison: 76.3% test accuracy vs. 81.6% majority baseline",
      ],
      tags: ["Scikit-learn", "Naive Bayes", "Pandas", "Healthcare ML", "Python"],
      status: "Research Study",
    },
  ] satisfies FeaturedProject[],

  catalogueProjects: [
    {
      id: "err-india",
      title: "ERR India",
      description:
        "An ongoing exploration tracking air-quality telemetry, monitoring stations, and particulate parameters across Indian cities.",
      tags: ["Data Pipeline", "Environmental Data", "EDA", "Python"],
      status: "Active Exploration",
      link: "https://github.com/dumbgesh",
    },
    {
      id: "credit-scoring-engine",
      title: "Credit Scoring Engine",
      description:
        "A rule-based, transparent financial scoring API designed for explainable risk assessment.",
      tags: ["FastAPI", "Python", "Risk Modeling", "REST API"],
      status: "Completed Project",
      link: "https://github.com/dumbgesh/credit-scoring-engine",
    },
    {
      id: "ai-nbfc-chatbot",
      title: "AI NBFC Chatbot",
      description:
        "A domain-focused conversational assistant providing policy and customer query support for non-banking financial companies.",
      tags: ["LLM Integration", "Prompt Engineering", "Streamlit", "Python"],
      status: "Completed Prototype",
      link: "https://github.com/dumbgesh",
    },
    {
      id: "fastapi-leave-management",
      title: "FastAPI Leave Management",
      description:
        "A lightweight REST API service managing organizational leave policies, balances, and request workflows.",
      tags: ["FastAPI", "SQL", "Python", "Backend"],
      status: "Completed API",
      link: "https://github.com/dumbgesh",
    },
  ] satisfies CatalogueProject[],

  experienceAndRecognition: [
    {
      id: "education",
      category: "Education",
      title: "B.Sc. in Data Science",
      entity: "SDBI",
      period: "Undergraduate",
      summary:
        "Building foundational knowledge in statistics, probability, machine learning, and data engineering while actively developing applied software and analytical tools.",
    },
    {
      id: "experience",
      category: "Experience",
      title: "Market Research Intern",
      entity: "Production Agency",
      period: "Internship",
      summary:
        "Conducted brand and market research to understand audience behaviour and industry trends.",
      bullets: [
        "Brand research across consumer categories",
        "Competitive analysis and positioning assessments",
        "Extracting qualitative and quantitative insights for creative campaign teams",
      ],
    },
    {
      id: "recognition",
      category: "Recognition",
      title: "Third Place — QuantFusion Symposium",
      entity: "QuantFusion Research Symposium",
      period: "Symposium Award",
      summary:
        "Presented research on the 'Impact of Missing and Noisy Financial Data on Risk Models', evaluating model degradation when financial observations have gaps or noise.",
      link: {
        label: "View QuantFusion Repository",
        url: "https://github.com/dumbgesh/QuantFusion",
      },
    },
  ] satisfies EditorialBlock[],

  skills: [
    {
      name: "AI & Machine Learning",
      description: "LLM agents, inference pipelines, and classical supervised classification.",
      skills: [
        "LLM Integration",
        "Prompt Engineering",
        "Multi-Agent Systems",
        "AI Workflows",
        "Scikit-learn",
        "Model Evaluation",
        "Classification",
        "XGBoost",
        "Groq API",
        "Ollama",
      ],
    },
    {
      name: "Software Engineering",
      description: "Desktop UI runtimes, typed frontends, and high-performance asynchronous services.",
      skills: [
        "Python",
        "TypeScript",
        "JavaScript",
        "PySide6",
        "React",
        "Next.js",
        "FastAPI",
        "REST APIs",
        "Multithreading",
        "Event-Driven Systems",
      ],
    },
    {
      name: "Data Science & Analytics",
      description: "Tabular wrangling, SQL transformations, telemetry exploration, and statistical analysis.",
      skills: [
        "Pandas",
        "NumPy",
        "SQL",
        "DuckDB",
        "Data Cleaning",
        "Exploratory Data Analysis",
        "Feature Engineering",
        "Statistical Analysis",
        "Time-Series Forecasting",
        "Power BI",
      ],
    },
    {
      name: "Systems & Backend",
      description: "Relational persistence, token security, type enforcement, and application delivery.",
      skills: [
        "SQLAlchemy",
        "SQLite",
        "Pydantic",
        "JWT Authentication",
        "API Integration",
        "Database Design",
        "Application Packaging",
        "Software Updates",
        "Testing",
        "Git & GitHub",
      ],
    },
    {
      name: "Research & Business",
      description: "Empirical risk studies, financial analysis, consumer discovery, and market positioning.",
      skills: [
        "Credit Risk Modelling",
        "Financial Data Analysis",
        "Market Research",
        "Competitive Analysis",
        "Business Analytics",
        "Investment Research",
        "Consumer Research",
        "Data Visualisation",
      ],
    },
  ] satisfies SkillCategory[],

  writings: {
    statusNote:
      "Writing is currently in progress. Essays, notes, and observations will be published here as they take shape.",
    topics: [
      { name: "Technology", desc: "Software craft, desktop tooling, and pragmatic AI integration." },
      { name: "Learning", desc: "Observations on mathematics, statistics, and learning in public." },
      { name: "Data & Research", desc: "Applied experiments, model evaluations, and data quality." },
      { name: "Life & Personal Reflections", desc: "Trekking notes, everyday questions, and thoughts." },
      { name: "Other Interests", desc: "Geopolitics, photography notes, and market dynamics." },
    ],
  },

  contact: {
    email: "mishradurgeshpranendra@gmail.com",
    github: "https://github.com/dumbgesh",
    linkedin: "https://www.linkedin.com/in/dumbgesh/",
    instagram: "https://www.instagram.com/dumbgesh/",
  },

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Writings", href: "#writings" },
    { label: "Contact", href: "#contact" },
  ],
};
