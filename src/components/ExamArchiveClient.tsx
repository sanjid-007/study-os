"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import type { ExamPaperSummary } from "@/lib/schema";

interface ExamArchiveClientProps {
  papers: ExamPaperSummary[];
}

export function ExamArchiveClient({ papers }: ExamArchiveClientProps) {
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [selectedOrg, setSelectedOrg] = useState<string>("ALL");

  const years = useMemo(() => {
    const unique = new Set<number>();
    for (const p of papers) {
      if (p.examYear > 0) unique.add(p.examYear);
    }
    return Array.from(unique).sort((a, b) => b - a);
  }, [papers]);

  const orgs = useMemo(() => {
    const unique = new Set<string>();
    for (const p of papers) {
      unique.add(p.examInstitute);
      if (p.examAuthority) {
        unique.add(p.examAuthority);
      }
    }
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }, [papers]);

  const filtered = useMemo(() => {
    return papers.filter((paper) => {
      const yearMatch =
        selectedYear === "ALL" || String(paper.examYear) === selectedYear;
      const orgMatch =
        selectedOrg === "ALL" ||
        paper.examInstitute === selectedOrg ||
        paper.examAuthority === selectedOrg;
      return yearMatch && orgMatch;
    });
  }, [papers, selectedYear, selectedOrg]);

  return (
    <div className="flex flex-col gap-6">
      {/* Compact Monochrome Filter Strips */}
      <div className="flex flex-col gap-3 border border-[var(--hairline)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            YEAR:
          </span>
          <button
            type="button"
            onClick={() => setSelectedYear("ALL")}
            className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
              selectedYear === "ALL"
                ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                : "border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
            }`}
          >
            ALL
          </button>
          {years.map((year) => {
            const val = String(year);
            const active = selectedYear === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setSelectedYear(val)}
                className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] uppercase tabular-nums transition-colors duration-100 ease-out ${
                  active
                    ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                    : "border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--hairline)] pt-3">
          <span className="mr-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            INSTITUTE / AUTHORITY:
          </span>
          <button
            type="button"
            onClick={() => setSelectedOrg("ALL")}
            className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
              selectedOrg === "ALL"
                ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                : "border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
            }`}
          >
            ALL
          </button>
          {orgs.map((org) => {
            const active = selectedOrg === org;
            return (
              <button
                key={org}
                type="button"
                onClick={() => setSelectedOrg(org)}
                className={`rounded-sm border px-2.5 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
                  active
                    ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                    : "border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {org}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase">
          INDEXED EXAM PAPERS
        </span>
        <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
          SHOWING {String(filtered.length).padStart(2, "0")} OF{" "}
          {String(papers.length).padStart(2, "0")}
        </span>
      </div>

      {/* Hairline Grid of Exam Papers */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--hairline)] bg-[var(--surface)] p-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            NO EXAM PAPERS MATCH THE SELECTED FILTERS
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-2">
          {filtered.map((paper, idx) => (
            <Link
              key={paper.examSlug}
              href={`/exams/${paper.examSlug}`}
              className="group flex flex-col justify-between gap-6 bg-[var(--surface)] p-6 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)] sm:p-8"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                      {paper.examYear}
                      {paper.examAuthority ? ` \u00b7 ${paper.examAuthority}` : ""}
                    </span>
                    {paper.examDate ? (
                      <span className="font-mono text-[11px] leading-[14px] tracking-[0.06em] text-[var(--ink-subtle)] tabular-nums">
                        {paper.examDate}
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono text-2xl leading-none tracking-[-0.04em] text-[var(--ink-muted)] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-2xl leading-[1.15] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-3xl">
                    {paper.examInstitute}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {paper.examPost}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase tabular-nums">
                    {String(paper.questionCount).padStart(2, "0")}{" "}
                    {paper.questionCount === 1 ? "QUESTION" : "QUESTIONS"}
                  </span>

                  {paper.errataCount > 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[var(--errata)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--errata-fg)] uppercase tabular-nums">
                      <AlertTriangle
                        className="h-2.5 w-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {paper.errataCount} BOOK ERRATA
                      </span>
                    </span>
                  ) : null}
                </div>

                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]">
                  <span>Open Paper</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
