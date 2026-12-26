export const projects = [
  {
    slug: "aliquot",
    name: "Aliquot",
    summary:
      "A multi-tenant laboratory information system for Chemical Pathology, Haematology and Medical Microbiology, from patient registration at the front desk to a verified result the patient opens on their phone. Designed and built by a medical laboratory scientist.",
    highlights: [
      {
        title: "Results are never overwritten",
        text: "An amendment adds a new version with a reason. Units, reference ranges and prices are copied at the moment of use, and the audit log is append-only.",
      },
      {
        title: "One lab cannot see another",
        text: "Postgres row-level security is forced on every lab-owned table, and a test calls every endpoint that takes an id as another lab and another section.",
      },
      {
        title: "Slow work stays out of requests",
        text: "PDF reports, critical-alert escalation and lab statements go through a transactional outbox to idempotent Celery workers.",
      },
      {
        title: "Measured, not assumed",
        text: "Every screen's queries run under 50 ms on 1,000,000 samples. A 30-minute k6 test with 200 staff held p95 at 132 ms.",
      },
    ],
    demo: "https://aliquot-labs.vercel.app",
    github: "https://github.com/UzomaN-Hub/Aliquot",
    caseStudy: "https://github.com/UzomaN-Hub/Aliquot/blob/main/docs/case-study.md",
    stack: ["TypeScript", "Python", "SQL", "Next.js", "FastAPI", "PostgreSQL", "Celery", "Redis", "SQLAlchemy", "Alembic", "Playwright", "Docker"],
    hosting: "Vercel (frontend), Render (API), on free tiers with fictional data",
  },
  {
    slug: "siteorbit",
    name: "SiteOrbit",
    summary:
      "A multi-tenant website builder. Teams create, manage and publish sites inside isolated workspaces, and what each person can do depends on their role in the workspace.",
    demo: "https://site-orbit-beta.vercel.app",
    github: "https://github.com/UzomaN-Hub/SiteOrbit",
    stack: ["Next.js", "TypeScript", "Zustand", "TanStack Query", "FastAPI", "PostgreSQL", "JWT", "Google OAuth2"],
    hosting: "Vercel (frontend), Render (API)",
  },
];

export const companies = [
  {
    name: "Tavnit Technologies",
    role: "Founder",
    since: "2026",
    description: "A software company that builds reliable systems and websites for clients.",
  },
  {
    name: "StackWise Solutions",
    role: "Co-Founder",
    since: "2026",
    description: "A software studio that designs and builds custom web applications for clients.",
  },
];

export const seo = {
  title: "Uzoma Nwaiwu | Full-Stack Software Engineer, Tavnit Technologies",
  description:
    "Full-Stack Software Engineer who built Aliquot, a multi-tenant laboratory information system, with Next.js, FastAPI and PostgreSQL. Founder of Tavnit Technologies.",
  jobTitle: "Full-Stack Software Engineer",
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "REST API design",
    "Authentication and authorization",
    "Multi-tenant SaaS",
    "Laboratory information systems",
    "Row-level security",
    "Celery background jobs",
    "Automated testing with Pytest, Vitest and Playwright",
    "Docker",
    "CI/CD",
    "OpenAI API",
    "Workflow automation",
  ],
  lastModified: "2026-12-26",
};
