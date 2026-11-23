export interface SkillNode {
  id: string;
  label: string;
  clusterId: "ai-ml" | "software-eng" | "data-science" | "systems-backend" | "research-biz";
  tier: "cluster" | "primary" | "supporting";
  description: string;
  projects?: string[];
  x: number; // Desktop SVG coordinate
  y: number;
}

export interface SkillCluster {
  id: "ai-ml" | "software-eng" | "data-science" | "systems-backend" | "research-biz";
  label: string;
  tagline: string;
  color: string;
  hubNodeId: string;
}

export interface SkillEdge {
  source: string;
  target: string;
  isCrossCluster?: boolean;
}

export const SKILL_CLUSTERS: SkillCluster[] = [
  {
    id: "ai-ml",
    label: "AI & Machine Learning",
    tagline: "LLM agents, inference pipelines & predictive modeling",
    color: "#315BFF", // Electric blue
    hubNodeId: "hub-ai-ml",
  },
  {
    id: "software-eng",
    label: "Software Engineering",
    tagline: "Desktop frameworks, typed frontends & async services",
    color: "#171717", // Charcoal
    hubNodeId: "hub-software-eng",
  },
  {
    id: "data-science",
    label: "Data Science & Analytics",
    tagline: "Tabular pipelines, telemetry wrangling & statistical rigor",
    color: "#315BFF", // Electric blue
    hubNodeId: "hub-data-science",
  },
  {
    id: "systems-backend",
    label: "Systems & Backend",
    tagline: "Relational modeling, authentication & application packaging",
    color: "#171717", // Charcoal
    hubNodeId: "hub-systems-backend",
  },
  {
    id: "research-biz",
    label: "Research & Business",
    tagline: "Financial risk analysis, market discovery & empirical papers",
    color: "#FFD84D", // Yellow accent
    hubNodeId: "hub-research-biz",
  },
];

