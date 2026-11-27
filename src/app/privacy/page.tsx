import type { Metadata } from "next";
import { DocPage, DocRows, DocSection } from "@/components/DocPage";
import { privacyPage as p, site } from "@/content";

export const metadata: Metadata = {
  title: `Privacy notes — ${site.name}`,
  description: "Everything rippl sends over the network, and every protection that's on.",
};

export default function PrivacyPage() {
  return (
    <DocPage label={p.label} title={p.title} emphasis={p.emphasis} lede={p.lede}>
      <DocSection
        n={1}
        label="What leaves your machine"
        title={
          <>
            Every request, <em>listed.</em>
          </>
        }
      >
        <div className="doc-table" role="table">
          <div className="doc-table-head mono" role="row">
            <span role="columnheader">What</span>
            <span role="columnheader">When</span>
            <span role="columnheader">To whom</span>
          </div>
          {p.leaves.map((row, i) => (
            <div
              key={row.what}
              className="doc-table-row"
              role="row"
              data-reveal
              style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
            >
              <span role="cell" className="doc-row-title">
                {row.what}
              </span>
              <span role="cell" className="muted" data-label="When">
                {row.when}
              </span>
              <span role="cell" data-label="To whom">
                {row.to}
              </span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        n={2}
        label="Search"
        title={
          <>
            Your search, <em>your choice.</em>
          </>
        }
      >
        <DocRows rows={p.engines.map((e) => ({ title: e.name, text: e.why }))} />
        <p className="doc-note muted" data-reveal>
          {p.enginesNote}
        </p>
      </DocSection>

      <DocSection
        n={3}
        label="Protections"
        title={
          <>
            On by <em>default.</em>
          </>
        }
      >
        <div className="doc-grid">
          {p.protections.map((x, i) => (
            <article
              key={x.title}
              className="feature"
              data-reveal
              style={{ "--d": `${(i % 3) * 100}ms` } as React.CSSProperties}
            >
              <span className="mono feature-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </DocSection>

      <DocSection
        n={4}
        label="Known gaps"
        title={
          <>
            Not done <em>yet.</em>
          </>
        }
      >
        <DocRows rows={p.gaps} tag={() => <span className="chip chip-muted">Gap</span>} />
      </DocSection>
    </DocPage>
  );
}
