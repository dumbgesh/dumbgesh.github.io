import type { AboutMeData } from "@/types/aboutMe";

export const ABOUT_ME_DATA: AboutMeData = {
  name: "Durgesh Mishra",
  handle: "dumbgesh",
  role: "Data Science Student | Aspiring AI/ML Engineer",
  location: "Mumbai, India",
  introduction: {
    headline:
      "Data Science student building across AI/ML engineering, backend systems, and applied data workflows.",
    paragraphs: [
      "I am Durgesh Mishra (dumbgesh), studying B.Sc. in Data Science at SDBI in Mumbai, India.",
      "I enjoy building practical software systems, experimenting with machine learning and LLM workflows, and understanding how data moves end-to-end.",
    ],
  },
  journey: [
    {
      id: "sdbi",
      period: "Current",
      title: "B.Sc. in Data Science",
      organization: "SDBI, Mumbai",
      summary:
        "Studying core data science, statistics, machine learning, and software systems while building independent engineering projects.",
    },
  ],
  interests: [
    "AI & Machine Learning Engineering",
    "Backend Systems & APIs (Python, FastAPI)",
    "Data Science & Time-Series Analytics",
    "Developer Tools & Desktop Companions",
  ],
  currentlyExploring: [
    "Air quality telemetry ingestion and forecasting workflows (ERR India)",
    "Modular multi-stage AI production pipelines (PIGZEL)",
    "Contextual desktop AI workflows and low-latency inference (Kya-Ray)",
  ],
  experience: [],
  philosophy: {
    summary:
      "Build real systems, test assumptions honestly against baselines, and keep learning by shipping small, inspectable things.",
    principles: [
      "Prefer clarity and real data foundations over hype.",
      "Evaluate models honestly rather than chasing single headline metrics.",
      "Keep interfaces simple, purposeful, and pleasant to use.",
    ],
  },
};
