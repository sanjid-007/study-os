import type { Metadata } from "next";
import { getExamPapers } from "@/lib/content";
import { ExamArchiveClient } from "@/components/ExamArchiveClient";

export const metadata: Metadata = {
  title: "Previous Year Papers",
};

export default function ExamsPage() {
  const papers = getExamPapers();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-3 border-b border-[var(--hairline)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            EXAM PAPER ARCHIVE
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(papers.length).padStart(2, "0")}{" "}
            {papers.length === 1 ? "PAPER" : "PAPERS"}
          </span>
        </div>

        <h1 className="font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[42px]">
          Previous Year Papers
        </h1>

        <p className="max-w-prose text-sm leading-[22px] text-[var(--ink-muted)]">
          Full recruitment exam papers organized chronologically by year,
          institute, and examining authority with verified solutions and book
          errata flags.
        </p>
      </header>

      <ExamArchiveClient papers={papers} />
    </div>
  );
}
