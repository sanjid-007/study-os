import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import { getAllItems, getNavigationTree } from "@/lib/content";

export default function HomePage() {
  const tracks = getNavigationTree();
  const items = getAllItems();

  return (
    <div className="space-y-10">
      {/* Intro Header */}
      <section className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[#1C1917] dark:text-slate-50">
          StudyOS
        </h1>
        <p className="max-w-2xl text-base leading-7 text-[#57534E] dark:text-slate-400">
          Structured, distraction-free study cards loaded directly from local
          Markdown across {tracks.length}{" "}
          {tracks.length === 1 ? "track" : "tracks"} and {items.length} active{" "}
          {items.length === 1 ? "card" : "cards"}.
        </p>
      </section>

      {/* Dynamic Track Cards */}
      <section aria-labelledby="tracks-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers
            className="h-4 w-4 text-[#0F766E] dark:text-teal-400"
            aria-hidden="true"
          />
          <h2
            id="tracks-heading"
            className="text-base font-semibold tracking-tight text-[#1C1917] dark:text-slate-100"
          >
            Exam Tracks
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {tracks.map((track) => (
            <div
              key={track.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#1E293B]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-[#1C1917] dark:text-slate-50">
                      {track.label}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#78716C] dark:text-slate-400">
                      /{track.slug}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-[#E7E5E4] bg-[#FAFAF8] px-2.5 py-1 font-mono text-xs font-medium text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-teal-300">
                    {track.totalCount} {track.totalCount === 1 ? "card" : "cards"}
                  </span>
                </div>

                <ul className="mt-5 divide-y divide-[#E7E5E4]/80 border-t border-[#E7E5E4]/80 dark:divide-slate-800 dark:border-slate-800">
                  {track.subjects.map((subject) => (
                    <li key={subject.slug}>
                      <Link
                        href={`/${track.slug}/${subject.slug}`}
                        className="group flex items-center justify-between py-2.5 text-sm text-[#44403C] transition-colors hover:text-[#0F766E] dark:text-slate-300 dark:hover:text-teal-300"
                      >
                        <span className="font-medium">{subject.label}</span>
                        <span className="flex items-center gap-2 font-mono text-xs text-[#78716C] group-hover:text-[#0F766E] dark:text-slate-400 dark:group-hover:text-teal-300">
                          <span>{subject.count}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Study Cards */}
      <section aria-labelledby="recent-cards-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen
            className="h-4 w-4 text-[#0F766E] dark:text-teal-400"
            aria-hidden="true"
          />
          <h2
            id="recent-cards-heading"
            className="text-base font-semibold tracking-tight text-[#1C1917] dark:text-slate-100"
          >
            Recent Study Cards
          </h2>
        </div>

        <div className="divide-y divide-[#E7E5E4] overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white shadow-xs dark:divide-slate-800 dark:border-slate-800 dark:bg-[#1E293B]">
          {items.map((item) => (
            <Link
              key={`${item.track}/${item.subject}/${item.id}`}
              href={`/${item.track}/${item.subject}/${item.id}`}
              className="group flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-[#FAFAF8] sm:flex-row sm:items-center sm:justify-between dark:hover:bg-slate-800/60"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[#E7E5E4] bg-[#FAFAF8] px-2 py-0.5 font-mono text-xs font-medium text-[#1C1917] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    {item.id}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#0F766E] dark:text-teal-300">
                    {item.itemType.toUpperCase()}
                  </span>
                  <span className="text-xs text-[#78716C] dark:text-slate-400">
                    {item.trackLabel} &middot; {item.subjectLabel}
                  </span>
                </div>
                <p className="truncate font-semibold text-[#1C1917] group-hover:text-[#0F766E] dark:text-slate-100 dark:group-hover:text-teal-300">
                  {item.title}
                </p>
              </div>

              <ArrowRight
                className="hidden h-4 w-4 shrink-0 text-[#A8A29E] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F766E] sm:block dark:text-slate-500 dark:group-hover:text-teal-300"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
