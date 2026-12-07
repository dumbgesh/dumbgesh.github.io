import type { FsNode } from "@/types/filesystem";

export const ROOT_PATH = "Durgesh.OS";

export const DURGESH_FILESYSTEM: FsNode = {
  id: "root",
  name: "Durgesh.OS",
  path: "Durgesh.OS",
  kind: "folder",
  icon: "home",
  description: "Root classroom desktop directory of Durgesh.OS.",
  updatedAt: "Dec 07, 2026",
  children: [
    {
      id: "about-me",
      name: "About Me",
      path: "Durgesh.OS/About Me",
      kind: "folder",
      icon: "about-me",
      description: "Personal notes, background, journey, and interests.",
      updatedAt: "Dec 07, 2026",
      children: [
        {
          id: "about-intro",
          name: "Introduction",
          path: "Durgesh.OS/About Me/Introduction",
          kind: "document",
          icon: "document",
          fileType: "Text Document",
          description: "Brief introduction and current identity.",
          updatedAt: "Dec 07, 2026",
          previewText:
            "Hi, I'm Durgesh — welcome to my interactive classroom desktop. Full About Me content will be added in a later phase.",
        },
        {
          id: "about-journey",
          name: "My Journey",
          path: "Durgesh.OS/About Me/My Journey",
          kind: "document",
          icon: "document",
          fileType: "Timeline Note",
          description: "Academic and learning milestones.",
          updatedAt: "Dec 07, 2026",
          previewText: "[Placeholder: Journey timeline entries coming in a later phase.]",
        },
        {
          id: "about-interests",
          name: "Interests",
          path: "Durgesh.OS/About Me/Interests",
          kind: "document",
          icon: "document",
          fileType: "Note",
          description: "Curiosities across AI/ML, systems, and design.",
          updatedAt: "Dec 07, 2026",
          previewText: "[Placeholder: Technical & creative interests coming in a later phase.]",
        },
        {
          id: "about-experience",
          name: "Experience",
          path: "Durgesh.OS/About Me/Experience",
          kind: "document",
          icon: "document",
          fileType: "Note",
          description: "Practical responsibilities and hands-on experience.",
          updatedAt: "Dec 07, 2026",
          previewText: "[Placeholder: Experience records coming in a later phase.]",
        },
      ],
    },
    {
      id: "projects",
      name: "Projects",
      path: "Durgesh.OS/Projects",
      kind: "folder",
      icon: "projects",
      description: "Organized collection of builds, studies, and works in progress.",
      updatedAt: "Dec 07, 2026",
      children: [
        {
          id: "projects-featured",
          name: "Featured",
          path: "Durgesh.OS/Projects/Featured",
          kind: "folder",
          icon: "folder",
          description: "Primary featured engineering and data science projects.",
          updatedAt: "Dec 07, 2026",
          children: [
            {
              id: "proj-kya-ray",
              projectId: "kya-ray",
              name: "Kya-Ray",
              path: "Durgesh.OS/Projects/Featured/Kya-Ray",
              kind: "project",
              icon: "project",
              description: "Windows desktop AI companion triggered via global shortcut.",
              technologies: ["Python", "Local Backend", "Groq API"],
              status: "Released (Windows)",
              accentColor: "#8b5cf6",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-err-india",
              projectId: "err-india",
              name: "ERR India",
              path: "Durgesh.OS/Projects/Featured/ERR India",
              kind: "project",
              icon: "project",
              description: "Air quality intelligence platform focused on India.",
              technologies: ["Python", "Data Ingestion", "Notebooks"],
              status: "Active Development",
              accentColor: "#14b8a6",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-pigzel",
              projectId: "pigzel",
              name: "PIGZEL",
              path: "Durgesh.OS/Projects/Featured/PIGZEL",
              kind: "project",
              icon: "project",
              description: "Modular AI video production platform architecture.",
              technologies: ["Python", "Modular Pipeline"],
              status: "Active Development",
              accentColor: "#f43f5e",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-fashion",
              projectId: "fashion-demand-forecasting",
              name: "Fashion Demand Forecasting",
              path: "Durgesh.OS/Projects/Featured/Fashion Demand Forecasting",
              kind: "project",
              icon: "project",
              description: "H&M sales demand forecasting with DuckDB and Prophet.",
              technologies: ["Python", "DuckDB", "Prophet", "Pandas"],
              status: "Completed Analysis",
              accentColor: "#f59e0b",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-asthma",
              projectId: "asthma-attack-prediction",
              name: "Asthma Attack Prediction",
              path: "Durgesh.OS/Projects/Featured/Asthma Attack Prediction",
              kind: "project",
              icon: "project",
              description: "Categorical Naive Bayes study on pediatric asthma observations.",
              technologies: ["Python", "Scikit-learn", "Power BI"],
              status: "Completed Study",
              accentColor: "#0ea5e9",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-credit",
              projectId: "credit-risk-engine",
              name: "Credit Risk Engine",
              path: "Durgesh.OS/Projects/Featured/Credit Risk Engine",
              kind: "project",
              icon: "project",
              description: "Explainable rule-based credit scoring REST API.",
              technologies: ["Python", "FastAPI", "Swagger UI"],
              status: "Deployed API",
              accentColor: "#10b981",
              updatedAt: "Dec 07, 2026",
            },
          ],
        },
        {
          id: "projects-uncooked",
          name: "Uncooked Dishes",
          path: "Durgesh.OS/Projects/Uncooked Dishes",
          kind: "folder",
          icon: "folder",
          description: "Experimental or unfinished ideas currently in progress.",
          updatedAt: "Dec 07, 2026",
          children: [
            {
              id: "proj-amnesia",
              projectId: "amnesia",
              name: "Amnesia",
              path: "Durgesh.OS/Projects/Uncooked Dishes/Amnesia",
              kind: "project",
              icon: "project",
              description: "[Placeholder: Unfinished experimental project.]",
              technologies: ["TBD"],
              status: "Experimental / Unfinished",
              accentColor: "#d946ef",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-coact",
              projectId: "coact",
              name: "Coact",
              path: "Durgesh.OS/Projects/Uncooked Dishes/Coact",
              kind: "project",
              icon: "project",
              description: "[Placeholder: Unfinished experimental project.]",
              technologies: ["TBD"],
              status: "Experimental / Unfinished",
              accentColor: "#fb8c24",
              updatedAt: "Dec 07, 2026",
            },
          ],
        },
        {
          id: "projects-more",
          name: "More",
          path: "Durgesh.OS/Projects/More",
          kind: "folder",
          icon: "folder",
          description: "Additional ML, GenAI, and backend builds.",
          updatedAt: "Dec 07, 2026",
          children: [
            {
              id: "proj-nbfc",
              projectId: "ai-nbfc-chatbot",
              name: "AI NBFC Chatbot",
              path: "Durgesh.OS/Projects/More/AI NBFC Chatbot",
              kind: "project",
              icon: "project",
              description: "GenAI customer-support chatbot for a fictional NBFC.",
              technologies: ["Python", "Streamlit", "Groq API"],
              status: "Deployed Prototype",
              accentColor: "#fb8c24",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-student",
              projectId: "student-pass-predictor",
              name: "Student Pass Predictor",
              path: "Durgesh.OS/Projects/More/Student Pass Predictor",
              kind: "project",
              icon: "project",
              description: "Logistic regression student outcome prediction API and UI.",
              technologies: ["Python", "Scikit-learn", "FastAPI"],
              status: "Completed Project",
              accentColor: "#14b8a6",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-leave",
              projectId: "fastapi-leave-management",
              name: "FastAPI Leave Management",
              path: "Durgesh.OS/Projects/More/FastAPI Leave Management",
              kind: "project",
              icon: "project",
              description: "Employee leave-management REST API with JWT and Argon2.",
              technologies: ["FastAPI", "SQLAlchemy", "SQLite"],
              status: "Completed API",
              accentColor: "#10b981",
              updatedAt: "Dec 07, 2026",
            },
            {
              id: "proj-mushroom",
              projectId: "mushroom-classification-knn",
              name: "Mushroom Classification (KNN)",
              path: "Durgesh.OS/Projects/More/Mushroom Classification (KNN)",
              kind: "project",
              icon: "project",
              description: "KNN classification study on categorical mushroom data.",
              technologies: ["Python", "Scikit-learn", "Pandas"],
              status: "Completed Study",
              accentColor: "#64748b",
              updatedAt: "Dec 07, 2026",
            },
          ],
        },
      ],
    },
    {
      id: "experiments",
      name: "Experiments",
      path: "Durgesh.OS/Experiments",
      kind: "folder",
      icon: "experiments",
      description: "Sandbox folder for future interactive experiments.",
      updatedAt: "Dec 07, 2026",
      children: [],
    },
    {
      id: "game-center",
      name: "Game Center",
      path: "Durgesh.OS/Game Center",
      kind: "app",
      icon: "game-center",
      appTarget: "game-center",
      description: "Classroom arcade & Snake Game Center (coming in a later phase).",
      updatedAt: "Dec 07, 2026",
      children: [],
    },
    {
      id: "connect",
      name: "Connect",
      path: "Durgesh.OS/Connect",
      kind: "app",
      icon: "connect",
      appTarget: "connect",
      description: "Messages and social links (coming in a later phase).",
      updatedAt: "Dec 07, 2026",
      children: [],
    },
    {
      id: "terminal",
      name: "Terminal",
      path: "Durgesh.OS/Terminal",
      kind: "app",
      icon: "terminal",
      appTarget: "terminal",
      description: "Simulated command-line interface (coming in a later phase).",
      updatedAt: "Dec 07, 2026",
      children: [],
    },
    {
      id: "recycle-bin",
      name: "Recycle Bin",
      path: "Durgesh.OS/Recycle Bin",
      kind: "folder",
      icon: "recycle-bin",
      description: "Empty classroom wastebasket.",
      updatedAt: "Dec 07, 2026",
      children: [],
    },
  ],
};

