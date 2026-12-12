# Portfolio project context

Recovered from the repository on 16 November 2026 after the original chat was deleted. The original conversation itself is unavailable. This document preserves the facts and direction recorded in the surviving project files.

## Purpose and audience

Build Charan Sanipinni's personal portfolio for potential freelance clients, collaborators, and people following his creator journey. Lead with AI automation; support it with website collaboration and content creation. Visitors should understand what he does, explore concrete work, and start a conversation.

Core message: **Less busywork. More possibilities.**

Voice: curious, practical, approachable, ambitious. Explain the work in clear language, and use the projects to substantiate the offer.

## Visual direction

Reference: https://plucky-listening-889962.framer.app/

Retain the reference's icy blue atmosphere, oversized typography, hanging portrait badge, spacious composition, and personal character. Create an original portfolio using Charan's own identity, projects, and recommendation. Local Antonio and Inter fonts, ink-colored text, soft blue surfaces, thin rules, and a dark workflow panel form the current visual system.

The badge supports two-axis pointer dragging on mouse and touch, a stretching tether, and a damped bounce on release. Reduced-motion users retain a readable static badge. Mobile layouts prioritize readable copy and stacked project content.

## Grounded content

- Name: Charan Sanipinni.
- Work: AI automation, freelance website collaboration, business growth support, and content creation about personal experience, updates, career guidance, and creator skills.
- The Content Engine: supplied n8n architecture connecting a scheduled trigger and Google Drive videos to AI-generated titles, descriptions, SEO tags, short scripts, YouTube, Slack, and WhatsApp.
- Hidden Muses: supplied daily story discovery architecture with history loading, exclusion lists, AI research, email digest formatting, and no-repeat logging.
- Tatsyana Wade collaboration: supplied website collaboration context and recommendation. Travel coaching and safety website at https://tatsyana.store.
- The project SVGs are illustrations. Workflow walkthroughs are demonstrations of architecture, without live integrations or execution claims.
- Contact and social links are recorded in CONTENT_SOURCES.md and `src/Layout.jsx`. Preserve those exact destinations unless Charan supplies replacements.

Do not invent metrics, clients, accomplishments, certifications, executions, or testimonials. Consult CONTENT_SOURCES.md for provenance and verification limits.

## Visitor journey

1. Hero: identify Charan and the benefit of his work.
2. Selected projects: filter automation and website work; open detailed case studies.
3. Workflow walkthrough: explore both automation architectures in four steps.
4. Services and process: explain scope and collaboration.
5. About and creator story: introduce the person behind the work.
6. Supplied client recommendation and FAQs.
7. Contact: prepare an email or WhatsApp inquiry, or copy a brief.

The inquiry form has no backend. It prepares text for a visitor-controlled handoff; it does not submit or store inquiries.

## Technical map

- `index.html`: document metadata and React mount point.
- `src/Layout.jsx`: page structure and event handlers.
- `src/App.jsx`: state, case study and inquiry dialogs, reading progress, and badge interaction.
- `src/data.js`: supplied project descriptions and workflow examples.
- `src/styles.css` and `src/experience.css`: visual design and responsive layout.
- `public/assets/`: supplied portrait, workflow artwork, website recordings, fonts, and licenses.
- `npm run dev`: local Vite preview. Use `npm.cmd` on Windows if PowerShell blocks `npm.ps1`.
- `npm run check`: production build, rendered output checks, and interaction checks.
- `npm run build`: creates the deployable `dist/` directory for Vercel.
- `vercel.json`: selects Vite and its `dist/` output directory.
- .openai/hosting.json retains the existing Sites project identity. Preserve its project_id and current audience.

## Continuing the project

Read this file, CONTENT_SOURCES.md, and README.md first. Inspect the current implementation before changing it. Use a review loop: understand the request, implement a focused improvement, check the real result, then refine observed issues. Record material changes and deployment status in README.md. Preserve the existing project rather than creating another Site.


