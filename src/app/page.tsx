import type { Metadata } from "next";
import Link from "next/link";
import { getBooksByAge, getFeaturedBooks, getPopulatedCollections } from "@/lib/data";
import { buildPageMetadata } from "@/lib/metadata";
import { AGE_GROUPS } from "@/lib/config";
import { buildWebsiteJsonLd, buildOrganizationJsonLd } from "@/lib/jsonld";
import Hero from "@/components/Hero";
import GenreShowcase from "@/components/GenreShowcase";
import BookCarousel from "@/components/BookCarousel";
import HelpModule from "@/components/HelpModule";
import AboutStrip from "@/components/AboutStrip";

/*
 * The home page carried no canonical or OpenGraph tags before the redesign: it
 * was the only page that never called buildPageMetadata.
 */
export const metadata: Metadata = buildPageMetadata({
  title: "Libros infantiles y juveniles por edad | Bookata",
  description:
    "Libros infantiles y juveniles elegidos uno a uno y ordenados por edad y por tipo de lector. Con edad recomendada y por qué engancha cada uno.",
  path: "/",
  absoluteTitle: true,
});

/** Rail titles for the home page, per the redesign brief. */
const AGE_RAIL_TITLES: Record<string, string> = {
  "3-5": "Los favoritos para 3-5 años",
  "6-8": "Los mejores libros para 6-8 años",
  "8-10": "Para lectores de 8-10 años",
  "10-12": "Para lectores de 10-12 años",
  "12-14": "Para lectores de 12-14 años",
  "14-16": "Para adolescentes de 14-16 años",
  "16-18": "Para adolescentes de 16-18 años",
};

export default function HomePage() {
  const featured = getFeaturedBooks(12);
  const booksByAge = AGE_GROUPS.map((ag) => ({
    ...ag,
    books: getBooksByAge(ag.range),
  }));
  const collections = getPopulatedCollections();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebsiteJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganizationJsonLd()) }}
      />

      <Hero />

      {/*
        Age first, then taste: the age rails come straight after the hero,
        genres follow. Rails show 12 books each (the "Ver todos" link carries
        the rest), which also keeps the home page HTML in check (audit B7).
      */}
      <div id="catalogo" className="scroll-mt-20 space-y-12 pt-12 sm:space-y-14 sm:pt-16">
        {booksByAge.map((ag) => (
          <BookCarousel
            key={ag.range}
            title={AGE_RAIL_TITLES[ag.range] ?? `Libros para ${ag.label}`}
            books={ag.books}
            href={`/${ag.slug}`}
            limit={12}
          />
        ))}
      </div>

      <div className="py-12 sm:py-16">
        <GenreShowcase />
      </div>

      <div className="pb-14 sm:pb-20">
        <BookCarousel
          title="Libros destacados"
          subtitle="Los que casi nunca fallan, elijas la edad que elijas"
          books={featured}
          href="/colecciones/los-clasicos-que-nunca-fallan"
          limit={12}
          showBadge={false}
        />
      </div>

      {/* Colecciones Bookata */}
      <section className="bg-surface-alt py-14 sm:py-20">
        <div className="shell">
          <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
            Colecciones Bookata
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-text-secondary sm:text-base">
            Selecciones que cruzan edades y géneros, pensadas para cuando no
            buscas un título concreto sino un tipo de lectura.
          </p>
          <Link
            href="/colecciones"
            className="mt-3 inline-block text-sm font-semibold text-primary-dark hover:text-primary"
          >
            Ver todas las colecciones
            <span aria-hidden="true"> →</span>
          </Link>
        </div>

        <div className="mt-8 space-y-12 sm:space-y-14">
          {collections.slice(0, 5).map(({ collection, books }) => (
            <BookCarousel
              key={collection.id}
              title={collection.label}
              subtitle={collection.tagline}
              books={books}
              href={`/colecciones/${collection.slug}`}
              limit={12}
              showBadge={collection.id !== "los-clasicos-que-nunca-fallan"}
            />
          ))}
        </div>
      </section>

      <HelpModule />
      <AboutStrip />
    </>
  );
}
