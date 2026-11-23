# Portfolio Content Specification

**Purpose:** Source of truth for public-facing portfolio content.

**Positioning:** An engineering portfolio with a personal twist.

**Writing style:** Concise, technically credible, natural, confident, and human. Avoid corporate filler, exaggerated claims, and generic motivational language.

---

# 1. HOME

## Primary identity

**Name:** Durgesh Mishra

**Role:** Data Science Student | Aspiring AI/ML Engineer

## Hero copy

Building systems, exploring intelligence, and figuring things out along the way.

I'm a Data Science student interested in AI/ML engineering, backend systems, and building useful software. I enjoy understanding how things work, experimenting with ideas, and turning them into working systems.

## Supporting details

- Currently exploring AI/ML engineering.
- Interested in intelligent systems, backend development, and data-driven applications.
- Building projects that combine software engineering, machine learning, and practical problem-solving.

## Current focus

Use a small, editable Currently Building indicator.

The current focus should be maintained separately so it can be updated without changing the homepage layout.

**[NEEDS INPUT: Confirm what should be displayed as the current building status.]**

## Featured project

Kya-Ray

A Windows-first desktop assistant that brings contextual AI assistance into the applications you're already using.

GitHub: https://github.com/dumbgesh/kya-ray

Use the real application screenshot if available.

---

# 2. PROJECTS

Featured projects should receive detailed engineering presentations.

## Project 01 — Kya-Ray

**Category:** Desktop AI Application

**Description:**

A Windows-first desktop assistant that lets users select text in any application and get contextual AI explanations without interrupting their workflow.

**Technical implementation:**
- Python
- PySide6
- Qt Signals and Slots
- Global keyboard shortcuts
- Clipboard integration
- Background processing and multithreading
- Groq API
- Ollama experimentation
- Secure credential storage
- Application lifecycle management
- Automated updates and integrity verification
- PyInstaller packaging

**Engineering details worth highlighting:**
- Thread-safe communication between background workers and the GUI.
- Event-driven application architecture.
- Context capture through keyboard shortcuts and clipboard interaction.
- Streaming AI responses.
- Application update and recovery workflow.

**GitHub:** https://github.com/dumbgesh/kya-ray

**Status:** Active development.

Do not claim production adoption or user metrics without evidence.

## Project 02 — ERR

**Category:** Air Quality Intelligence / Data Engineering

**Description:**

An ongoing project focused on building an air quality intelligence system for India using historical monitoring data and forecasting.

**Context:**
- Working with the India Air Quality Database from XKDR.
- Dataset covers 558 monitoring stations and 15 parameters.
- Historical coverage available through March 2026.
- Investigating ingestion, data quality, and forecasting workflows.

**Technical direction:**
- Python
- FastAPI
- Data ingestion
- Data quality analysis
- Time-series forecasting
- Historical air quality analysis

**GitHub:** https://github.com/dumbgesh/err-india

**Status:** Research and development.

The live monitoring and next-three-day forecasting platform is a project goal. Do not describe it as completed unless implementation supports that claim.

## Project 03 — Mudita

**Category:** Multi-Agent AI System

**Description:**

A prototype for an AI-assisted lead management and appointment workflow, built around specialised agents and deterministic business rules.

**Technical implementation:**
- Python
- FastAPI
- Streamlit
- SQLAlchemy
- SQLite
- Pydantic
- Pytest
- Multi-agent orchestration

**Engineering details:**
- Intake, Planning, and Review agents.
- Bounded review loops.
- Human takeover.
- Lead qualification.
- Calendar booking logic.
- Idempotency and collision handling.
- Audit logs and context management.
- Prompt-injection defence.

External communication and calendar integrations must be described as configurable adapters, not live integrations unless verified.

**Status:** Working prototype.

## Additional projects

Present these in a compact secondary project list. Use verified descriptions only.

### Credit Scoring Engine
Rule-based credit scoring API with explainable score, risk band, and decision drivers.

GitHub: https://github.com/dumbgesh/Credit-Scoring-Engine

### AI NBFC Chatbot
A contextual AI chatbot for NBFC-related queries, built using Streamlit and Groq API.

