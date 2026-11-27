import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content";
import { Nav, RevealObserver, SectionNavigation } from "./client";
import { Footer } from "./Footer";

/** The frame shared by /roadmap, /privacy and /license. */
export function DocPage({
  label,
  title,
  emphasis,
  lede,
  children,
}: {
  label: string;
  title: string;
  emphasis: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <>
      <RevealObserver />
      <SectionNavigation />
      <div className="rails" aria-hidden="true">
        <div className="container" />
      </div>
      <Nav items={site.nav} name={site.name} base="/" />

      <main id="top" className="doc">
        <header className="doc-head container">
          <div className="hero-meta mono">
            <Link href="/" className="doc-back">
              ← {site.name}
            </Link>
            <span>{label}</span>
          </div>
          <h1 className="doc-title">
            <span className="line">
              <span className="enter-up">{title}</span>
            </span>
            <span className="line">
              <span className="enter-up" style={{ "--d": "120ms" } as React.CSSProperties}>
                <em>{emphasis}</em>
              </span>
            </span>
          </h1>
          <span className="hero-rule enter-line" aria-hidden="true" />
          <p className="doc-lede enter" style={{ "--d": "300ms" } as React.CSSProperties}>
            {lede}
          </p>
        </header>
        {children}
      </main>

      <Footer base="/" />
    </>
  );
}

/** One numbered block on a doc page: a section head, a title, then its rows. */
export function DocSection({
  n,
  label,
  title,
  children,
}: {
  n: number;
  label: string;
  title?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="section container doc-section">
      <div className="sec-head">
        <span className="mono">{String(n).padStart(2, "0")}</span>
        <span className="mono">{label}</span>
        <span className="rule" data-reveal="line" />
      </div>
      {title && (
        <h2 className="sec-title doc-sec-title" data-reveal>
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

/** Rows of label + text, the site's list style. */
export function DocRows({
  rows,
  tag,
}: {
  rows: { title: string; text: string }[];
  tag?: (i: number) => ReactNode;
}) {
  return (
    <ul className="doc-rows">
      {rows.map((r, i) => (
        <li key={r.title} data-reveal style={{ "--d": `${(i % 6) * 60}ms` } as React.CSSProperties}>
          <span className="doc-row-tag mono">{tag ? tag(i) : String(i + 1).padStart(2, "0")}</span>
          <span className="doc-row-title">{r.title}</span>
          <span className="doc-row-text">{r.text}</span>
        </li>
      ))}
    </ul>
  );
}
