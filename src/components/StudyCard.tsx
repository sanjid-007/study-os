import { AlertTriangle } from "lucide-react";
import type { StudyItem } from "@/lib/schema";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface StudyCardProps {
  item: StudyItem;
}

function parseOptionLabel(option: string, index: number): {
  letter: string;
  text: string;
} {
  const match = option.match(/^\(([a-zA-Z])\)\s+(.+)$/);
  if (match) {
    return {
      letter: `${match[1].toUpperCase()}.`,
      text: match[2],
    };
  }

  return {
    letter: `${String.fromCharCode(65 + index)}.`,
    text: option,
  };
}

export function StudyCard({ item }: StudyCardProps) {
  return (
    <article className="flex flex-col gap-8">
      {/* Top Metadata Strip + Conditional Crimson Book Errata Banner */}
      <header className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums">
              {item.id}
            </span>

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
          </div>

          {item.sourcePage ? (
            <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
              SOURCE: {item.sourcePage}
            </span>
          ) : null}
        </div>

        {/* Exclusive Crimson Signal: BOOK ERRATA Alert Strip */}
        {item.hasErrata ? (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-none border border-[var(--errata)] bg-[var(--errata-surface)] p-4 sm:flex-row sm:items-center"
          >
            <span className="inline-flex shrink-0 self-start items-center gap-1.5 rounded-sm bg-[var(--errata)] px-2 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--errata-fg)] uppercase sm:self-center">
              <AlertTriangle
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>BOOK ERRATA</span>
            </span>
            <p className="text-[13px] leading-[20px] text-pretty text-[var(--errata-ink)]">
              {item.errataNote ??
                "Printed source answer key contains a verified discrepancy. Refer to the verified answer below."}
            </p>
          </div>
        ) : null}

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

      {/* Crisp 2x2 Monochrome MCQ Answer Grid */}
      {item.itemType === "mcq" && item.options && item.options.length > 0 ? (
        <section
          aria-label="Multiple choice options"
          className="flex flex-col gap-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              ANSWER CHOICES
            </span>
            {item.verifiedAnswer ? (
              <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                VERIFIED: {item.verifiedAnswer}
              </span>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2">
            {item.options.map((option, index) => {
              const { letter, text } = parseOptionLabel(option, index);
              const isVerified =
                Boolean(item.verifiedAnswer) &&
                option.trim() === item.verifiedAnswer?.trim();
              const isErroneousPrintKey =
                item.hasErrata &&
                Boolean(item.bookAnswer) &&
                !isVerified &&
                option.trim() === item.bookAnswer?.trim();

              return (
                <div
                  key={option}
                  className={`flex flex-col justify-between gap-4 p-5 transition-colors duration-100 ease-out ${
                    isVerified
                      ? "bg-[var(--surface-hover)] ring-1 ring-[var(--ink)] ring-inset"
                      : "bg-[var(--surface)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] tabular-nums ${
                        isVerified
                          ? "text-[var(--ink)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {letter}
                    </span>

                    {isVerified ? (
                      <span className="rounded-sm bg-[var(--primary-bg)] px-1.5 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--primary-fg)] uppercase">
                        VERIFIED
                      </span>
                    ) : isErroneousPrintKey ? (
                      <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-subtle)] uppercase">
                        PRINT KEY
                      </span>
                    ) : null}
                  </div>

                  <p
                    className={`text-sm leading-[22px] ${
                      isVerified
                        ? "font-medium text-[var(--ink)]"
                        : "font-normal text-[var(--ink-muted)]"
                    }`}
                  >
                    {text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Main Journal Study Body */}
      <div className="border-t border-[var(--hairline)] pt-6">
        <MarkdownRenderer content={item.body} />
      </div>

      {/* Stark Monochrome Memory Hook Callout + Tags */}
      <footer className="flex flex-col gap-5 pt-2">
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

        {item.tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-[14px] tracking-[0.06em] text-[var(--ink-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}
      </footer>
    </article>
  );
}
