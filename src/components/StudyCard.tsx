import Link from "next/link";
import type { StudyItem } from "@/lib/schema";
import {
  splitMarkdownSections,
  splitStudyCardBody,
} from "@/lib/studyCardSplit";
import { CopyButton } from "@/components/CopyButton";
import { CustomNotesSection } from "@/components/CustomNotesSection";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { McqOptionsGrid } from "@/components/McqOptionsGrid";
import { SolutionReveal } from "@/components/SolutionReveal";

interface StudyCardProps {
  item: StudyItem;
}

function formatMcqOption(option: string, index: number): string {
  const match = option.match(/^\(([a-zA-Z])\)\s+(.+)$/);
  if (match) {
    return `${match[1].toUpperCase()}. ${match[2]}`;
  }
  return `${String.fromCharCode(65 + index)}. ${option}`;
}

function extractPromptHeadingAndBody(promptMarkdown: string | null): {
  heading: string | null;
  body: string | null;
} {
  if (!promptMarkdown) {
    return { heading: null, body: null };
  }

  const match = promptMarkdown.match(/^##\s+([^\n]+)\n*([\s\S]*)$/);
  if (!match) {
    return { heading: "Problem Statement", body: promptMarkdown.trim() };
  }

  return {
    heading: match[1].trim(),
    body: match[2].trim(),
  };
}

export function StudyCard({ item }: StudyCardProps) {
  const { promptMarkdown, solutionMarkdown } = splitStudyCardBody(
    item.body,
    item.itemType
  );
  const { preambleMarkdown, sections: rawSolutionSections } =
    splitMarkdownSections(solutionMarkdown);
  const useInnerDropdowns =
    item.itemType !== "concept" && rawSolutionSections.length >= 2;
  const solutionDropdownSections = useInnerDropdowns
    ? rawSolutionSections.map((section) => ({
        id: section.id,
        title: section.title,
        content: <MarkdownRenderer content={section.markdown} />,
      }))
    : undefined;
  const { heading: promptHeading, body: promptBodyMarkdown } =
    extractPromptHeadingAndBody(promptMarkdown);

  const questionParts: string[] = [item.title];
  if (promptBodyMarkdown) {
    questionParts.push(promptBodyMarkdown);
  }
  if (item.itemType === "mcq" && item.options && item.options.length > 0) {
    questionParts.push(
      item.options.map((opt, idx) => formatMcqOption(opt, idx)).join("\n")
    );
  }
  const questionCopyText = questionParts.join("\n\n");

  const solutionParts: string[] = [];
  if (item.quickSummary) {
    solutionParts.push(`2-Day Quick Revision:\n${item.quickSummary}`);
  }
  if (item.itemType === "mcq" && item.verifiedAnswer) {
    solutionParts.push(`Verified Answer: ${item.verifiedAnswer}`);
  }
  if (solutionMarkdown.trim()) {
    solutionParts.push(solutionMarkdown.trim());
  }
  if (item.memoryHook) {
    solutionParts.push(`Memory Hook: ${item.memoryHook}`);
  }
  const solutionCopyText = solutionParts.join("\n\n");

  return (
    <article className="flex flex-col gap-8">
      {/* Top Metadata Strip */}
      <header className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton
              text={item.id}
              label={item.id}
              copiedLabel={item.id}
              ariaLabel="Copy card ID"
              title="Copy card ID"
              variant="stealth"
              className="-ml-1 tabular-nums"
            />

            <span
              className="font-mono text-[11px] text-[var(--ink-subtle)]"
              aria-hidden="true"
            >
              /
            </span>

            <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
              {item.itemType}
            </span>

            <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
              v{item.version}
            </span>

            {item.inMistakeVault ? (
              <span className="inline-flex items-center rounded-sm border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                VAULT
              </span>
            ) : null}

            {item.examSlug && item.examInstitute ? (
              <Link
                href={`/exams/${item.examSlug}`}
                className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase tabular-nums transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)]"
              >
                {item.examInstitute}
                {item.examYear ? ` ${item.examYear}` : ""}
                {item.examAuthority ? ` \u00b7 ${item.examAuthority}` : ""}
              </Link>
            ) : null}
          </div>
        </div>

        {/* Editorial Question Headline */}
        <div className="flex flex-col gap-3 pt-1">
          <p className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            {item.trackLabel} &middot; {item.subjectLabel} &middot; {item.topic}
          </p>

          <h1 className="font-serif text-3xl leading-[1.15] font-normal tracking-[-0.015em] text-balance text-[var(--ink)] sm:text-[38px]">
            {item.title}
          </h1>
        </div>
      </header>

      {/* Visible Question / Problem Statement (No Solution Spoilers) */}
      {promptBodyMarkdown ? (
        <section
          aria-label={promptHeading ?? "Problem Statement"}
          className="border-t border-[var(--hairline)] pt-6"
        >
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--hairline)] pb-2">
            <h2 className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              {promptHeading ?? "Problem Statement"}
            </h2>
            <CopyButton
              text={questionCopyText}
              label="Copy Question"
              ariaLabel="Copy question"
              variant="subtle"
              className="shrink-0"
            />
          </div>
          <MarkdownRenderer content={promptBodyMarkdown} />
        </section>
      ) : (
        <div className="flex items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
          <span className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            {item.itemType === "concept" ? "CONCEPT" : "PROBLEM STATEMENT"}
          </span>
          <CopyButton
            text={questionCopyText}
            label="Copy Question"
            ariaLabel="Copy question"
            variant="subtle"
            className="shrink-0"
          />
        </div>
      )}

      {/* Interactive 2x2 Monochrome MCQ Answer Grid (Active Recall Default) */}
      {item.itemType === "mcq" && item.options && item.options.length > 0 ? (
        <McqOptionsGrid
          options={item.options}
          verifiedAnswer={item.verifiedAnswer}
        />
      ) : null}

      {/* Hidden-by-Default Solution, Explanation & Memory Hook (Open by default for pure concept cards) */}
      <SolutionReveal
        hasPrompt={Boolean(promptMarkdown)}
        copyText={solutionCopyText}
        quickSummary={item.quickSummary}
        defaultOpen={item.itemType === "concept"}
        preamble={
          useInnerDropdowns && preambleMarkdown ? (
            <MarkdownRenderer content={preambleMarkdown} />
          ) : undefined
        }
        sections={solutionDropdownSections}
        footer={
          <section
            aria-label="Memory Hook"
            className="rounded-none border border-[var(--hairline-strong)] bg-[var(--surface)] p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--hairline)] pb-2.5">
              <h2 className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase">
                MEMORY HOOK
              </h2>
              <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                HIGH-YIELD TAKEAWAY
              </span>
            </div>
            <p className="text-base leading-[26px] text-pretty text-[var(--ink)]">
              {item.memoryHook}
            </p>
          </section>
        }
      >
        {!useInnerDropdowns ? (
          <MarkdownRenderer content={solutionMarkdown} />
        ) : null}
      </SolutionReveal>

      {/* Admin-Managed Personal Explanation & Extra Concepts Dropdowns */}
      <CustomNotesSection key={item.id} cardId={item.id} />

      {/* Subtle Tags Strip */}
      {item.tags.length > 0 ? (
        <footer className="flex flex-wrap gap-1.5 pt-1">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-[14px] tracking-[0.06em] text-[var(--ink-muted)]"
            >
              #{tag}
            </span>
          ))}
        </footer>
      ) : null}
    </article>
  );
}
