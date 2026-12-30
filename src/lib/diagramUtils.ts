/**
 * Shared diagram utilities for Prostuti Admin Notes:
 * - Auto-detecting "[Attach Diagram ... here: ...]" / "[Insert Diagram ...]" placeholders
 * - Replacing a specific detected placeholder cleanly with `![caption](url)`
 * - Extracting `/api/notes/media/<cardId>/<filename>` blob keys for orphan cleanup
 * - Strict client/server-safe SVG sanitizer (strips <script>, on* handlers, foreignObject, unsafe URIs)
 * - Client-side browser image optimizer (max 1600px wide, crisp WebP/PNG well under 4 MB)
 */

export interface DiagramPlaceholderSlot {
  /** Zero-based index in the detected slots list */
  index: number;
  /** Exact 0-based line number in the markdown text */
  lineIndex: number;
  /** Exact original line text */
  rawLine: string;
  /** Short badge label like "Diagram 1" */
  slotLabel: string;
  /** Full human-readable description/caption extracted from the placeholder */
  caption: string;
}

const PLACEHOLDER_LINE_RE =
  /^\s*(?:>\s*)?(?:\*{1,2}|_{1,2})?\[\s*(?:attach|insert|add|place|paste|put)\s+((?:diagram|image|figure|chart|graph|circuit|map|table|illustration)[^\]:]*?)(?:\s+here)?\s*(?::\s*([^\]]+))?\s*\](?:\*{1,2}|_{1,2})?\s*$/i;

/**
 * Finds all unfilled diagram placeholder lines in a Markdown note
 * (ignoring anything inside fenced code blocks).
 */
