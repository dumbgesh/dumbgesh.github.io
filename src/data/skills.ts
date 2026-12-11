import type { SkillGroup, WorkArea } from "@/types/aboutMe";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "AI & Machine Learning",
    items: ["Python", "Scikit-learn", "Prophet", "Groq API", "LLM Workflows"],
  },
  {
    category: "Backend & APIs",
    items: ["FastAPI", "SQLAlchemy", "SQLite", "REST APIs", "JWT / Argon2"],
  },
  {
    category: "Data & Analytics",
    items: ["Pandas", "DuckDB", "EDA", "Time-Series", "Power BI"],
  },
  {
    category: "Interfaces & Tools",
    items: ["TypeScript", "Next.js", "Streamlit", "Git", "Jupyter"],
  },
];

export const WORK_AREAS: WorkArea[] = [
  {
    area: "AI & Machine Learning",
    detail:
      "Applied ML pipelines, time-series forecasting baselines, and LLM-powered workflows across ERR India, Stock Price Prediction, and PIGZEL.",
  },
  {
    area: "Backend & Software Systems",
    detail:
      "Structured APIs, authentication flows, and local-first tools including Aegis-Ledger, DevVault, and InsightForge.",
  },
  {
    area: "Desktop & Developer Tools",
    detail:
      "Lightweight, practical utilities such as Kya-Ray (Windows AI companion) and VibeCheck.",
  },
];

export const CURRENT_WORK_FOCUS =
  "Currently focused on my B.Sc. in Data Science at SDBI while designing, building, and shipping independent AI/ML, backend, and data engineering projects end-to-end.";
