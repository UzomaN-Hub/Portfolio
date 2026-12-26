export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uzoma-nwaiwu.vercel.app";

export const profile = {
  name: "Uzoma Nwaiwu",
  email: "uzomanwaiwu@gmail.com",
  phone: "+234 813 760 2438",
  whatsapp: "https://wa.me/2348137602438",
  linkedin: "https://www.linkedin.com/in/uzoma-nwaiwu",
  github: "https://github.com/UzomaN-Hub",
  location: "Nigeria",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    when: "2026 to present",
    role: "Founder",
    org: "Tavnit Technologies, Nigeria",
    points: [
      "Founded a software company that designs and builds web systems for clients, from a first idea to a product running in production.",
      "Design the architecture before any code is written: the data model, user roles and permissions, API boundaries and how each part is deployed.",
      "Build engineered products, not quick sites: typed code, automated tests, containerised services and CI/CD deployments, so every release is repeatable and safe to ship.",
      "Plan for the day after launch, with clear error handling and written decision records, so the product keeps working and the next developer can understand why it was built that way.",
      "Offer web development, web maintenance and debugging for businesses and individuals who need a web solution or want an idea brought to life.",
    ],
  },
  {
    when: "2026 to present",
    role: "Co-Founder and Full-Stack Developer",
    org: "StackWise Solutions, Nigeria",
    points: [
      "Co-founded a software studio that designs and builds custom web applications for clients.",
      "Own the delivery cycle end to end: requirements scoping, pricing and contracts, system architecture, development and deployment.",
      "Turn a rough client brief into a scoped, priced plan with clear deliverables before development begins, so expectations and delivery match.",
    ],
  },
  {
    when: "Sep 2025 to Apr 2026",
    role: "Software Engineer and JavaScript Instructor",
    org: "Jenga Tech, Nigeria",
    points: [
      "Built and shipped Full-Stack features for startup products with Next.js, TypeScript, FastAPI and PostgreSQL (SQLAlchemy, Alembic), from planning to production.",
      "Designed secure REST APIs with JWT and OAuth2 authentication and role-based access control.",
      "Containerised services with Docker, wrote Pytest suites, and shipped through CI/CD auto-deploys to Vercel, Railway and Render.",
      "Integrated the OpenAI API, the WhatsApp Cloud API and n8n workflows into products.",
      "Trained more than 20 aspiring developers worldwide in JavaScript and wrote the beginner teaching materials.",
    ],
  },
  {
    when: "Jan 2025 to Aug 2025",
    role: "Full-Stack Developer",
    org: "Jenga Tech, Nigeria",
    points: [
      "Built responsive interfaces with Next.js and Tailwind CSS for live client projects.",
      "Supported FastAPI backend work and connected frontend features to REST APIs.",
      "Worked in a shared Git and GitHub workflow with small, reviewable changes.",
    ],
  },
];

export const education = [
  {
    when: "Nov 2026",
    title: "Introduction to Agents: AI Agent Evaluation",
    org: "Mercor, certification",
    note: "",
  },
  {
    when: "Jan 2024 to Dec 2024",
    title: "Certificate in Software Engineering",
    org: "Jenga Tech Institute",
    note: "Where software joined my laboratory background: JavaScript, React, Next.js, Python, Django and Git.",
  },
  {
    when: "Sep 2015 to Sep 2020",
    title: "Bachelor of Medical Laboratory Science",
    org: "Imo State University",
    note: "Hematology, microbiology, immunology, histopathology and clinical chemistry. Five years of study where a wrong result has a cost.",
  },
];

export const stack = [
  { group: "Frontend", items: "React, Next.js, Tailwind CSS, Zustand, shadcn/ui, TanStack Query, Framer Motion, GSAP, React Hook Form, Zod" },
  { group: "Backend", items: "FastAPI, REST APIs, SQLAlchemy, Alembic, JWT and OAuth2, role-based access control, webhooks, Celery, Pytest, Pydantic, Argon2, two-step sign-in (TOTP), WeasyPrint" },
  { group: "Languages", items: "TypeScript, JavaScript, Python" },
  { group: "Data", items: "PostgreSQL, Supabase, Redis, MongoDB, row-level security, S3-compatible storage" },
  { group: "Delivery", items: "Docker, GitHub Actions, Git, Vercel, Railway, Render, Docker Compose, uv, pnpm" },
  { group: "AI and automation", items: "OpenAI API, LLM integration, WhatsApp Cloud API, n8n, workflow automation" },
  { group: "Testing", items: "Pytest, Vitest, Testing Library, Playwright, k6 load testing, performance budgets" },
  { group: "Code quality", items: "Ruff, mypy (strict), import-linter, ESLint, Prettier" },
  { group: "Security and monitoring", items: "CodeQL, Semgrep, gitleaks, pip-audit, Sentry" },
];

export const about = [
  "Most web problems start in the planning, not in the code. A system that was never thought through gets expensive to change, hard to debug and impossible to hand to someone else. So the work starts with structure: who uses it, what each person is allowed to do, where the data lives, and what happens when something breaks. The interface comes after.",
  "Teaching more than 20 developers made two things clear. Web development is proved by what ships, not by what is claimed. And people learn at different speeds, so a good system, like a good lesson, has to stay clear at any pace. Evaluating AI agents, which I am certified in through Mercor, builds the same habit: define what correct looks like before judging the output.",
];
