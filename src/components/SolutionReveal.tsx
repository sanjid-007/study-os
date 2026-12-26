"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp, Eye, EyeOff, Zap } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

export interface SolutionDropdownSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface SolutionRevealProps {
  children?: ReactNode;
  preamble?: ReactNode;
  sections?: SolutionDropdownSection[];
  footer?: ReactNode;
  hasPrompt: boolean;
  copyText?: string;
  quickSummary?: string;
  defaultOpen?: boolean;
}

export function SolutionReveal({
  children,
  preamble,
  sections,
  footer,
  hasPrompt,
  copyText,
  quickSummary,
  defaultOpen = false,
}: SolutionRevealProps) {
  const [quickOpen, setQuickOpen] = useState(false);
  const [open, setOpen] = useState(defaultOpen);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const useAccordionSections = Boolean(sections && sections.length >= 2);
  const allSectionsOpen =
    useAccordionSections &&
    sections !== undefined &&
    sections.every((sec) => Boolean(openSections[sec.id]));

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAllSections = () => {
    if (!sections) return;
    if (allSectionsOpen) {
      setOpenSections({});
    } else {
      const next: Record<string, boolean> = {};
      for (const sec of sections) {
        next[sec.id] = true;
      }
      setOpenSections(next);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Collapsible 2-Day Quick Revision Accordion (Closed by Default) */}
      {quickSummary ? (
        <section
          aria-label="2-Day Quick Revision Summary"
          className="flex flex-col"
        >
          <button
            type="button"
            aria-expanded={quickOpen}
            onClick={() => setQuickOpen((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-none border border-[var(--hairline)] border-l-2 border-l-[var(--ink)] bg-[var(--surface)] px-5 py-3.5 text-left transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:border-l-[var(--ink)] hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
          >
            <div className="flex min-w-0 items-start gap-3">
              <Zap
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  quickOpen ? "text-[var(--ink-muted)]" : "text-[var(--ink)]"
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-0.5">
                <span className="block font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase">
                  2-DAY QUICK REVISION (2-3 LINES)
                </span>
                {!quickOpen ? (
                  <span className="block text-xs leading-[18px] text-[var(--ink-muted)]">
                    Click to reveal the short 2-3 line summary for exam-eve
                    skimming
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span
                className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase ${
                  quickOpen
                    ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink-muted)]"
                    : "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                }`}
              >
                {quickOpen ? "HIDE" : "SHOW"}
              </span>
              {quickOpen ? (
                <ChevronUp
                  className="h-4 w-4 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              ) : (
                <ChevronDown
                  className="h-4 w-4 text-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>

          {quickOpen ? (
            <div className="border-x border-b border-[var(--hairline)] border-l-2 border-l-[var(--ink)] bg-[var(--canvas)] px-5 py-4">
              <p className="whitespace-pre-line text-[15px] leading-[25px] text-pretty text-[var(--ink)]">
                {quickSummary}
              </p>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Full Story & Detailed Solution Accordion (Closed by Default on Exam Cards) */}
      <section aria-label="Solution and explanation" className="flex flex-col">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-none border border-[var(--hairline-strong)] bg-[var(--surface)] px-5 py-4 text-left transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
        >
          <div className="flex min-w-0 items-start gap-3">
            {open ? (
              <EyeOff
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
            ) : (
              <Eye
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]"
                aria-hidden="true"
              />
            )}

            <div className="min-w-0 space-y-1">
              <span className="block font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase">
                {open
                  ? "HIDE SOLUTION & EXPLANATION"
                  : "SHOW SOLUTION & EXPLANATION"}
              </span>
              {!open ? (
                <span className="block text-xs leading-[18px] text-[var(--ink-muted)]">
                  {hasPrompt
                    ? "Click to open collapsible Story, IT Terms, Technical Proof & Exam Blueprint"
                    : "Click to reveal full story explanation, examples & memory hook"}
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <span
              className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase ${
                open
                  ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink-muted)]"
                  : "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
              }`}
            >
              {open ? "HIDE" : "REVEAL"}
            </span>
            {open ? (
              <ChevronUp
                className="h-4 w-4 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
            ) : (
              <ChevronDown
                className="h-4 w-4 text-[var(--ink)]"
                aria-hidden="true"
              />
            )}
          </div>
        </button>

        {open ? (
          <div className="flex flex-col gap-5 border-x border-b border-[var(--hairline)] bg-[var(--canvas)] p-5 sm:p-6">
            {copyText || useAccordionSections ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3">
                <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  SOLUTION &amp; EXPLANATION
                  {useAccordionSections && sections
                    ? ` \u00b7 ${String(sections.length).padStart(2, "0")} SECTIONS`
                    : ""}
                </span>

                <div className="flex items-center gap-2">
                  {useAccordionSections ? (
                    <button
                      type="button"
                      onClick={toggleAllSections}
                      className="inline-flex cursor-pointer items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                    >
                      {allSectionsOpen ? "Collapse All" : "Expand All"}
                    </button>
                  ) : null}

                  {copyText ? (
                    <CopyButton
                      text={copyText}
                      label="Copy Answer"
                      ariaLabel="Copy solution and explanation"
                      variant="subtle"
                    />
                  ) : null}
                </div>
              </div>
            ) : null}

            {useAccordionSections && sections ? (
              <div className="flex flex-col gap-2.5">
                {preamble ? <div>{preamble}</div> : null}

                {sections.map((section, idx) => {
                  const isSectionOpen = Boolean(openSections[section.id]);
                  const hasLeadingNumber = /^\d+\.\s+/.test(section.title);
                  const displayTitle = hasLeadingNumber
                    ? section.title
                    : `${idx + 1}. ${section.title}`;

                  return (
                    <div
                      key={section.id}
                      className="rounded-none border border-[var(--hairline)] bg-[var(--surface)]"
                    >
                      <button
                        type="button"
                        aria-expanded={isSectionOpen}
                        onClick={() => toggleSection(section.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
                      >
                        <span className="font-mono text-[12px] leading-[18px] font-medium tracking-[0.05em] text-[var(--ink)] uppercase">
                          {displayTitle}
                        </span>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                            {isSectionOpen ? "HIDE" : "OPEN"}
                          </span>
                          {isSectionOpen ? (
                            <ChevronUp
                              className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronDown
                              className="h-3.5 w-3.5 text-[var(--ink)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </button>

                      {isSectionOpen ? (
                        <div className="border-t border-[var(--hairline)] bg-[var(--canvas)] px-5 py-4 sm:px-6">
                          {section.content}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : (
              children
            )}

            {footer}
          </div>
        ) : null}
      </section>
    </div>
  );
}