16 November media update: gallery expanded to seven entries, with two supplied website recordings, Tatsyana’s actual hero screenshot and feedback evidence, and two labeled AI automation concepts. Instagram corrected to charan_sanipinni. Consult the newest CONTENT_SOURCES.md and README.md sections for provenance and verification limits.


## Authentic work and focused layout — 16 November 2026

Removed Lead Desk and Inbox Assist from the gallery and case studies. The five supplied projects remain, with the original Content Engine and Hidden Muses screenshots now displayed using CSS framing (source images unchanged). Simplified explanatory maps remain in their case studies. Consolidated Tatsyana’s repeated testimonial cards into one launch quote with her original feedback visible and the launch post linked. No invented speakers or endorsements. Changed all authored branding to Charan Sanipinni; historic source screenshots remain unedited. Folded the duplicate creator section into About, removed the redundant proof strip, and refined responsive spacing, hover transitions, dialog entry, and modal scroll locking with reduced-motion support.


## Professional redesign — 12 December 2026

Rebuilt the visual design for a cleaner, Framer-inspired feel: floating glass navigation, a portrait hero with a small animated n8n node chain, tools marquee, two-column project grid with a pointer-following "View project" label, a dark interactive workflow walkthrough, services, process, about, a single client quote, an animated FAQ and a dark contact section. Inter is now the only typeface (Antonio removed). The draggable badge was removed.

Removed the Tatsyana Wade project and every link to tatsyana.store, because the domain no longer loads. Her written feedback is kept as the site's testimonial, with the original message image linked. Behance was removed from the footer because the profile has no projects. Threads now links to @charan_sanipinni (the old @charan__sanipinni__ handle does not exist) and Facebook links directly to facebook.com/GrowWithCharan.

Link previews used https://charan-personal-portfolio-three.vercel.app/ at the time and `assets/og-image.jpg` (1200×630). The hero portrait is served as `charan-portrait.webp` (41 KB instead of the 1.8 MB PNG). `content-engine-workflow.jpg` is a crop of the original phone screenshot without its black bars; the uncropped original is still linked from the case study.

## Cinematic redesign — 12 December 2026 (second pass)

Visual system now comes from Charan's own coastal photos: sea mist `#e6ecea`, deep water `#0a2321`, turquoise tide `#0e8a84` and a golden-hour accent `#f4b73f`, used sparingly. Typefaces are self-hosted Bricolage Grotesque (display, condensed at weight 800) and Instrument Sans (body); Inter and `charan-portrait.webp` were removed.

The hero puts a giant "CHARAN" behind a background-removed cut-out of the studio portrait (`assets/photos/charan-cutout.webp`, plus a 640px version), fading into the page. After it: a statement whose words light up on scroll, a tools marquee, sticky project cards that stack and dim, the workflow walkthrough, a pinned sideways photo gallery ("Away from the screen"), services, process, about with the B&W portrait, the client quote, FAQ and a dark contact section that ends in a "SANIPINNI" wordmark.

Motion lives in `src/motion.js`: Lenis smooth scrolling and GSAP ScrollTrigger, loaded on demand only when IntersectionObserver exists and reduced motion is off. Everything animates transforms and opacity only. Scroll reveals are hidden only under the `can-animate` class that `index.html` sets, with a 5-second fallback, so content never stays invisible if the script fails. The reference video's statistics were deliberately not copied; no metrics are invented.

## Follow-up — 12 December 2026

- Removed the "Away from the screen" photo gallery and the six photos only it used.
- The workflow section is now "What an automation actually does": a one-line summary, a before/after comparison, all four steps visible at once in plain words (It notices, AI writes, It publishes, It reports), and the step detail below.
- The Vercel project is now named `charan-portfolio`. `charan-portfolio.vercel.app` was already taken by another account, so the site lives at https://charan-sanipinni-portfolio.vercel.app/ and the old `-three` address redirects there. Canonical and link-preview URLs point to the new address; `og-image.jpg` was regenerated from the new hero.
- Opening a link with a section hash (for example `/#work`) now scrolls to that section on load.
