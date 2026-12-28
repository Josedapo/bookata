import type { NextRequest } from "next/server";

/*
 * Google Books covers for the school reading plan. Google sends no CORS header, and the 3D shelf
 * (WebGL) needs one, so they are served from here. Only Google's cover address can be fetched.
 */
const MONTH = 2592000;

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") ?? "";
  if (!/^[\w-]{6,24}$/.test(id)) return new Response(null, { status: 400 });
  try {
    const res = await fetch(
      `https://books.google.com/books/content?${new URLSearchParams({
        id,
        printsec: "frontcover",
        img: "1",
        zoom: "1",
        fife: "w600",
      })}`,
      { signal: AbortSignal.timeout(8000) },
    );
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !/^image\/(jpeg|png|webp)/.test(type)) return new Response(null, { status: 404 });
    return new Response(await res.arrayBuffer(), {
      headers: {
        "Content-Type": type,
        "Cache-Control": `public, max-age=${MONTH}, s-maxage=${MONTH}`,
      },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
