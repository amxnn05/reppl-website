// Everything the page says lives here. Edit freely; the layout adapts.

export const site = {
  name: "rippl",
  version: "1.0",
  year: 2026,
  description:
    "rippl is a small, fast, private web browser. No account, no telemetry, no server.",
  repo: "https://github.com/amxnn05/rippl",
  nav: [
    { label: "New", href: "#new" },
    { label: "Speed", href: "#speed" },
    { label: "Features", href: "#features" },
    { label: "Privacy", href: "#privacy" },
    { label: "Download", href: "#download" },
  ],
};

export const hero = {
  badge: "1.0 beta · macOS, Windows and Linux",
  news: { label: "New: rippl 1.0 beta on macOS and Windows", href: "#download" },
  line1: "A browser,",
  line2: "shipped as a",
  emphasis: "browser.",
  body: "Small, fast and private. A column of tabs, one field, and the page — nothing else between you and the web.",
  primary: { label: "Download the beta", href: "#download" },
  secondary: { label: "View source", href: site.repo },
};

export type Platform = {
  name: string;
  status: "available" | "soon";
  detail: string;
  href?: string;
};

export const platforms: Platform[] = [
  { name: "macOS", status: "available", detail: "Apple silicon and Intel · .dmg", href: "https://github.com/amxnn05/rippl/releases/latest/download/rippl-macos-universal.dmg" },
  { name: "Windows", status: "available", detail: "Windows 10 and 11 · installer", href: "https://github.com/amxnn05/rippl/releases/latest/download/rippl-windows-x64-setup.exe" },
  { name: "Linux", status: "available", detail: "Flatpak · Arch · from source", href: "https://github.com/amxnn05/rippl/releases/latest/download/rippl-linux-x86_64.flatpak" },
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

// The newest things, shown first and large.
export const highlights = {
  title: "Two new things",
  emphasis: "worth a keystroke.",
  items: [
    {
      kind: "video" as const,
      keys: ["Ctrl", "Shift", "Y"],
      title: "Videos at their best.",
      text: "Paste a link from YouTube, Vimeo or a thousand other sites and press Return. You get the highest resolution at the highest frame rate, with the best sound, as one .mp4. Shift+Return keeps only the sound.",
      points: ["Up to 4K at 60 fps, HDR when there is", "Pause, resume, cancel", "Through yt-dlp, on your machine"],
    },
    {
      kind: "group" as const,
      keys: ["Ctrl", "Alt", "G"],
      title: "One site, one row.",
      text: "Every tab of a site folds into a single row as tall as a tab, with a small tile for each page. Click a tile to go to it. Press the keys again, or right-click a tab, to spread them out.",
      points: ["From a tab's menu too", "Kept across restarts", "Ends by itself at one tab"],
    },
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
  note: "rippl is in beta on every system: expect rough edges, and tell us what breaks. One line installs rippl, and yt-dlp, ffmpeg and Deno for downloading videos.",
  commands: [
    { label: "macOS · Linux", command: "curl -fsSL https://ripplbrowser.web.app/install.sh | sh" },
    { label: "Windows · PowerShell", command: "irm https://ripplbrowser.web.app/install.ps1 | iex" },
  ],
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
        { label: "Roadmap", href: "/roadmap" },
        { label: "Privacy notes", href: "/privacy" },
        { label: "License", href: "/license" },
      ],
    },
  ],
};

/* ---------- Pages: /roadmap, /privacy, /license ---------- */

export const roadmapPage = {
  label: "Roadmap",
  title: "Where rippl is,",
  emphasis: "and where it's going.",
  lede: "rippl is built in phases, each one finished and measured before the next begins. Here is what's shipped, what's next, and what's deliberately left out.",
  shipped: [
    { title: "The basics", text: "The field, tabs, keyboard shortcuts, your session restored, private tabs." },
    { title: "Memory", text: "Lazy restore, tabs that sleep, reacting to memory pressure, per-process limits and heap trimming." },
    { title: "Shield", text: "Ads and trackers blocked inside WebKit, private defaults, private search engines." },
    { title: "Everyday", text: "History with ranked suggestions and inline completion, bookmarks, downloads, find in page, permission prompts, light and dark." },
    { title: "Extras", text: "Pinned tabs, reading mode, hiding anything on a page for good, history, bookmarks and settings as pages, bookmark import." },
    { title: "Passwords", text: "Kept in the system keyring, saved only after a sign-in works, never filled without a click." },
    { title: "More", text: "Split view, bookmark folders, settings edited from their own page, HTTPS-only, Global Privacy Control." },
    { title: "Shipping", text: "Logo, desktop entry, AppStream, default browser, links from other apps, install script, Arch and Flatpak packages, a welcome page." },
    { title: "Videos", text: "Ctrl+Shift+Y, paste a link, Return: the highest resolution and frame rate, as .mp4, through yt-dlp, with pause, resume and cancel." },
    { title: "Polish", text: "One site's tabs as one row (Ctrl+Alt+G), Shield off for a site in a moment, split views kept across restarts, the web cache kept under 512 MB." },
    { title: "Everywhere (1.0 beta)", text: "macOS on the system's WebKit, Windows on WebView2, one install command on each that brings yt-dlp, ffmpeg and Deno too." },
  ],
  next: [
    { title: "The rest on macOS and Windows", text: "Peek, reading mode, hiding elements, saved passwords, the AI add-on, sync, more windows: what Linux has, there too." },
    { title: "Signed builds", text: "Signed by Apple and Microsoft, so a download from the browser opens without a warning." },
    { title: "Fingerprinting defences", text: "rippl's own, on top of what WebKit already does." },
    { title: "Sleeping tabs across restarts", text: "Tabs that come back with their history without loading first." },
    { title: "More from the video bar", text: "A quality picker, subtitles and playlists." },
  ],
  ideas: [
    "WPE WebKit instead of WebKitGTK, for a lighter UI process.",
    "A lighter renderer for the UI on hybrid-GPU laptops.",
    "Keeping sleeping tabs' state across restarts.",
  ],
  outOfScope: [
    { title: "Chrome extensions", text: "WebKit has no WebExtensions API rippl can use, on any of the three systems." },
    { title: "Accounts or a server", text: "No sync service, no sign-in, nothing of ours to send data to." },
    { title: "An auto-updater", text: "Run the install command again to update. On Linux, Flatpak keeps rippl up to date." },
  ],
};

