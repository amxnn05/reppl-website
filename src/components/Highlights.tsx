import type { CSSProperties } from "react";
import { highlights } from "@/content";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="hl-keys" aria-label={keys.join("+")}>
      {keys.map((k, i) => (
        <span key={k}>
          {i > 0 && <i aria-hidden="true">+</i>}
          <kbd>{k}</kbd>
        </span>
      ))}
    </span>
  );
}

/** The video bar: the link, then the download finding the best stream. */
function VideoVisual() {
  return (
    <div className="hl-visual hl-video" aria-hidden="true">
      <div className="hlv-field">
        <svg viewBox="0 0 16 16">
          <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="hlv-link">youtube.com/watch?v=Costa-Rica-4K</span>
        <span className="hlv-caret" />
      </div>
      <div className="hlv-note mono">Return: video (.mp4) · Shift+Return: audio only</div>
      <div className="hlv-row">
        <div className="hlv-top">
          <span className="hlv-title">Costa Rica in 4K</span>
          <span className="hlv-tags mono">
            <b>2160p</b>
            <b>60 fps</b>
            <b>HDR</b>
          </span>
        </div>
        <span className="hlv-bar">
          <i />
        </span>
        <span className="hlv-status mono">
          <span className="a">412 MB of 1.1 GB · 18 MB/s</span>
          <span className="b">Done. Click to open</span>
        </span>
      </div>
    </div>
  );
}

const TABS = [
  { title: "Lo-fi beats to code to", site: "Y" },
  { title: "Docs", site: "D" },
  { title: "How WebKit draws a page", site: "Y" },
  { title: "Synthwave mix", site: "Y" },
];

/** A few loose tabs; the site's fold into one row of tiles, and back. */
function GroupVisual() {
  return (
    <div className="hl-visual hl-group" aria-hidden="true">
      <div className="hlg-column">
        <div className="hlg-loose">
          {TABS.map((t, i) => (
            <div key={t.title} className={`hlg-tab ${t.site === "Y" ? "is-site" : ""}`} style={d(i * 60)}>
              <span className="hlg-icon">{t.site}</span>
              <span className="hlg-title">{t.title}</span>
            </div>
          ))}
          <div className="hlg-new mono">+ New tab</div>
        </div>
        <div className="hlg-grouped">
          <div className="hlg-stack">
            <span className="hlg-tile front">Y</span>
            <span className="hlg-tile">Y</span>
            <span className="hlg-tile">Y</span>
          </div>
          <div className="hlg-tab">
            <span className="hlg-icon">D</span>
            <span className="hlg-title">Docs</span>
          </div>
          <div className="hlg-new mono">+ New tab</div>
        </div>
      </div>
    </div>
  );
}

export function Highlights() {
  return (
    <div className="highlights">
      {highlights.items.map((h, i) => (
        <article key={h.title} className="hl" data-reveal style={d(i * 140)}>
          {h.kind === "video" ? <VideoVisual /> : <GroupVisual />}
          <div className="hl-copy">
            <div className="hl-meta">
              <span className="hl-new mono">New</span>
              <Keys keys={h.keys} />
            </div>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
            <ul className="hl-points">
              {h.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