export const SKILL_NODES: SkillNode[] = [
  // ==========================================
  // CLUSTER 1: AI & MACHINE LEARNING (Center-Top)
  // ==========================================
  {
    id: "hub-ai-ml",
    label: "AI & Machine Learning",
    clusterId: "ai-ml",
    tier: "cluster",
    description: "Core discipline spanning predictive modeling, LLM workflows, and multi-agent systems.",
    projects: ["Kya-Ray", "Asthma Study", "QuickLoan NBFC Chatbot"],
    x: 550,
    y: 85,
  },
  {
    id: "llm-integration",
    label: "LLM Integration",
    clusterId: "ai-ml",
    tier: "primary",
    description: "Connecting large language models into real-time applications with context injection and streaming responses.",
    projects: ["Kya-Ray", "QuickLoan NBFC Chatbot"],
    x: 460,
    y: 40,
  },
  {
    id: "prompt-engineering",
    label: "Prompt Engineering",
    clusterId: "ai-ml",
    tier: "supporting",
    description: "System prompts, structured reasoning templates, and zero-shot/few-shot task formulation.",
    projects: ["QuickLoan NBFC Chatbot", "Kya-Ray"],
    x: 375,
    y: 55,
  },
  {
    id: "multi-agent-systems",
    label: "Multi-Agent Systems",
    clusterId: "ai-ml",
    tier: "primary",
    description: "Autonomous agent coordination, role division, and orchestrated multi-step reasoning workflows.",
    projects: ["Kya-Ray & Experiments"],
    x: 520,
    y: 28,
  },
  {
    id: "ai-workflows",
    label: "AI Workflows",
    clusterId: "ai-ml",
    tier: "supporting",
    description: "Automated chains connecting data capture, prompt templates, tool calls, and structured output parsing.",
    projects: ["Kya-Ray"],
    x: 625,
    y: 35,
  },
  {
    id: "scikit-learn",
    label: "Scikit-learn",
    clusterId: "ai-ml",
    tier: "primary",
    description: "Classical statistical learning library for feature transformations, Naive Bayes, and supervised training.",
    projects: ["Asthma Exacerbation Risk Prediction"],
    x: 685,
    y: 70,
  },
  {
    id: "model-evaluation",
    label: "Model Evaluation",
    clusterId: "ai-ml",
    tier: "primary",
    description: "Rigorous metric assessment against majority-class baselines, confusion matrices, and cross-validation.",
    projects: ["Asthma Exacerbation Risk Prediction", "QuantFusion Symposium"],
    x: 645,
    y: 130,
  },
  {
    id: "classification",
    label: "Classification",
    clusterId: "ai-ml",
    tier: "supporting",
    description: "Categorical and discrete probabilistic prediction algorithms on clinical and tabular datasets.",
    projects: ["Asthma Exacerbation Risk Prediction", "Credit Scoring Engine"],
    x: 710,
    y: 115,
  },
  {
    id: "xgboost",
    label: "XGBoost",
    clusterId: "ai-ml",
    tier: "supporting",
    description: "Gradient boosted decision tree framework optimized for tabular predictive accuracy and feature ranking.",
    projects: ["Credit Scoring Engine"],
    x: 725,
    y: 165,
  },
  {
    id: "groq-api",
    label: "Groq API",
    clusterId: "ai-ml",
    tier: "primary",
    description: "Ultra-low latency LPUs powering instant contextual desktop query synthesis.",
    projects: ["Kya-Ray"],
    x: 440,
    y: 115,
  },
  {
    id: "ollama",
    label: "Ollama",
    clusterId: "ai-ml",
    tier: "supporting",
    description: "Local model runtime management for offline inference and private evaluation workloads.",
    projects: ["QuickLoan NBFC Chatbot"],
    x: 370,
    y: 110,
  },

  // ==========================================
  // CLUSTER 2: SOFTWARE ENGINEERING (Center-Left)
  // ==========================================
  {
    id: "hub-software-eng",
    label: "Software Engineering",
    clusterId: "software-eng",
    tier: "cluster",
    description: "Foundational software architecture, desktop runtimes, typed web frontends, and async services.",
    projects: ["Kya-Ray", "FastAPI Leave Management", "Portfolio Website"],
    x: 270,
    y: 250,
  },
  {
    id: "python",
    label: "Python",
    clusterId: "software-eng",
    tier: "primary",
    description: "Core programming language for ML modeling, asynchronous web backends, and desktop automation.",
    projects: ["Kya-Ray", "Asthma Study", "Credit Scoring Engine", "FastAPI Leave Management"],
    x: 375,
    y: 195,
  },
  {
    id: "typescript",
    label: "TypeScript",
    clusterId: "software-eng",
    tier: "primary",
    description: "Strongly-typed language providing compile-time type safety for complex component architectures.",
    projects: ["Portfolio Website"],
    x: 165,
    y: 200,
  },
  {
    id: "javascript",
    label: "JavaScript",
    clusterId: "software-eng",
    tier: "supporting",
    description: "Client runtime language powering interactive UI state machines and browser APIs.",
    projects: ["Portfolio Website"],
    x: 100,
    y: 235,
  },
  {
    id: "pyside6",
    label: "PySide6",
    clusterId: "software-eng",
    tier: "primary",
    description: "Official Qt6 framework for Python used to create frameless, non-blocking Windows desktop utilities.",
    projects: ["Kya-Ray"],
    x: 230,
    y: 330,
  },
  {
    id: "react",
    label: "React",
    clusterId: "software-eng",
    tier: "primary",
    description: "Component-based UI library with hooks, virtual DOM reconciliation, and declarative state.",
    projects: ["Portfolio Website"],
    x: 145,
    y: 275,
  },
  {
    id: "nextjs",
    label: "Next.js",
    clusterId: "software-eng",
    tier: "primary",
    description: "Full-stack React framework featuring App Router architecture, Turbopack, and static prerendering.",
    projects: ["Portfolio Website"],
    x: 120,
    y: 325,
  },
  {
    id: "fastapi",
    label: "FastAPI",
    clusterId: "software-eng",
    tier: "primary",
    description: "Modern, high-performance asynchronous REST API framework based on standard Python type hints.",
    projects: ["Credit Scoring Engine", "FastAPI Leave Management"],
    x: 360,
    y: 285,
  },
  {
    id: "rest-apis",
    label: "REST APIs",
    clusterId: "software-eng",
    tier: "supporting",
    description: "Stateless HTTP endpoint design with structured request validation and predictable response schemas.",
    projects: ["Credit Scoring Engine", "FastAPI Leave Management"],
    x: 270,
    y: 175,
  },
  {
    id: "multithreading",
    label: "Multithreading",
    clusterId: "software-eng",
    tier: "supporting",
    description: "Background worker execution preventing GUI thread freezing during external API requests.",
    projects: ["Kya-Ray"],
    x: 325,
    y: 365,
  },
  {
    id: "event-driven-systems",
    label: "Event-Driven Systems",
    clusterId: "software-eng",
    tier: "supporting",
    description: "Decoupled system architecture handling asynchronous messages, keyboard hooks, and state transitions.",
    projects: ["Kya-Ray"],
    x: 180,
    y: 375,
  },

  // ==========================================
  // CLUSTER 3: DATA SCIENCE & ANALYTICS (Top-Left)
  // ==========================================
  {
    id: "hub-data-science",
    label: "Data Science & Analytics",
    clusterId: "data-science",
    tier: "cluster",
    description: "Analytical exploration, feature extraction, tabular wrangling, and statistical diagnostics.",
    projects: ["ERR India", "Asthma Study", "QuantFusion Symposium"],
    x: 190,
    y: 85,
  },
  {
    id: "pandas",
    label: "Pandas",
    clusterId: "data-science",
    tier: "primary",
    description: "DataFrame operations, group-by aggregations, time-series alignment, and missing value processing.",
    projects: ["Asthma Study", "ERR India", "Credit Scoring Engine"],
    x: 270,
    y: 30,
  },
  {
    id: "numpy",
    label: "NumPy",
    clusterId: "data-science",
    tier: "primary",
    description: "Vectorized numerical computing, multidimensional array math, and linear algebra routines.",
    projects: ["Asthma Study", "QuantFusion Symposium"],
    x: 180,
    y: 25,
  },
  {
    id: "sql",
    label: "SQL",
    clusterId: "data-science",
    tier: "primary",
    description: "Declarative relational data querying, multi-table joins, CTEs, and window functions.",
    projects: ["FastAPI Leave Management", "Credit Scoring Engine"],
    x: 95,
    y: 75,
  },
  {
    id: "duckdb",
    label: "DuckDB",
    clusterId: "data-science",
    tier: "supporting",
    description: "Fast in-process columnar analytical database engine for high-throughput local analytics.",
    projects: ["ERR India Telemetry Analysis"],
    x: 75,
    y: 125,
  },
  {
    id: "data-cleaning",
    label: "Data Cleaning",
    clusterId: "data-science",
    tier: "supporting",
    description: "Outlier filtering, categorical encoding, duplicate resolution, and imputation methodologies.",
    projects: ["Asthma Study", "QuantFusion Symposium"],
    x: 100,
    y: 175,
  },
  {
    id: "exploratory-data-analysis",
    label: "Exploratory Data Analysis",
    clusterId: "data-science",
    tier: "primary",
    description: "Systematic investigation of distributions, correlations, class imbalances, and data anomalies.",
    projects: ["ERR India", "Asthma Study", "QuantFusion Symposium"],
    x: 235,
    y: 135,
  },
  {
    id: "feature-engineering",
    label: "Feature Engineering",
    clusterId: "data-science",
    tier: "primary",
    description: "Domain-specific transformation of raw signals into predictive indicators for classification.",
    projects: ["Asthma Study (22 Features)", "Credit Scoring Engine"],
    x: 320,
    y: 100,
  },
  {
    id: "statistical-analysis",
    label: "Statistical Analysis",
    clusterId: "data-science",
    tier: "primary",
    description: "Hypothesis testing, probability distributions, variance assessment, and noise quantification.",
    projects: ["QuantFusion Symposium", "Asthma Study"],
    x: 310,
    y: 48,
  },
  {
    id: "time-series-forecasting",
    label: "Time-Series Forecasting",
    clusterId: "data-science",
    tier: "supporting",
    description: "Sequential temporal modeling, trend decomposition, and particulate sensor trajectory tracking.",
    projects: ["ERR India Telemetry"],
    x: 55,
    y: 35,
  },
  {
    id: "power-bi",
    label: "Power BI",
    clusterId: "data-science",
    tier: "supporting",
    description: "Interactive executive reporting dashboards, DAX metrics, and automated refresh pipelines.",
    projects: ["Market Research Agency Projects"],
    x: 60,
    y: 80,
  },

  // ==========================================
  // CLUSTER 4: SYSTEMS & BACKEND (Center-Bottom)
  // ==========================================
  {
    id: "hub-systems-backend",
    label: "Systems & Backend",
    clusterId: "systems-backend",
    tier: "cluster",
    description: "Database persistence, schema validation, token security, and desktop release packaging.",
    projects: ["FastAPI Leave Management", "Kya-Ray", "Credit Scoring Engine"],
    x: 520,
    y: 375,
  },
  {
    id: "sqlalchemy",
    label: "SQLAlchemy",
    clusterId: "systems-backend",
    tier: "primary",
    description: "Comprehensive Python SQL toolkit and Object Relational Mapper for reliable database persistence.",
    projects: ["FastAPI Leave Management"],
    x: 430,
    y: 345,
  },
  {
    id: "sqlite",
    label: "SQLite",
    clusterId: "systems-backend",
    tier: "supporting",
    description: "Self-contained, serverless embedded relational database engine for zero-configuration storage.",
    projects: ["FastAPI Leave Management", "Kya-Ray local cache"],
    x: 435,
    y: 410,
  },
  {
    id: "pydantic",
    label: "Pydantic",
    clusterId: "systems-backend",
    tier: "primary",
    description: "Data validation and settings management using Python type annotations with runtime schema enforcement.",
    projects: ["Credit Scoring Engine", "FastAPI Leave Management"],
    x: 450,
    y: 295,
  },
  {
    id: "jwt-authentication",
    label: "JWT Authentication",
    clusterId: "systems-backend",
    tier: "supporting",
    description: "Stateless cryptographically signed tokens for secure role-based session and API authorization.",
    projects: ["FastAPI Leave Management"],
    x: 420,
    y: 460,
  },
  {
    id: "api-integration",
    label: "API Integration",
    clusterId: "systems-backend",
    tier: "primary",
    description: "Connecting heterogenous external microservices, handling rate limits, and parsing responses.",
    projects: ["Kya-Ray (Groq API)", "ERR India Telemetry"],
    x: 525,
    y: 450,
  },
  {
    id: "database-design",
    label: "Database Design",
    clusterId: "systems-backend",
    tier: "supporting",
    description: "Entity-relationship modeling, relational normalization, primary/foreign indexing, and integrity constraints.",
    projects: ["FastAPI Leave Management"],
    x: 620,
    y: 460,
  },
  {
    id: "application-packaging",
    label: "Application Packaging",
    clusterId: "systems-backend",
    tier: "supporting",
    description: "Bundling Python runtimes, Qt binaries, and native dynamic links into standalone Windows executables.",
    projects: ["Kya-Ray"],
    x: 400,
    y: 405,
  },
  {
    id: "software-updates",
    label: "Software Updates",
    clusterId: "systems-backend",
    tier: "supporting",
    description: "Release versioning, changelog validation, and portable executable patch delivery.",
    projects: ["Kya-Ray"],
    x: 630,
    y: 410,
  },
  {
    id: "testing",
    label: "Testing",
    clusterId: "systems-backend",
    tier: "supporting",
    description: "Automated regression testing, route status verification, and unit test suites with pytest.",
    projects: ["FastAPI Leave Management", "Credit Scoring Engine"],
    x: 615,
    y: 350,
  },
  {
    id: "git-github",
    label: "Git & GitHub",
    clusterId: "systems-backend",
    tier: "primary",
    description: "Branching workflows, version tracking, pull request reviews, and open-source release distribution.",
    projects: ["All Repositories (@dumbgesh)"],
    x: 550,
    y: 300,
  },

  // ==========================================
  // CLUSTER 5: RESEARCH & BUSINESS (Right Side)
  // ==========================================
  {
    id: "hub-research-biz",
    label: "Research & Business",
    clusterId: "research-biz",
    tier: "cluster",
    description: "Empirical risk studies, financial modeling, consumer behavior insights, and market analytics.",
    projects: ["QuantFusion Symposium", "Production Agency Internship"],
    x: 880,
    y: 240,
  },
  {
    id: "credit-risk-modelling",
    label: "Credit Risk Modelling",
    clusterId: "research-biz",
    tier: "primary",
    description: "Quantitative default likelihood prediction, scorecard calibration, and model stability testing.",
    projects: ["QuantFusion Symposium", "Credit Scoring Engine"],
    x: 775,
    y: 220,
  },
  {
    id: "financial-data-analysis",
    label: "Financial Data Analysis",
    clusterId: "research-biz",
    tier: "primary",
    description: "Evaluating model degradation when balance sheets and financial metrics experience noise or missing values.",
    projects: ["QuantFusion Symposium (3rd Place Award)"],
    x: 765,
    y: 280,
  },
  {
    id: "market-research",
    label: "Market Research",
    clusterId: "research-biz",
    tier: "primary",
    description: "Investigating consumer adoption patterns, category trends, and competitive landscape shifts.",
    projects: ["Production Agency Internship"],
    x: 890,
    y: 155,
  },
  {
    id: "competitive-analysis",
    label: "Competitive Analysis",
    clusterId: "research-biz",
    tier: "supporting",
    description: "Benchmarking brand differentiation, market positioning, and service feature parity.",
    projects: ["Production Agency Internship"],
    x: 990,
    y: 175,
  },
  {
    id: "business-analytics",
    label: "Business Analytics",
    clusterId: "research-biz",
    tier: "supporting",
    description: "Translating data findings into operational recommendations and executive strategy briefs.",
    projects: ["Production Agency Internship"],
    x: 1005,
    y: 240,
  },
  {
    id: "investment-research",
    label: "Investment Research",
    clusterId: "research-biz",
    tier: "supporting",
    description: "Sector dynamics assessment, fundamental company metrics evaluation, and risk factor identification.",
    projects: ["QuantFusion Studies"],
    x: 980,
    y: 305,
  },
  {
    id: "consumer-research",
    label: "Consumer Research",
    clusterId: "research-biz",
    tier: "supporting",
    description: "Synthesizing qualitative surveys and behavioral metrics to inform creative campaign strategies.",
    projects: ["Production Agency Internship"],
    x: 885,
    y: 335,
  },
  {
    id: "data-visualisation",
    label: "Data Visualisation",
    clusterId: "research-biz",
    tier: "primary",
    description: "Communicating empirical findings clearly through publication-quality plots, matrices, and charts.",
    projects: ["QuantFusion Symposium", "Asthma Study Dossiers"],
    x: 770,
    y: 345,
  },
];

