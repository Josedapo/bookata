import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllBooks,
  getBookBySlug,
  getRelatedBooks,
  getSectionLabelsForBook,
  isSafeBet,
  ageSpanLabel,
  sortAges,
} from "@/lib/data";
import { buildPageMetadata } from "@/lib/metadata";
import { buildBookJsonLd, buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { AGE_GROUPS, GENRES, BASE_URL, GENRE_GLOW } from "@/lib/config";
import { ADVISORIES } from "@/data/advisories";
import AmazonButton from "@/components/AmazonButton";
import BookView from "@/components/BookView";
import StickyBuyBar from "@/components/StickyBuyBar";
import BookCarousel from "@/components/BookCarousel";
import Breadcrumbs from "@/components/Breadcrumbs";

const BUY_ANCHOR = "ver-precio";

export async function generateStaticParams() {
  return getAllBooks().map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return {};

  /*
    The hook runs to 350-400 characters, which was shipping as the meta
    description on all 243 book pages and truncating in results. The
    description now leads with what a parent is actually choosing on: title,
    author and recommended age, and the hook fills whatever is left.
  */
  const ages = book.ageRange
    .map((r) => AGE_GROUPS.find((ag) => ag.range === r)?.label)
    .filter(Boolean)
    .join(" y ");

  return buildPageMetadata({
    title: `${book.title} de ${book.author}`,
    description: `${book.title}, de ${book.author}. Recomendado para ${ages}. ${book.hook}`,
    path: `/libro/${book.slug}`,
    // Amazon serves these covers 500 px wide; the height varies by book, so
    // no dimensions are claimed and the crawler reads them from the image.
    image: book.coverUrl
      ? { url: book.coverUrl, alt: `Portada de ${book.title}` }
      : undefined,
  });
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  const related = getRelatedBooks(book, 14);
  const ages = sortAges(book.ageRange);
  // The breadcrumb needs a single parent: the youngest range the book fits.
  const ageGroup = AGE_GROUPS.find((ag) => ag.range === ages[0]);
  const ageSpan = ageSpanLabel(book.ageRange);
  const sectionLabels = getSectionLabelsForBook(book);
  const advisory = ADVISORIES[book.slug];

  return (
    <>
      <BookView book={book} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBookJsonLd(book)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Inicio", url: BASE_URL },
              ...(ageGroup
                ? [{ name: ageGroup.label, url: `${BASE_URL}/${ageGroup.slug}` }]
                : []),
              { name: book.title },
            ])
          ),
        }}
      />

      {/*
        Above the fold: cover, the essential facts and the price CTA. Nothing
        else comes before the button, on desktop or on mobile.
      */}
      <section className="relative overflow-hidden bg-ink">
        {book.coverUrl && (
          <div className="absolute inset-0" aria-hidden="true">
            <Image
              src={book.coverUrl}
              alt=""
              fill
              priority
              // Blurred at 3xl behind the header: a 256 px source is
              // indistinguishable from a full-width one and far lighter.
              sizes="256px"
              className="scale-150 object-cover blur-3xl brightness-[0.35] saturate-150"
            />
            <div className="absolute inset-0 bg-ink/55" />
          </div>
        )}

        <div className="shell relative z-10 pb-10 pt-19 sm:pb-14 sm:pt-28">
          <Breadcrumbs
            variant="light"
            items={[
              ...(ageGroup ? [{ label: ageGroup.label, href: `/${ageGroup.slug}` }] : []),
              { label: book.title },
            ]}
          />

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-10">
            <div className="relative aspect-2/3 w-32 flex-none overflow-hidden rounded-xl shadow-2xl sm:w-52 lg:w-60">
              {book.coverUrl ? (
                <Image
                  src={book.coverUrl}
                  alt={`Portada de ${book.title}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 128px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-ink-elevated p-4 text-center">
                  <p className="font-display font-semibold text-on-ink">{book.title}</p>
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              {isSafeBet(book) && (
                <span className="mb-2 inline-block sm:mb-3 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
                  Acierto seguro
                </span>
              )}

              <h1 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                {book.title}
              </h1>
              <p className="mt-1.5 text-base text-white/75 sm:mt-2 sm:text-lg">{book.author}</p>

              <div className="mt-3 flex flex-wrap justify-center gap-2 sm:mt-4 sm:justify-start">
                {ages.map((age) => {
                  const ag = AGE_GROUPS.find((a) => a.range === age);
                  return (
                    <Link
                      key={age}
                      href={ag ? `/${ag.slug}` : "#"}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:px-3.5 sm:py-1.5 sm:text-sm"
                    >
                      {age} años
                    </Link>
                  );
                })}
                {book.genres.map((genre) => {
                  const g = GENRES.find((gi) => gi.id === genre);
                  return (
                    <Link
                      key={genre}
                      href={g ? `/${g.slug}` : "#"}
                      className="rounded-full px-3 py-1 text-xs font-medium text-white transition-opacity hover:opacity-85 sm:px-3.5 sm:py-1.5 sm:text-sm"
                      style={{ backgroundColor: `${GENRE_GLOW[genre] ?? "#64748B"}D0` }}
                    >
                      {g?.label ?? genre}
                    </Link>
                  );
                })}
              </div>

              {/*
                The curated reason sits right next to the button: a parent who
                does not trust a publisher blurb decides here. It appears once
                on the page; the synopsis lives below, also once. On desktop it
                comes before the button; on mobile it follows it, because the
                hook runs to ~400 characters and would push Ver precio out of
                the first screen (redesign rule 3).
              */}
              <div className="flex flex-col">
                <section className="order-2 mx-auto mt-5 max-w-xl text-left sm:order-1 sm:mx-0 sm:mt-6">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wide text-primary-light sm:text-base">
                    ¿Por qué lo recomendamos?
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85 sm:text-base">
                    {book.hook}
                  </p>
                </section>

                <div className="order-1 mt-5 sm:order-2 sm:mt-7">
                  <AmazonButton
                    id={BUY_ANCHOR}
                    url={book.amazonUrl}
                    bookTitle={book.title}
                  />
                  <p className="mt-2 text-[11px] leading-snug text-white/50 sm:text-xs">
                    Te llevamos a Amazon. Bookata recibe una pequeña comisión sin
                    coste adicional para ti.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <article className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="max-w-2xl space-y-10">
            {advisory && (
              <section className="rounded-2xl border border-gold bg-gold/10 p-5 sm:p-6">
                <h2 className="font-display text-xl font-bold text-text sm:text-2xl">
                  Antes de comprarlo
                </h2>
                {advisory.paragraphs.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-text-secondary">
                    {p}
                  </p>
                ))}
                <p className="mt-4 leading-relaxed text-text">
                  <strong>Nuestra recomendación:</strong> {advisory.recommendation}
                </p>
              </section>
            )}
            {book.synopsis && (
              <section>
                <h2 className="font-display text-xl font-bold text-text sm:text-2xl">
                  De qué va
                </h2>
                <p className="mt-3 leading-relaxed text-text-secondary">
                  {book.synopsis}
                </p>
              </section>
            )}
          </div>

          {/*
            "Perfecto para..." is assembled from the curated sections this book
            was placed in plus its age and genre. Every line is existing
            editorial data, never generated copy.
          */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-surface-alt p-6">
              <h2 className="font-display text-lg font-bold text-text">
                Perfecto para...
              </h2>
              <ul className="mt-4 space-y-2.5">
                {ageSpan && (
                  <li className="flex gap-2.5 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                    Lectores de {ageSpan}
                  </li>
                )}
                {book.genres.map((genre) => {
                  const g = GENRES.find((gi) => gi.id === genre);
                  if (!g) return null;
                  return (
                    <li key={genre} className="flex gap-2.5 text-sm text-text-secondary">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                      Quien disfruta de {g.label.toLowerCase()}
                    </li>
                  );
                })}
                {sectionLabels.map((label) => (
                  <li key={label} className="flex gap-2.5 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-primary" />
                    {label}
                  </li>
                ))}
              </ul>

              {/* Desktop only: on mobile the sticky bar already carries the CTA (audit B16). */}
              <div className="mt-6 hidden border-t border-border pt-5 lg:block">
                <AmazonButton
                  url={book.amazonUrl}
                  bookTitle={book.title}
                  variant="compact"
                />
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <div className="bg-surface-alt py-12 sm:py-16">
          <BookCarousel title="También te puede gustar" books={related} />
        </div>
      )}

      <StickyBuyBar url={book.amazonUrl} title={book.title} watchId={BUY_ANCHOR} />
    </>
  );
}
