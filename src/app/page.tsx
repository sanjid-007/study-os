import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getAllItems,
  getExamPapers,
  getFlaggedItems,
  getNavigationTree,
} from "@/lib/content";
import { SearchTriggerButton } from "@/components/CommandPalette";
import { ProstutiMark } from "@/components/ProstutiLogo";

const MAX_RECENT_CARDS = 6;

export default function HomePage() {
  const tracks = getNavigationTree();
  const items = getAllItems();
  const papers = getExamPapers();
  const vaultItems = getFlaggedItems();

  const latestPapers = papers.slice(0, 3);
  const recentItems = items.slice(0, MAX_RECENT_CARDS);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      {/* 1. Clean Editorial Masthead */}
      <header className="flex flex-col gap-4 border-b border-[var(--hairline)] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            PROSTUTI &middot; COMPLETE GOVT JOB STUDY ARCHIVE
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(tracks.length).padStart(2, "0")} SUBJECTS &middot;{" "}
            {String(papers.length).padStart(2, "0")} PAPERS &middot;{" "}
            {String(items.length).padStart(2, "0")} CARDS
          </span>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4">
          <ProstutiMark className="h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12" />
          <h1 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.02em] text-balance text-[var(--ink)] sm:text-5xl lg:text-[56px] lg:leading-[60px]">
            Prostuti
          </h1>
        </div>

        <p className="max-w-prose text-base leading-[26px] text-pretty text-[var(--ink-muted)]">
          Subject-first government job study archive with previous-year papers,
          topic drills, and plain-English click-to-reveal solutions.
        </p>
      </header>

      {/* 2. Prominent Quick-Jump Search Bar */}
      <section aria-label="Quick Jump Search">
        <SearchTriggerButton />
      </section>

      {/* 3. 3-Column Start Here Navigation Hub (Subject-First) */}
      <section
        aria-labelledby="start-here-heading"
        className="flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h2
            id="start-here-heading"
            className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
          >
            START HERE
          </h2>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-subtle)] uppercase">
            03 STUDY MODES
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-3">
          {/* 01 Browse by Subject */}
          <a
            href="#subjects-section"
            className="group flex flex-col justify-between gap-6 bg-[var(--surface)] p-6 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)]"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-2xl leading-none font-normal tracking-[-0.04em] text-[var(--ink-muted)] tabular-nums">
                  01
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                  {String(tracks.length).padStart(2, "0")}{" "}
                  {tracks.length === 1 ? "SUBJECT" : "SUBJECTS"}
                </span>
              </div>
              <h3 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.01em] text-[var(--ink)]">
                Browse by Subject
              </h3>
              <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                Start with ICT, Bangla, English, Math, or GK &mdash; each
                organized into exam papers and topics.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3.5 text-[13px] font-medium text-[var(--ink)]">
              <span>Choose Subject</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </a>

          {/* 02 Previous Year Papers */}
          <Link
            href="/exams"
            className="group flex flex-col justify-between gap-6 bg-[var(--surface)] p-6 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)]"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-2xl leading-none font-normal tracking-[-0.04em] text-[var(--ink-muted)] tabular-nums">
                  02
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                  {String(papers.length).padStart(2, "0")}{" "}
                  {papers.length === 1 ? "PAPER" : "PAPERS"}
                </span>
              </div>
              <h3 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.01em] text-[var(--ink)]">
                Previous Year Papers
              </h3>
              <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                Practice full recruitment papers in exact exam sequence by year
                and authority.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3.5 text-[13px] font-medium text-[var(--ink)]">
              <span>Open Papers</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </Link>

          {/* 03 Mistake Vault */}
          <Link
            href="/mistake-vault"
            className="group flex flex-col justify-between gap-6 bg-[var(--surface)] p-6 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)]"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-2xl leading-none font-normal tracking-[-0.04em] text-[var(--ink-muted)] tabular-nums">
                  03
                </span>
                <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                  {String(vaultItems.length).padStart(2, "0")}{" "}
                  {vaultItems.length === 1 ? "CARD" : "CARDS"}
                </span>
              </div>
              <h3 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.01em] text-[var(--ink)]">
                Mistake Vault
              </h3>
              <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                Drill high-trap questions and tricky concepts saved for pre-exam
                revision.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3.5 text-[13px] font-medium text-[var(--ink)]">
              <span>Open Vault</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </section>

      {/* 4. Latest Exam Papers Strip */}
      {latestPapers.length > 0 ? (
        <section
          aria-labelledby="latest-papers-heading"
          className="flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="latest-papers-heading"
              className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
            >
              EXAM PAPERS &middot; IN SEQUENCE
            </h2>
            <Link
              href="/exams"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-opacity duration-100 ease-out hover:opacity-75"
            >
              <span>View All Papers</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-2 lg:grid-cols-3">
            {latestPapers.map((paper) => (
              <Link
                key={paper.examSlug}
                href={`/exams/${paper.examSlug}`}
                className="group flex flex-col justify-between gap-5 bg-[var(--surface)] p-5 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                    <span>
                      {paper.examYear}
                      {paper.examAuthority
                        ? ` \u00b7 ${paper.examAuthority}`
                        : ""}
                    </span>
                    <span>
                      {String(paper.questionCount).padStart(2, "0")} Qs
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.01em] text-[var(--ink)]">
                    {paper.examInstitute}
                  </h3>
                  <p className="line-clamp-2 text-[13px] leading-[19px] text-[var(--ink-muted)]">
                    {paper.examPost}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                  <span>OPEN PAPER</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 5. Compact Subjects Section (Inline Topic Pills) */}
      <section
        id="subjects-section"
        aria-labelledby="subjects-heading"
        className="flex scroll-mt-20 flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="subjects-heading"
            className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
          >
            SUBJECTS
          </h2>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-subtle)] uppercase tabular-nums">
            {String(tracks.length).padStart(2, "0")} ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-2">
          {tracks.map((track, idx) => (
            <div
              key={track.slug}
              className="flex flex-col justify-between gap-6 bg-[var(--surface)] p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      SUBJECT &middot; /{track.slug}
                    </span>
                    <h3 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-3xl">
                      {track.label}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-3xl leading-none font-normal tracking-[-0.04em] text-[var(--ink-muted)] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Compact Inline Topic Pill Links */}
                <div className="flex flex-wrap gap-1.5">
                  {track.conceptCount > 0 ? (
                    <Link
                      href={`/${track.slug}/concepts`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--hairline-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
                    >
                      <span>Concepts</span>
                      <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                        {String(track.conceptCount).padStart(2, "0")}
                      </span>
                    </Link>
                  ) : null}
                  {track.subjects.map((subject) => (
                    <Link
                      key={subject.slug}
                      href={`/${track.slug}/${subject.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--ink)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)]"
                    >
                      <span>{subject.label}</span>
                      <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                        {String(subject.count).padStart(2, "0")}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-4 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] uppercase tabular-nums">
                <span className="text-[var(--ink)]">
                  {String(track.totalCount).padStart(2, "0")}{" "}
                  {track.totalCount === 1 ? "CARD" : "CARDS"}
                </span>
                <span className="text-[var(--ink-muted)]">
                  {String(track.subjects.length).padStart(2, "0")}{" "}
                  {track.subjects.length === 1 ? "TOPIC" : "TOPICS"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Capped Recent Study Cards Preview (Max 6 Items) */}
      <section aria-labelledby="recent-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="recent-heading"
            className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase"
          >
            RECENT ADDITIONS
          </h2>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            SHOWING {String(recentItems.length).padStart(2, "0")} OF{" "}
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
                  className="px-4 py-2.5 text-right font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--ink-muted)] uppercase"
                >
                  STATUS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {recentItems.map((item) => {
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
                          {item.trackLabel} &middot; {item.subjectLabel}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap">
                      <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                        {item.itemType}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right align-top whitespace-nowrap">
                      {item.inMistakeVault ? (
                        <span className="inline-flex items-center rounded-sm border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                          VAULT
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

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <span>
            Press{" "}
            <kbd className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink)]">
              {"\u2318"}K
            </kbd>{" "}
            anywhere to jump directly to any of the {items.length} study cards.
          </span>
          <Link
            href="/exams"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-opacity duration-100 ease-out hover:opacity-75"
          >
            <span>Browse Full Archive</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
