import type { Metadata } from "next";
import { DocPage, DocRows, DocSection } from "@/components/DocPage";
import { platforms, roadmapPage as r, site } from "@/content";

export const metadata: Metadata = {
  title: `Roadmap — ${site.name}`,
  description: "What rippl has shipped, what's next, and what's deliberately left out.",
};

export default function RoadmapPage() {
  const soon = platforms.filter((p) => p.status === "soon");
  return (
    <DocPage label={r.label} title={r.title} emphasis={r.emphasis} lede={r.lede}>
      <DocSection
        n={1}
        label="Shipped"
        title={
          <>
            Done, and <em>measured.</em>
          </>
        }
      >
        <DocRows rows={r.shipped} tag={() => <span className="chip chip-done">Done</span>} />
      </DocSection>

      <DocSection
        n={2}
        label="Next"
        title={
          <>
            Up <em>next.</em>
          </>
        }
      >
        <DocRows rows={r.next} tag={() => <span className="chip">Planned</span>} />
      </DocSection>

      {soon.length > 0 && (
        <DocSection
          n={3}
          label="Platforms"
          title={
            <>
              More places to <em>run.</em>
            </>
          }
        >
          <DocRows
            rows={soon.map((p) => ({ title: p.name, text: p.detail }))}
            tag={() => <span className="chip">Soon</span>}
          />
        </DocSection>
      )}

      <DocSection
        n={4}
        label="Ideas"
        title={
          <>
            Worth <em>measuring.</em>
          </>
        }
      >
        <ul className="doc-list">
          {r.ideas.map((idea, i) => (
            <li key={idea} data-reveal style={{ "--d": `${i * 60}ms` } as React.CSSProperties}>
              {idea}
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        n={5}
        label="Out of scope"
        title={
          <>
            Left out, <em>on purpose.</em>
          </>
        }
      >
        <DocRows rows={r.outOfScope} tag={() => <span className="chip chip-muted">No</span>} />
      </DocSection>
    </DocPage>
  );
}
