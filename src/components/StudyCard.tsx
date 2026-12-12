import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import type { StudyItem } from "@/lib/schema";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { McqOptionsGrid } from "@/components/McqOptionsGrid";

interface StudyCardProps {
  item: StudyItem;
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

      {/* Interactive 2x2 Monochrome MCQ Answer Grid */}
      {item.itemType === "mcq" && item.options && item.options.length > 0 ? (
        <McqOptionsGrid
          options={item.options}
          verifiedAnswer={item.verifiedAnswer}
          bookAnswer={item.bookAnswer}
          hasErrata={item.hasErrata}
        />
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
