export interface StudyCardBodyParts {
  promptMarkdown: string | null;
  solutionMarkdown: string;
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
