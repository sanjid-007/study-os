/**
 * Transforms raw clipboard text copied from Google Gemini (or ChatGPT/Claude)
 * into clean, human-readable Markdown + KaTeX ready for Prostuti's renderer.
 *
 * Handles:
 * - Unwraps outer ```markdown / ```md fence if the entire paste is wrapped in one
 * - Preserves fenced code blocks (``` / ~~~) and inline code (`...`) verbatim
 *   using placeholder tokens (so backticks inside tables never break table rows!)
 * - Repairs Gemini's broken multi-line table rows (<br>\n\n<br> or raw newlines inside cells)
 * - Normalizes table cell line breaks to clean single `<br>` tags rendered safely in UI
 * - Converts LaTeX \[...\] -> $$...$$ and \(...\) -> $...$
 * - Strips inner padding around $ ... $ so remark-math parses every inline formula
 * - Places display math $$...$$ cleanly on its own lines
 * - Normalizes Gemini's `*   ` multi-space bullets into clean `- ` lists
 */

const DELIMITER_ROW_RE =
  /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/;

function countTableCells(line: string): number {
  const trimmed = line.trim();
  const stripped = trimmed.replace(/^\|/, "").replace(/\|$/, "");
  if (!stripped) return 0;
  // Split on unescaped pipes
  return stripped.split(/(?<!\\)\|/).length;
}

function cleanTableRow(line: string): string {
  let next = line.trim();
  // Collapse multiple consecutive <br> tags inside cells into a single clean <br>
  next = next.replace(/(?:\s*<br\s*\/?>\s*)+/gi, "<br>");
  // Remove leading/trailing <br> right next to pipe borders
  next = next.replace(/\|\s*<br>\s*/gi, "| ");
  next = next.replace(/\s*<br>\s*\|/gi, " |");
  // Ensure clean leading & trailing pipes
  if (!next.startsWith("|")) next = `| ${next}`;
  if (!next.endsWith("|")) next = `${next} |`;
  return next;
}

