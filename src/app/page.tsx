import Link from "next/link";
import { AlertTriangle, ArrowRight, Search } from "lucide-react";
import { getAllItems, getNavigationTree } from "@/lib/content";

export default function HomePage() {
  const tracks = getNavigationTree();
  const items = getAllItems();
  const totalSubjects = tracks.reduce(
    (sum, track) => sum + track.subjects.length,
    0
  );

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      {/* Editorial Masthead */}
      <header className="flex flex-col gap-4 border-b border-[var(--hairline)] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            EXAMINATION ARCHIVE
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(tracks.length).padStart(2, "0")} TRACKS &middot;{" "}
            {String(totalSubjects).padStart(2, "0")} SUBJECTS
          </span>
        </div>

        <h1 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-balance text-[var(--ink)] sm:text-5xl lg:text-[56px] lg:leading-[60px]">
          Precision Examination Archive
        </h1>

        <p className="max-w-prose text-base leading-[26px] text-pretty text-[var(--ink-muted)] tabular-nums">
          {items.length} verified Markdown study{" "}
          {items.length === 1 ? "card" : "cards"} indexed across {tracks.length}{" "}
          active {tracks.length === 1 ? "track" : "tracks"} and {totalSubjects}{" "}
          {totalSubjects === 1 ? "subject" : "subjects"}.
        </p>
      </header>

      {/* Quick-Jump Trigger Bar (Placeholder until Milestone 2) */}
      <section aria-label="Quick Jump Search">
        <button
          type="button"
          disabled
          title="Command palette search coming in Milestone 2"
          className="flex w-full cursor-not-allowed items-center justify-between gap-4 rounded-none border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3.5 text-left opacity-85"
        >
          <span className="flex min-w-0 items-center gap-3">
            <Search
              className="h-4 w-4 shrink-0 text-[var(--ink-subtle)]"
              aria-hidden="true"
            />
            <span className="truncate text-sm text-[var(--ink-muted)]">
              Jump to study card ID, topic, or source page...
            </span>
          </span>
          <kbd className="shrink-0 rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
            {"\u2318"}K
          </kbd>
        </button>
      </section>

      {/* Architectural Hairline Grid of Exam Tracks */}
      <section aria-labelledby="tracks-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2
            id="tracks-heading"
            className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
          >
            EXAM TRACKS
          </h2>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(tracks.length).padStart(2, "0")} ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-2">
          {tracks.map((track, idx) => (
            <div
              key={track.slug}
              className="flex flex-col justify-between gap-6 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      TRACK &middot; /{track.slug}
                    </span>
                    <h3 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-3xl">
                      {track.label}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-3xl leading-none font-normal tracking-[-0.04em] text-[var(--ink-muted)] tabular-nums sm:text-5xl">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <ul className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
                  {track.subjects.map((subject) => (
                    <li key={subject.slug}>
                      <Link
                        href={`/${track.slug}/${subject.slug}`}
                        className="group -mx-2 flex items-center justify-between px-2 py-2.5 text-sm text-[var(--ink)] transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)]"
                      >
                        <span className="truncate font-normal">
                          {subject.label}
                        </span>
                        <span className="ml-3 flex shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-[var(--ink-muted)] tabular-nums group-hover:text-[var(--ink)]">
                          <span>{String(subject.count).padStart(2, "0")}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-4">
                <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase tabular-nums">
                  {String(track.totalCount).padStart(2, "0")}{" "}
                  {track.totalCount === 1 ? "CARD" : "CARDS"}
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                  {String(track.subjects.length).padStart(2, "0")}{" "}
                  {track.subjects.length === 1 ? "SUBJECT" : "SUBJECTS"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Study Cards Ledger */}
      <section aria-labelledby="ledger-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2
            id="ledger-heading"
            className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
          >
            RECENT STUDY CARDS LEDGER
          </h2>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            SHOWING {String(items.length).padStart(2, "0")} OF{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <div className="w-full overflow-x-auto border border-[var(--hairline)] bg-[var(--surface)]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--hairline)] bg-[var(--surface-elevated)]">
                <th
                  scope="col"
                  className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
                >
                  ID
                </th>
                <th
                  scope="col"
                  className="px-4 py-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase"
                >
                  TITLE &amp; TOPIC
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
                  VER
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
              {items.map((item) => {
                const href = `/${item.track}/${item.subject}/${item.id}`;
                return (
                  <tr
                    key={`${item.track}/${item.subject}/${item.id}`}
                    className="group transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
                  >
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <Link
                        href={href}
                        className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums"
                      >
                        {item.id}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <Link href={href} className="block space-y-0.5">
                        <span className="block text-sm leading-[22px] font-normal text-[var(--ink)]">
                          {item.title}
                        </span>
                        <span className="block text-xs leading-[18px] text-[var(--ink-muted)]">
                          {item.trackLabel} &middot; {item.subjectLabel}{" "}
                          &middot; {item.topic}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                        {item.itemType}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                        v{item.version}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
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
      </section>
    </div>
  );
}
