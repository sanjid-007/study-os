"use client";

import { useMemo, useState, useEffect, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, FileText, Search, X } from "lucide-react";
import type { ExamPaperSummary, SearchIndexItem } from "@/lib/schema";

interface CommandPaletteProps {
  papers: ExamPaperSummary[];
  open: boolean;
  onClose: () => void;
}

const UNFILTERED_CARD_LIMIT = 50;

let cachedSearchItems: SearchIndexItem[] | null = null;
let inFlightSearchPromise: Promise<SearchIndexItem[]> | null = null;

function loadSearchIndex(): Promise<SearchIndexItem[]> {
  if (cachedSearchItems !== null) {
    return Promise.resolve(cachedSearchItems);
  }
  if (!inFlightSearchPromise) {
    inFlightSearchPromise = fetch("/api/search-index")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load search index (${res.status})`);
        }
        return res.json() as Promise<SearchIndexItem[]>;
      })
      .then((data) => {
        cachedSearchItems = data;
        return data;
      })
      .catch((err) => {
        inFlightSearchPromise = null;
        throw err;
      });
  }
  return inFlightSearchPromise;
}

type SearchResultEntry =
  | { kind: "paper"; key: string; href: string; paper: ExamPaperSummary }
  | { kind: "card"; key: string; href: string; item: SearchIndexItem };

export function SearchTriggerButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("studyos:open-search"))}
      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-none border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3.5 text-left transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-elevated)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
    >
      <span className="flex min-w-0 items-center gap-3">
        <Search
          className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
          aria-hidden="true"
        />
        <span className="truncate text-sm text-[var(--ink-muted)]">
          Jump to question ID, exam paper, subject, or topic...
        </span>
      </span>
      <kbd className="shrink-0 rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-1 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
        {"\u2318"}K
      </kbd>
    </button>
  );
}

function CommandPaletteDialog({
  papers,
  onClose,
}: Omit<CommandPaletteProps, "open">) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [items, setItems] = useState<SearchIndexItem[] | null>(
    () => cachedSearchItems
  );
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (cachedSearchItems !== null) {
      return;
    }
    let cancelled = false;
    loadSearchIndex()
      .then((data) => {
        if (!cancelled) {
          setItems(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const normalized = query.trim().toLowerCase();

  const matchedPapers = useMemo(() => {
    if (!normalized) return papers;
    return papers.filter((paper) => {
      const haystack = [
        paper.examInstitute,
        paper.examPost,
        String(paper.examYear),
        paper.examAuthority ?? "",
        paper.examSlug,
        paper.trackLabel,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [papers, normalized]);

  const { matchedItems, totalMatchedCards } = useMemo(() => {
    const source = items ?? [];
    if (!normalized) {
      return {
        matchedItems: source.slice(0, UNFILTERED_CARD_LIMIT),
        totalMatchedCards: source.length,
      };
    }
    const filtered = source.filter((item) => {
      const haystack = [
        item.id,
        item.title,
        item.topic,
        item.trackLabel,
        item.subjectLabel,
        item.examInstitute ?? "",
        item.examYear ? String(item.examYear) : "",
        item.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
    return {
      matchedItems: filtered,
      totalMatchedCards: filtered.length,
    };
  }, [items, normalized]);

  const flatResults = useMemo<SearchResultEntry[]>(() => {
    const paperEntries: SearchResultEntry[] = matchedPapers.map((paper) => ({
      kind: "paper",
      key: `paper:${paper.examSlug}`,
      href: `/exams/${paper.examSlug}`,
      paper,
    }));

    const cardEntries: SearchResultEntry[] = matchedItems.map((item) => ({
      kind: "card",
      key: `card:${item.href}`,
      href: item.href,
      item,
    }));

    return [...paperEntries, ...cardEntries];
  }, [matchedPapers, matchedItems]);

  const clampedIndex =
    flatResults.length === 0
      ? 0
      : Math.min(activeIndex, flatResults.length - 1);

  useEffect(() => {
    const onGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [onClose]);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (flatResults.length > 0) {
        setActiveIndex((prev) => (prev + 1) % flatResults.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (flatResults.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + flatResults.length) % flatResults.length
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = flatResults[clampedIndex];
      if (selected) {
        navigateTo(selected.href);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };

  const paperCount = matchedPapers.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Jump Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-none border border-[var(--hairline-strong)] bg-[var(--surface)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-3.5">
          <Search
            className="h-4 w-4 shrink-0 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to question ID, exam paper, subject, or topic..."
            aria-label="Search study cards and exam papers"
            className="w-full border-0 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto">
          {flatResults.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                NO MATCHING PAPERS OR STUDY CARDS
              </p>
              <p className="mt-1.5 text-xs text-[var(--ink-subtle)]">
                Try searching by ID (e.g. ICT-M-001, NWPGCL), subject, or year.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--hairline)]">
              {matchedPapers.length > 0 ? (
                <div>
                  <div className="border-b border-[var(--hairline)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                    EXAM PAPERS ({String(matchedPapers.length).padStart(2, "0")})
                  </div>
                  <ul className="divide-y divide-[var(--hairline)]">
                    {matchedPapers.map((paper, idx) => {
                      const isSelected = clampedIndex === idx;
                      return (
                        <li key={paper.examSlug}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => navigateTo(`/exams/${paper.examSlug}`)}
                            className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors duration-100 ease-out ${
                              isSelected
                                ? "bg-[var(--surface-hover)]"
                                : "bg-[var(--surface)]"
                            }`}
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <FileText
                                  className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]"
                                  aria-hidden="true"
                                />
                                <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums">
                                  {paper.examInstitute} {paper.examYear}
                                </span>
                                {paper.examAuthority ? (
                                  <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                                    {paper.examAuthority}
                                  </span>
                                ) : null}
                              </div>
                              <p className="truncate text-sm text-[var(--ink-muted)]">
                                {paper.examPost} &middot; {paper.questionCount}{" "}
                                {paper.questionCount === 1
                                  ? "question"
                                  : "questions"}
                              </p>
                            </div>
                            <ArrowRight
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isSelected
                                  ? "text-[var(--ink)]"
                                  : "text-[var(--ink-subtle)]"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}

              {items === null && !loadError ? (
                <div className="px-4 py-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  LOADING STUDY CARD INDEX...
                </div>
              ) : loadError ? (
                <div className="px-4 py-4 font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  COULD NOT LOAD STUDY CARD INDEX
                </div>
              ) : matchedItems.length > 0 ? (
                <div>
                  <div className="border-b border-[var(--hairline)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                    {normalized
                      ? `STUDY CARDS (${String(totalMatchedCards).padStart(2, "0")})`
                      : `STUDY CARDS (SHOWING ${String(matchedItems.length).padStart(2, "0")} OF ${String(totalMatchedCards).padStart(2, "0")} — TYPE TO FILTER ALL)`}
                  </div>
                  <ul className="divide-y divide-[var(--hairline)]">
                    {matchedItems.map((item, idx) => {
                      const flatIdx = paperCount + idx;
                      const isSelected = clampedIndex === flatIdx;
                      return (
                        <li key={item.href}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => navigateTo(item.href)}
                            className={`flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors duration-100 ease-out ${
                              isSelected
                                ? "bg-[var(--surface-hover)]"
                                : "bg-[var(--surface)]"
                            }`}
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums">
                                  {item.id}
                                </span>
                                <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink)] uppercase">
                                  {item.itemType}
                                </span>
                                {item.inMistakeVault ? (
                                  <span className="inline-flex items-center rounded-sm border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--ink)] uppercase">
                                    VAULT
                                  </span>
                                ) : null}
                              </div>
                              <p className="truncate text-sm text-[var(--ink)]">
                                {item.title}
                              </p>
                              <p className="truncate text-xs text-[var(--ink-muted)]">
                                {item.trackLabel} &middot; {item.subjectLabel}
                              </p>
                            </div>
                            <ArrowRight
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isSelected
                                  ? "text-[var(--ink)]"
                                  : "text-[var(--ink-subtle)]"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] bg-[var(--surface-elevated)] px-4 py-2 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
          <div className="flex items-center gap-3">
            <span>{"\u2191\u2193"} NAVIGATE</span>
            <span>{"\u21b5"} OPEN</span>
            <span>ESC CLOSE</span>
          </div>
          <span>
            {String(flatResults.length).padStart(2, "0")}{" "}
            {flatResults.length === 1 ? "RESULT" : "RESULTS"}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette({
  papers,
  open,
  onClose,
}: CommandPaletteProps) {
  if (!open) {
    return null;
  }

  return <CommandPaletteDialog papers={papers} onClose={onClose} />;
}
