"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "./Logo";
import s from "./BrowserMock.module.css";

/* A working model of rippl's window, drawn from the app's own look.rs:
   a 232 px column of tabs on the frame, one field, 28 px rows with the
   site's letter, pinned squares, "+ New tab", downloads and Settings at the
   foot, and the page as a white card with 10 px corners. Narrow screens get
   rippl's icon column (52 px). The tabs work; it scrolls into full screen. */

type Tab = {
  id: string;
  title: string;
  host: string;
  path: string;
  mark: string | null;
  /** A site group (Ctrl+Alt+G): its tabs show as one row of tiles. */
  group?: string;
};

const TABS: Tab[] = [
  { id: "home", title: "New tab", host: "", path: "", mark: null },
  {
    id: "article",
    title: "On small software — Quiet Paper",
    host: "quietpaper.blog",
    path: "/on-small-software",
    mark: "Q",
  },
  {
    id: "v-coast",
    title: "Coastline at dawn · 4K60 — Vela",
    host: "vela.video",
    path: "/watch/coastline-at-dawn",
    mark: "V",
    group: "vela.video",
  },
  {
    id: "v-train",
    title: "Night train through the Alps — Vela",
    host: "vela.video",
    path: "/watch/night-train",
    mark: "V",
    group: "vela.video",
  },
  {
    id: "v-rain",
    title: "Rain on a tin roof, 3 hours — Vela",
    host: "vela.video",
    path: "/watch/rain-tin-roof",
    mark: "V",
    group: "vela.video",
  },
  {
    id: "trails",
    title: "Lakeside loop · Trailhead",
    host: "trailhead.map",
    path: "/lakeside-loop",
    mark: "T",
  },
  { id: "history", title: "History", host: "rippl://history", path: "", mark: null },
];

