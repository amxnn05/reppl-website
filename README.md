<p align="center"><img src="src/app/icon.svg" width="96" alt="rippl"></p>

# rippl website

The landing page for [rippl](https://github.com/amxnn05/rippl), a small, fast, private web browser.
Live at **[ripplbrowser.web.app](https://ripplbrowser.web.app)**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/preview-dark.png">
  <img src=".github/preview-light.png" alt="The hero's working model of rippl's window: a column of tabs beside the page as a card">
</picture>

## What's here

- `/`: the landing page, with a working model of rippl's window (four clickable tabs, drawn from
  the app's own `look.rs` palette and sizes) that grows on scroll.
- **New** (first section, linked from the hero's badge): rippl's two newest features, large, each
  with a small animated model:
  - **Videos at their best** (`Ctrl+Shift+Y`): the highest resolution and frame rate, as `.mp4`.
  - **One site, one row** (`Ctrl+Alt+G`): a site's tabs folding into one row of tiles.

  Their text is `highlights` in `content.ts`; the models are in `src/components/Highlights.tsx`.
- `/roadmap`, `/privacy`, `/license`: built from rippl's roadmap, privacy notes and MIT license.

All the words live in [`src/content.ts`](src/content.ts). Edit that one file; the layout adapts.

Next.js 16 (static export), TypeScript, plain CSS, [Lenis](https://github.com/darkroomengineering/lenis)
for smooth scrolling. Light by default, with a dark theme the visitor can pick.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

`next start` doesn't work with a static export; to preview a build, serve `out/`
(for example `npx serve out`).

## Deploy

Firebase Hosting (project `rippl-a7e8d`, site `ripplbrowser`). The build runs before every deploy:

```sh
npx firebase-tools deploy --only hosting
```
