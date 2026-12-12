import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllItems, getItemById, getItemsBySubject } from "@/lib/content";
import { StudyCard } from "@/components/StudyCard";

interface CardPageProps {
  params: Promise<{
    track: string;
    subject: string;
    id: string;
  }>;
}

export function generateStaticParams() {
  return getAllItems().map((item) => ({
    track: item.track,
    subject: item.subject,
    id: item.id,
  }));
}

export async function generateMetadata({
  params,
}: CardPageProps): Promise<Metadata> {
  const { track, subject, id } = await params;
  const item = getItemById(track, subject, id);
  if (!item) {
    return { title: "Card Not Found" };
  }

  return {
    title: `${item.id} \u00b7 ${item.title}`,
  };
}

export default async function StudyCardPage({ params }: CardPageProps) {
  const { track, subject, id } = await params;
  const item = getItemById(track, subject, id);

  if (!item) {
    notFound();
  }

  const siblings = getItemsBySubject(track, subject);
  const currentIndex = siblings.findIndex((entry) => entry.id === item.id);
  const prevItem = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < siblings.length - 1
      ? siblings[currentIndex + 1]
      : null;

  return (
    <div className="mx-auto flex w-full max-w-[740px] flex-col gap-8">
      {/* Minimalist Reading Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
        <Link
          href={`/${track}/${subject}`}
          className="inline-flex items-center gap-2 font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>BACK TO {item.subjectLabel}</span>
        </Link>
        <span className="shrink-0 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] tabular-nums">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(siblings.length).padStart(2, "0")}
        </span>
      </div>

      {/* Editorial Study Sheet */}
      <StudyCard item={item} />

      {/* Sharp 0px Hairline Previous / Next Footer Bar */}
      {prevItem || nextItem ? (
        <nav
          aria-label="Previous and next study cards"
          className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2"
        >
          {prevItem ? (
            <Link
              href={`/${track}/${subject}/${prevItem.id}`}
              className="group flex flex-col gap-1.5 bg-[var(--surface)] p-5 transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>PREVIOUS CARD</span>
              </span>
              <span className="truncate text-sm font-medium text-[var(--ink)]">
                {prevItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden bg-[var(--canvas)] sm:block" />
          )}

          {nextItem ? (
            <Link
              href={`/${track}/${subject}/${nextItem.id}`}
              className="group flex flex-col items-end gap-1.5 bg-[var(--surface)] p-5 text-right transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                <span>NEXT CARD</span>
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
