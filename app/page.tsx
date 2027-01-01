import Image from "next/image";
import { Btn } from "@/components/Btn";
import { ContactForm } from "@/components/ContactForm";
import { LiveClock } from "@/components/LiveClock";
import { Marquee } from "@/components/Marquee";
import { Motion } from "@/components/Motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { projects } from "@/lib/data";
import { about, education, experience, nav, profile, stack } from "@/lib/site";

const aliquot = projects[0];

function SecHead({ n, name, title, lede }: { n: string; name: string; title: string; lede?: string }) {
  return (
    <div className="sec-head">
      <div>
        <div className="rule" />
        <div className="label caret"><b>{n}</b> / {name}</div>
      </div>
      <div data-reveal>
        <h2 className="h2">{title}</h2>
        {lede ? <p className="lede" style={{ marginTop: 20 }}>{lede}</p> : null}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Motion />
      <div className="progress" aria-hidden="true" />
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
              <div className="now label" data-hero>
                <span>Software Engineer, Full-Stack</span>
                <span className="win" aria-hidden="true">
                  <span className="reel">
                    <span>Founder, Tavnit Technologies</span>
                    <span>Next.js, FastAPI, PostgreSQL</span>
                    <span>Mercor AI agent evaluation</span>
                    <span>Founder, Tavnit Technologies</span>
                  </span>
                </span>
              </div>
              <h1 className="display">
                <span className="line-mask"><span>Products that</span></span>
                <span className="line-mask"><span>keep working</span></span>
                <span className="line-mask"><span>after launch<span className="dot">.</span></span></span>
              </h1>
              <p className="lede" data-hero>
                I design and build web applications with Next.js, FastAPI and PostgreSQL. I have taken a multi-tenant SaaS
                to production, built Aliquot, a laboratory information system shaped by my medical laboratory training, founded
                Tavnit Technologies, and taught more than 20 developers JavaScript.
              </p>
              <div className="actions" data-hero>
                <Btn href="#contact">Start a conversation</Btn>
                <a className="tlink" href="/Uzoma-Nwaiwu-Resume.pdf" download>Download résumé</a>
              </div>
              <dl className="kv" data-hero>
                <div><dt>Based</dt><dd>{profile.location}</dd></div>
                <div><dt>Working with</dt><dd>Next.js, FastAPI, PostgreSQL</dd></div>
                <div><dt>Company</dt><dd>Tavnit Technologies</dd></div>
              </dl>
            </div>
            <div>
              <div className="float">
                <div className="portrait">
                  <Image src="/uzoma.jpg" alt="Portrait of Uzoma Nwaiwu" width={1200} height={1500} priority sizes="(max-width: 960px) 100vw, 480px" />
                </div>
              </div>
              <div className="caption label" data-hero>
                <span><i className="live" aria-hidden="true" />{profile.location}</span>
                <LiveClock />
              </div>
            </div>
          </div>
        </section>

        <section className="band" aria-label="Stack and roles">
          <Marquee dir="left" big label="Stack" items={["Next.js", "FastAPI", "PostgreSQL", "TypeScript", "Python", "Docker", "React", "Redis", "Celery", "Playwright"]} />
          <Marquee dir="right" label="Roles" items={["Founder / Software Engineer, Tavnit Technologies", "Software Engineer", "JavaScript Instructor", "Full-Stack Developer", "Aliquot", "tavnittech.com", "SiteOrbit", "Nigeria"]} />
        </section>

        <section id="about" className="section">
          <div className="wrap">
            <SecHead n="01" name="About" title="Structure first, then the interface." />
            <div className="about" data-reveal>
              {about.map((para) => <p key={para}>{para}</p>)}
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <SecHead n="02" name="Work" title="Three systems, each built end to end." />
            <article aria-labelledby="aliquot-title">
              <div className="work-top">
                <div data-reveal>
                  <p className="label" style={{ marginBottom: 12 }}>Flagship project</p>
                  <h3 id="aliquot-title" className="h3" style={{ fontSize: 44, letterSpacing: "-0.03em" }}>Aliquot</h3>
                  <p className="lede" style={{ marginTop: 16 }}>
                    A multi-tenant laboratory information system for Chemical Pathology, Haematology and Medical Microbiology.
                    It follows a sample from the front desk to a verified, branded result the patient opens on their phone.
                  </p>
                  <p className="lede" style={{ marginTop: 16 }}>
                    I trained as a medical laboratory scientist, so it works the way a bench does: STAT samples first, a Chief
                    Scientist verifies before anything leaves the lab, and microbiology results grow over several days.
                  </p>
                  <div className="actions" style={{ marginTop: 32 }}>
                    <Btn href={aliquot.demo} small>Open the live showcase</Btn>
                    <a className="tlink" href={aliquot.github}>Source on GitHub</a>
                    <a className="tlink" href={aliquot.caseStudy}>Read the case study</a>
                  </div>
                  <p className="work-note">
                    A public showcase with fictional labs and patients. The API sleeps when idle, so the first request can take about 30 seconds.
                  </p>
                </div>
                <dl className="facts" data-reveal>
                  <div><dt>What I built</dt><dd>The whole system: product design, Next.js web app, FastAPI backend, database and CI</dd></div>
                  <div><dt>Who uses it</dt><dd>Front desk, lab scientist, chief scientist, lab manager, patient and platform admin</dd></div>
                  <div><dt>Frontend</dt><dd>Next.js, TypeScript, Tailwind CSS, TanStack Query, Zustand, React Hook Form, Zod</dd></div>
                  <div><dt>Backend</dt><dd>FastAPI, SQLAlchemy, PostgreSQL, Celery, Redis, WeasyPrint PDFs, barcode labels</dd></div>
                  <div><dt>Security</dt><dd>Argon2, two-step sign-in for senior roles, refresh-token rotation, idle sign-out</dd></div>
                  <div><dt>Tested with</dt><dd>370+ Pytest tests, 250+ Vitest tests, 19 Playwright suites in three browsers, k6</dd></div>
                </dl>
              </div>

              <ul className="highlights">
                {aliquot.highlights?.map((h) => (
                  <li key={h.title} data-reveal>
                    <h4>{h.title}</h4>
                    <p>{h.text}</p>
                  </li>
                ))}
              </ul>

              <div className="shot-panel" data-reveal>
                <div className="bar mono"><span>Aliquot</span><span>Fictional data</span></div>
                <div className="shot">
                  <Image src="/work/aliquot-result-entry.png" alt="Aliquot result entry: a low fasting glucose is flagged critical as it is typed" width={1280} height={720} sizes="(max-width: 1240px) 100vw, 1200px" />
                </div>
                <p className="shot-cap">Result entry, with critical flags as you type</p>
                <div className="shot-row shot-row-three">
                  <div>
                    <div className="shot crop">
                      <Image src="/work/aliquot-verify.png" alt="Aliquot verification screen showing who entered and who verified the result" width={1280} height={828} sizes="(max-width: 760px) 100vw, 440px" />
                    </div>
                    <p className="shot-cap">Verify and release</p>
                  </div>
                  <div>
                    <div className="shot crop">
                      <Image src="/work/aliquot-manager.png" alt="Aliquot manager home with the day's figures and results ready to give out" width={1245} height={1001} sizes="(max-width: 760px) 100vw, 440px" />
                    </div>
                    <p className="shot-cap">Manager home</p>
                  </div>
                  <div className="phone">
                    <div className="shot">
                      <Image src="/work/aliquot-patient.png" alt="Aliquot patient result page on a phone, showing an amended glucose value and the reason" width={390} height={844} sizes="260px" />
                    </div>
                    <p className="shot-cap">The patient&apos;s phone</p>
                  </div>
                </div>
              </div>
            </article>

            <article aria-labelledby="tavnit-title" style={{ marginTop: 112 }}>
              <div className="work-top">
                <div data-reveal>
                  <p className="label" style={{ marginBottom: 12 }}>Live in production</p>
                  <h3 id="tavnit-title" className="h3" style={{ fontSize: 44, letterSpacing: "-0.03em" }}>Tavnit Technologies website</h3>
                  <p className="lede" style={{ marginTop: 16 }}>
                    The company website of Tavnit Technologies, live at tavnittech.com. It is a static Next.js site with one small
                    Cloudflare Worker behind the project enquiry form, and no database.
                  </p>
                  <p className="lede" style={{ marginTop: 16 }}>
                    I wrote the architecture, design, content and security documents before the code, then built the site, its
                    tests and its release pipeline, and launched it.
                  </p>
                  <div className="actions" style={{ marginTop: 32 }}>
                    <Btn href="https://tavnittech.com" small>Open tavnittech.com</Btn>
                    <a className="tlink" href="https://github.com/UzomaN-Hub/tavnit-site">Source on GitHub</a>
                  </div>
                </div>
                <dl className="facts" data-reveal>
                  <div><dt>What I built</dt><dd>Everything: planning documents, design, copy, the site, the Worker, tests and CI/CD</dd></div>
                  <div><dt>Frontend</dt><dd>Next.js 16 static export, React 19, strict TypeScript, Tailwind CSS 4, GSAP</dd></div>
                  <div><dt>Backend</dt><dd>One Cloudflare Worker: origin check, validation, Turnstile, rate limit, emails through Resend</dd></div>
                  <div><dt>Privacy</dt><dd>Analytics and conversion tracking only after the visitor consents</dd></div>
                  <div><dt>Tested with</dt><dd>320+ Vitest tests, 100+ Playwright tests with axe accessibility checks on desktop and phone sizes</dd></div>
                  <div><dt>Release</dt><dd>CI runs lint, types, build, a Lighthouse gate, CodeQL, gitleaks and a dependency audit; a merge to main deploys to Cloudflare</dd></div>
                </dl>
              </div>

              <div className="shot-panel" data-reveal>
                <div className="bar mono"><span>tavnittech.com</span><span>Live</span></div>
                <div className="shot">
                  <Image src="/work/tavnit-home.png" alt="Tavnit Technologies home page with the headline We Engineer Software Systems and a layered system illustration" width={1440} height={900} sizes="(max-width: 1240px) 100vw, 1200px" />
                </div>
                <p className="shot-cap">Home page</p>
                <div className="shot-row shot-row-three">
                  <div>
                    <div className="shot crop">
                      <Image src="/work/tavnit-capability.png" alt="Tavnit capability page for system architecture and technical consulting" width={1440} height={900} sizes="(max-width: 760px) 100vw, 440px" />
                    </div>
                    <p className="shot-cap">A capability page</p>
                  </div>
                  <div>
                    <div className="shot crop">
                      <Image src="/work/tavnit-start.png" alt="Tavnit project enquiry form, step one: choose what you need" width={750} height={500} sizes="(max-width: 760px) 100vw, 440px" />
                    </div>
                    <p className="shot-cap">The project enquiry form</p>
                  </div>
                  <div className="phone">
                    <div className="shot">
                      <Image src="/work/tavnit-mobile.png" alt="Tavnit Technologies home page on a phone" width={390} height={844} sizes="260px" />
                    </div>
                    <p className="shot-cap">On a phone</p>
                  </div>
                </div>
              </div>
            </article>

            <article aria-labelledby="siteorbit-title" style={{ marginTop: 112 }}>
            <div className="work-top">
              <div data-reveal>
                <h3 id="siteorbit-title" className="h3" style={{ fontSize: 44, letterSpacing: "-0.03em" }}>SiteOrbit</h3>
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
                <div><dt>Hosting</dt><dd>Vercel for the frontend, Render for the API</dd></div>
                <div><dt>Tested with</dt><dd>Playwright end to end and axe accessibility, desktop and mobile, both themes</dd></div>
              </dl>
            </div>

            <div className="shot-panel" data-reveal>
              <div className="bar mono"><span>The builder</span><span>Light and dark</span></div>
              <div className="shot xfade" data-parallax>
                <Image src="/work/siteorbit-builder-dark.png" alt="SiteOrbit page builder with the section list, canvas and properties panel" width={1440} height={900} sizes="(max-width: 1240px) 100vw, 1200px" />
                <Image src="/work/siteorbit-builder-light.png" alt="" aria-hidden="true" width={1440} height={900} sizes="(max-width: 1240px) 100vw, 1200px" />
              </div>
              <div className="shot-row">
                <div>
                  <div className="shot">
                    <Image className="for-dark" src="/work/siteorbit-sites-dark.png" alt="SiteOrbit sites list with live and draft status" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                    <Image className="for-light" src="/work/siteorbit-sites-light.png" alt="SiteOrbit sites list in light mode" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                  </div>
                  <p className="shot-cap">Sites</p>
                </div>
                <div>
                  <div className="shot">
                    <Image className="for-dark" src="/work/siteorbit-team-dark.png" alt="SiteOrbit team page with member roles" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                    <Image className="for-light" src="/work/siteorbit-team-light.png" alt="SiteOrbit team page in light mode" width={1440} height={900} sizes="(max-width: 760px) 100vw, 590px" />
                  </div>
                  <p className="shot-cap">Team</p>
                </div>
              </div>
            </div>
            </article>

          </div>
        </section>

        <section id="experience" className="section">
          <div className="wrap">
            <SecHead n="03" name="Experience" title="Shipping for startups, then for my own company." />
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

        <section id="stack" className="section">
          <div className="wrap">
            <SecHead n="04" name="Stack" title="What I reach for, and have built with." />
            <div className="stack-grid">
              {stack.map((s, i) => (
                <div className="stack-cell" key={s.group} data-reveal style={{ ["--i" as string]: i }}>
                  <h3>{s.group}</h3>
                  <p>{s.items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section">
          <div className="wrap">
            <SecHead n="05" name="Education" title="Trained in a field where a wrong result has a cost." />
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

        <section id="contact" className="section">
          <div className="wrap">
            <div className="contact-box" data-reveal>
              <div>
                <p className="label" style={{ color: "var(--panel-dim)", marginBottom: 20 }}>06 / Contact</p>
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
          <span>{profile.name}. {new Date().getFullYear()}.</span>
          <span>Founder / Software Engineer, Tavnit Technologies</span>
        </div>
      </footer>
    </>
  );
}
