import type { Metadata } from "next";
import { DocPage, DocSection } from "@/components/DocPage";
import { licensePage as l, site } from "@/content";

export const metadata: Metadata = {
  title: `License — ${site.name}`,
  description: "rippl is open source under the MIT License.",
};

export default function LicensePage() {
  return (
    <DocPage label={l.label} title={l.title} emphasis={l.emphasis} lede={l.lede}>
      <DocSection n={1} label={l.name}>
        <div className="license" data-reveal>
          <h2 className="license-name">{l.name}</h2>
          <p className="license-copy mono">{l.copyright}</p>
          {l.body.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </DocSection>
    </DocPage>
  );
}
