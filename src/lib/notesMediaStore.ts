import crypto from "node:crypto";
import { del as blobDel, get as blobGet, put as blobPut } from "@vercel/blob";
import { CARD_ID_REGEX } from "@/lib/customNotesSchema";

export const MEDIA_FILENAME_REGEX =
  /^[a-z0-9][a-z0-9-]{0,80}\.(png|jpg|jpeg|webp|gif)$/;

export const MAX_MEDIA_BYTES = 4 * 1024 * 1024; // 4 MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const EXT_TO_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
};

function hasBlobToken(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export function isMediaStorageConfigured(): boolean {
  return hasBlobToken();
}

export function detectImageMimeFromBytes(buf: Uint8Array): string | null {
  if (buf.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }

  // GIF: "GIF87a" or "GIF89a"
  if (
    buf[0] === 0x47 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x38 &&
    (buf[4] === 0x37 || buf[4] === 0x39) &&
    buf[5] === 0x61
  ) {
    return "image/gif";
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

export async function uploadNoteDiagramBlob(
  cardId: string,
  bytes: Buffer,
  declaredMime: string
): Promise<{
  url: string;
  pathname: string;
  filename: string;
  contentType: string;
  size: number;
}> {
  if (!CARD_ID_REGEX.test(cardId)) {
    throw new Error("Invalid card ID.");
  }
  if (!hasBlobToken()) {
    throw new Error(
      "Diagram storage is not configured. Connect Vercel Blob (BLOB_READ_WRITE_TOKEN)."
    );
  }
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_MEDIA_BYTES) {
    throw new Error("Image must be between 1 byte and 4 MB.");
  }

  const sniffedMime = detectImageMimeFromBytes(bytes);
  const resolvedMime = sniffedMime ?? declaredMime.toLowerCase();
  const ext = ALLOWED_MIME_TO_EXT[resolvedMime];
  if (!ext || !sniffedMime) {
    throw new Error("Only valid PNG, JPG, WebP, or GIF images are allowed.");
  }

  const uniqueId = `d-${Date.now().toString(36)}-${crypto.randomBytes(4).toString("hex")}`;
  const filename = `${uniqueId}.${ext}`;
  const pathname = `notes-media/${cardId}/${filename}`;

  await blobPut(pathname, bytes, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: false,
    contentType: resolvedMime,
  });

  return {
    url: `/api/notes/media/${cardId}/${filename}`,
    pathname,
    filename,
    contentType: resolvedMime,
    size: bytes.byteLength,
  };
}

export async function readNoteDiagramBlob(
  cardId: string,
  filename: string
): Promise<{
  stream: ReadableStream<Uint8Array>;
  contentType: string;
  etag?: string;
} | null> {
  if (!CARD_ID_REGEX.test(cardId) || !MEDIA_FILENAME_REGEX.test(filename)) {
    return null;
  }
  if (!hasBlobToken()) {
    return null;
  }

  const pathname = `notes-media/${cardId}/${filename}`;
  const result = await blobGet(pathname, {
    access: "private",
    useCache: true,
  });

  if (!result || result.statusCode !== 200 || !result.stream) {
    return null;
  }

  const ext = filename.split(".").pop()?.toLowerCase() ?? "png";
  const contentType =
    result.blob.contentType || EXT_TO_MIME[ext] || "application/octet-stream";

  return {
    stream: result.stream,
    contentType,
    etag: result.blob.etag,
  };
}

const VALID_MEDIA_PATHNAME_RE =
  /^notes-media\/[a-z0-9][a-z0-9-]{0,119}\/[a-z0-9][a-z0-9-]{0,80}\.(png|jpg|jpeg|webp|gif)$/;

export async function deleteNoteDiagramBlobs(
  pathnames: string[]
): Promise<void> {
  if (!hasBlobToken() || pathnames.length === 0) {
    return;
  }

  const safePaths = Array.from(
    new Set(pathnames.filter((p) => VALID_MEDIA_PATHNAME_RE.test(p)))
  );
  if (safePaths.length === 0) {
    return;
  }

  try {
    await blobDel(safePaths);
  } catch {
    // Best-effort cleanup so a stale or already-deleted blob never blocks a save/cancel
  }
}
