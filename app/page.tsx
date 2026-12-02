import Image from "next/image";
import { Btn } from "@/components/Btn";
import { ContactForm } from "@/components/ContactForm";
import { Motion } from "@/components/Motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { education, experience, nav, profile, stack } from "@/lib/site";

function SecHead({ n, name, title, lede }: { n: string; name: string; title: string; lede?: string }) {
  return (
    <div className="sec-head">
      <div>
        <div className="rule" />
        <div className="label"><b>{n}</b> / {name}</div>
      </div>
      <div data-reveal>
        <h2 className="h2">{title}</h2>
        {lede ? <p className="lede" style={{ marginTop: 20 }}>{lede}</p> : null}
      </div>
    </div>
  );
}

const roles = [
  ["Owner", "Everything: delete the workspace, manage roles, all create, edit and delete."],
  ["Admin", "Manage members, create and delete sites, change themes."],
  ["Editor", "Build pages, save and publish, update content."],
  ["Viewer", "Read-only builder. The toolbar says so and the editing panels are disabled."],
];

const broke = [
  ["Signed-in users bounced to sign-in", "The cookie sync read localStorage while the session lived in sessionStorage, so the auth cookie was cleared on every page load. It now reads the store that holds the session."],
  ["An open redirect after sign-in", "The redirect parameter was used unchecked. Only same-origin paths pass through safeRedirect() now."],
  ["Production auth across two hosts", "OAuth redirect and cookie mismatches between the frontend and the API, then CORS and build-time environment variables."],
  ["SQLite to PostgreSQL", "The first version ran on SQLite. Production runs on PostgreSQL, with Alembic migrations."],
  ["Edits leaking between sites", "The builder kept the previous page's unsaved blocks after navigation, and publishing skipped unsaved edits. The store resets on unmount and publish saves first."],
];

const decisions = [
  ["Removed framer-motion", "Motion is CSS keyframes and one IntersectionObserver. Content is visible without JavaScript and everything stops under reduced motion."],
  ["Design tokens wipe Tailwind defaults", "bg-slate-900 and rounded-2xl no longer exist, so generic styling cannot creep back in. A lint script catches arbitrary values."],
  ["Honest pages over placeholder pages", "Forgot password says email reset is not available yet instead of faking a sent link. Fake testimonials, a made-up customer count and dead footer links were deleted."],
];

