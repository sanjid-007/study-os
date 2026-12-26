/**
 * Transforms raw clipboard text copied from Google Gemini (or ChatGPT/Claude)
 * into clean, human-readable Markdown + KaTeX ready for Prostuti's renderer.
 *
 * Handles:
 * - Preserves fenced code blocks (``` / ~~~) and inline code (`...`) verbatim
 * - Converts LaTeX \[...\] -> $$...$$ and \(...\) -> $...$
 * - Strips inner padding around $ ... $ so remark-math parses every inline formula
 * - Places display math $$...$$ cleanly on its own lines
 * - Replaces raw <br> / <br/> / &nbsp; artifacts (especially inside Gemini tables)
 * - Normalizes Gemini's `*   ` multi-space bullets into clean `- ` lists
 */

function normalizeNonCodeProse(segment: string): string {
  let out = segment;

  // Replace HTML non-breaking spaces and raw NBSP characters
  out = out.replace(/&nbsp;/gi, " ").replace(/\u00a0/g, " ");

  // Convert \[ ... \] display math to $$ ... $$ on clean lines
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, (_match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    return `\n\n$$\n${trimmed}\n$$\n\n`;
  });

  // Convert \( ... \) inline math to $...$ with trimmed edges for remark-math
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, (_match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    return `$${trimmed}$`;
  });

  // Ensure existing $$ ... $$ blocks sit cleanly on their own lines
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (_match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    return `\n\n$$\n${trimmed}\n$$\n\n`;
  });

  // Trim stray inner spaces inside single-line $ ... $ inline math (not $$)
  // Example: "$ x + y $" -> "$x + y$" so remark-math parses it reliably.
  out = out.replace(
    /(?<!\$)\$(?!\$)[ \t]+([^$\n]+?)[ \t]+\$(?!\$)/g,
    (_match, inner: string) => `$${inner.trim()}$`
  );

  // Process line-by-line for table <br> cleanup and Gemini bullet normalization
  const lines = out.split("\n").map((line) => {
    let next = line;

    const isTableRow = /^\s*\|.*\|\s*$/.test(next);
    if (isTableRow) {
      // Gemini often inserts <br><br> inside table cells; make them cleanly readable
      next = next.replace(/(?:\s*<br\s*\/?>\s*)+/gi, " · ");
      // Remove duplicate separators if <br> sat next to punctuation
      next = next.replace(/\s*·\s*·\s*/g, " · ");
    } else {
      // Outside tables, convert <br> to clean line breaks
      next = next.replace(/\s*<br\s*\/?>\s*/gi, "\n");
      // Normalize Gemini's `*   ` or `+   ` bullet indentation to `- `
      next = next.replace(/^(\s*)[*+][ \t]{2,}/, "$1- ");
    }

    return next.replace(/[ \t]+$/g, "");
  });

  out = lines.join("\n");

  // Collapse excessive blank lines while preserving readable paragraph spacing
  out = out.replace(/\n{3,}/g, "\n\n");

  return out;
}

function normalizeInlineSegments(chunk: string): string {
  // Split around inline code spans (`...` or ``...``) so backticked code stays verbatim
  const parts = chunk.split(/(`+[^`\n]+`+)/g);
  return parts
    .map((part, idx) => (idx % 2 === 1 ? part : normalizeNonCodeProse(part)))
    .join("");
}

export function normalizeGeminiMarkdown(raw: string): string {
  const unified = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (!unified.trim()) {
    return "";
  }

  // Split cleanly around fenced code blocks (``` or ~~~) so code is never mangled
  const lines = unified.split("\n");
  const segments: Array<{ isCode: boolean; text: string }> = [];
  let buffer: string[] = [];
  let inFence = false;
  let fenceMarker = "";

  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
    if (!inFence && fenceMatch) {
      if (buffer.length > 0) {
        segments.push({ isCode: false, text: buffer.join("\n") });
        buffer = [];
      }
      inFence = true;
      fenceMarker = fenceMatch[1][0];
      buffer.push(line);
      continue;
    }

    if (inFence) {
      buffer.push(line);
      const closeRe = new RegExp(`^\\s*${fenceMarker}{3,}\\s*$`);
      if (closeRe.test(line)) {
        segments.push({ isCode: true, text: buffer.join("\n") });
        buffer = [];
        inFence = false;
        fenceMarker = "";
      }
      continue;
    }

    buffer.push(line);
  }

  if (buffer.length > 0) {
    segments.push({ isCode: inFence, text: buffer.join("\n") });
  }

  const rebuilt = segments
    .map((seg) =>
      seg.isCode ? seg.text : normalizeInlineSegments(seg.text)
    )
    .join("\n");

  return rebuilt.replace(/\n{3,}/g, "\n\n").trim();
}
