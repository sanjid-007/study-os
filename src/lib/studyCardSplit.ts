export interface StudyCardBodyParts {
  promptMarkdown: string | null;
  solutionMarkdown: string;
}

export interface SolutionSection {
  id: string;
  title: string;
  markdown: string;
}

export interface SplitSolutionResult {
  preambleMarkdown: string | null;
  sections: SolutionSection[];
}

const PROMPT_HEADING_RE = /^##\s+(?:Problem Statement|Question)\s*$/im;
const NEXT_H2_RE = /^##\s+/m;

export function splitStudyCardBody(
  body: string,
  itemType: "mcq" | "written" | "concept"
): StudyCardBodyParts {
  const normalized = body.replace(/\r\n/g, "\n").trim();

  if (itemType === "concept") {
    return {
      promptMarkdown: null,
      solutionMarkdown: normalized,
    };
  }

  const promptMatch = PROMPT_HEADING_RE.exec(normalized);
  if (!promptMatch || promptMatch.index === undefined) {
    return {
      promptMarkdown: null,
      solutionMarkdown: normalized,
    };
  }

  const afterHeadingStart = promptMatch.index + promptMatch[0].length;
  const remainder = normalized.slice(afterHeadingStart);
  const nextHeadingMatch = NEXT_H2_RE.exec(remainder);

  if (!nextHeadingMatch || nextHeadingMatch.index === undefined) {
    return {
      promptMarkdown: null,
      solutionMarkdown: normalized,
    };
  }

  const splitIndex = afterHeadingStart + nextHeadingMatch.index;
  const promptMarkdown = normalized.slice(promptMatch.index, splitIndex).trim();
  const solutionMarkdown = normalized.slice(splitIndex).trim();

  if (!promptMarkdown || !solutionMarkdown) {
    return {
      promptMarkdown: null,
      solutionMarkdown: normalized,
    };
  }

  return {
    promptMarkdown,
    solutionMarkdown,
  };
}

/**
 * Splits a solution Markdown document into top-level `## ` sections
 * while respecting fenced code blocks so `#` comments inside code are never split.
 */
export function splitMarkdownSections(
  solutionMarkdown: string
): SplitSolutionResult {
  const normalized = solutionMarkdown.replace(/\r\n/g, "\n").trim();
  if (!normalized) {
    return { preambleMarkdown: null, sections: [] };
  }

  const lines = normalized.split("\n");
  const preambleLines: string[] = [];
  const sections: Array<{ title: string; lines: string[] }> = [];

  let currentSection: { title: string; lines: string[] } | null = null;
  let inFence = false;
  let fenceChar = "";

  for (const line of lines) {
    const openFence = line.match(/^\s*(`{3,}|~{3,})/);
    if (!inFence && openFence) {
      inFence = true;
      fenceChar = openFence[1][0];
      if (currentSection) {
        currentSection.lines.push(line);
      } else {
        preambleLines.push(line);
      }
      continue;
    }

    if (inFence) {
      if (currentSection) {
        currentSection.lines.push(line);
      } else {
        preambleLines.push(line);
      }
      const closeRe = new RegExp(`^\\s*${fenceChar}{3,}\\s*$`);
      if (closeRe.test(line)) {
        inFence = false;
        fenceChar = "";
      }
      continue;
    }

    const h2Match = line.match(/^##\s+(.+?)\s*$/);
    if (h2Match) {
      currentSection = { title: h2Match[1].trim(), lines: [] };
      sections.push(currentSection);
      continue;
    }

    if (currentSection) {
      currentSection.lines.push(line);
    } else {
      preambleLines.push(line);
    }
  }

  const preambleText = preambleLines.join("\n").trim();
  const mappedSections: SolutionSection[] = sections
    .map((section, idx) => ({
      id: `section-${idx + 1}`,
      title: section.title,
      markdown: section.lines.join("\n").trim(),
    }))
    .filter((section) => section.markdown.length > 0);

  return {
    preambleMarkdown: preambleText.length > 0 ? preambleText : null,
    sections: mappedSections,
  };
}
