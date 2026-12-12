import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight } from "lucide-react";
import { getExamPaperBySlug, getExamPapers } from "@/lib/content";

interface ExamPaperPageProps {
  params: Promise<{
    examSlug: string;
  }>;
}

export function generateStaticParams() {
  return getExamPapers().map((paper) => ({
    examSlug: paper.examSlug,
  }));
}

export async function generateMetadata({
  params,
}: ExamPaperPageProps): Promise<Metadata> {
  const { examSlug } = await params;
  const result = getExamPaperBySlug(examSlug);
  if (!result) {
    return { title: "Exam Paper Not Found" };
  }

  const { summary } = result;
  return {
    title: `${summary.examInstitute} ${summary.examYear} \u2014 ${summary.examPost}`,
  };
}

export default async function ExamPaperPage({ params }: ExamPaperPageProps) {
  const { examSlug } = await params;
  const result = getExamPaperBySlug(examSlug);

  if (!result) {
    notFound();
  }

  const { summary, items } = result;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      {/* Top Return Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
        <Link
          href="/exams"
          className="inline-flex items-center gap-2 font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>BACK TO PREVIOUS YEAR PAPERS</span>
        </Link>
        <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
          {summary.trackLabel}
        </span>
      </div>

      {/* Exam Paper Masthead */}
      <header className="flex flex-col gap-5 border-b border-[var(--hairline)] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase tabular-nums">
            {summary.examYear}
          </span>
          {summary.examAuthority ? (
            <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              AUTHORITY: {summary.examAuthority}
            </span>
          ) : null}
          {summary.examDate ? (
            <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
              DATE: {summary.examDate}
            </span>
          ) : null}
          {summary.errataCount > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-sm bg-[var(--errata)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--errata-fg)] uppercase tabular-nums">
              <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{summary.errataCount} BOOK ERRATA</span>
            </span>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[44px]">
              {summary.examInstitute} &mdash; {summary.examPost}
            </h1>
            <p className="mt-2 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
              {String(summary.questionCount).padStart(2, "0")}{" "}
              {summary.questionCount === 1 ? "QUESTION" : "QUESTIONS"} IN EXAM
              SEQUENCE
            </p>
          </div>

          <Link
            href={summary.firstCardHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-[var(--primary-bg)] bg-[var(--primary-bg)] px-4 py-2.5 text-[13px] leading-[18px] font-medium tracking-[0.01em] text-[var(--primary-fg)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
          >
            <span>Start Reading Q01</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Numbered Question Sequence Ledger */}
      <div className="w-full overflow-x-auto border border-[var(--hairline)] bg-[var(--surface)]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--hairline)] bg-[var(--surface-elevated)]">
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                NO.
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase"
              >
                QUESTION &amp; SUBJECT
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                TYPE
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                SOURCE
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 text-right font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
              >
                STATUS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--hairline)]">
            {items.map((item, idx) => {
              const qNum = item.questionOrder ?? idx + 1;
              const href = `/${item.track}/${item.subject}/${item.id}`;
              return (
                <tr
                  key={item.id}
                  className="transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
                >
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <Link
                      href={href}
                      className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums"
                    >
                      Q{String(qNum).padStart(2, "0")}
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <Link href={href} className="block space-y-1">
                      <span className="block text-[15px] leading-[22px] font-medium text-[var(--ink)]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-[var(--ink-muted)]">
                        {item.subjectLabel} &middot; {item.topic}
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                      {item.itemType}
                    </span>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <span className="font-mono text-[11px] leading-[14px] tracking-[0.06em] text-[var(--ink-muted)] tabular-nums">
                      {item.sourcePage ?? "--"}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                    {item.hasErrata ? (
                      <span className="inline-flex items-center gap-1 rounded-sm bg-[var(--errata)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--errata-fg)] uppercase">
                        <AlertTriangle
                          className="h-3 w-3 shrink-0"
                          aria-hidden="true"
                        />
                        <span>BOOK ERRATA</span>
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                        VERIFIED
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
