import type { Project } from "@/types/project";

export const PROJECTS: Project[] = [
  // ==========================================
  // FEATURED PROJECTS (6)
  // ==========================================
  {
    id: "kya-ray",
    name: "Kya-Ray",
    tagline: "A contextual AI companion for your Windows desktop.",
    category: "featured",
    status: "Released (Windows)",
    accent: "violet",
    shortDescription:
      "Select text anywhere on Windows and invoke AI assistance via Ctrl + Alt + Space using a local backend and Groq.",
    overview: {
      what: "Kya-Ray is a Windows desktop AI companion that lets users highlight text in any application and trigger contextual AI help with a global keyboard shortcut.",
      problem:
        "Understanding unfamiliar terms, summarizing documents, or inspecting code snippets normally requires copying text, switching to a browser tab, pasting into a chat tool, and returning.",
      why: "Built to keep reading, coding, and browsing uninterrupted by bringing lightweight AI assistance directly to the active cursor.",
    },
    features: {
      implemented: [
        "Global keyboard shortcut (Ctrl + Alt + Space) over selected text",
        "Contextual assistance modes: explain, summarize, code understanding, and quick drafts",
        "Local desktop backend connected to Groq API for low-latency inference",
        "Windows installer (Install-Kya-Ray.bat) and portable runner (START_KYA_RAY.bat)",
      ],
    },
    architecture: {
      stack: ["Python", "Local Backend", "Groq API", "Windows Batch"],
      languages: ["Python", "Batch"],
      summary:
        "Captures highlighted text via a system-wide Windows hotkey listener, dispatches it to a local backend service, and streams responses from the Groq API.",
      components: [
        "Global hotkey & clipboard capture layer",
        "Local backend prompt router",
        "Groq API inference client",
        "Floating desktop response UI",
      ],
    },
    challengesAndLearnings: [
      "Handling reliable text capture across different Windows applications without disrupting the user's clipboard state.",
      "Designing a fast, low-friction install and portable execution flow for non-technical Windows users.",
    ],
    projectStatus: {
      completed: [
        "Windows release packaging and GitHub Releases distribution",
        "Groq API key onboarding and core explain/summarize/code flows",
      ],
      current: "Available as a downloadable Windows release.",
    },
    repositoryUrl: "https://github.com/dumbgesh/kya-ray",
  },
  {
    id: "err-india",
    name: "ERR India",
    tagline: "ML-driven air quality intelligence platform for India.",
    category: "featured",
    status: "Active Development",
    accent: "teal",
    shortDescription:
      "Air quality analysis, station evaluation, data quality checks, and pollution forecasting workflows across India.",
    overview: {
      what: "ERR India is an air quality intelligence platform focused on making Indian air pollution data easier to inspect, validate, and forecast.",
      problem:
        "Environmental telemetry across monitoring stations frequently suffers from missing windows, sensor anomalies, and fragmented historical records.",
      why: "Built to establish reliable data foundations before layering historical analysis, real-time monitoring, and forecasting models.",
    },
    features: {
      implemented: [
        "Data ingestion and exploratory analysis scripts under src/ and notebooks/",
        "Monitoring station evaluation and data quality investigation workflows",
        "Technical research and observations documented in docs/",
      ],
      planned: [
        "Real-time monitoring pipelines",
        "Automated pollution forecasting models",
      ],
    },
    architecture: {
      stack: ["Python", "Data Ingestion Pipelines", "Jupyter Notebooks"],
      languages: ["Python"],
      summary:
        "Structured around modular ingestion and validation scripts (src/), exploratory notebooks (notebooks/), local datasets (data/), and technical documentation (docs/).",
      components: [
        "Data ingestion & cleaning scripts",
        "Station coverage and quality evaluators",
        "Exploratory analysis notebooks",
      ],
    },
    challengesAndLearnings: [
      "Prioritizing data quality and station coverage diagnostics before attempting downstream time-series forecasting.",
      "Structuring reproducible local data pipelines with clear environment configuration (.env.example).",
    ],
    projectStatus: {
      completed: [
        "Repository structure, ingestion foundations, and exploratory notebooks",
        "Initial station evaluation and data quality documentation",
      ],
      current: "Actively building data foundations and ingestion workflows.",
      future: [
        "Real-time air quality monitoring integration",
        "Production pollution forecasting pipeline",
      ],
    },
    repositoryUrl: "https://github.com/dumbgesh/err-india",
  },
  {
    id: "pigzel",
    name: "PIGZEL",
    tagline: "Modular open-source AI video production platform.",
    category: "featured",
    status: "Active Development",
    accent: "coral",
    shortDescription:
      "Multi-stage video production architecture splitting creation into Creative Intelligence, Storyboard Director, and Production Planner.",
    overview: {
      what: "PIGZEL is an open-source, modular AI video production platform designed to turn raw ideas into structured video workflows with human review at each stage.",
      problem:
        "End-to-end AI video generation often lacks structured creative direction, intermediate review checkpoints, and modular separation between ideation and assembly.",
      why: "Built to break video production into three inspectable stages: Creative Intelligence, Storyboard Director, and Production Planner.",
    },
    features: {
      implemented: [
        "Backend foundation",
        "Partial Creative Intelligence module (currently using a mock LLM provider for development and testing)",
      ],
      planned: [
        "Live AI model integration for Creative Intelligence",
        "Storyboard Director module",
        "Production Planner module",
        "Frontend interface and media generation pipeline",
      ],
    },
    architecture: {
      stack: ["Python", "Modular Agent Pipeline", "Mock LLM Provider"],
      languages: ["Python"],
      summary:
        "Staged pipeline architecture separating concept generation, storyboard structuring, and production planning with explicit human-in-the-loop approval boundaries.",
      components: [
        "Backend core & stage contracts",
        "Creative Intelligence (partial, mock provider)",
        "Storyboard Director (planned)",
        "Production Planner (planned)",
      ],
    },
    challengesAndLearnings: [
      "Designing clean stage interfaces so modules can be developed and tested with a mock LLM provider before wiring live media/LLM backends.",
      "Scoping human review checkpoints without over-complicating the core pipeline.",
    ],
    projectStatus: {
      completed: [
        "Backend foundation",
        "Partial Creative Intelligence workflow with mock provider",
      ],
      current: "Under active development; live AI model integration is not yet available.",
      future: [
        "Complete Creative Intelligence with live LLM support",
        "Implement Storyboard Director, Production Planner, Frontend, and media generation",
      ],
    },
    repositoryUrl: "https://github.com/dumbgesh/pigzel",
  },
  {
    id: "fashion-demand-forecasting",
    name: "Fashion Demand Forecasting",
    tagline: "Time-series demand forecasting of H&M fashion sales.",
    category: "featured",
    status: "Completed Analysis",
    accent: "amber",
    shortDescription:
      "Daily sales forecasting across top H&M garment categories using DuckDB, Pandas, and Prophet with 30-day projections.",
    overview: {
      what: "A time-series forecasting pipeline analyzing daily transaction patterns across top H&M product categories and evaluating 30-day demand projections.",
      problem:
        "Large retail transaction datasets are memory-intensive to aggregate and exhibit strong seasonal versus staple demand differences across categories.",
      why: "Built to combine fast SQL-level aggregation in DuckDB with interpretable time-series decomposition in Prophet.",
    },
    features: {
      implemented: [
        "Memory-efficient transaction aggregation using DuckDB",
        "Actual-versus-predicted evaluation on test windows (e.g., Swimwear)",
        "30-day forward demand forecast across top garment categories",
        "Visual forecast plots exported for analysis",
      ],
    },
    architecture: {
      stack: ["Python", "DuckDB", "Prophet", "Pandas", "Jupyter Notebook"],
      languages: ["Python", "SQL"],
      summary:
        "Queries and aggregates Kaggle H&M Personalized Fashion Recommendations transaction data via DuckDB, prepares category time series in Pandas, and fits Prophet models.",
    },
    challengesAndLearnings: [
      "Using DuckDB to avoid loading massive raw CSVs directly into Pandas memory during aggregation.",
      "Comparing seasonal category volatility against staple garment demand curves.",
    ],
    projectStatus: {
      completed: [
        "DuckDB data processing pipeline",
        "Prophet forecasting, actual-vs-predicted evaluation, and 30-day forecast visuals",
      ],
      current: "Completed forecasting study.",
    },
    repositoryUrl: "https://github.com/dumbgesh/fashion-demand-forecasting",
  },
  {
    id: "asthma-attack-prediction",
    name: "Asthma Attack Prediction",
    tagline: "Categorical Naive Bayes study on pediatric asthma data.",
    category: "featured",
    status: "Completed Study",
    accent: "blue",
    shortDescription:
      "Evaluates CategoricalNB against a majority-class baseline on longitudinal pediatric observations using patient-level splitting.",
    overview: {
      what: "A data science learning project studying whether clinical indicators, spirometry tests, and symptoms can identify asthma exacerbations using Categorical Naive Bayes.",
      problem:
        "Longitudinal clinical datasets contain repeated visits per patient and class imbalance, where naive row-level splits leak patient history and accuracy alone misleads.",
      why: "Built to practice leakage-free patient-level splitting, strict train-only encoding, and honest baseline evaluation—not for clinical deployment.",
    },
    features: {
      implemented: [
        "Exploration of 195 longitudinal observations across 65 pediatric patients (22 categorical features)",
        "Patient-level 80/20 train/test split by unique patient ID to prevent data leakage",
        "Train-only categorical encoding with unseen-category handling",
        "Benchmarking against majority-class baseline (Accuracy, Precision, Recall, F1) + Power BI dashboard",
      ],
    },
    architecture: {
      stack: ["Python", "Scikit-learn (CategoricalNB)", "Pandas", "Power BI"],
      languages: ["Python"],
      summary:
        "Splits by patient ID, fits categorical encoders strictly on training data, trains CategoricalNB, and exports risk probabilities to CSV for Power BI visualization.",
    },
    challengesAndLearnings: [
      "On 38 held-out test observations (13 patients), accuracy was 76.3% vs 81.6% majority baseline, yet the majority baseline had 0% exacerbation recall while CategoricalNB reached 28.6% recall (30.8% F1) — showing why accuracy alone fails on imbalanced data.",
      "This is an educational study and does not claim clinical validity.",
    ],
    projectStatus: {
      completed: [
        "Data cleaning, patient-level split, CategoricalNB evaluation, and Power BI dashboard (.pbix)",
      ],
      current: "Completed academic/learning study.",
    },
    repositoryUrl: "https://github.com/dumbgesh/asthma-attack-prediction",
  },
  {
    id: "credit-risk-engine",
    name: "Credit Risk Engine",
    tagline: "Explainable, rule-based credit risk API.",
    category: "featured",
    status: "Deployed API",
    accent: "emerald",
    shortDescription:
      "FastAPI service that evaluates borrower profiles and returns a credit score, risk band, decision, and key drivers.",
    overview: {
      what: "A transparent, rule-based credit risk engine exposed as a REST API using FastAPI and Swagger UI.",
      problem:
        "Opaque scoring models can make lending decisions difficult to audit or explain to borrowers and reviewers.",
      why: "Built to model how transparent, rule-based early-stage lending systems calculate scores and surface clear decision drivers without black-box ML.",
    },
    features: {
      implemented: [
        "Credit score calculation from borrower profile inputs",
        "Risk band classification (Low / Medium / High)",
        "Lending decision output (Approve / Review / Decline)",
        "Explainable key drivers breakdown + interactive Swagger UI",
      ],
    },
    architecture: {
      stack: ["Python", "FastAPI", "Swagger UI", "Render"],
      languages: ["Python"],
      summary:
        "Encapsulates deterministic business rules in Python and exposes validation and scoring endpoints through FastAPI, deployed on Render.",
    },
    challengesAndLearnings: [
      "Structuring deterministic scoring rules so every decision maps cleanly to human-readable key drivers.",
      "Designing clean API request/response schemas for immediate testing in Swagger UI.",
    ],
    projectStatus: {
      completed: [
        "Rule engine logic, FastAPI endpoints, Swagger UI docs, and Render deployment",
      ],
      current: "Live and deployed on Render.",
    },
    repositoryUrl: "https://github.com/dumbgesh/Credit-Scoring-Engine",
    liveDemoUrl: "https://credit-scoring-engine-80ft.onrender.com/",
  },

  // ==========================================
  // UNCOOKED DISHES (2) — Unfinished / Placeholder
  // ==========================================
  {
    id: "amnesia",
    name: "Amnesia",
    tagline: "[Placeholder — Unfinished experimental project]",
    category: "uncooked-dishes",
    status: "Experimental / Unfinished",
    accent: "plum",
    isPlaceholder: true,
    shortDescription:
      "Unfinished project entry. Details, features, and technical specifications are not yet finalized.",
    overview: {
      what: "[Placeholder: Project overview pending finalization.]",
      problem: "[Placeholder: Problem statement pending.]",
      why: "[Placeholder: Motivation and scope pending.]",
    },
    features: {
      implemented: ["[Placeholder: No finalized features recorded yet.]"],
      planned: ["[Placeholder: Planned capabilities to be added.]"],
    },
    architecture: {
      stack: ["TBD"],
      languages: ["TBD"],
      summary: "[Placeholder: Technical architecture details have not been added yet.]",
    },
    challengesAndLearnings: [
      "[Placeholder: Engineering notes will be documented once active work progresses.]",
    ],
    projectStatus: {
      completed: ["Repository initialized"],
      current: "Uncooked Dish — experimental / unfinished.",
      future: ["Populate verified project details in a future update."],
    },
    repositoryUrl: "https://github.com/dumbgesh/amnesia",
  },
  {
    id: "coact",
    name: "Coact",
    tagline: "[Placeholder — Unfinished experimental project]",
    category: "uncooked-dishes",
    status: "Experimental / Unfinished",
    accent: "orange",
    isPlaceholder: true,
    shortDescription:
      "Unfinished project entry. Details, features, and technical specifications are not yet finalized.",
    overview: {
      what: "[Placeholder: Project overview pending finalization.]",
      problem: "[Placeholder: Problem statement pending.]",
      why: "[Placeholder: Motivation and scope pending.]",
    },
    features: {
      implemented: ["[Placeholder: No finalized features recorded yet.]"],
      planned: ["[Placeholder: Planned capabilities to be added.]"],
    },
    architecture: {
      stack: ["TBD"],
      languages: ["TBD"],
      summary: "[Placeholder: Technical architecture details have not been added yet.]",
    },
    challengesAndLearnings: [
      "[Placeholder: Engineering notes will be documented once active work progresses.]",
    ],
    projectStatus: {
      completed: ["Repository initialized"],
      current: "Uncooked Dish — experimental / unfinished.",
      future: ["Populate verified project details in a future update."],
    },
    repositoryUrl: "https://github.com/dumbgesh/coact",
  },

  // ==========================================
  // MORE PROJECTS (4)
  // ==========================================
  {
    id: "ai-nbfc-chatbot",
    name: "AI NBFC Chatbot",
    tagline: "GenAI customer-support chatbot for a fictional NBFC.",
    category: "more",
    status: "Deployed Prototype",
    accent: "orange",
    shortDescription:
      "Streamlit + Groq assistant handling loan/EMI FAQs with chat memory and customer lead capture.",
    overview: {
      what: "A GenAI customer-support chatbot built for a fictional non-banking financial company (QuickLoan NBFC) to answer loan-related questions.",
      problem:
        "Financial support teams repeatedly answer standard questions about loan eligibility, EMI calculations, documentation, and approval timelines.",
      why: "Built to demonstrate combining a structured FAQ knowledge base with LLM conversation memory and lead capture.",
    },
    features: {
      implemented: [
        "Contextual loan, EMI, documentation, and eligibility Q&A",
        "Structured FAQ knowledge base grounding",
        "Conversation chat memory",
        "Customer lead capture form in Streamlit UI",
      ],
    },
    architecture: {
      stack: ["Python", "Streamlit", "Groq API"],
      languages: ["Python"],
      summary:
        "Combines a Streamlit conversational frontend with Groq API inference and FAQ context injection.",
    },
    challengesAndLearnings: [
      "Keeping responses anchored to fictional NBFC FAQ policies while maintaining natural conversation flow.",
      "Integrating lead capture cleanly alongside multi-turn chat state in Streamlit.",
    ],
    projectStatus: {
      completed: [
        "Streamlit UI, Groq API integration, FAQ context, chat memory, and lead capture",
      ],
      current: "Deployed on Streamlit Community Cloud.",
    },
    repositoryUrl: "https://github.com/dumbgesh/ai-nbfc-chatbot",
    liveDemoUrl: "https://quickloan-ai-assistant.streamlit.app/",
  },
  {
    id: "student-pass-predictor",
    name: "Student Pass Predictor",
    tagline: "Logistic regression prediction service and UI.",
    category: "more",
    status: "Completed Project",
    accent: "teal",
    shortDescription:
      "Predicts pass/fail outcomes from study hours, attendance, and past exam scores via FastAPI and an interactive UI.",
    overview: {
      what: "A binary classification application predicting student pass/fail outcomes from study hours per week, attendance rate, and previous exam scores.",
      problem:
        "Demonstrates turning a classical tabular ML model into a usable prediction service with interactive inputs.",
      why: "Built to connect Scikit-learn preprocessing/logistic regression with a FastAPI prediction backend and slider-based frontend.",
    },
    features: {
      implemented: [
        "Logistic Regression binary classifier with StandardScaler feature scaling",
        "FastAPI prediction service",
        "Interactive frontend with slider inputs",
        "Confusion matrix evaluation (80.99% accuracy on evaluation split)",
      ],
    },
    architecture: {
      stack: ["Python", "Scikit-learn", "FastAPI", "Render"],
      languages: ["Python"],
      summary:
        "Applies StandardScaler preprocessing and Logistic Regression behind a FastAPI prediction endpoint consumed by an interactive slider UI.",
    },
    challengesAndLearnings: [
      "Ensuring identical feature scaling between training and FastAPI inference requests.",
      "Interpreting false positives and false negatives using the confusion matrix rather than accuracy alone.",
    ],
    projectStatus: {
      completed: [
        "Model training, confusion matrix evaluation, FastAPI service, and interactive UI",
      ],
      current: "Completed project.",
    },
    repositoryUrl: "https://github.com/dumbgesh/student-pass-predictor",
  },
  {
    id: "fastapi-leave-management",
    name: "FastAPI Leave Management",
    tagline: "Employee leave-management REST API.",
    category: "more",
    status: "Completed API",
    accent: "emerald",
    shortDescription:
      "RESTful API built with FastAPI, SQLAlchemy, SQLite, JWT, and Argon2 supporting CRUD and document uploads.",
    overview: {
      what: "A RESTful Employee Leave Management API built with FastAPI for submitting, reviewing, and managing employee leave requests.",
      problem:
        "Managing leave workflows requires secure authentication, per-user authorization, date validation, and supporting document handling.",
      why: "Built to practice production-style backend fundamentals including JWT auth, Argon2 hashing, ORM modeling, and file validation.",
    },
    features: {
      implemented: [
        "User registration, login, and protected user profile endpoints",
        "Argon2 password hashing and JWT authentication",
        "Full CRUD operations for leave requests with user-based authorization",
        "Leave date validation and supporting document uploads (PDF, JPG, JPEG, PNG)",
      ],
    },
    architecture: {
      stack: [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "SQLite",
        "Pydantic",
        "JWT",
        "Argon2",
      ],
      languages: ["Python"],
      summary:
        "Layered FastAPI backend with SQLAlchemy ORM models, SQLite persistence, Pydantic request validation, and JWT/Argon2 security.",
    },
    challengesAndLearnings: [
      "Enforcing user-level ownership checks on leave updates and deletions.",
      "Validating uploaded document MIME types and extensions safely alongside form data.",
    ],
    projectStatus: {
      completed: [
        "Auth, CRUD endpoints, date validation, and document upload validation",
      ],
      current: "Completed REST API project.",
    },
    repositoryUrl: "https://github.com/dumbgesh/fastapi-leave-management",
  },
  {
    id: "mushroom-classification-knn",
    name: "Mushroom Classification (KNN)",
    tagline: "KNN classification study on categorical mushroom data.",
    category: "more",
    status: "Completed Study",
    accent: "slate",
    shortDescription:
      "Explores EDA, one-hot encoding, and K-Nearest Neighbors with cross-validation on 8,124 categorical records.",
    overview: {
      what: "A machine learning classification notebook/project classifying mushrooms as edible (e) or poisonous (p) using K-Nearest Neighbors.",
      problem:
        "Distance-based classifiers like KNN require careful categorical encoding when all 22 input features are nominal categories.",
      why: "Built to study exploratory data analysis, one-hot encoding, train/test splitting, and KNN cross-validation.",
    },
    features: {
      implemented: [
        "Exploratory data analysis across 8,124 observations and 22 categorical features",
        "Data cleaning and one-hot encoding pipeline",
        "Train/test split and KNN cross-validation evaluation",
      ],
    },
    architecture: {
      stack: ["Python", "Scikit-learn (KNN)", "Pandas"],
      languages: ["Python"],
      summary:
        "Follows a structured tabular workflow: Raw Data -> EDA -> Data Cleaning -> One-Hot Encoding -> Train/Test Split -> KNN + Cross-Validation -> Evaluation.",
    },
    challengesAndLearnings: [
      "Understanding how one-hot encoding expands dimensionality for distance metrics in KNN.",
      "Recognizing that strong benchmark scores on this specific dataset do not imply guaranteed generalization to real-world foraging.",
    ],
    projectStatus: {
      completed: [
        "EDA, encoding pipeline, cross-validation, and dataset-specific evaluation",
      ],
      current: "Completed ML classification study.",
    },
    repositoryUrl: "https://github.com/dumbgesh/mushroom-classification-knn",
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function getProjectsByCategory(
  category: Project["category"]
): Project[] {
  return PROJECTS.filter((p) => p.category === category);
}
