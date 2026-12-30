import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminRequest } from "@/lib/adminAuth";
import { CARD_ID_REGEX } from "@/lib/customNotesSchema";
import {
  deleteNoteDiagramBlobs,
  isMediaStorageConfigured,
  MAX_MEDIA_BYTES,
  uploadNoteDiagramBlob,
} from "@/lib/notesMediaStore";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Admin authentication required." },
      { status: 401 }
    );
  }

  if (!isMediaStorageConfigured()) {
    return NextResponse.json(
      {
        error:
          "Diagram storage is not configured yet. Connect Vercel Blob (BLOB_READ_WRITE_TOKEN).",
      },
      { status: 503 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid multipart form upload." },
      { status: 400 }
    );
  }

  const cardIdRaw = formData.get("cardId");
  const fileEntry = formData.get("file");

  if (typeof cardIdRaw !== "string" || !CARD_ID_REGEX.test(cardIdRaw)) {
    return NextResponse.json({ error: "Invalid card ID." }, { status: 400 });
  }

  if (!(fileEntry instanceof File)) {
    return NextResponse.json(
      { error: "No image file provided." },
      { status: 400 }
    );
  }

  if (fileEntry.size <= 0 || fileEntry.size > MAX_MEDIA_BYTES) {
    return NextResponse.json(
      { error: "Image must be smaller than 4 MB." },
      { status: 413 }
    );
  }

  try {
    const arrayBuffer = await fileEntry.arrayBuffer();
    const bytes = Buffer.from(arrayBuffer);
    const uploaded = await uploadNoteDiagramBlob(
      cardIdRaw,
      bytes,
      fileEntry.type
    );

    return NextResponse.json(uploaded, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload diagram.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

const DeletePayloadSchema = z.object({
  pathnames: z.array(z.string().min(1).max(260)).min(1).max(30),
});

export async function DELETE(request: Request) {
  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Admin authentication required." },
      { status: 401 }
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = DeletePayloadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid pathnames list." },
      { status: 400 }
    );
  }

  await deleteNoteDiagramBlobs(parsed.data.pathnames);
  return NextResponse.json({ deleted: true });
}
