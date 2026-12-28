# Bookata - Project Instructions for Claude

Answer the product owner in Spanish. Keep replies short and concrete.

## Project Overview

Bookata (bookata.es): curated children's and young adult book recommendations site for Spanish-speaking parents, Amazon affiliate links, no accounts.

## Who does what

- The product owner maintains the site alone, with Claude Code on Windows, and decides what changes. Joseda no longer edits or pushes.
- The GitHub repo, the Vercel project, the domain, Google Analytics belong to another account (Joseda's). The owner has collaborator access to this repo only. Deploy failure emails go to Joseda: if a push does not appear on bookata.es after a few minutes, tell the owner to ask him.
- **Run `git pull` before starting any change**, in case the repo changed elsewhere.

## Deploy

- Pushing to `main` deploys production on Vercel (bookata.es) within a few minutes. There is no staging.
- Changes go straight to `main`. Only for very large changes (a full redesign, etc.) push first to another branch: Vercel builds a preview URL for the owner to review. Merge to `main` when it looks right.
- Before every push to `main`: show the owner what changes and wait for an explicit yes; `npm run lint` and `npm test` must pass. After it, check that the deploy succeeded and the change is live.

## Analytics and consent

- **Analytics:** GA4 id `G-DBKB5VF49W` is committed in `src/lib/analytics.ts` and used whenever `NEXT_PUBLIC_GA_ID` is unset; set the variable only to point a build at another property (staging).
- **Consent Mode basic mode, never advanced.** gtag.js is only downloaded after Aceptar in `ConsentBanner`; calls made before are held and replayed after consent and config (`src/app/layout.tsx`). Advanced mode's cookieless pings fail the AEPD reading of EDPB guidelines 2/2023.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack build, fully static) + TypeScript + Tailwind CSS 4. Design tokens in `src/app/globals.css` under `@theme`
- **Fonts:** Outfit (display) + Inter (body)
- **Data:** static JSON (`src/data/books.json`), no database
- **Book covers:** Amazon direct images at `_SX500_` (via ASIN from the affiliate link). Fallback: placeholder card with title
- **Book data pipeline:** the curated source is `scripts/source/Bookata_def.xlsx`; `scripts/build-books.py` parses it into `books.json`. Rebuild **preserves already-resolved cover URLs by ISBN**, so `scripts/resolve-covers.py` only needs re-running for genuinely new books. Never derive covers from ISBN-10: Amazon returns a 43-byte empty GIF for many titles, so the resolver follows each `amzn.to` link to the real ASIN and validates the image. Sections are curated per age range: the same script writes `src/data/sections.json`, which `config.ts` imports. Never edit either JSON by hand
- **Content advisories:** the "Antes de comprarlo" box on a book page comes from `src/data/advisories.ts`, keyed by slug. The wording is the owner's; keep its recommended age consistent with the book's age range in the Excel
- **Affiliate links:** every new book's Amazon link must carry the same affiliate tag as the existing ones; check an existing link in the Excel before adding books
- **Hero backdrop:** `scripts/build-hero.py` composes it from real covers; re-run after adding books
- **School plan API:** `src/app/api/plan-lector/` holds the only two on-demand routes, a Google Books proxy (needs the secret `GOOGLE_BOOKS_KEY`; without it the search falls back to Open Library) and a proxy for Google's covers. Pupils' browsers must never call Google Books directly
- **School plan is closed to the public until launch:** visitors only see the entrance with a "Próximamente" dialog. `ABIERTO` in `public/plan-lector/app.js` opens it on localhost and for the owner's private link (only its hash is in the repo; never commit the code itself). It is a curtain, not security
- **Cover host:** `next.config.ts` `images.remotePatterns` allows only `m.media-amazon.com`. A cover on any other host gets a 400 from the image optimizer; a new host needs a new remote pattern, which also widens what anyone can make the optimizer fetch

## Commands

Full setup and detail in `README.md`.

- `npm run dev`, `npm run build`, `npm run lint` (`eslint .`). `dev` shares `.next/` with the build
- `npm test`: safety net, about 30 s, offline (build goldens, content extract, data goldens, `build-books.py` golden, Playwright smoke with the consent probe)
- `npm run test:update` re-pins the goldens. Use it only after a change whose visible output is intended (a new book, a copy change, a design change), never to silence a failure nobody understands
- On Windows the byte layer (`build-hashes.json`) is skipped: Windows builds are not byte-stable, and production builds on Linux. So `test:update` on Windows cannot re-pin it, and it is stale since commit f3c98bb. On macOS or Linux, check the change and run `npm run test:update` once to re-pin it
- Python scripts run from the repo's `.venv` (`.venv/bin/python scripts/build-books.py`)

## Docs

- `docs/mlp-scope.md` - page architecture (URLs), curated sections, deferred scope
- `docs/redesign-2026-09.md` - the 2026-09 visual and UX redesign: brief, decisions, what is still pending

## Important Rules

- Book recommendations must be genuine: never include a book just to fill a slot
- Collections in `COLLECTIONS` (`config.ts`) must map to sections that already exist in `SECTIONS`. A collection with no backing sections resolves to zero books and is deliberately not rendered or generated. Populate it by adding a section in the source Excel, never by hand-picking titles
- Do not use scroll-linked CSS animations (`animation-timeline: view()`) with an opacity-0 start frame. On a tall enough viewport, or a page that cannot scroll, the section never enters the range and stays permanently invisible. See `docs/redesign-2026-09.md`
- This repo is public: never commit secrets, keys or personal data. `.env*` files are ignored except `.env.example`
