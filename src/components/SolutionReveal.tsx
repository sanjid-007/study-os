"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp, Eye, EyeOff, Zap } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";

interface SolutionRevealProps {
  children: ReactNode;
  footer?: ReactNode;
  hasPrompt: boolean;
  copyText?: string;
  quickSummary?: string;
  defaultOpen?: boolean;
}

export function SolutionReveal({
  children,
  footer,
  hasPrompt,
  copyText,
  quickSummary,
  defaultOpen = false,
}: SolutionRevealProps) {
  const [quickOpen, setQuickOpen] = useState(false);
  const [open, setOpen] = useState(defaultOpen);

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
                    ? "Click to reveal story intuition, worked solution & memory hook"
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
          <div className="flex flex-col gap-6 border-x border-b border-[var(--hairline)] bg-[var(--canvas)] p-6 sm:p-7">
            {copyText ? (
              <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3">
                <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  SOLUTION &amp; EXPLANATION
                </span>
                <CopyButton
                  text={copyText}
                  label="Copy Answer"
                  ariaLabel="Copy solution and explanation"
                  variant="subtle"
                />
              </div>
            ) : null}

            {children}

            {footer}
          </div>
        ) : null}
      </section>
    </div>
  );
}
