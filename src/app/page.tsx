import type { CSSProperties } from "react";
import { BrowserMock } from "@/components/BrowserMock";
import { CopyCommand, CountUp, Nav, RevealObserver, SectionNavigation } from "@/components/client";
import { Footer } from "@/components/Footer";
import { Highlights } from "@/components/Highlights";
import { Ripple } from "@/components/Ripple";
import {
  features,
  hero,
  highlights,
  install,
  memory,
  pillars,
  platforms,
  privacy,
  site,
  stats,
} from "@/content";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 4l8 8M12 5v7H5" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function SectionHead({ n, label }: { n: number; label: string }) {
  return (
    <div className="sec-head">
      <span className="mono">{pad(n)}</span>
      <span className="mono">{label}</span>
      <span className="rule" data-reveal="line" />
    </div>
  );
}

export default function Home() {
  const maxMem = Math.max(...memory.rows.map((r) => r.value));

  return (
    <>
      <RevealObserver />
      <SectionNavigation />
      <div className="rails" aria-hidden="true">
        <div className="container" />
      </div>
      <Nav items={site.nav} name={site.name} />

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-lines" />
            <Ripple />
          </div>

          <div className="container hero-inner">
            <div className="hero-meta mono">
              <span>
                {site.name} / v{site.version}
              </span>
              <span className="hide-sm">Small · Fast · Private</span>
              <span>{site.year}</span>
            </div>

            <div className="badges enter" style={d(100)}>
              <p className="badge">
                <span className="dot" />
                {hero.badge}
              </p>
              <a className="badge badge-new" href={hero.news.href}>
                <span className="mono">New</span>
                {hero.news.label.replace(/^New: /, "")}
                <Arrow />
              </a>
            </div>

            <h1 className="hero-title">
              <span className="line">
                <span className="enter-up" style={d(180)}>
                  {hero.line1}
                </span>
              </span>
              <span className="line">
                <span className="enter-up" style={d(300)}>
                  {hero.line2} <em>{hero.emphasis}</em>
                </span>
              </span>
            </h1>
            <span className="hero-rule enter-line" style={d(650)} aria-hidden="true" />

            <div className="hero-foot">
              <p className="hero-body enter" style={d(700)}>
                {hero.body}
              </p>
              <div className="hero-cta enter" style={d(820)}>
                <a href={hero.primary.href} className="btn">
                  {hero.primary.label}
                  <Arrow />
                </a>
                <a
                  href={hero.secondary.href}
                  className="btn btn-ghost"
                  target="_blank"
                  rel="noreferrer"
                >
                  {hero.secondary.label}
                </a>
              </div>
            </div>

            <ul className="platforms enter" style={d(950)}>
              {platforms.map((p) => (
                <li key={p.name} className={p.status}>
                  <span className="p-name">{p.name}</span>
                  <span className="p-status mono">
                    {p.status === "available" ? "Beta" : "Soon"}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="enter-mock" style={d(1000)}>
            <BrowserMock />
          </div>
        </section>

        {/* Pillars — the index */}
        <section className="pillars container">
          {pillars.map((p, i) => (
            <a key={p.title} href={p.href} className="pillar" data-reveal style={d(i * 110)}>
              <Arrow />
              <span className="pillar-title">{p.title}</span>
              <span className="pillar-text">{p.text}</span>
            </a>
          ))}
        </section>

        {/* New */}
        <section id="new" className="section container">
          <SectionHead n={1} label="New" />
          <h2 className="sec-title" data-reveal>
            {highlights.title} <em>{highlights.emphasis}</em>
          </h2>
          <Highlights />
        </section>

        {/* Speed */}
        <section id="speed" className="section container">
          <SectionHead n={2} label="Speed" />
          <h2 className="sec-title" data-reveal>
            Light enough to <em>forget</em> it&apos;s there.
          </h2>

          <div className="stats">
            {stats.map((s, i) => (
              <div key={s.label} className="stat" data-reveal style={d(i * 90)}>
                <div className="stat-value">
                  <CountUp value={s.value} decimals={s.decimals} />
                  <span className="stat-unit">{s.unit}</span>
                </div>
                <p className="stat-label">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="memory" data-reveal>
            <div className="memory-head">
              <p>{memory.title}</p>
              <span className="mono">Memory, {memory.unit}</span>
            </div>
            {memory.rows.map((r, i) => (
              <div key={r.name} className={`bar-row ${r.ours ? "ours" : ""}`}>
                <span className="bar-name">{r.name}</span>
                <span className="bar">
                  <i
                    style={
                      { "--w": r.value / maxMem, "--d": `${200 + i * 140}ms` } as CSSProperties
                    }
                  />
                </span>
                <span className="bar-val mono tabular">{r.value.toLocaleString("en-US")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="section container">
          <SectionHead n={3} label="Features" />
          <h2 className="sec-title" data-reveal>
            Everyday things, <em>done quietly.</em>
          </h2>
          <div className="features">
            {features.map((f, i) => (
              <article key={f.title} className="feature" data-reveal style={d((i % 3) * 100)}>
                <span className="mono feature-n">{pad(i + 1)}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="section container">
          <SectionHead n={4} label="Privacy" />
          <div className="privacy">
            <h2 className="sec-title privacy-statement" data-reveal>
              {privacy.statement}
            </h2>
            <ul className="privacy-rows">
              {privacy.rows.map((r, i) => (
                <li key={r.label} data-reveal style={d(i * 80)}>
                  <span className="mono">{r.label}</span>
                  <span>{r.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Download */}
        <section id="download" className="section container">
          <SectionHead n={5} label="Download" />
          <div className="download">
            <div className="download-intro" data-reveal>
              <h2 className="sec-title">
                Get <em>rippl.</em> <span className="beta-tag mono">Beta</span>
              </h2>
              <p className="muted">{install.note}</p>
              {install.commands.map((c) => (
                <div key={c.label} className="install-line">
                  <span className="mono muted install-label">{c.label}</span>
                  <CopyCommand command={c.command} />
                </div>
              ))}
            </div>
            <ul className="download-list">
              {platforms.map((p, i) => (
                <li key={p.name} className={p.status} data-reveal style={d(i * 90)}>
                  <span className="mono">{pad(i + 1)}</span>
                  <span className="dl-name">
                    {p.name}
                    {p.status === "available" && <span className="beta-tag mono">Beta</span>}
                  </span>
                  <span className="dl-detail muted">{p.detail}</span>
                  {p.status === "available" && p.href ? (
                    <a href={p.href} className="btn btn-small">
                      Download <Arrow />
                    </a>
                  ) : p.status === "available" ? (
                    <span className="soon mono">Command above</span>
                  ) : (
                    <span className="soon mono">Soon</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
