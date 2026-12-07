"use client";

/* eslint-disable @next/next/no-img-element */

import { ABOUT_ME_DATA } from "@/data/aboutMe";

const SKILL_ROWS: { label: string; items: string[] }[] = [
  {
    label: "AI & ML",
    items: ["Python", "Scikit-learn", "Prophet", "Groq API", "LLM Workflows"],
  },
  {
    label: "Backend & APIs",
    items: ["FastAPI", "SQLAlchemy", "SQLite", "REST APIs", "JWT / Argon2"],
  },
  {
    label: "Data & Analytics",
    items: ["Pandas", "DuckDB", "EDA", "Time-Series", "Power BI"],
  },
  {
    label: "Interfaces & Tools",
    items: ["TypeScript", "Next.js", "Streamlit", "Git", "Jupyter"],
  },
];

const WORK_AREAS: { area: string; detail: string }[] = [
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

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@dumbgesh",
    href: "https://github.com/dumbgesh",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 text-slate-700 shrink-0"
        aria-hidden="true"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "@dumbgesh",
    href: "https://www.linkedin.com/in/dumbgesh/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 text-sky-700 shrink-0"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    handle: "@dumbgesh",
    href: "https://www.instagram.com/dumbgesh/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-rose-600 shrink-0"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"
        aria-hidden="true"
      />
      <h2 className="font-mono text-xs font-bold tracking-[0.12em] text-slate-900 uppercase shrink-0">
        {title}
      </h2>
      <div className="flex-1 border-b border-slate-200" />
    </div>
  );
}

export default function AboutMeWindow() {
  const data = ABOUT_ME_DATA;

  return (
    <article
      aria-label="about-me.txt document"
      className="flex-1 min-h-0 bg-[#FFFDF8] text-slate-800 overflow-y-auto os-scroll"
    >
      <div className="w-full px-6 sm:px-10 py-7 sm:py-8 space-y-8">
        {/* Balanced Two-Column Header & Introduction */}
        <section className="pb-6 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-[1fr_196px] gap-6 sm:gap-8 items-center">
          <div className="space-y-5">
            <header className="space-y-1">
              <h1 className="font-sans font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
                {data.name}
              </h1>
              <p className="text-sm text-slate-600">{data.role}</p>
            </header>

            <div className="space-y-3.5">
              <SectionHeading title="Introduction" />
              <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-[1.72]">
                {data.introduction.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="order-first sm:order-last mx-auto sm:mx-0 w-40 h-40 sm:w-[196px] sm:h-[196px] rounded-2xl bg-os-yellow/45 border border-amber-200/80 p-3 flex items-center justify-center shrink-0">
            <img
              src="/assets/avatar/head.png"
              alt="Durgesh Mishra"
              className="w-full h-full object-contain"
              draggable={false}
            />
          </div>
        </section>

        {/* My Journey */}
        <section className="space-y-3.5">
          <SectionHeading title="My Journey" />
          <div className="space-y-4">
            {data.journey.map((item) => (
              <div
                key={item.id}
                className="pl-4 border-l-2 border-amber-300 space-y-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm sm:text-[15px] text-slate-900">
                    {item.title} —{" "}
                    <span className="font-normal text-slate-600">
                      {item.organization}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-amber-800 bg-os-yellow/70 px-2 py-0.5 rounded">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.72]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What I Work On */}
        <section className="space-y-3.5">
          <SectionHeading title="What I Work On" />
          <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-[1.72]">
            {WORK_AREAS.map((item) => (
              <li key={item.area} className="flex items-start gap-2.5">
                <span className="text-amber-600 font-bold select-none" aria-hidden="true">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-slate-900">
                    {item.area}:
                  </strong>{" "}
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills & Technologies */}
        <section className="space-y-3.5">
          <SectionHeading title="Skills & Technologies" />
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm leading-[1.7]">
            {SKILL_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 py-2.5 border-b border-slate-200/70"
              >
                <dt className="font-mono font-semibold text-slate-600 shrink-0">
                  {row.label}:
                </dt>
                <dd className="text-slate-800">{row.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Experience */}
        <section className="space-y-3.5">
          <SectionHeading title="Experience" />
          <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.72]">
            Currently focused on my B.Sc. in Data Science at SDBI while
            designing, building, and shipping independent AI/ML, backend, and
            data engineering projects end-to-end.
          </p>
        </section>

        {/* Currently Exploring */}
        <section className="space-y-3.5">
          <SectionHeading title="Currently Exploring" />
          <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-[1.72]">
            {data.currentlyExploring.map((topic) => (
              <li key={topic} className="flex items-start gap-2.5">
                <span className="text-amber-600 font-bold select-none" aria-hidden="true">
                  ·
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Find Me Elsewhere */}
        <section className="pt-5 border-t border-slate-200 space-y-3.5">
          <h2 className="font-mono text-xs font-bold tracking-[0.12em] text-slate-900 uppercase">
            FIND ME ELSEWHERE
          </h2>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-os-yellow/40 hover:border-amber-300 transition-colors text-xs sm:text-sm text-slate-800"
              >
                {link.icon}
                <span className="font-semibold text-slate-900">{link.name}</span>
                <span className="font-mono text-xs text-slate-500">
                  {link.handle}
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