export const SKILL_EDGES: SkillEdge[] = [
  // ----------------------------------------------------
  // CLUSTER HUB CONNECTIONS (Intra-Cluster Hub -> Skills)
  // ----------------------------------------------------
  // AI & ML
  { source: "hub-ai-ml", target: "llm-integration" },
  { source: "hub-ai-ml", target: "prompt-engineering" },
  { source: "hub-ai-ml", target: "multi-agent-systems" },
  { source: "hub-ai-ml", target: "ai-workflows" },
  { source: "hub-ai-ml", target: "scikit-learn" },
  { source: "hub-ai-ml", target: "model-evaluation" },
  { source: "hub-ai-ml", target: "classification" },
  { source: "hub-ai-ml", target: "xgboost" },
  { source: "hub-ai-ml", target: "groq-api" },
  { source: "hub-ai-ml", target: "ollama" },

  // Software Engineering
  { source: "hub-software-eng", target: "python" },
  { source: "hub-software-eng", target: "typescript" },
  { source: "hub-software-eng", target: "javascript" },
  { source: "hub-software-eng", target: "pyside6" },
  { source: "hub-software-eng", target: "react" },
  { source: "hub-software-eng", target: "nextjs" },
  { source: "hub-software-eng", target: "fastapi" },
  { source: "hub-software-eng", target: "rest-apis" },
  { source: "hub-software-eng", target: "multithreading" },
  { source: "hub-software-eng", target: "event-driven-systems" },

  // Data Science & Analytics
  { source: "hub-data-science", target: "pandas" },
  { source: "hub-data-science", target: "numpy" },
  { source: "hub-data-science", target: "sql" },
  { source: "hub-data-science", target: "duckdb" },
  { source: "hub-data-science", target: "data-cleaning" },
  { source: "hub-data-science", target: "exploratory-data-analysis" },
  { source: "hub-data-science", target: "feature-engineering" },
  { source: "hub-data-science", target: "statistical-analysis" },
  { source: "hub-data-science", target: "time-series-forecasting" },
  { source: "hub-data-science", target: "power-bi" },

  // Systems & Backend
  { source: "hub-systems-backend", target: "sqlalchemy" },
  { source: "hub-systems-backend", target: "sqlite" },
  { source: "hub-systems-backend", target: "pydantic" },
  { source: "hub-systems-backend", target: "jwt-authentication" },
  { source: "hub-systems-backend", target: "api-integration" },
  { source: "hub-systems-backend", target: "database-design" },
  { source: "hub-systems-backend", target: "application-packaging" },
  { source: "hub-systems-backend", target: "software-updates" },
  { source: "hub-systems-backend", target: "testing" },
  { source: "hub-systems-backend", target: "git-github" },

  // Research & Business
  { source: "hub-research-biz", target: "credit-risk-modelling" },
  { source: "hub-research-biz", target: "financial-data-analysis" },
  { source: "hub-research-biz", target: "market-research" },
  { source: "hub-research-biz", target: "competitive-analysis" },
  { source: "hub-research-biz", target: "business-analytics" },
  { source: "hub-research-biz", target: "investment-research" },
  { source: "hub-research-biz", target: "consumer-research" },
  { source: "hub-research-biz", target: "data-visualisation" },

  // ----------------------------------------------------
  // INTRA-CLUSTER TECHNICAL RELATIONSHIPS
  // ----------------------------------------------------
  // AI / ML internal chains
  { source: "llm-integration", target: "multi-agent-systems" },
  { source: "multi-agent-systems", target: "ai-workflows" },
  { source: "llm-integration", target: "groq-api" },
  { source: "prompt-engineering", target: "llm-integration" },
  { source: "ollama", target: "llm-integration" },
  { source: "scikit-learn", target: "classification" },
  { source: "scikit-learn", target: "model-evaluation" },
  { source: "classification", target: "xgboost" },

  // Software Eng internal chains
  { source: "typescript", target: "javascript" },
  { source: "typescript", target: "react" },
  { source: "react", target: "nextjs" },
  { source: "python", target: "fastapi" },
  { source: "python", target: "pyside6" },
  { source: "pyside6", target: "multithreading" },
  { source: "pyside6", target: "event-driven-systems" },
  { source: "fastapi", target: "rest-apis" },

  // Data Science internal chains
  { source: "pandas", target: "numpy" },
  { source: "pandas", target: "data-cleaning" },
  { source: "data-cleaning", target: "exploratory-data-analysis" },
  { source: "exploratory-data-analysis", target: "feature-engineering" },
  { source: "statistical-analysis", target: "feature-engineering" },
  { source: "sql", target: "duckdb" },
  { source: "duckdb", target: "time-series-forecasting" },
  { source: "sql", target: "power-bi" },

  // Systems & Backend internal chains
  { source: "sqlalchemy", target: "sqlite" },
  { source: "sqlalchemy", target: "database-design" },
  { source: "fastapi", target: "pydantic", isCrossCluster: true },
  { source: "pydantic", target: "jwt-authentication" },
  { source: "application-packaging", target: "software-updates" },
  { source: "testing", target: "git-github" },

  // Research & Business internal chains
  { source: "credit-risk-modelling", target: "financial-data-analysis" },
  { source: "market-research", target: "competitive-analysis" },
  { source: "market-research", target: "consumer-research" },
  { source: "business-analytics", target: "competitive-analysis" },
  { source: "investment-research", target: "financial-data-analysis" },

  // ----------------------------------------------------
  // CROSS-CLUSTER BRIDGES (The Nexus of Disciplines)
  // ----------------------------------------------------
  // Python as the primary cross-domain spine
  { source: "python", target: "pandas", isCrossCluster: true },
  { source: "python", target: "scikit-learn", isCrossCluster: true },
  { source: "python", target: "hub-ai-ml", isCrossCluster: true },
  { source: "python", target: "hub-data-science", isCrossCluster: true },

  // ML & Data Science interplay
  { source: "feature-engineering", target: "scikit-learn", isCrossCluster: true },
  { source: "feature-engineering", target: "classification", isCrossCluster: true },
  { source: "data-cleaning", target: "scikit-learn", isCrossCluster: true },
  { source: "statistical-analysis", target: "model-evaluation", isCrossCluster: true },

  // Systems & Data / Software interplay
  { source: "sql", target: "sqlalchemy", isCrossCluster: true },
  { source: "rest-apis", target: "api-integration", isCrossCluster: true },
  { source: "pyside6", target: "application-packaging", isCrossCluster: true },
  { source: "pyside6", target: "groq-api", isCrossCluster: true }, // Kya-Ray architecture
  { source: "multithreading", target: "api-integration", isCrossCluster: true },

  // Research & Engineering interplay
  { source: "credit-risk-modelling", target: "xgboost", isCrossCluster: true },
  { source: "credit-risk-modelling", target: "classification", isCrossCluster: true },
  { source: "financial-data-analysis", target: "pandas", isCrossCluster: true },
  { source: "data-visualisation", target: "exploratory-data-analysis", isCrossCluster: true },
  { source: "business-analytics", target: "power-bi", isCrossCluster: true },
];