function isLikelyNewBlockStart(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  return (
    /^#{1,6}\s+/.test(t) ||
    /^[-*_]{3,}\s*$/.test(t) ||
    /^\s*(`{3,}|~{3,})/.test(t) ||
    /^>\s+/.test(t)
  );
}

/**
 * Repairs Markdown tables where Gemini's Copy button inserted `<br>\n\n<br>`
 * or raw line breaks inside table cells, splitting one N-column row across multiple lines.
 */
function repairMarkdownTables(text: string): string {
  // First, immediately collapse Gemini's classic `<br>\n\n<br>` or `<br>\n<br>` splits
  // back onto the same line before line-by-line table parsing.
  const preJoined = text.replace(
    /<br\s*\/?>[ \t]*\n+(?:[ \t]*\n+)*[ \t]*<br\s*\/?>/gi,
    "<br>"
  );

  const lines = preJoined.split("\n");
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const nextLine = i + 1 < lines.length ? lines[i + 1] : "";

    // Detect start of a GFM table: header row with `|` followed by delimiter row
    if (line.includes("|") && DELIMITER_ROW_RE.test(nextLine)) {
      const colCount = countTableCells(nextLine);
      // Ensure blank line before table if previous output line isn't empty
      if (out.length > 0 && out[out.length - 1].trim() !== "") {
        out.push("");
      }

      out.push(cleanTableRow(line));
      out.push(cleanTableRow(nextLine));
      i += 2;

      // Consume body rows of this table
      while (i < lines.length) {
        const cur = lines[i];
        const trimmed = cur.trim();

        if (!trimmed) {
          // Blank line ends the table unless it sits inside an incomplete row (handled below)
          break;
        }
        if (isLikelyNewBlockStart(trimmed) || !trimmed.includes("|")) {
          break;
        }

        // Accumulate a single logical row until it reaches `colCount` cells and closes cleanly
        let rowBuf = trimmed;
        let j = i + 1;

        while (j < lines.length) {
          const currentCells = countTableCells(rowBuf);
          const endsWithPipe = rowBuf.trimEnd().endsWith("|");
          if (currentCells >= colCount && endsWithPipe) {
            break;
          }

          // Peek past any single/double blank lines Gemini inserted after <br>
          let peek = j;
          while (peek < lines.length && lines[peek].trim() === "") {
            peek += 1;
          }
          if (peek >= lines.length) {
            break;
          }

          const candidate = lines[peek].trim();
          if (isLikelyNewBlockStart(candidate)) {
            break;
          }
          // If candidate starts a brand-new complete row (`| ... |` with full colCount), stop merging
          if (
            candidate.startsWith("|") &&
            candidate.endsWith("|") &&
            countTableCells(candidate) >= colCount
          ) {
            break;
          }

          // Merge continuation fragment into the open cell using <br>
          const cleanPrev = rowBuf.replace(/(?:<br\s*\/?>|\s)+$/i, "");
          const cleanCand = candidate.replace(/^(?:<br\s*\/?>|\s)+/i, "");
          rowBuf = `${cleanPrev}<br>${cleanCand}`;
          j = peek + 1;
        }

        out.push(cleanTableRow(rowBuf));
        i = j;
      }

      // Ensure blank line after table
      if (i < lines.length && lines[i].trim() !== "") {
        out.push("");
      }
      continue;
    }

    // Outside tables: normalize <br> to clean line breaks and Gemini `*   ` bullets to `- `
    let normal = line.replace(/\s*<br\s*\/?>\s*/gi, "\n");
    normal = normal.replace(/^(\s*)[*+][ \t]{2,}/, "$1- ");
    out.push(normal.replace(/[ \t]+$/g, ""));
    i += 1;
  }

  return out.join("\n");
}

function normalizeNonCodeBlock(block: string): string {
  // Protect inline code spans (`...` or ``...``) with sentinel tokens so table pipes,
  // <br> tags, and math normalization never slice lines apart at backticks!
  const inlineCodeTokens: string[] = [];
  let working = block.replace(/(`+[^`\n]+`+)/g, (match) => {
    const idx = inlineCodeTokens.push(match) - 1;
    return `\uE000CODE_${idx}\uE001`;
  });

  // Replace HTML non-breaking spaces and raw NBSP characters
  working = working.replace(/&nbsp;/gi, " ").replace(/\u00a0/g, " ");

  // Convert \[ ... \] display math to $$ ... $$ on clean lines
  working = working.replace(/\\\[([\s\S]*?)\\\]/g, (_match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    return `\n\n$$\n${trimmed}\n$$\n\n`;
  });

  // Convert \( ... \) inline math to $...$ with trimmed edges for remark-math
  working = working.replace(/\\\(([\s\S]*?)\\\)/g, (_match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    return `$${trimmed}$`;
  });

  // Ensure existing $$ ... $$ blocks sit cleanly on their own lines
  working = working.replace(/\$\$([\s\S]*?)\$\$/g, (_match, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";
    return `\n\n$$\n${trimmed}\n$$\n\n`;
  });

  // Trim stray inner spaces inside single-line $ ... $ inline math (not $$)
  working = working.replace(
    /(?<!\$)\$(?!\$)[ \t]+([^$\n]+?)[ \t]+\$(?!\$)/g,
    (_match, inner: string) => `$${inner.trim()}$`
  );

  // Repair multi-line Gemini tables & normalize outside-table formatting on full intact lines
  working = repairMarkdownTables(working);

  // Collapse excessive blank lines
  working = working.replace(/\n{3,}/g, "\n\n");

  // Restore protected inline code spans verbatim
  working = working.replace(/\uE000CODE_(\d+)\uE001/g, (_match, idxStr: string) => {
    const idx = Number(idxStr);
    return inlineCodeTokens[idx] ?? "";
  });

  return working;
}

function unwrapOuterMarkdownFence(text: string): string {
  const trimmed = text.trim();
  const match = trimmed.match(
    /^(`{3,}|~{3,})(?:markdown|md)\s*\n([\s\S]*?)\n\1\s*$/i
  );
  if (match) {
    return match[2].trim();
  }
  return text;
}

export function normalizeGeminiMarkdown(raw: string): string {
  const unified = unwrapOuterMarkdownFence(
    raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n")
  );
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
    .map((seg) => (seg.isCode ? seg.text : normalizeNonCodeBlock(seg.text)))
    .join("\n");

  return rebuilt.replace(/\n{3,}/g, "\n\n").trim();
}
