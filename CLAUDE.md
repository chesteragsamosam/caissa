# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands
- Install dependencies: `pnpm install`
- Development server: `pnpm run dev`
- Build for production: `pnpm run build`
- Static site generation: `pnpm run generate`
- Preview production build: `pnpm run preview`

## Architecture
The project is built with Nuxt (modern structure) and deployed to GitHub Pages.

- `app/`: Frontend application code.
  - `pages/`: File-based routing.
  - `components/`: Reusable Vue components.
  - `layouts/`: Page layout wrappers.
  - `assets/`: Global styles and static assets.
  - `data/`: Static data used across the frontend.
- `server/`: Nitro server engine.
  - `api/`: API endpoints serving the frontend.
- `shared/`: Logic and types shared between the client and server.
- `workers/`: Independent edge functions or Cloudflare Workers (e.g., `digital-twin`).
- `public/`: Static files served at the root.

### Motion
Sections animate as they come into view with the `v-reveal` directive
(`app/plugins/reveal.ts`, styles under `[data-reveal]` in `main.css`):

- `v-reveal` moves the element itself.
- `v-reveal.stagger` moves its direct children one after another;
  `v-reveal.stagger="90"` sets the gap in milliseconds.

It rewinds when the element leaves the viewport, so the move plays again on
every visit rather than once per page load. Nothing is hidden until the
directive runs in the browser, and it opts out entirely under
`prefers-reduced-motion`, so the prerendered page is always the finished
layout. A hover transition on the same element would override the reveal's
own `transition`, so keep the two off each other.

The name section on `/about/` reads its letters from `brand.letters` in
`shared/brand.ts`; the same list sets the short phrase under the home page
statement. Change the acronym there and both follow (along with the JSON-LD
and the AI twin's prompt, which use `brand.meaning`). The copies in
`public/llms.txt`, `public/llms-full.txt` and `README.md` are hand-written
and need updating too.

### Live demos
Twelve fictional businesses, each with its own assistant, website and visual
identity. Everything about one demo lives in `shared/demos/<slug>.ts`: the
data the assistant answers from, its `meta` (titles, audience, starters,
scripted previews), and `buildPrompt()`. `shared/demos/types.ts` holds the
slug order (that is the order on the page), and `index.ts` and `prompts.ts`
register it.

To add a demo:
1. Write `shared/demos/<slug>.ts`, then add the slug to `DEMO_SLUGS`, the
   theme to `DemoTheme`, and the module to `index.ts` and `prompts.ts`.
2. Add it to `DEMO_DISCIPLINES` in `shared/brand.ts`.
3. Draw its fictional website in `app/components/demo/sites/<Theme>.vue` and
   list it in `app/components/demo/Site.vue`.
4. Add its chat theme to `app/assets/css/demo-themes.css`, reusing the font
   families already loaded in `nuxt.config.ts`.
5. Rebuild the Open Graph cards: `node scripts/og/make-og.cjs`.

Assistants can append a fenced block to a reply (`booking`, `quote`,
`ticket`, `status`, `lead`, `products`). They are parsed in
`app/utils/demoBlocks.ts` and drawn by the cards in `app/components/demo/`.
The two retrieval demos (`docs-copilot`, `policy-copilot`) search their own
documents through `shared/demos/retrieval.ts` and cite what they used.

### Spam and abuse
The quote form and chat API are public, so they are guarded in layers. The
rules and the one-time Turnstile setup are in `docs/SETUP.md` ("Spam and abuse
protection"). When changing them:

- `shared/inquiry.ts` holds the form's field names and spam rules
  (`HONEYPOT_FIELD`, `FILL_FIELD`, `TURNSTILE_FIELD`). The form
  (`InquiryForm.vue`), the Worker and the dev route all depend on them, so
  change them together.
- Spam gets a fake success (`{ ok: true }`), never an error, so bots learn
  nothing. Only a missing field, a Turnstile failure or a rate limit says no.
- Show your address with `<SiteEmail>`, not a hard-coded `mailto:`, and keep it
  out of JSON-LD, so it stays out of the prerendered HTML.

### Brand assets
The logo is the "Board Core" mark. There is one canonical geometry and new
artwork must use it rather than redrawing it:

- `app/components/site/Mark.vue` — the mark on the site, drawn in parts so it
  can animate. Motion lives in `app/assets/css/mark.css`; its base rules are
  the finished logo, so the static mark is always correct.
- `public/brand/svg/` — the vector masters (mark, lockups, tiles, avatars),
  each in standard and reversed form. `public/logo.svg` is the same mark.
- `public/brand/png/`, `public/brand/social/` — exports of those masters.

Current geometry: the circuit trace is `M73 60H97` and the node is a ring at
`cx=105 r=7.5` with a filled `r=3.4` centre. The hairline between the ring and
the notches is cut out by a mask rather than painted, on light and dark alike,
so it shows the ground behind the mark and is truly empty in a transparent
export. Older artwork has the trace
running under the board (`M60 60H103`) and a hollow node — that version is
retired. When in doubt, copy a file from `public/brand/svg/` instead of
hand-writing the paths.

The design canvas "CAISSA Logo Concepts" is upstream of all of this: logo,
motion sheets, website mockups and the Facebook post set. Check it before
designing anything new, and keep it and the repo in step.

Regenerating after a mark change:
- Open Graph images: `node scripts/og/make-og.cjs`
- Brand kit and social covers: generated outside the repo; see
  `public/brand/README.txt`.

### Tech Stack
- **Framework:** Nuxt
- **Language:** TypeScript
- **Styling:** Tailwind CSS (via `@tailwindcss/vite`)
- **Deployment:** GitHub Pages (via `nitro` preset)
- **External APIs:** OpenRouter API for AI functionality.