export default function Home() {
  return (
    <>
      <Motion />
      <header className="header">
        <div className="wrap">
          <a href="#top" className="brand">Uzoma Nwaiwu</a>
          <nav className="nav" aria-label="Primary">
            {nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <div className="head-right">
            <ThemeToggle />
            <Btn href="#contact" small>Start a conversation</Btn>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="label" data-hero style={{ marginBottom: 28 }}>Software engineer, full-stack</p>
              <h1 className="display">
                <span className="line-mask"><span>Products that</span></span>
                <span className="line-mask"><span>keep working</span></span>
                <span className="line-mask"><span>after launch<span className="dot">.</span></span></span>
              </h1>
              <p className="lede" data-hero>
                I design and build web applications with Next.js, FastAPI and PostgreSQL. I have taken a multi-tenant SaaS
                to production, co-founded StackWise Solutions, and taught more than 20 developers JavaScript.
              </p>
              <div className="actions" data-hero>
                <Btn href="#contact">Start a conversation</Btn>
                <a className="tlink" href="/Uzoma-Nwaiwu-Resume.pdf" download>Download résumé</a>
              </div>
              <dl className="kv" data-hero>
                <div><dt>Based</dt><dd>{profile.location}</dd></div>
                <div><dt>Working with</dt><dd>Next.js, FastAPI, PostgreSQL</dd></div>
                <div><dt>Company</dt><dd>StackWise Solutions</dd></div>
              </dl>
            </div>
            <div>
              <div className="portrait">
                <Image src="/uzoma.jpg" alt="Portrait of Uzoma Nwaiwu" width={1200} height={1500} priority sizes="(max-width: 960px) 100vw, 480px" />
              </div>
              <div className="caption label" data-hero>
                <span>Uzoma Nwaiwu</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <SecHead n="01" name="Work" title="One project, taken all the way to production." />
            <div className="work-top">
              <div data-reveal>
                <h3 className="h3" style={{ fontSize: 44, letterSpacing: "-0.03em" }}>SiteOrbit</h3>
                <p className="lede" style={{ marginTop: 16 }}>
                  A multi-tenant website builder. Teams create, manage and publish sites inside isolated workspaces, and
                  what each person can do depends on their role in the workspace.
                </p>
                <div className="actions" style={{ marginTop: 32 }}>
                  <Btn href="https://site-orbit-beta.vercel.app" small>Open the live demo</Btn>
                  <a className="tlink" href="https://github.com/UzomaN-Hub/SiteOrbit">Source on GitHub</a>
                </div>
              </div>
              <dl className="facts" data-reveal>
                <div><dt>What I built</dt><dd>The Next.js frontend and the FastAPI backend</dd></div>
                <div><dt>Frontend</dt><dd>Next.js, TypeScript, Zustand, TanStack Query</dd></div>
                <div><dt>Backend</dt><dd>FastAPI, PostgreSQL, JWT access and refresh tokens, Google OAuth2</dd></div>
                <div><dt>Hosting</dt><dd>Vercel for the frontend, Railway for the API</dd></div>
                <div><dt>Tested with</dt><dd>Playwright end to end and axe accessibility, desktop and mobile, both themes</dd></div>
              </dl>
            </div>

            <div className="shot-panel" data-reveal>
              <div className="bar mono"><span>The builder</span><span>Editor role, light and dark</span></div>
              <div className="shot" data-parallax>
                <Image className="for-dark" src="/work/siteorbit-builder-dark.png" alt="SiteOrbit page builder with the section list, canvas and properties panel" width={1440} height={900} sizes="(max-width: 1240px) 100vw, 1200px" />
                <Image className="for-light" src="/work/siteorbit-builder-light.png" alt="SiteOrbit page builder in light mode" width={1440} height={900} sizes="(max-width: 1240px) 100vw, 1200px" />
              </div>
              <div className="shot-row">
                <div>
                  <div className="shot">
                    <Image className="for-dark" src="/work/siteorbit-sites-dark.png" alt="SiteOrbit sites list with live and draft status" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                    <Image className="for-light" src="/work/siteorbit-sites-light.png" alt="SiteOrbit sites list in light mode" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                  </div>
                  <p className="shot-cap">Sites. Status is a dot and a word.</p>
                </div>
                <div>
                  <div className="shot">
                    <Image className="for-dark" src="/work/siteorbit-team-dark.png" alt="SiteOrbit team page with member roles" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                    <Image className="for-light" src="/work/siteorbit-team-light.png" alt="SiteOrbit team page in light mode" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                  </div>
                  <p className="shot-cap">Team. Four roles, four different products.</p>
                </div>
              </div>
            </div>

            <div className="cols-2">
              <div data-reveal>
                <h3 className="h3 sub">Four roles, enforced twice</h3>
                <table className="tbl">
                  <thead><tr><th>Role</th><th>Can do</th></tr></thead>
                  <tbody>{roles.map(([r, d]) => <tr key={r}><td>{r}</td><td>{d}</td></tr>)}</tbody>
                </table>
                <p className="lede" style={{ fontSize: 16, marginTop: 20 }}>
                  Permissions are checked in the backend service layer and reflected in the interface. Nothing fails silently.
                </p>
              </div>
              <div data-reveal>
                <h3 className="h3 sub">What broke, and what changed</h3>
                <ol className="fixes">
                  {broke.map(([t, d], i) => (
                    <li key={t}><span className="n">0{i + 1}</span><div><strong>{t}</strong><span className="d">{d}</span></div></li>
                  ))}
                </ol>
              </div>
            </div>

            <div style={{ marginTop: 96 }} data-reveal>
              <h3 className="h3 sub">Decisions I would defend</h3>
              <ol className="fixes">
                {decisions.map(([t, d], i) => (
                  <li key={t}><span className="n">0{i + 1}</span><div><strong>{t}</strong><span className="d">{d}</span></div></li>
                ))}
              </ol>
              <p className="label" style={{ marginTop: 28 }}>More projects are being added.</p>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="wrap">
            <SecHead n="02" name="Experience" title="Shipping for startups, then for my own studio." />
            <div className="rows">
              {experience.map((e) => (
                <div className="row" key={e.role + e.when} data-reveal>
                  <div className="when">{e.when}</div>
                  <div>
                    <h3 className="h3">{e.role}</h3>
                    <p className="at">{e.org}</p>
                    <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="wrap">
            <SecHead n="03" name="Education" title="From the laboratory bench to production code." />
            <div className="rows">
              {education.map((e) => (
                <div className="row" key={e.title} data-reveal>
                  <div className="when">{e.when}</div>
                  <div>
                    <h3 className="h3">{e.title}</h3>
                    <p className="at">{e.org}</p>
                    {e.note ? <p className="note">{e.note}</p> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="section">
          <div className="wrap">
            <SecHead n="04" name="Stack" title="What I reach for, and use in production." />
            <div className="stack-grid">
              {stack.map((s) => (
                <div className="stack-cell" key={s.group} data-reveal>
                  <h3>{s.group}</h3>
                  <p>{s.items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap">
            <div className="contact-box" data-reveal>
              <div>
                <p className="label" style={{ color: "var(--panel-dim)", marginBottom: 20 }}>05 / Contact</p>
                <h2 className="h2">Tell me what you are building.</h2>
                <p className="lede">I reply to every message. Include a rough timeline and I will tell you plainly whether I am the right person for it.</p>
                <dl className="facts">
                  <div><dt>Email</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
                  <div><dt>WhatsApp</dt><dd><a href={profile.whatsapp}>{profile.phone}</a></dd></div>
                  <div><dt>LinkedIn</dt><dd><a href={profile.linkedin}>uzoma-nwaiwu</a></dd></div>
                  <div><dt>GitHub</dt><dd><a href={profile.github}>UzomaN-Hub</a></dd></div>
                </dl>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>{profile.name}. Software engineer. {new Date().getFullYear()}.</span>
          <span>Co-founder, StackWise Solutions</span>
        </div>
      </footer>
    </>
  );
}
