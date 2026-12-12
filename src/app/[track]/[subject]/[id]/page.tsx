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
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href={`/${track}/${subject}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#57534E] transition-colors hover:text-[#0F766E] dark:text-slate-400 dark:hover:text-teal-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to {item.subjectLabel}</span>
        </Link>
        <span className="font-mono text-xs text-[#78716C] dark:text-slate-500">
          {currentIndex + 1} / {siblings.length}
        </span>
      </div>

      <StudyCard item={item} />

      {prevItem || nextItem ? (
        <nav
          aria-label="Previous and next study cards"
          className="grid gap-3 pt-2 sm:grid-cols-2"
        >
          {prevItem ? (
            <Link
              href={`/${track}/${subject}/${prevItem.id}`}
              className="group flex flex-col rounded-xl border border-[#E7E5E4] bg-white p-4 transition-colors hover:border-[#0F766E]/45 dark:border-slate-800 dark:bg-[#1E293B] dark:hover:border-teal-400/45"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#78716C] dark:text-slate-400">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </span>
              <span className="mt-1 truncate text-sm font-semibold text-[#1C1917] group-hover:text-[#0F766E] dark:text-slate-100 dark:group-hover:text-teal-300">
                {prevItem.title}
              </span>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextItem ? (
            <Link
              href={`/${track}/${subject}/${nextItem.id}`}
              className="group flex flex-col items-end rounded-xl border border-[#E7E5E4] bg-white p-4 text-right transition-colors hover:border-[#0F766E]/45 dark:border-slate-800 dark:bg-[#1E293B] dark:hover:border-teal-400/45"
            >
              <span className="inline-flex items-center gap-1 text-xs text-[#78716C] dark:text-slate-400">
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-1 w-full truncate text-sm font-semibold text-[#1C1917] group-hover:text-[#0F766E] dark:text-slate-100 dark:group-hover:text-teal-300">
                {nextItem.title}
              </span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