export const privacyPage = {
  label: "Privacy notes",
  title: "Nothing about you,",
  emphasis: "because there's nowhere for it to go.",
  lede: "rippl has no account, no server, no telemetry, no crash reporting and no analytics. This page lists every request it makes, and every protection that's on.",
  leaves: [
    { what: "The pages you open", when: "When you open them", to: "Those sites, minus what Shield blocks." },
    { what: "Your search", when: "When you press Return (or as you type, if you turn suggestions on)", to: "Your search engine. DuckDuckGo by default." },
    { what: "Files you download", when: "When you download them", to: "The site they come from. Saved to your Downloads folder." },
    { what: "A video you download", when: "Only when you press Return in Ctrl+Shift+Y's bar", to: "The video's site, asked by yt-dlp on your machine. Nothing of rippl's goes with it: no cookies, no history." },
    { what: "yt-dlp, ffmpeg and Deno", when: "When the install command runs, or the first time you download a video if they aren't there; yt-dlp checks for its own update at most once a week", to: "GitHub (yt-dlp, Deno, ffmpeg for Windows and Linux) and ffmpeg.martin-riedl.de (ffmpeg for macOS). Plain downloads; nothing about you." },
    { what: "Filter-list updates", when: "First launch, then when older than four days", to: "easylist.to and uBlock Origin's lists: plain requests, no cookies." },
    { what: "Site icons", when: "When a page names its icon", to: "The site itself, as part of loading it." },
    { what: "Anything else", when: "Never", to: "No update check, no phone-home, no favicon service, no safe-browsing lookup." },
  ],
  engines: [
    { name: "DuckDuckGo", why: "The default. Mature, private by policy, good results." },
    { name: "Brave Search", why: "Its own independent index, no profiling." },
    { name: "Startpage", why: "Google's results, fetched for you so Google doesn't see you." },
    { name: "Mojeek", why: "Its own index, no tracking, based in the UK." },
    { name: "Qwant", why: "Based in the EU, under GDPR." },
    { name: "Your own SearXNG", why: "The strongest option: nobody but you sees your searches." },
  ],
  enginesNote: "rippl adds no tracking parameters to searches. Google isn't on the list: you can visit it like any site, but rippl never sends your searches there on its own.",
  protections: [
    { title: "Shield", text: "EasyList, EasyPrivacy and uBlock Origin's lists (~130k rules) block ads and trackers inside WebKit before any request is sent." },
    { title: "No third-party cookies", text: "A site embedded in another site's page can't set or read cookies." },
    { title: "Tracking prevention", text: "WebKit's Intelligent Tracking Prevention partitions or purges the storage of cross-site trackers." },
    { title: "HTTPS-only", text: "Every request to a public host is upgraded before it leaves. If a site has no HTTPS, rippl tells you." },
    { title: "Global Privacy Control", text: "Every request says \u201cdo not sell or share my data\u201d, which laws like the CCPA treat as an opt-out." },
    { title: "Click IDs removed", text: "fbclid, gclid and twenty others are stripped from every address. Copying a link drops utm tags too." },
    { title: "Permissions asked, per site", text: "Camera, microphone, location, notifications and more are always asked for, never granted silently." },
    { title: "Passwords in your keyring", text: "Kept by the system keyring, never in rippl's files, and never filled without a click." },
    { title: "Local suggestions", text: "The field suggests from your own history, bookmarks and tabs. Nothing typed is sent before Return." },
    { title: "Pop-ups need a click", text: "A window a page opens on its own is refused and offered in a bar instead." },
    { title: "Private tabs", text: "Each has its own throwaway cookie jar and storage, and is never written to the session." },
    { title: "Sandboxed pages", text: "Every web process runs in a bubblewrap sandbox." },
  ],
  gaps: [
    { title: "Fingerprinting", text: "WebKit has some built-in defences. rippl adds none of its own yet." },
    { title: "WebRTC", text: "WebKit hides your local IP with mDNS, but WebRTC stays on because video calls need it." },
    { title: "Extended filter rules", text: "Shield skips the ~1,000 rules WebKit can't express. That only means blocking a little less, never breaking a page." },
  ],
};

export const licensePage = {
  label: "License",
  title: "Free to use,",
  emphasis: "free to change.",
  lede: "rippl is open source under the MIT License: use it, study it, change it and share it.",
  name: "MIT License",
  copyright: "Copyright (c) 2026 amxnn05",
  body: [
    'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
    "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.",
    'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
  ],
};
