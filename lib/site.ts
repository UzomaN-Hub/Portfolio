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
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    when: "2026 to present",
    role: "Founder",
    org: "Tavnit Technologies, Nigeria",
    points: [
      "Founded a software company that builds reliable systems and websites for clients.",
    ],
  },
  {
    when: "2026 to present",
    role: "Co-Founder and Full-Stack Developer",
    org: "StackWise Solutions, Nigeria",
    points: [
      "Co-founded a software studio that designs and builds custom web applications for clients.",
      "Own the delivery cycle end to end: requirements scoping, pricing and contracts, system architecture, development and deployment.",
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
    note: "Where the move from the laboratory to software began: JavaScript, React, Next.js, Python, Django and Git.",
  },
  {
    when: "Sep 2015 to Sep 2020",
    title: "Bachelor of Medical Laboratory Science",
    org: "Imo State University",
    note: "Hematology, microbiology, immunology, histopathology and clinical chemistry. Five years of work where a wrong result has a cost.",
  },
];

export const stack = [
  { group: "Frontend", items: "React, Next.js, Tailwind CSS, Zustand, shadcn/ui, TanStack Query, Framer Motion, GSAP" },
  { group: "Backend", items: "FastAPI, REST APIs, SQLAlchemy, Alembic, JWT and OAuth2, role-based access control, webhooks, Celery, Pytest" },
  { group: "Languages", items: "TypeScript, JavaScript, Python" },
  { group: "Data", items: "PostgreSQL, Supabase, Redis, MongoDB" },
  { group: "Delivery", items: "Docker, GitHub Actions, Git, Vercel, Railway, Render" },
  { group: "AI and automation", items: "OpenAI API, LLM integration, WhatsApp Cloud API, n8n, workflow automation" },
];