GitHub: https://github.com/dumbgesh/ai-nbfc-chatbot

### Asthma Attack Prediction
Categorical Naive Bayes classification project using pediatric clinical data. Includes data preprocessing, evaluation, and Power BI visualisation.

GitHub: https://github.com/dumbgesh/asthma-attack-prediction

Clearly identify this as an academic ML project, not a clinically validated prediction system.

### Student Pass Predictor
Logistic Regression classification project with a FastAPI prediction service.

Reported test accuracy: 80.99%.

GitHub: https://github.com/dumbgesh/student-pass-predictor

### QuantFusion Research
Research project investigating how missing and noisy financial data affects credit risk modelling and Probability of Default.

### FastAPI Leave Management
REST API with authentication, protected user access, and leave-request management.

GitHub: https://github.com/dumbgesh/fastapi-leave-management

---

# 3. EXPERIENCE & RECOGNITION

## Education

**B.Sc. in Data Science**

Currently pursuing.

Coursework and learning areas:
- SQL
- Power BI
- Machine Learning
- Big Data
- Time Series Forecasting
- Core Data Science applications

**[NEEDS INPUT: Institution name, exact course title, and study dates.]**

## Experience

**Brand Research Intern**

Production agency.

Responsibilities:

- Conducted structured brand research and competitive analysis for upcoming ad-film and partnership projects, examining positioning, campaigns, products, and target audiences.
- Managed an AI-powered lead generation and management pipeline that classified leads, handled initial communication, and shortlisted high-potential prospects for the marketing team.
- Created concise brand research reports to help content and creative teams understand brand identity, communication style, audiences, and campaign context.
- Used research insights to identify campaign opportunities and support creative ideation, tailored pitches, and brand collaborations.

**[NEEDS INPUT: Exact agency name and internship dates.]**

Do not invent AI tools, APIs, or implementation details for the lead pipeline.

## Recognition

**Third Place — NMIMS QuantFusion**

Research topic:

Impact of Missing and Noisy Financial Data on Credit Risk Models and Probability of Default.

**Project summary:**

Studied how missing and noisy financial data affects credit risk models and Probability of Default (PD). Built a baseline Logistic Regression model, introduced different patterns and levels of missing and noisy data, and analysed the point at which model reliability began to deteriorate.

**My contribution:**

Focused on the finance side of the research, including credit risk concepts, Probability of Default, and the implications of unreliable financial data for lending decisions.

Keep the recognition prominent without turning the description into an academic abstract.

---

# 4. SKILLS & STACK

Preserve the five existing clusters and their approved skill lists.

Do not invent proficiency percentages or claim expertise based on having used a technology in one project.

Use the existing progressive exploration interface.

---

# 5. CONTACT

Keep the contact section concise.

Suggested heading:

**Have something interesting to build?**

Supporting copy:

Open to internships, engineering opportunities, and interesting collaborations.

Include verified links for:
- GitHub: https://github.com/dumbgesh
- LinkedIn: [NEEDS INPUT]
- Email: [NEEDS INPUT]

---

# 6. /REAL — PRIVATE PERSONAL SPACE

This is separate from the professional portfolio.

Purpose:
A personal space for writing, creative work, and things that don't belong on a professional engineering portfolio.

Potential content:
- Poetry
- Personal essays
- Reflections
- Photography
- Personal logs
- Notes and experiments

Do not make this content part of the public portfolio's SEO or navigation.

Keep its identity independent.

---

# 7. CONTENT RULES

1. Never invent project metrics, users, adoption, or business outcomes.
2. Distinguish completed implementation from ongoing work and future plans.
3. Keep technical descriptions understandable without removing important engineering detail.
4. Use first person where it makes the writing more natural.
5. Avoid phrases such as "passionate about technology", "results-driven professional", and "leveraging cutting-edge solutions".
6. Do not turn every project into a long case study. Give depth to the strongest projects.
7. Keep the overall writing concise, specific, and credible.
8. Anything marked [NEEDS INPUT] must remain unpublished or be presented as incomplete until confirmed.