export function getNodeByPath(path: string, root: FsNode = DURGESH_FILESYSTEM): FsNode | null {
  if (path === root.path) return root;
  const parts = path.split("/").filter(Boolean);
  if (parts[0] !== root.name) return null;

  let current: FsNode = root;
  for (let i = 1; i < parts.length; i++) {
    const seg = parts[i];
    const next = current.children?.find((c) => c.name === seg);
    if (!next) return null;
    current = next;
  }
  return current;
}

export function getParentPath(path: string): string | null {
  if (path === ROOT_PATH) return null;
  const idx = path.lastIndexOf("/");
  if (idx <= 0) return null;
  return path.slice(0, idx);
}

export function getBreadcrumbs(path: string): { label: string; path: string }[] {
  const parts = path.split("/").filter(Boolean);
  const crumbs: { label: string; path: string }[] = [];
  let acc = "";
  for (let i = 0; i < parts.length; i++) {
    acc = i === 0 ? parts[0] : `${acc}/${parts[i]}`;
    crumbs.push({
      label: i === 0 ? "Home" : parts[i],
      path: acc,
    });
  }
  return crumbs;
}

export function searchFilesystem(
  query: string,
  node: FsNode = DURGESH_FILESYSTEM
): FsNode[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: FsNode[] = [];

  function walk(curr: FsNode) {
    if (curr.path !== ROOT_PATH && curr.name.toLowerCase().includes(q)) {
      results.push(curr);
    }
    curr.children?.forEach(walk);
  }

  walk(node);
  return results;
}
