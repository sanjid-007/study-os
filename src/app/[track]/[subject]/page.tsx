import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Lightbulb } from "lucide-react";
import { getItemsBySubject, getNavigationTree } from "@/lib/content";

interface SubjectPageProps {
  params: Promise<{
    track: string;
    subject: string;
  }>;
}

export function generateStaticParams() {
  const tracks = getNavigationTree();
  return tracks.flatMap((track) =>
    track.subjects.map((subject) => ({
      track: track.slug,
      subject: subject.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: SubjectPageProps): Promise<Metadata> {
  const { track, subject } = await params;
  const items = getItemsBySubject(track, subject);
  if (items.length === 0) {
    return { title: "Subject Not Found" };
  }

  return {
    title: `${items[0].subjectLabel} \u2014 ${items[0].trackLabel}`,
  };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { track, subject } = await params;
  const items = getItemsBySubject(track, subject);

  if (items.length === 0) {
    notFound();
  }

  const { trackLabel, subjectLabel } = items[0];

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <p className="text-sm font-medium text-[#0F766E] dark:text-teal-400">
          {trackLabel}
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl dark:text-slate-50">
            {subjectLabel}
          </h1>
          <span className="font-mono text-xs text-[#78716C] dark:text-slate-400">
            {items.length} {items.length === 1 ? "study card" : "study cards"}
          </span>
        </div>
      </header>

      <div className="grid gap-4">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/${track}/${subject}/${item.id}`}
            className="group block rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs transition-colors hover:border-[#0F766E]/45 dark:border-slate-800 dark:bg-[#1E293B] dark:hover:border-teal-400/45"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#E7E5E4] bg-[#FAFAF8] px-2 py-0.5 font-mono text-xs font-medium text-[#1C1917] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    {item.id}
                  </span>
                  <span className="rounded-md bg-[#0F766E]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F766E] dark:bg-teal-400/15 dark:text-teal-300">
                    {item.itemType.toUpperCase()}
                  </span>
                  <span className="text-xs text-[#78716C] dark:text-slate-400">
                    {item.topic}
                  </span>
                  {item.hasErrata ? (
                    <span className="inline-flex items-center gap-1 rounded-md border border-red-300 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300">
                      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      <span>Book Errata</span>
                    </span>
                  ) : null}
                </div>

                <h2 className="text-lg font-semibold tracking-tight text-[#1C1917] group-hover:text-[#0F766E] dark:text-slate-100 dark:group-hover:text-teal-300">
                  {item.title}
                </h2>

                <p className="flex items-start gap-2 text-sm leading-6 text-[#57534E] dark:text-slate-400">
                  <Lightbulb
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0F766E] dark:text-teal-400"
                    aria-hidden="true"
                  />
                  <span>{item.memoryHook}</span>
                </p>
              </div>

              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[#A8A29E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F766E] dark:text-slate-500 dark:group-hover:text-teal-300"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
