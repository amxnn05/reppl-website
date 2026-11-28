import Link from "next/link";
import type { CSSProperties } from "react";
import { footer, site } from "@/content";
import { Logo } from "./Logo";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** The site footer. `base` is "" on the home page and "/" elsewhere. */
export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand" data-reveal>
            <Logo className="footer-logo" />
            <p className="muted">{site.description}</p>
          </div>
          {footer.columns.map((c, i) => (
            <div key={c.title} className="footer-col" data-reveal style={d(100 + i * 100)}>
              <span className="mono">{c.title}</span>
              {c.links.map((l) => {
                const external = l.href.startsWith("http");
                const href = l.href.startsWith("#") ? base + l.href : l.href;
                if (href.startsWith("/") && !href.includes("#")) {
                  return (
                    <Link key={l.label} href={href}>
                      {l.label}
                    </Link>
                  );
                }
                return (
                  <a
                    key={l.label}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {l.label}
                  </a>
                );
              })}
            </div>
          ))}
          <a href="#top" className="to-top" aria-label="Back to top">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.25" />
            </svg>
          </a>
        </div>

        <div className="wordmark" aria-hidden="true" data-reveal>
          {site.name}
        </div>

        <div className="footer-meta mono">
          <span>
            © {site.year} {site.name}
          </span>
          <span className="hide-sm">For macOS, Windows and Linux</span>
          <span>v{site.version}</span>
        </div>
      </div>
    </footer>
  );
}
