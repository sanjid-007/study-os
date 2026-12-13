import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getExamPaperBySlug, getExamPapers } from "@/lib/content";
import { StudyCard } from "@/components/StudyCard";

interface ExamQuestionPageProps {
  params: Promise<{
    examSlug: string;
    id: string;
  }>;
}

export function generateStaticParams() {
  const papers = getExamPapers();
  return papers.flatMap((paper) => {
    const detail = getExamPaperBySlug(paper.examSlug);
    if (!detail) return [];
    return detail.items.map((item) => ({
      examSlug: paper.examSlug,
      id: item.id,
    }));
  });
}

export async function generateMetadata({
  params,
}: ExamQuestionPageProps): Promise<Metadata> {
  const { examSlug, id } = await params;
  const detail = getExamPaperBySlug(examSlug);
  const item = detail?.items.find((entry) => entry.id === id);

  if (!detail || !item) {
    return { title: "Question Not Found" };
  }

  return {
    title: `${item.title} \u2014 ${detail.summary.examInstitute} ${detail.summary.examYear}`,
  };
}

export default async function ExamQuestionPage({
  params,
}: ExamQuestionPageProps) {
  const { examSlug, id } = await params;
  const detail = getExamPaperBySlug(examSlug);

  if (!detail) {
    notFound();
  }

  const { summary, items } = detail;
  const currentIndex = items.findIndex((entry) => entry.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const item = items[currentIndex];
  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem =
    currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  const backLabel = `BACK TO ${summary.examInstitute} ${summary.examYear}`;
  const positionLabel = `Q${String(currentIndex + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
  const prevOrder = prevItem
    ? String(prevItem.questionOrder ?? currentIndex).padStart(2, "0")
    : null;
  const nextOrder = nextItem
    ? String(nextItem.questionOrder ?? currentIndex + 2).padStart(2, "0")
    : null;

  return (
    <div className="mx-auto flex w-full max-w-[740px] flex-col gap-8">
      {/* Minimalist Exam-Scoped Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
        <Link
          href={`/exams/${summary.examSlug}`}
          className="inline-flex items-center gap-2 font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>
        <span className="shrink-0 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] tabular-nums">
          {positionLabel}
        </span>
      </div>

      {/* Editorial Study Sheet */}
      <StudyCard item={item} />

      {/* Sharp 0px Hairline Exam-Scoped Previous / Next Footer Bar */}
      {prevItem || nextItem ? (
        <nav
          aria-label="Previous and next exam questions"
          className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2"
        >
          {prevItem && prevOrder ? (
            <Link
              href={`/exams/${summary.examSlug}/${prevItem.id}`}
              className="group flex flex-col gap-1.5 bg-[var(--surface)] p-5 transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>{`PREVIOUS QUESTION \u00b7 Q${prevOrder}`}</span>
              </span>
              <span className="truncate text-sm font-medium text-[var(--ink)]">
                {prevItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden bg-[var(--canvas)] sm:block" />
          )}

          {nextItem && nextOrder ? (
            <Link
              href={`/exams/${summary.examSlug}/${nextItem.id}`}
              className="group flex flex-col items-end gap-1.5 bg-[var(--surface)] p-5 text-right transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                <span>{`NEXT QUESTION \u00b7 Q${nextOrder}`}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="w-full truncate text-sm font-medium text-[var(--ink)]">
                {nextItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden bg-[var(--canvas)] sm:block" />
          )}
        </nav>
      ) : null}
    </div>
  );
}
