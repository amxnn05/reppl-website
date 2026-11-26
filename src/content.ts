// Everything the page says lives here. Edit freely; the layout adapts.

export const site = {
  name: "rippl",
  version: "0.1",
  year: 2026,
  description:
    "rippl is a small, fast, private web browser. No account, no telemetry, no server.",
  repo: "https://github.com/amxnn05/rippl",
  nav: [
    { label: "Features", href: "#features" },
    { label: "Speed", href: "#speed" },
    { label: "Privacy", href: "#privacy" },
    { label: "Download", href: "#download" },
  ],
};

export const hero = {
  badge: "Now available on Linux",
  line1: "A browser,",
  line2: "shipped as a",
  emphasis: "browser.",
  body: "Small, fast and private. A column of tabs, one field, and the page — nothing else between you and the web.",
  primary: { label: "Download for Linux", href: "#download" },
  secondary: { label: "View source", href: site.repo },
};

export type Platform = {
  name: string;
  status: "available" | "soon";
  detail: string;
  href?: string;
};

export const platforms: Platform[] = [
  { name: "Linux", status: "soon", detail: "Arch · Flatpak · from source", href: "#download" },
  { name: "Windows", status: "soon", detail: "In the works" },
  { name: "macOS", status: "soon", detail: "In the works" },
  { name: "Android", status: "soon", detail: "In the works" },
];

export const pillars = [
  { title: "Small", text: "A 1.2 MB binary on the system's own WebKit.", href: "#speed" },
  { title: "Fast", text: "Ready in a third of a second.", href: "#speed" },
  { title: "Private", text: "Nothing leaves but the pages you open.", href: "#privacy" },
];

export const stats = [
  { value: 1.2, decimals: 1, unit: "MB", label: "Binary size, on the system's WebKitGTK" },
  { value: 0.35, decimals: 2, unit: "s", label: "From launch to ready" },
  { value: 0.5, decimals: 1, unit: "s", label: "To a first page" },
  { value: 130, decimals: 0, unit: "k", label: "Blocking rules compiled into WebKit" },
];

export const memory = {
  title: "Ten heavy sites, background tabs asleep.",
  unit: "MB",
  rows: [
    { name: "rippl", value: 950, ours: true },
    { name: "Brave", value: 1245 },
    { name: "Chromium", value: 1489 },
  ],
};

export const features = [
  {
    title: "Tabs that sleep",
    text: "A tab unseen for thirty minutes gives its memory back, and returns exactly where you left it.",
  },
  {
    title: "Shield",
    text: "EasyList, EasyPrivacy and uBlock Origin's lists, compiled into WebKit's own filters. No script in pages.",
  },
  {
    title: "Lazy restore",
    text: "Tabs from your last session cost nothing until you click them.",
  },
  {
    title: "One field",
    text: "Open tabs, bookmarks and history as you type, ranked by how you actually use them.",
  },
  {
    title: "Reading mode",
    text: "Just the words. It runs no script, so the page can't run any either.",
  },
  {
    title: "Your keyring",
    text: "Passwords live in your system keyring, never in rippl's files, and nothing fills on its own.",
  },
];

export const privacy = {
  statement: "Nothing leaves your machine except the pages you open.",
  rows: [
    { label: "HTTPS", text: "Every request upgraded to HTTPS." },
    { label: "GPC", text: "Global Privacy Control sent on every request." },
    { label: "Cookies", text: "Third-party cookies blocked. Cross-site pings blocked." },
    { label: "Search", text: "DuckDuckGo by default — or Brave, Startpage, Mojeek, Qwant, your own SearXNG." },
    { label: "Account", text: "There isn't one. No telemetry, no server." },
  ],
};

export const install = {
  title: "Get rippl.",
  note: "Linux today. The rest are on their way.",
  command: "test beta version from github",
};

export const footer = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Speed", href: "#speed" },
        { label: "Privacy", href: "#privacy" },
        { label: "Download", href: "#download" },
      ],
    },
    {
      title: "Project",
      links: [
        { label: "Source", href: site.repo },
        { label: "Roadmap", href: `${site.repo}/blob/craft/docs/roadmap.md` },
        { label: "Privacy notes", href: `${site.repo}/blob/craft/docs/privacy.md` },
        { label: "License", href: `${site.repo}/blob/craft/LICENSE` },
      ],
    },
  ],
};