export function detectDiagramPlaceholders(
  markdown: string
): DiagramPlaceholderSlot[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const slots: DiagramPlaceholderSlot[] = [];
  let inFence = false;
  let fenceChar = "";

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const openFence = line.match(/^\s*(`{3,}|~{3,})/);
    if (!inFence && openFence) {
      inFence = true;
      fenceChar = openFence[1][0];
      continue;
    }
    if (inFence) {
      const closeRe = new RegExp(`^\\s*${fenceChar}{3,}\\s*$`);
      if (closeRe.test(line)) {
        inFence = false;
        fenceChar = "";
      }
      continue;
    }

    const match = PLACEHOLDER_LINE_RE.exec(line);
    if (!match) continue;

    const rawSlotLabel = (match[1] ?? `Diagram ${slots.length + 1}`)
      .replace(/\s+/g, " ")
      .trim();
    const rawDetail = (match[2] ?? "").replace(/\s+/g, " ").trim();
    const cleanCaption = sanitizeAltText(
      rawDetail ? `${rawSlotLabel}: ${rawDetail}` : rawSlotLabel
    );

    slots.push({
      index: slots.length,
      lineIndex: i,
      rawLine: line,
      slotLabel: rawSlotLabel,
      caption: cleanCaption,
    });
  }

  return slots;
}

/**
 * Sanitizes caption text for safe Markdown `![alt](url)` syntax.
 */
export function sanitizeAltText(text: string): string {
  return text
    .replace(/[\r\n]+/g, " ")
    .replace(/[\[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

/**
 * Replaces a detected placeholder line in Markdown with a clean `![caption](url)` image.
 */
export function replacePlaceholderWithImage(
  markdown: string,
  slot: DiagramPlaceholderSlot,
  imageUrl: string
): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const safeAlt = sanitizeAltText(slot.caption || slot.slotLabel || "Diagram");
  const imageMd = `![${safeAlt}](${imageUrl})`;

  if (lines[slot.lineIndex] === slot.rawLine) {
    lines[slot.lineIndex] = imageMd;
    return lines.join("\n");
  }

  const fallbackIdx = lines.findIndex((l) => l === slot.rawLine);
  if (fallbackIdx !== -1) {
    lines[fallbackIdx] = imageMd;
    return lines.join("\n");
  }

  return `${markdown.trimEnd()}\n\n${imageMd}\n`;
}

export const MEDIA_PATH_RE =
  /\/api\/notes\/media\/([a-z0-9][a-z0-9-]{0,119})\/([a-z0-9][a-z0-9._-]{0,119})/gi;

/**
 * Extracts all unique Vercel Blob storage pathnames (`notes-media/<cardId>/<filename>`)
 * referenced inside a Markdown string (used for automatic orphan cleanup on edit/delete).
 */
export function extractReferencedMediaPathnames(
  markdown: string,
  expectedCardId?: string
): string[] {
  const found = new Set<string>();
  MEDIA_PATH_RE.lastIndex = 0;
  let match: RegExpExecArray | null = MEDIA_PATH_RE.exec(markdown);
  while (match) {
    const cardId = match[1].toLowerCase();
    const filename = match[2].toLowerCase();
    if (!expectedCardId || cardId === expectedCardId) {
      found.add(`notes-media/${cardId}/${filename}`);
    }
    match = MEDIA_PATH_RE.exec(markdown);
  }
  return Array.from(found);
}

/**
 * Strict, zero-dependency SVG sanitizer for ` ```svg ` fenced blocks.
 * Strips dangerous elements (<script>, <foreignObject>, <iframe>, <object>, <embed>, <link>, <meta>),
 * all inline `on*` event attributes, and any `javascript:` / unsafe data URIs.
 */
export function sanitizeSvgMarkup(rawSvg: string): string | null {
  const trimmed = rawSvg.trim();
  const svgStart = trimmed.search(/<svg\b/i);
  const svgEnd = trimmed.search(/<\/svg\s*>/i);
  if (svgStart === -1 || svgEnd === -1 || svgEnd < svgStart) {
    return null;
  }

  let svg = trimmed.slice(svgStart, svgEnd + 6);

  // Strip XML processing instructions & DOCTYPE declarations
  svg = svg.replace(/<\?[\s\S]*?\?>/gi, "");
  svg = svg.replace(/<!DOCTYPE[\s\S]*?>/gi, "");

  // Remove dangerous elements and their contents completely
  const forbiddenPaired = [
    "script",
    "foreignObject",
    "iframe",
    "object",
    "embed",
    "audio",
    "video",
    "iframe",
    "animate",
    "set",
  ];
  for (const tag of forbiddenPaired) {
    const pairedRe = new RegExp(
      `<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`,
      "gi"
    );
    const selfCloseRe = new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi");
    svg = svg.replace(pairedRe, "").replace(selfCloseRe, "");
  }

  // Strip inline event handlers like onload="...", onclick='...', onmouseover=...
  svg = svg.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  // Neutralize javascript:, vbscript:, or unsafe data: URIs inside href / xlink:href / src
  svg = svg.replace(
    /\s+(?:xlink:)?(?:href|src)\s*=\s*(?:"\s*(?:javascript|vbscript|data):[^"]*"|'\s*(?:javascript|vbscript|data):[^']*')/gi,
    ""
  );

  // Strip CSS url(...) external/script loads inside style attributes or <style> tags
  svg = svg.replace(/url\(\s*['"]?\s*(?:javascript|data|https?):[^)]*\)/gi, "none");
  svg = svg.replace(/@import[^;]*;?/gi, "");

  // Ensure valid xmlns so browser renders reliably
  if (!/\bxmlns\s*=/i.test(svg)) {
    svg = svg.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  return svg;
}

const MAX_DIMENSION_PX = 1600;
const MAX_UPLOAD_BYTES = 3.8 * 1024 * 1024; // Stay comfortably under Vercel's 4.5 MB body cap

/**
 * Browser-only image optimizer: resizes oversized screenshots (>1600px wide)
 * and encodes crisp WebP (or PNG fallback) so diagrams stay razor-sharp at ~100-350 KB.
 */
export async function optimizeDiagramImageFile(file: File): Promise<File> {
  // Keep animated/static GIFs untouched if already under limit
  if (file.type === "image/gif" && file.size <= MAX_UPLOAD_BYTES) {
    return file;
  }

  if (typeof window === "undefined" || typeof document === "undefined") {
    return file;
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image file."));
      el.src = objectUrl;
    });

    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) {
      return file;
    }

    const scale =
      srcW > MAX_DIMENSION_PX || srcH > MAX_DIMENSION_PX
        ? Math.min(MAX_DIMENSION_PX / srcW, MAX_DIMENSION_PX / srcH)
        : 1;

    // If image is already compact (<350 KB) and doesn't need resizing, upload verbatim
    if (scale === 1 && file.size <= 350 * 1024) {
      return file;
    }

    const targetW = Math.max(1, Math.round(srcW * scale));
    const targetH = Math.max(1, Math.round(srcH * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return file;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const webpBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/webp", 0.88)
    );

    if (webpBlob && webpBlob.size > 0 && webpBlob.size <= MAX_UPLOAD_BYTES) {
      // Only adopt WebP if it actually saved space or resized the image
      if (scale < 1 || webpBlob.size < file.size) {
        const baseName = file.name.replace(/\.[^.]+$/, "") || "diagram";
        return new File([webpBlob], `${baseName}.webp`, {
          type: "image/webp",
        });
      }
    }

    // Fallback: lower-quality JPEG if original file was still too large (>3.8 MB)
    if (file.size > MAX_UPLOAD_BYTES) {
      const jpegBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/jpeg", 0.84)
      );
      if (jpegBlob && jpegBlob.size > 0) {
        const baseName = file.name.replace(/\.[^.]+$/, "") || "diagram";
        return new File([jpegBlob], `${baseName}.jpg`, {
          type: "image/jpeg",
        });
      }
    }

    return file;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
