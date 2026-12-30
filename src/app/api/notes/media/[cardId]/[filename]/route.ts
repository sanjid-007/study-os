import { NextResponse } from "next/server";
import { CARD_ID_REGEX } from "@/lib/customNotesSchema";
import {
  MEDIA_FILENAME_REGEX,
  readNoteDiagramBlob,
} from "@/lib/notesMediaStore";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ cardId: string; filename: string }> }
) {
  const { cardId, filename } = await context.params;
  if (!CARD_ID_REGEX.test(cardId) || !MEDIA_FILENAME_REGEX.test(filename)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const media = await readNoteDiagramBlob(cardId, filename);
    if (!media) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const headers = new Headers();
    headers.set("Content-Type", media.contentType);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
    if (media.etag) {
      headers.set("ETag", media.etag);
    }

    return new NextResponse(media.stream, {
      status: 200,
      headers,
    });
  } catch {
    return new NextResponse("Failed to load diagram", { status: 502 });
  }
}
