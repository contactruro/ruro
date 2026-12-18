import { NextResponse } from "next/server";
import { whatsapp } from "@/lib/site";

/* Every "chat on WhatsApp" button points here, so the number never sits in the page's HTML. The visitor is sent on to WhatsApp
   with the first message already written. Search engines are told not to crawl it (see robots.ts). */
export function GET(req: Request) {
  const m = new URL(req.url).searchParams.get("m")?.slice(0, 400) ?? "Hi RURO, I'd like to start a conversation.";
  const res = NextResponse.redirect(`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(m)}`, 307);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
