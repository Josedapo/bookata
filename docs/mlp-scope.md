# Bookata MLP Scope (v1)

Operational reference for the pages, content architecture and curated sections. Keyword volumes are the launch estimates, not verified data.

## Core Feature

Visual catalog of children's and young adult books browsable by age range and literary genre, with curated book cards including editorial recommendation and Amazon purchase link.

## Pages and Content Architecture

**Home (1 page)**
- URL: `/`
- Keywords: libros infantiles (2,200), libros para ninos (1,600), libros juveniles (2,900)
- Purpose: Visual hub with navigation by age and genre

**Age pages (7 pages)**

| URL | Keyword target | Vol |
|-----|---------------|-----|
| `/libros-ninos-3-5-anos` | libros para ninos de 3 a 5 anos | TBD |
| `/libros-ninos-6-8-anos` | libros para ninos de 6 a 8 anos | 1,000 |
| `/libros-ninos-8-10-anos` | libros para ninos de 8 anos | 800 |
| `/libros-ninos-10-12-anos` | libros para ninos de 10 a 12 anos | 1,800 |
| `/libros-adolescentes-12-14` | libros para adolescentes de 12/13 anos | 1,100 |
| `/libros-adolescentes-14-16` | libros para adolescentes de 14/15 anos | 1,050 |
| `/libros-adolescentes-16-18` | libros para adolescentes de 16/17 anos | TBD |

**Hub page (1 page)**

| URL | Keyword target | Vol |
|-----|---------------|-----|
| `/libros-para-adolescentes` | libros para adolescentes + recomendados | 8,500 |

**Genre pages — cross-age (7 pages)**

| URL | Keyword target | Vol |
|-----|---------------|-----|
| `/libros-aventuras-juvenil` | libros aventuras juveniles | ~100 |
| `/libros-misterio-juvenil` | libros de misterio para adolescentes | 300 |
| `/libros-fantasia-juvenil` | libros fantasia juvenil | ~100 |
| `/libros-valores-juvenil` | libros valores ninos | TBD |
| `/libros-educativos-juvenil` | libros educativos ninos | TBD |
| `/libros-amor-juvenil` | libros para adolescentes de amor | 200 |
| `/libros-comic-juvenil` | comics para ninos y adolescentes | TBD |

**Book detail pages (~50-75 pages)**
- URL: `/libro/{titulo-slug}`
- Each: cover, "Por qué te va a encantar", recommended age, genre, Amazon purchase button (synopsis removed from display)

**Utility pages (2 pages)**
- `/sobre-bookata` — About page (who, why, trust)
- `/como-seleccionamos` — Selection methodology (E-E-A-T)

**Total capturable volume:** ~21,760 vol/month, almost all KD 0-4

## Sections — curated collections (per age range)

Books are grouped into editorial sections displayed as carousels on age pages. Sections are **curated per age range** (66 total across the 7 ranges, e.g. "Mucho más que fútbol" in 8-10, "Si les gustan los videojuegos" in 8-10/10-12, "Las novelas gráficas de las que todo el mundo habla" in 14-16). Each section id is `{age}--{slug}` and carries an `order` that preserves the curation order from the Excel.

Source of truth: `SECTIONS` in `bookata-app/src/lib/config.ts` (regenerate from `scripts/out/sections.json` after re-running `build-books.py`). Age pages render only the sections for their age, in `order`, that have at least one book.

## Not Now (Deferred)

- Search/advanced filters
- Social media profiles and content
- Display ads (need volume first)
- Featured listings for indie authors
- Age x genre cross pages (e.g., "libros de misterio para ninos de 10 a 12 anos")
- Thematic collections (e.g., "libros para ninos que no les gusta leer")
- "Best of" / "most sold" as separate pages
- Blog with editorial articles
- LATAM expansion
