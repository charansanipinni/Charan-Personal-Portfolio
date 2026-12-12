# Charan Sanipinni — personal portfolio

A React portfolio for Charan's AI automation, website collaboration, and content work. It preserves the original design, supplied project media, five project case studies, workflow walkthroughs, and email/WhatsApp inquiry handoff.

## Run locally

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. `npm run check` builds the production site and verifies the rendered page, assets, navigation, project dialogs, filters, workflow controls, and inquiry behavior.

## Source layout

- `src/App.jsx`: React state, dialogs, inquiry handoff, reading progress, and badge motion.
- `src/Layout.jsx`: page sections and React event handlers.
- `src/data.js`: project case studies and workflow walkthrough examples.
- `src/styles.css` and `src/experience.css`: responsive visual design.
- `public/assets/`: portrait, original workflow screenshots, supplied website recordings, fonts, licenses, and supporting images.
- `index.html`: document metadata and React mount point.
- `vercel.json`: Vite preset, `npm run build`, and `dist` output.

## Vercel deployment

Import `charansanipinni/Charan-Personal-Portfolio` with the repository root (`./`) as the Root Directory. The checked-in `vercel.json` selects the Vite preset, runs `npm run build`, and serves `dist/`. No environment variables are needed. The old deployment failed because Vercel expected `public/` as the output directory while the previous build only ran validation scripts; the React build now creates `dist/index.html` and compiled assets.

The inquiry form prepares a message for the visitor's email or WhatsApp app, or copies it to their clipboard. It does not send or store submissions. Project artwork and recordings retain the provenance described in `CONTENT_SOURCES.md`; the workflow walkthrough is illustrative and does not call live services.

## Validation

On 23 November 2026, `npm run check` passed locally. A local Vite server returned HTTP 200 for the page, portrait, and a website recording. The browser preview tool was unavailable, so visual browser QA could not be completed in this environment.

## Redesign — 12 December 2026

See the matching section in PROJECT_CONTEXT.md. `npm run check` passed after the redesign. Desktop (1440 px) and mobile (375 px) layouts, the workflow walkthrough, case-study dialogs, the inquiry dialog and the mobile menu were checked in a browser.

## Cinematic redesign — 12 December 2026

- Hero: giant name behind a cut-out portrait (`public/assets/photos/charan-cutout*.webp`).
- Motion: `src/motion.js` (GSAP ScrollTrigger + Lenis, lazy-loaded, skipped for reduced motion).
- Photos: `public/assets/photos/`, listed in `gallery` in `src/data.js`.
- Fonts: `bricolage.woff2` and `instrument-sans.woff2` (OFL licences alongside).
