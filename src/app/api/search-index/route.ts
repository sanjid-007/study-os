import { NextResponse } from "next/server";
import { getSearchIndex } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const items = getSearchIndex();
  return NextResponse.json(items, {
    headers: {
      "Cache-Control":
        "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
