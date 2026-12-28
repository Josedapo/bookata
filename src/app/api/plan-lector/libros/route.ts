import type { NextRequest } from "next/server";

/*
 * Google Books proxy for the school reading plan (public/plan-lector). Google gives no quota to
 * requests without a key, so the key lives here, in GOOGLE_BOOKS_KEY, and pupils' browsers never
 * talk to Google. Answers are cached for a day: the free quota is counted per request.
 *
 *   ?q=text  search, books in Spanish    ?id=volume  one volume, with its full categories
 */
const API = "https://www.googleapis.com/books/v1/volumes";
const INFO =
  "id,volumeInfo(title,subtitle,authors,description,pageCount,categories,publishedDate,industryIdentifiers,imageLinks/thumbnail,maturityRating,language)";
const DAY = 86400;

const fail = (status: number, error: string) =>
  Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request: NextRequest) {
  const key = process.env.GOOGLE_BOOKS_KEY;
  if (!key) return fail(503, "sin-clave");

  const id = request.nextUrl.searchParams.get("id");
  const q = request.nextUrl.searchParams.get("q")?.trim().replace(/\s+/g, " ").toLowerCase();
  let url: string;
  if (id !== null) {
    if (!/^[\w-]{6,24}$/.test(id)) return fail(400, "id");
    url = `${API}/${id}?${new URLSearchParams({ fields: INFO, country: "ES", key })}`;
  } else {
    if (!q || q.length < 3 || q.length > 160) return fail(400, "q");
    url = `${API}?${new URLSearchParams({
      q,
      langRestrict: "es",
      printType: "books",
      maxResults: "20",
      country: "ES",
      fields: `items(${INFO})`,
      key,
    })}`;
  }

  try {
    const res = await fetch(url, { next: { revalidate: DAY }, signal: AbortSignal.timeout(6000) });
    // Google's own error text can name the project behind the key: only the status goes out.
    if (!res.ok) return fail(502, `google-${res.status}`);
    return Response.json(await res.json(), {
      headers: { "Cache-Control": `public, max-age=3600, s-maxage=${DAY}` },
    });
  } catch {
    return fail(502, "google");
  }
}
