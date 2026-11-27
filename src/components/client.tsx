"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Lenis from "lenis";
import { Logo } from "./Logo";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth scrolling (Lenis) and in-page links that glide to their section. */
export function SectionNavigation() {
  useEffect(() => {
    // Lenis smooths wheel and trackpad; touch keeps the platform's own feel.
    // Visitors who ask for reduced motion keep plain native scrolling.
    const lenis = reducedMotion()
      ? null
      : new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });

    function scrollToSection(hash: string, immediate = false) {
      const section = document.getElementById(hash.slice(1));
      if (!section) return false;
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
      if (lenis) {
        const isTop = hash === "#top";
        // Lenis honours the page's scroll-padding-top, which leaves room for the nav.
        lenis.scrollTo(isTop ? 0 : section, {
          immediate,
          duration: 1.4,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        section.scrollIntoView();
      }
      return true;
    }

    function clearFragment() {
      if (!window.location.hash) return;
      scrollToSection(window.location.hash, true);
      history.replaceState(history.state, "", location.pathname + location.search);
    }

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (link && scrollToSection(link.hash)) event.preventDefault();
    }

    clearFragment();
    window.addEventListener("hashchange", clearFragment);
    document.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("hashchange", clearFragment);
      document.removeEventListener("click", handleClick);
      lenis?.destroy();
    };
  }, []);
  return null;
}

/** Adds `.in` to every `[data-reveal]` element once it scrolls into view. */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Counts up to `value` the first time it's seen. */
export function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let raf = 0;
    setShown(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(value * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular">
      {shown.toFixed(decimals)}
    </span>
  );
}

type NavItem = { label: string; href: string };

/** `base` is "" on the home page and "/" elsewhere, so section links lead home. */
export function Nav({ items, name, base = "" }: { items: NavItem[]; name: string; base?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // Only Chromium runs SVG filters in backdrop-filter; others keep the plain blur.
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } })
      .userAgentData?.brands;
    if (brands?.some((b) => b.brand === "Chromium")) {
      document.documentElement.classList.add("refract");
    }
  }, []);

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <LiquidGlassFilter />
      <div className="nav-shell">
        <div className="nav-glass" aria-hidden="true" />
        <div className="nav-inner">
          <a
            href={base ? "/" : "#top"}
            className="brand"
            aria-label={`${name} home`}
            onClick={() => setOpen(false)}
          >
            <Logo className="brand-mark" />
            <span>{name}</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            {items.map((i) => (
              <a key={i.href} href={base + i.href}>
                {i.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeToggle />
            <a href={`${base}#download`} className="btn btn-small nav-cta">
              Download
            </a>
            <button
              className="nav-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <div className="nav-sheet" aria-hidden={!open}>
          {items.map((i, n) => (
            <a
              key={i.href}
              href={base + i.href}
              tabIndex={open ? 0 : -1}
              style={{ "--i": n } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <span className="mono">0{n + 1}</span>
              {i.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

type Theme = "light" | "dark";

// The theme lives on <html data-theme>, set before paint by layout.tsx.
function subscribeTheme(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

/** Sun/moon switch beside the Download button. */
function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => null);

  function toggle() {
    const root = document.documentElement;
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    root.classList.add("theme-switching");
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.setTimeout(() => root.classList.remove("theme-switching"), 450);
  }

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <svg
        className="icon-moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg
        className="icon-sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}

// A displacement map that is neutral (128) in the middle and ramps at the rim:
// red pushes samples inward horizontally, green vertically, so the backdrop
// near the edges is pulled in and magnified, like the edge of a lens.
const lensMap = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="none">
    <defs>
      <linearGradient id="x"><stop offset="0" stop-color="#f00"/><stop offset=".06" stop-color="#800000"/><stop offset=".94" stop-color="#800000"/><stop offset="1" stop-color="#000"/></linearGradient>
      <linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#0f0"/><stop offset=".3" stop-color="#008000"/><stop offset=".7" stop-color="#008000"/><stop offset="1" stop-color="#000"/></linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#x)"/>
    <rect width="100" height="100" fill="url(#y)" style="mix-blend-mode:screen"/>
  </svg>`,
)}`;

function LiquidGlassFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter
        id="liquid-glass"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={lensMap}
          x="0"
          y="0"
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          result="map"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale="40"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(command);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable */
        }
      }}
    >
      <span className="copy-prompt">$</span>
      <code>{command}</code>
      <span className="copy-state mono">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