const PINS = [
  { letter: "M", unread: 3 },
  { letter: "C", unread: 0 },
  { letter: "N", unread: 0 },
];

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function BrowserMock() {
  const [active, setActive] = useState(1);
  const [loading, setLoading] = useState<number | null>(null);
  const touched = useRef(false);
  const wrap = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const loadTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = useCallback((i: number) => {
    setActive(i);
    setLoading(i);
    clearTimeout(loadTimer.current);
    loadTimer.current = setTimeout(() => setLoading(null), 650);
  }, []);

  const choose = (i: number) => {
    touched.current = true;
    open(i);
  };

  // Grow gently to full size as the window scrolls up under the nav. Only a
  // transform changes per frame (no layout, no inherited custom properties).
  useEffect(() => {
    const el = slot.current;
    const w = win.current;
    if (!el || !w || reduced()) return;
    const start = () => parseFloat(getComputedStyle(w).getPropertyValue("--s0")) || 0.86;
    let s0 = start();
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (vh * 0.9 - top) / (vh * 0.9 - 96)));
      const scale = s0 + (1 - s0) * (t * t * (3 - 2 * t));
      if (Math.abs(scale - last) < 0.0005) return;
      last = scale;
      w.style.transform = `scale(${scale.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      s0 = start();
      last = -1;
      onScroll();
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Walk through the tabs by itself while visible, until someone clicks.
  useEffect(() => {
    const el = wrap.current;
    if (!el || reduced()) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    const id = setInterval(() => {
      if (visible && !touched.current && document.visibilityState === "visible") {
        setActive((a) => {
          const next = (a + 1) % TABS.length;
          setLoading(next);
          clearTimeout(loadTimer.current);
          loadTimer.current = setTimeout(() => setLoading(null), 650);
          return next;
        });
      }
    }, 5200);
    return () => {
      io.disconnect();
      clearInterval(id);
      clearTimeout(loadTimer.current);
    };
  }, []);

  const tab = TABS[active];

  return (
    <div ref={wrap} className={s.wrap}>
      <div ref={slot} className={s.slot}>
        <div ref={win} className={s.win}>
          <aside className={s.column} aria-label="Tabs">
            <div className={s.field} title="Search or enter address">
              <SearchIcon />
              {tab.host ? (
                <span className={s.fieldText}>
                  {tab.host}
                  <span className={s.faint}>{tab.path}</span>
                </span>
              ) : (
                <span className={`${s.fieldText} ${s.faint}`}>Search or enter address</span>
              )}
            </div>

            <div className={s.pins} aria-hidden="true">
              {PINS.map((p) => (
                <span key={p.letter} className={s.pin}>
                  {p.letter}
                  {p.unread > 0 && <span className={s.unread}>{p.unread}</span>}
                </span>
              ))}
            </div>

            <ul className={s.tabs}>
              {TABS.map((t, i) => {
                // A site group: one row of tiles, drawn at its first tab.
                if (t.group) {
                  if (TABS.findIndex((x) => x.group === t.group) !== i) return null;
                  const members = TABS.map((x, j) => [x, j] as const).filter(([x]) => x.group === t.group);
                  const holds = members.some(([, j]) => j === active);
                  return (
                    <li key={t.group}>
                      <div
                        className={`${s.stack} ${holds ? s.stackFront : ""}`}
                        title={`${t.group} · ${members.length} tabs (Ctrl+Alt+G)`}
                      >
                        {members.map(([x, j]) => (
                          <button
                            key={x.id}
                            className={`${s.tile} ${j === active ? s.tileFront : ""}`}
                            onClick={() => choose(j)}
                            aria-current={j === active ? "page" : undefined}
                            aria-label={x.title}
                            title={x.title}
                          >
                            {loading === j ? <span className={s.ring} /> : <span className={s.tileMark}>{x.mark}</span>}
                          </button>
                        ))}
                      </div>
                    </li>
                  );
                }
                return (
                <li key={t.id}>
                  <button
                    className={`${s.row} ${i === active ? s.front : ""}`}
                    onClick={() => choose(i)}
                    aria-current={i === active ? "page" : undefined}
                    title={t.title}
                  >
                    {loading === i ? (
                      <span className={s.ring} aria-label="Loading" />
                    ) : (
                      <span className={s.mark}>{t.mark ?? <Logo className={s.markLogo} />}</span>
                    )}
                    <span className={s.rowTitle}>{t.title}</span>
                    <span className={s.close} aria-hidden="true">
                      ×
                    </span>
                  </button>
                </li>
                );
              })}
            </ul>
            <button className={s.newTab} onClick={() => choose(0)}>
              <span className={s.plus}>+</span>
              <span className={s.rowTitle}>New tab</span>
            </button>

            <div className={s.foot}>
              <div className={s.download} aria-hidden="true">
                <span className={s.dlTop}>
                  <span className={s.dlName}>Coastline at dawn [x7Qk].mp4</span>
                  <span className={s.dlTag}>4K60</span>
                </span>
                <span className={s.dlBar}>
                  <i />
                </span>
                <span className={s.dlStatus}>412 MB of 1.1 GB · 18 MB/s</span>
              </div>
              <div className={s.footRow}>
                <span className={`${s.space} ${s.here}`}>1</span>
                <span className={`${s.space} ${s.tintBlue}`}>2</span>
                <span className={`${s.space} ${s.tintGreen}`}>3</span>
                <span className={s.sliders} aria-label="Settings">
                  <SlidersIcon />
                </span>
              </div>
            </div>
          </aside>

          <div className={s.stage}>
            {TABS.map((t, i) => (
              <div
                key={t.id}
                className={`${s.page} ${i === active ? s.shown : ""}`}
                aria-hidden={i !== active}
              >
                {PAGES[t.id]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Pages ---------- */

const PAGES: Record<string, ReactNode> = {
  home: <HomePage />,
  article: <ArticlePage />,
  "v-coast": <VideoPage title="Coastline at dawn" scene="coast" link="vela.video/watch/coastline-at-dawn" grab />,
  "v-train": <VideoPage title="Night train through the Alps" scene="train" link="vela.video/watch/night-train" />,
  "v-rain": <VideoPage title="Rain on a tin roof, 3 hours" scene="rain" link="vela.video/watch/rain-tin-roof" />,
  trails: <TrailsPage />,
  history: <HistoryPage />,
};

function HomePage() {
  const tiles = [
    ["M", "Mail"],
    ["C", "Calendar"],
    ["Q", "Quiet Paper"],
    ["T", "Trailhead"],
  ];
  return (
    <div className={s.home}>
      <Logo className={s.homeLogo} />
      <div className={s.homeField}>
        <SearchIcon />
        <span className={s.faint}>Search or enter address</span>
      </div>
      <div className={s.homeTiles}>
        {tiles.map(([l, n]) => (
          <span key={n} className={s.homeTile}>
            <span className={s.mark}>{l}</span>
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

function ArticlePage() {
  return (
    <div className={s.article}>
      <header className={s.siteHead}>
        <span className={s.wordmark}>Quiet Paper</span>
        <nav>
          <span>Essays</span>
          <span>Notes</span>
          <span>About</span>
        </nav>
      </header>
      <article className={s.prose}>
        <p className={s.kicker}>Essay · 6 min read</p>
        <h1>On small software</h1>
        <p className={s.byline}>November 2026</p>
        <p>
          There is a kind of program that does one thing, starts before you have finished reaching
          for it, and then gets out of the way. You stop noticing it, which is the highest
          compliment a tool can be paid.
        </p>
        <blockquote>The best interface is the page itself.</blockquote>
        <p>
          Small software is not a matter of features left out. It is a matter of weight: how much it
          asks of your machine, your attention, and your trust, against how much it gives back.
        </p>
        <p>
          A browser is a good test. It is the program most of us keep open all day, and the one that
          has grown the most.
        </p>
      </article>
    </div>
  );
}

/** A video site's page; on one of them, Ctrl+Shift+Y's bar over it. */
function VideoPage({ title, scene, link, grab }: { title: string; scene: string; link: string; grab?: boolean }) {
  return (
    <div className={s.video}>
      <div className={`${s.player} ${s[`scene-${scene}`]}`}>
        <span className={s.play} />
        <div className={s.scrub}>
          <span className={s.scrubFill} />
        </div>
      </div>
      <div className={s.videoMeta}>
        <h2>{title}</h2>
        <p>
          <span className={s.q}>2160p</span>
          <span className={s.q}>60 fps</span>
          <span className={s.q}>HDR</span>
          <span className={s.faint}>Vela · 1.2M views</span>
        </p>
      </div>
      {grab && (
        <div className={s.grab}>
          <div className={s.grabBox}>
            <div className={s.grabField}>
              <DownIcon />
              <span>{link}</span>
            </div>
            <div className={s.grabNote}>Return: video (.mp4) · Shift+Return: audio only (.mp3)</div>
          </div>
        </div>
      )}
    </div>
  );
}

function TrailsPage() {
  const contours = Array.from({ length: 9 }, (_, i) => i);
  return (
    <div className={s.trails}>
      <aside className={s.trailPanel}>
        <p className={s.kicker}>Trailhead</p>
        <h2>Lakeside loop</h2>
        <div className={s.trailStats}>
          <span>
            <b>6.4</b> km
          </span>
          <span>
            <b>1h 50</b>
          </span>
          <span>
            <b>120</b> m
          </span>
        </div>
        <ul className={s.trailList}>
          <li className={s.trailOn}>Lakeside loop</li>
          <li>Ridge path</li>
          <li>Old mill walk</li>
          <li>Pine hollow</li>
        </ul>
      </aside>
      <div className={s.map}>
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path
            className={s.lake}
            d="M150 120c30-30 90-25 110 5s5 75-35 85-95-5-100-40 0-35 25-50z"
          />
          {contours.map((i) => (
            <ellipse
              key={i}
              className={s.contour}
              cx={205 + i * 3}
              cy={150 - i * 2}
              rx={80 + i * 22}
              ry={58 + i * 16}
              transform={`rotate(${-8 + i * 2} 205 150)`}
            />
          ))}
          <path
            className={s.route}
            d="M95 210c20-60 40-110 95-130s120 0 150 40 10 110-50 125-120 10-160-15-50-10-35-20z"
          />
          <circle className={s.pinDot} cx="95" cy="210" r="5" />
          <circle className={s.pinPulse} cx="95" cy="210" r="5" />
        </svg>
      </div>
    </div>
  );
}

function HistoryPage() {
  const rows = [
    ["14:32", "T", "Lakeside loop · Trailhead", "trailhead.map"],
    ["14:20", "Q", "On small software — Quiet Paper", "quietpaper.blog"],
    ["13:05", "M", "Inbox (3) — Mail", "mail.example"],
    ["11:47", "C", "Week 48 — Calendar", "calendar.example"],
    ["09:12", "N", "Groceries — Notes", "notes.example"],
  ];
  return (
    <div className={s.history}>
      <h2>History</h2>
      <div className={s.histFind}>
        <SearchIcon />
        <span className={s.faint}>Search history</span>
      </div>
      <p className={s.histDay}>Today</p>
      <ul>
        {rows.map(([time, l, title, host]) => (
          <li key={time}>
            <span className={s.histTime}>{time}</span>
            <span className={s.mark}>{l}</span>
            <span className={s.histTitle}>{title}</span>
            <span className={s.histHost}>{host}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Icons ---------- */

function SearchIcon() {
  return (
    <svg className={s.icon} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function DownIcon() {
  return (
    <svg className={s.icon} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2.5v7.5M4.8 7 8 10.2 11.2 7M3 13.3h10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg className={s.icon} viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M2 4.5h7M12 4.5h2M2 11.5h2M7 11.5h7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="10.5" cy="4.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="5.5" cy="11.5" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
