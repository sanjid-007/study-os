import { AlertTriangle, CheckCircle2, Lightbulb, BookMarked } from "lucide-react";
import type { StudyItem } from "@/lib/schema";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface StudyCardProps {
  item: StudyItem;
}

const ITEM_TYPE_STYLES: Record<
  StudyItem["itemType"],
  { label: string; className: string }
> = {
  mcq: {
    label: "MCQ",
    className:
      "border-[#0F766E]/25 bg-[#0F766E]/10 text-[#0F766E] dark:border-teal-400/30 dark:bg-teal-400/15 dark:text-teal-300",
  },
  written: {
    label: "WRITTEN",
    className:
      "border-amber-700/25 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
  },
  concept: {
    label: "CONCEPT",
    className:
      "border-sky-700/25 bg-sky-50 text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300",
  },
};

export function StudyCard({ item }: StudyCardProps) {
  const typeMeta = ITEM_TYPE_STYLES[item.itemType];

  return (
    <article className="rounded-2xl border border-[#E7E5E4] bg-white shadow-xs dark:border-slate-800 dark:bg-[#1E293B]">
      {/* Header Metadata */}
      <header className="border-b border-[#E7E5E4] px-6 py-6 sm:px-8 dark:border-slate-800">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] bg-[#FAFAF8] px-2.5 py-0.5 font-mono text-xs font-medium text-[#1C1917] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            {item.id}
          </span>

          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${typeMeta.className}`}
          >
            {typeMeta.label}
          </span>

          <span className="inline-flex items-center rounded-md border border-[#E7E5E4] px-2 py-0.5 font-mono text-xs text-[#78716C] dark:border-slate-700 dark:text-slate-400">
            v{item.version}
          </span>

          {item.sourcePage ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#F5F5F4] px-2.5 py-0.5 text-xs text-[#57534E] dark:bg-slate-800 dark:text-slate-300">
              <BookMarked className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{item.sourcePage}</span>
            </span>
          ) : null}

          {item.hasErrata ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-red-300 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Book Errata</span>
            </span>
          ) : null}
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] sm:text-[1.75rem] dark:text-slate-50">
          {item.title}
        </h1>

        <p className="mt-1.5 text-sm text-[#78716C] dark:text-slate-400">
          {item.trackLabel} &middot; {item.subjectLabel} &middot; {item.topic}
        </p>

        {item.hasErrata && item.errataNote ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-900 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200">
            <p className="font-semibold">Errata Note</p>
            <p className="mt-0.5 leading-6">{item.errataNote}</p>
          </div>
        ) : null}
      </header>

      {/* MCQ Options Strip */}
      {item.itemType === "mcq" && item.options && item.options.length > 0 ? (
        <section
          aria-label="Multiple choice options"
          className="border-b border-[#E7E5E4] bg-[#FAFAF8]/70 px-6 py-5 sm:px-8 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#57534E] dark:text-slate-400">
              Answer Choices
            </span>
            {item.verifiedAnswer ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] dark:text-teal-300">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified: {item.verifiedAnswer}</span>
              </span>
            ) : null}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {item.options.map((option) => {
              const isVerified =
                Boolean(item.verifiedAnswer) &&
                option.trim() === item.verifiedAnswer?.trim();

              return (
                <div
                  key={option}
                  className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                    isVerified
                      ? "border-[#0F766E] bg-[#0F766E]/10 font-semibold text-[#0F766E] dark:border-teal-400 dark:bg-teal-400/15 dark:text-teal-200"
                      : "border-[#E7E5E4] bg-white text-[#44403C] dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                  }`}
                >
                  <span>{option}</span>
                  {isVerified ? (
                    <CheckCircle2
                      className="ml-2 h-4 w-4 shrink-0 text-[#0F766E] dark:text-teal-300"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Main Study Body */}
      <div className="px-6 py-6 sm:px-8 sm:py-7">
        <MarkdownRenderer content={item.body} />
      </div>

      {/* Memory Hook Callout */}
      <footer className="border-t border-[#E7E5E4] px-6 py-5 sm:px-8 dark:border-slate-800">
        <div className="rounded-xl border border-[#0F766E]/25 bg-[#0F766E]/[0.06] px-4 py-4 dark:border-teal-400/25 dark:bg-teal-400/10">
          <div className="flex items-start gap-3">
            <Lightbulb
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E] dark:text-teal-300"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold text-[#0F766E] dark:text-teal-300">
                Memory Hook
              </p>
              <p className="mt-1 text-sm leading-6 text-[#1C1917] dark:text-slate-100">
                {item.memoryHook}
              </p>
            </div>
          </div>
        </div>

        {item.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#F5F5F4] px-2 py-0.5 font-mono text-[11px] text-[#78716C] dark:bg-slate-800 dark:text-slate-400"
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
