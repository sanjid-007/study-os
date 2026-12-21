"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

export interface ConceptGlossaryCard {
  id: string;
  title: string;
  topic: string;
  quickSummary?: string;
  memoryHook: string;
  tags: string[];
  href: string;
}

interface ConceptsGlossaryProps {
  concepts: ConceptGlossaryCard[];
}

export function ConceptsGlossary({ concepts }: ConceptsGlossaryProps) {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("ALL");

  const topics = useMemo(() => {
    const unique = Array.from(new Set(concepts.map((c) => c.topic))).sort(
      (a, b) => a.localeCompare(b)
    );
    return ["ALL", ...unique];
  }, [concepts]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return concepts.filter((concept) => {
      if (selectedTopic !== "ALL" && concept.topic !== selectedTopic) {
        return false;
      }
      if (!trimmed) {
        return true;
      }
      const haystack = [
        concept.id,
        concept.title,
        concept.topic,
        concept.quickSummary ?? "",
        concept.memoryHook,
        concept.tags.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [concepts, query, selectedTopic]);

  return (
    <div className="flex flex-col gap-6">
      {/* Rapid Filter Bar */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter concepts, story analogies, or keywords..."
            aria-label="Filter concepts"
            className="w-full rounded-none border border-[var(--hairline)] bg-[var(--surface)] py-2.5 pr-4 pl-10 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--hairline-strong)] focus:outline-none"
          />
        </div>

        {/* Topic Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {topics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`cursor-pointer rounded-sm border px-2.5 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
                  active
                    ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                    : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count Strip */}
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
        <span>
          SHOWING {String(filtered.length).padStart(2, "0")} OF{" "}
          {String(concepts.length).padStart(2, "0")} CONCEPTS
        </span>
        <span>STORY-FIRST 2-DAY REVISION</span>
      </div>

      {/* Rapid-Skim Story Cards */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm text-[var(--ink-muted)]">
            No matching concepts found for your filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-2">
          {filtered.map((concept) => {
            const storyText = concept.quickSummary ?? concept.memoryHook;
            return (
              <article
                key={concept.id}
                className="flex flex-col justify-between gap-5 bg-[var(--surface)] p-6 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)]"
              >
                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-sm border border-[var(--hairline)] bg-[var(--canvas)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      {concept.topic}
                    </span>
                    <CopyButton
                      text={concept.id}
                      label={concept.id}
                      copiedLabel={concept.id}
                      ariaLabel="Copy concept ID"
                      title="Copy concept ID"
                      variant="stealth"
                      className="tabular-nums"
                    />
                  </div>

                  <h2 className="font-serif text-2xl leading-[1.18] font-normal tracking-[-0.01em] text-[var(--ink)]">
                    <Link
                      href={concept.href}
                      className="transition-opacity duration-100 ease-out hover:opacity-80"
                    >
                      {concept.title}
                    </Link>
                  </h2>

                  <div className="border-l-2 border-[var(--hairline-strong)] pl-3.5">
                    <span className="mb-1 block font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      REAL-LIFE STORY
                    </span>
                    <p className="whitespace-pre-line text-sm leading-[22px] text-[var(--ink)]">
                      {storyText}
                    </p>
                  </div>

                  {concept.quickSummary ? (
                    <p className="text-xs leading-[19px] text-[var(--ink-muted)]">
                      <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--ink)] uppercase">
                        HOOK:{" "}
                      </span>
                      {concept.memoryHook}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3.5">
                  <Link
                    href={concept.href}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-opacity duration-100 ease-out hover:opacity-75"
                  >
                    <span>Read Full Story &amp; Examples</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
