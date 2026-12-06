# Bookata

Curated children's and young adult book recommendations by age and reader type, live at
[bookata.es](https://bookata.es). Next.js 16 (App Router, fully static), TypeScript, Tailwind CSS 4.
Every recommendation links to Amazon through an affiliate link.

Product rules and working conventions for Claude Code are in `CLAUDE.md`; product docs in `docs/`.

## Setup from scratch

Needs Node.js 22, Python 3.12 or newer, and git, on macOS, Linux or Windows.

```bash
git clone https://github.com/Josedapo/bookata.git
cd bookata
npm ci
npx playwright install chromium
python3 -m venv .venv
.venv/bin/pip install -r scripts/requirements.txt
npm test
```

On Windows (PowerShell) use `python -m venv .venv` and `.venv\Scripts\pip install -r scripts\requirements.txt`,
and run the Python scripts with `.venv\Scripts\python`. Set `PYTHONUTF8=1` before running them so files
are read and written as UTF-8.

`npm test` passing means the setup is complete. Then open Claude Code in this folder.

## Commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | Development server. Shares `.next/` with the build: rebuild before `npm start`. |
| `npm run build` | Production build (275 static pages plus sitemap, robots, llms.txt, search index). |
| `npm start` | Serves the last build. |
| `npm run lint` | ESLint (`eslint .`, flat config in `eslint.config.mjs`). |
| `npm test` | Safety net, about 30 s. See below. |
| `npm run test:update` | Re-pins the goldens after an approved output change. |

Pushing `main` deploys production on Vercel.

## Data pipeline

The catalogue is curated in `scripts/source/Bookata_def.xlsx`. The Python scripts run from the
repo's `.venv` (see Setup): `.venv/bin/python scripts/<script>.py`.

1. `scripts/build-books.py` writes `src/data/books.json` and `src/data/sections.json` from
   the Excel. It keeps covers already resolved, by ISBN. Never edit either file by hand.
2. `scripts/resolve-covers.py` resolves Amazon covers for new books only (network: follows
   each amzn.to link). Covers must stay on `m.media-amazon.com`: it is the only host allowed in
   `images.remotePatterns` (`next.config.ts`); any other host answers 400 from the optimizer.
3. `scripts/build-hero.py`, then `scripts/build-og.py`, after adding books: hero
   backdrop (network: downloads the catalogue covers) and default share image.

## Safety net

`npm test` (vitest) builds the site offline from a clean `.next` (Google Fonts served from
`tests/fixtures/fonts`, clock frozen) and compares it with `tests/golden/`: SHA-256 of every page,
RSC payload and route body; a per-page content extract (title, meta, links, headings, JSON-LD,
anchors, image targets, visible text); the data functions over all books; `build-books.py`
rebuilding both data files byte for byte; and a Playwright smoke on `next start` with every
external request blocked (key pages, cover host, consent: no gtag.js before Aceptar).

It uses the repo's own Playwright (Chromium installed with `npx playwright install chromium`) and the
repo's `.venv`. `BK_PLAYWRIGHT` (a `node_modules` folder) and `BK_PYTHON` (a Python with openpyxl)
override them.
