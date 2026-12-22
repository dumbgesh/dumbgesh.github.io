/* ==========================================================================
   dumbgesh.github.io — Centralized Portfolio Content Config
   Edit text, links, projects, margin notes, and bio chips here.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    name: "Durgesh Mishra",
    handle: "@dumbgesh",
    location: "Mumbai, India",
    taglinePrefix: "I build and learn around",
    taglineHighlight: "AI & ML",
    taglineSuffix:
      "— turning half-baked curiosities into inspectable systems, one experiment at a time.",
    bioChips: [
      "B.Sc. Data Science student in Mumbai",
      "AI / ML builder & serial tinkerer",
      "turning messy ideas into working code",
      "too curious to specialize (@dumbgesh)",
      "preferring real baselines over hype",
    ],
    // Optional: paste your GitHub Gist URL (e.g. "https://gist.github.com/dumbgesh/YOUR_GIST_ID")
    // or Raw URL to sync note.txt live without redeploying
    gistUrl: "",
    stickyNotes: [
      "yes, I actually named my handle dumbgesh.",
      "currently debugging something I broke 5 min ago.",
      "note to self: check the data pipeline before blaming the model.",
      "built with zero frameworks. just html, css, js & caffeine.",
      "linkedin said I'm smarter than 99% of the ceos 🦖",
    ],
    portrait: {
      src: "./images/me.jpg",
      alt: "Portrait of Durgesh Mishra wearing glasses",
      caption: "durgesh // mumbai",
    },
    // Optional: paste your Cloudflare Worker URL for live Spotify Now Playing
    // e.g. "https://spotify-now-playing.your-subdomain.workers.dev"
    spotifyEndpoint: "",
    tracks: [
      { title: "LOVE.", artist: "Kendrick Lamar" },
      { title: "Last Night", artist: "The Strokes" },
      { title: "Iron Man", artist: "Black Sabbath" },
    ],
  },

  social: {
    // Drop your resume.pdf in the root folder and set "./resume.pdf" below
    resumeUrl: "./Durgesh_Mishra_Resume.pdf",
    github: "https://github.com/dumbgesh",
    githubRepos: "https://github.com/dumbgesh?tab=repositories",
    linkedin: "https://www.linkedin.com/in/dumbgesh/",
    instagram: "https://www.instagram.com/dumbgesh/",
    email: "mishradurgeshpranendra@gmail.com",
  },

  projects: [
    {
      id: "kya-ray",
      number: "01",
      name: "kya-ray",
      featured: true,
      summary:
        "A contextual AI companion for your Windows desktop. Highlight text in any app, press Ctrl + Alt + Space, and get instant explanations, summaries, code help, or drafts via a local backend and Groq API.",
      marginNote: "status: shipped · 17 ★ · windows",
      stack: ["Python", "Groq API", "Local Backend", "Windows Batch"],
      repoUrl: "https://github.com/dumbgesh/kya-ray",
      liveUrl: "https://github.com/dumbgesh/kya-ray/releases",
      liveLabel: "Releases",
    },
    {
      id: "err-india",
      number: "02",
      name: "err-india",
      featured: false,
      summary:
        "ML-driven air quality intelligence platform for India. Combines historical station evaluation, live pollution & weather ingestion, CPCB PM2.5/PM10 AQI calculations, and 24/48/72h forecasting across Mumbai pilot stations.",
      marginNote: "status: evolving · 3 mumbai pilot stations",
      stack: ["Python", "Data Pipelines", "Jupyter", "Time-Series"],
      repoUrl: "https://github.com/dumbgesh/err-india",
      liveUrl: "",
      liveLabel: "",
    },
    {
      id: "pigzel",
      number: "03",
      name: "pigzel",
      featured: false,
      summary:
        "Open-source, modular AI video production platform splitting creation into Creative Intelligence, Storyboard Director, and Production Planner with human-in-the-loop approval gates.",
      marginNote: "status: active · gate 1 orchestrator live",
      stack: ["Python", "SQLite / PostgreSQL", "OpenRouter", "AI Agents"],
      repoUrl: "https://github.com/dumbgesh/pigzel",
      liveUrl: "",
      liveLabel: "",
    },
    {
      id: "fashion-demand-forecasting",
      number: "04",
      name: "fashion-demand-forecasting",
      featured: false,
      summary:
        "Time-series forecasting of daily H&M fashion sales across top garment categories using DuckDB for memory-efficient processing and Prophet for seasonal demand modelling.",
      marginNote: "status: completed · h&m kaggle dataset",
      stack: ["Python", "DuckDB", "Prophet", "Pandas"],
      repoUrl: "https://github.com/dumbgesh/fashion-demand-forecasting",
      liveUrl: "",
      liveLabel: "",
    },
    {
      id: "asthma-attack-prediction",
      number: "05",
      name: "asthma-attack-prediction",
      featured: false,
      summary:
        "Clinical ML study evaluating Categorical Naive Bayes on 195 longitudinal pediatric asthma observations across 65 patients using 22 spirometry and symptom indicators with patient-level 80/20 splits.",
      marginNote: "status: completed · patient-level split",
      stack: ["Python", "scikit-learn", "CategoricalNB", "Power BI"],
      repoUrl: "https://github.com/dumbgesh/asthma-attack-prediction",
      liveUrl: "",
      liveLabel: "",
    },
  ],

  timeline: {
    footerNote: "// more commits incoming...",
    entries: [
      {
        period: "Present",
        title: "Exploring AI/ML Engineering Roles",
        subtitle: "",
        badge: "Open to Opportunities",
        active: true,
        copy: "Currently exploring AI/ML engineering internships and entry-level roles focused on applied LLMs, ML pipelines, and data-driven products. (Will trade Python scripts and clean APIs for a cool team.)",
      },
      {
        period: "Mar 2026 – Aug 2026",
        title: "Brand Research Intern",
        subtitle: "Vivek Parekh Productions · Mumbai, Maharashtra",
        badge: "",
        active: false,
        copy: "Operated lead generation automation pipelines to collect and organize outreach data, classified 2–3 prospective brands weekly, and built competitive-analysis-backed outreach and campaign plans using Excel and CRM tools.",
      },
      {
        period: "Jan 2026 – Feb 2026",
        title: "3rd Place, Research Participant",
        subtitle: "QuantFusion-2026",
        badge: "",
        active: false,
        copy: "Placed 3rd for modeling how missing and noisy financial data impacts Probability of Default (PD) and Expected Loss (EL) estimation in retail credit datasets.",
      },
      {
        period: "Jun 2025 – May 2028",
        title: "B.Sc. in Data Science",
        subtitle:
          "School of Data Science & Business Intelligence (SDBI) · Goregaon, Mumbai",
        badge: "",
        active: false,
        copy: "Studying Python, R, data analysis & visualization, and AI/ML.",
      },
      {
        period: "Jun 2023 – Apr 2025",
        title: "Senior Secondary (11th–12th)",
        subtitle: "St. Joseph's School · Azamgarh, Uttar Pradesh",
        badge: "",
        active: false,
        copy: "Graduated with 78%.",
      },
    ],
  },

  toolkit: {
    badge: "NO % BARS — JUST RECEIPTS",
    categories: [
      "All",
      "AI & LLMs",
      "Data & ML",
      "Backend & Tools",
      "Research & Strategy",
    ],
    logicalCombos: [
      {
        skills: ["Python", "Groq API", "FastAPI"],
        idea: "Build a sub-second LLM API backend that streams answers for any client or hotkey tool.",
      },
      {
        skills: ["Python", "Scikit-learn", "Power BI"],
        idea: "Train a predictive classification model and surface risk drivers in an interactive dashboard.",
      },
      {
        skills: ["FastAPI", "Pydantic", "Git"],
        idea: "Ship a strictly typed, version-controlled scoring API with schema-validated lending rules.",
      },
      {
        skills: ["Python", "Pandas", "SQL"],
        idea: "Clean raw transactional logs, query cohorts fast, and prepare leak-free ML datasets.",
      },
      {
        skills: ["Llama 3.3", "Prompt Engineering", "Streamlit"],
        idea: "Spin up a conversational support assistant with structured prompts and instant web UI.",
      },
      {
        skills: ["PySide6", "Multithreading", "PyInstaller"],
        idea: "Package a responsive, non-blocking desktop utility into a standalone Windows app.",
      },
      {
        skills: ["EDA", "Feature Engineering", "Model Evaluation"],
        idea: "Audit messy tabular data, craft domain signals, and benchmark against honest baselines.",
      },
      {
        skills: ["Lead Gen Automation", "Microsoft Excel", "CRM"],
        idea: "Automate prospect collection, clean outreach sheets, and track campaign readiness end-to-end.",
      },
      {
        skills: ["Market & Brand Research", "Brand Segmentation", "Competitive Analysis"],
        idea: "Score prospective brands by audience fit and back outreach pitches with rival campaign data.",
      },
      {
        skills: ["Statistical Analysis", "PD & EL Modeling", "Data Visualization"],
        idea: "Quantify how noisy financial inputs shift credit risk metrics and visualize the impact.",
      },
      {
        skills: ["LLM Integration", "AI Workflows", "GitHub"],
        idea: "Orchestrate multi-stage AI pipelines with human approval gates and clean repo releases.",
      },
      {
        skills: ["R", "EDA", "Data Visualization"],
        idea: "Run exploratory statistical checks and plot distributions before committing to a model.",
      },
    ],
    skills: [
      // AI & LLMs
      {
        name: "LLM Integration",
        category: "AI & LLMs",
        dailyDriver: false,
        proof: "Used in Kya-Ray, PIGZEL, and the NBFC Support Chatbot for real-time contextual workflows.",
        linkLabel: "See Kya-Ray in Experiments",
        href: "#experiments",
      },
      {
        name: "Groq API",
        category: "AI & LLMs",
        dailyDriver: true,
        proof: "Powers low-latency inference in Kya-Ray (Ctrl + Alt + Space) and the NBFC Chatbot.",
        linkLabel: "View Kya-Ray on GitHub",
        href: "https://github.com/dumbgesh/kya-ray",
      },
      {
        name: "Llama 3.3",
        category: "AI & LLMs",
        dailyDriver: false,
        proof: "Used in the AI-Powered NBFC Customer Support Chatbot for loan FAQs and lead capture.",
        linkLabel: "View on GitHub",
        href: "https://github.com/dumbgesh?tab=repositories",
      },
      {
        name: "Prompt Engineering",
        category: "AI & LLMs",
        dailyDriver: false,
        proof: "Designed intent-based explain, summarize, code, and create prompts in Kya-Ray.",
        linkLabel: "View Kya-Ray on GitHub",
        href: "https://github.com/dumbgesh/kya-ray",
      },
      {
        name: "AI Workflows",
        category: "AI & LLMs",
        dailyDriver: false,
        proof: "Built human-gated multi-stage creative pipelines in PIGZEL (Gate 1 orchestrator).",
        linkLabel: "View PIGZEL on GitHub",
        href: "https://github.com/dumbgesh/pigzel",
      },
      {
        name: "Lead Gen Automation",
        category: "AI & LLMs",
        dailyDriver: false,
        proof: "Operated lead generation automation pipelines at Vivek Parekh Productions.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },

      // Data & ML
      {
        name: "Scikit-learn",
        category: "Data & ML",
        dailyDriver: true,
        proof: "Trained the Categorical Naive Bayes model (76.3% accuracy) for Asthma Attack Prediction.",
        linkLabel: "View Asthma Prediction",
        href: "https://github.com/dumbgesh/asthma-attack-prediction",
      },
      {
        name: "Pandas",
        category: "Data & ML",
        dailyDriver: true,
        proof: "Used for data wrangling across Fashion Demand Forecasting, ERR India, and Asthma Prediction.",
        linkLabel: "See Experiments",
        href: "#experiments",
      },
      {
        name: "NumPy",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Used for numerical preprocessing and evaluation pipelines in ML studies.",
        linkLabel: "See Experiments",
        href: "#experiments",
      },
      {
        name: "EDA",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Evaluated 195 clinical asthma records and station-level air telemetry in ERR India.",
        linkLabel: "View ERR India on GitHub",
        href: "https://github.com/dumbgesh/err-india",
      },
      {
        name: "Feature Engineering",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Selected 22 clinical/spirometric features with strict patient-level splitting in Asthma Prediction.",
        linkLabel: "View Asthma Prediction",
        href: "https://github.com/dumbgesh/asthma-attack-prediction",
      },
      {
        name: "Classification",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Evaluated CategoricalNB classification metrics for pediatric asthma exacerbation risk.",
        linkLabel: "View Asthma Prediction",
        href: "https://github.com/dumbgesh/asthma-attack-prediction",
      },
      {
        name: "Model Evaluation",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Focused on leak-free patient-level splits and honest baselines across ML projects.",
        linkLabel: "See Experiments",
        href: "#experiments",
      },
      {
        name: "Statistical Analysis",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Core focus in B.Sc. Data Science at SDBI and financial risk distortion analysis.",
        linkLabel: "See Timeline",
        href: "#timeline",
      },
      {
        name: "PD & EL Modeling",
        category: "Data & ML",
        dailyDriver: false,
        proof: "Placed 3rd at QuantFusion-2026 modeling Probability of Default & Expected Loss shifts.",
        linkLabel: "See QuantFusion-2026",
        href: "#timeline",
      },

      // Backend & Tools
      {
        name: "Python",
        category: "Backend & Tools",
        dailyDriver: true,
        proof: "Primary language across Kya-Ray, ERR India, PIGZEL, Credit-Scoring-Engine, and ML notebooks.",
        linkLabel: "Browse GitHub Repos",
        href: "https://github.com/dumbgesh?tab=repositories",
      },
      {
        name: "SQL",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Used with DuckDB in Fashion Demand Forecasting and SQLite/PostgreSQL persistence in PIGZEL.",
        linkLabel: "View PIGZEL on GitHub",
        href: "https://github.com/dumbgesh/pigzel",
      },
      {
        name: "R",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Used for statistical computing and data analysis in B.Sc. Data Science coursework at SDBI.",
        linkLabel: "See Education in Timeline",
        href: "#timeline",
      },
      {
        name: "Java",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Part of core programming and object-oriented foundations.",
        linkLabel: "See Timeline",
        href: "#timeline",
      },
      {
        name: "FastAPI",
        category: "Backend & Tools",
        dailyDriver: true,
        proof: "Used in Kya-Ray and Credit-Scoring-Engine for sub-second real-time APIs.",
        linkLabel: "View Credit-Scoring-Engine",
        href: "https://github.com/dumbgesh/Credit-Scoring-Engine",
      },
      {
        name: "Pydantic",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Used for strict schema validation across 5+ financial variables in Credit-Scoring-Engine.",
        linkLabel: "View Credit-Scoring-Engine",
        href: "https://github.com/dumbgesh/Credit-Scoring-Engine",
      },
      {
        name: "Streamlit",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Built and deployed the end-to-end AI-Powered NBFC Customer Support Chatbot UI.",
        linkLabel: "Browse GitHub Repos",
        href: "https://github.com/dumbgesh?tab=repositories",
      },
      {
        name: "PySide6",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Built the floating desktop UI for Kya-Ray on Windows.",
        linkLabel: "View Kya-Ray on GitHub",
        href: "https://github.com/dumbgesh/kya-ray",
      },
      {
        name: "Git",
        category: "Backend & Tools",
        dailyDriver: true,
        proof: "Daily version control across every experiment, pipeline, and release.",
        linkLabel: "View GitHub Profile",
        href: "https://github.com/dumbgesh",
      },
      {
        name: "GitHub",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Hosts 23 public repos, automated releases for Kya-Ray, and Career Essentials certified.",
        linkLabel: "Visit @dumbgesh",
        href: "https://github.com/dumbgesh",
      },
      {
        name: "Multithreading",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Implemented non-blocking hotkey capture and API streaming in Kya-Ray.",
        linkLabel: "View Kya-Ray on GitHub",
        href: "https://github.com/dumbgesh/kya-ray",
      },
      {
        name: "PyInstaller",
        category: "Backend & Tools",
        dailyDriver: false,
        proof: "Packaged Kya-Ray into a standalone Windows release with SHA-256 updater verification.",
        linkLabel: "View Kya-Ray Releases",
        href: "https://github.com/dumbgesh/kya-ray/releases",
      },

      // Research & Strategy
      {
        name: "Power BI",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Built an interactive dashboard visualizing asthma exacerbation predictions and risk factors.",
        linkLabel: "View Asthma Prediction",
        href: "https://github.com/dumbgesh/asthma-attack-prediction",
      },
      {
        name: "Microsoft Excel",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Maintained structured prospect and outreach datasets at Vivek Parekh Productions.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },
      {
        name: "Data Visualization",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Visualized 30-day H&M sales forecasts and Power BI clinical risk breakdowns.",
        linkLabel: "See Experiments",
        href: "#experiments",
      },
      {
        name: "Market & Brand Research",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Evaluated prospective brands weekly during my Brand Research Internship in Mumbai.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },
      {
        name: "Brand Segmentation",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Classified 2–3 prospective brands weekly by market positioning and target-audience fit.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },
      {
        name: "Competitive Analysis",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Analyzed rival campaigns and partnerships to back outreach strategies.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },
      {
        name: "Campaign Planning",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Developed structured outreach strategies and campaign plans for prioritized brands.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },
      {
        name: "CRM",
        category: "Research & Strategy",
        dailyDriver: false,
        proof: "Tracked pipeline readiness and campaign execution at Vivek Parekh Productions.",
        linkLabel: "See Experience in Timeline",
        href: "#timeline",
      },
    ],
  },

  beyond: {
    sticker: "OFF THE TERMINAL",
    intro:
      "When I'm not wrestling with APIs or credit risk models, you'll find me collecting badges, writing things down, or posting questionable thoughts online.",
    footerNote: "// warning: clicking these may lower productivity",
    cards: [
      {
        id: "google-dev",
        tag: "BADGES & LABS",
        title: "Google Developer Profile",
        copy: "Verified learning badges, cloud & ML labs, and developer milestones—proof that I actually finish the tutorials I open.",
        cta: "Inspect badges",
        url: "https://me.developers.google.com/u/101292003916042960391",
        visual: "stickers",
        stickers: ["Cloud & NVIDIA ML", "Spam Classifier", "Builders Hub"],
      },
      {
        id: "substack",
        tag: "LONG-FORM",
        title: "Substack",
        copy: "Essays, notes, and occasional deep dives on data, tech, and whatever rabbit hole won that week.",
        cta: "Read the notes",
        url: "https://substack.com/@dumbgesh",
        visual: "draft",
        draftLine: "draft_04: why clean baselines beat hype",
      },
      {
        id: "instagram",
        tag: "@DUMBGESH",
        title: "Instagram",
        copy: "Stories, creative experiments, treks, and the less-serious side of things. Slightly chaotic, mostly harmless.",
        cta: "See the feed",
        url: "https://www.instagram.com/dumbgesh/",
        visual: "polaroids",
        polaroids: [
          { src: "./images/ig-1.jpg", alt: "Laptop with GitHub and coffee" },
          { src: "./images/ig-2.jpg", alt: "Sitting near a forest waterfall" },
          { src: "./images/ig-3.jpg", alt: "Presenting in a classroom" },
        ],
      },
    ],
  },

  easterEgg: {
    whoami:
      "Durgesh Mishra (@dumbgesh) — B.Sc. Data Science student in Mumbai. Too curious to specialize; building AI/ML tools and breaking things on purpose to learn faster.",
    builderNotes: [
      "Clean data foundations beat fancy models with leaky splits every single time.",
      "Every side project starts as 'let me just test this in 20 minutes' and ends at 2:30 AM.",
      "Ctrl + Alt + Space in kya-ray exists because alt-tabbing broke my reading flow one too many times.",
      "Good software should feel fast, honest, and slightly human.",
    ],
  },

  inbox: {
    responseBadge: "RESPONSE TIME: FASTER THAN MY MODEL TRAINING",
    location: "Mumbai, IN",
    headline: "Let's build something slightly unreasonable.",
    subcopy:
      "Open to AI/ML engineering roles, internships, research collabs, or arguing about why your dataset has 40% nulls.",
    copiedText: "Copied! No spam, I promise.",
    subjects: [
      { emoji: "💼", label: "Let's talk AI/ML roles", subject: "Let's talk AI/ML roles" },
      { emoji: "🤝", label: "Collab on an experiment", subject: "Collab on an experiment" },
      { emoji: "☕", label: "Just saying hi", subject: "Just saying hi" },
    ],
  },

  footer: {
    copyright: "© 2026 Durgesh Mishra",
    signoff: "built with caffeine, questionable commits & minimal yellow",
  },
};
