"use client";

import { useState } from "react";

interface McqOptionsGridProps {
  options: string[];
  verifiedAnswer?: string;
  bookAnswer?: string;
  hasErrata: boolean;
}

function parseOptionLabel(
  option: string,
  index: number
): {
  letter: string;
  text: string;
} {
  const match = option.match(/^\(([a-zA-Z])\)\s+(.+)$/);
  if (match) {
    return {
      letter: `${match[1].toUpperCase()}.`,
      text: match[2],
    };
  }

  return {
    letter: `${String.fromCharCode(65 + index)}.`,
    text: option,
  };
}

export function McqOptionsGrid({
  options,
  verifiedAnswer,
  bookAnswer,
  hasErrata,
}: McqOptionsGridProps) {
  const [selfTest, setSelfTest] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [keyRevealed, setKeyRevealed] = useState(false);

  const toggleSelfTest = () => {
    setSelfTest((prev) => !prev);
    setSelectedOption(null);
    setKeyRevealed(false);
  };

  const showKey = !selfTest || keyRevealed;

  return (
    <section
      aria-label="Multiple choice options"
      className="flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          ANSWER CHOICES
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {showKey && verifiedAnswer ? (
            <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              VERIFIED: {verifiedAnswer}
            </span>
          ) : null}

          {selfTest && !keyRevealed ? (
            <button
              type="button"
              onClick={() => setKeyRevealed(true)}
              className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
            >
              REVEAL KEY
            </button>
          ) : null}

          <button
            type="button"
            onClick={toggleSelfTest}
            aria-pressed={selfTest}
            className={`rounded-sm border px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
              selfTest
                ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
            }`}
          >
            {selfTest ? "SELF-TEST: ON" : "SELF-TEST"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2">
        {options.map((option, index) => {
          const { letter, text } = parseOptionLabel(option, index);
          const isVerified =
            Boolean(verifiedAnswer) &&
            option.trim() === verifiedAnswer?.trim();
          const isErroneousPrintKey =
            hasErrata &&
            Boolean(bookAnswer) &&
            !isVerified &&
            option.trim() === bookAnswer?.trim();
          const isSelected = selectedOption === option;
          const isCorrectPick = selfTest && isSelected && isVerified;
          const isWrongPick = selfTest && isSelected && !isVerified;

          const highlightCell =
            (showKey && isVerified) || isCorrectPick;

          const cellClasses = `flex flex-col justify-between gap-4 p-5 text-left transition-colors duration-100 ease-out ${
            highlightCell
              ? "bg-[var(--surface-hover)] ring-1 ring-[var(--ink)] ring-inset"
              : isWrongPick
                ? "bg-[var(--surface-elevated)] ring-1 ring-[var(--hairline-strong)] ring-inset"
                : selfTest
                  ? "cursor-pointer bg-[var(--surface)] hover:bg-[var(--surface-elevated)]"
                  : "bg-[var(--surface)]"
          }`;

          let statusBadge: React.ReactNode = null;
          if (isCorrectPick) {
            statusBadge = (
              <span className="rounded-sm bg-[var(--primary-bg)] px-1.5 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--primary-fg)] uppercase">
                CORRECT
              </span>
            );
          } else if (isWrongPick) {
            statusBadge = (
              <span className="rounded-sm border border-[var(--hairline-strong)] px-1.5 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                TRY AGAIN
              </span>
            );
          } else if (showKey && isVerified) {
            statusBadge = (
              <span className="rounded-sm bg-[var(--primary-bg)] px-1.5 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--primary-fg)] uppercase">
                VERIFIED
              </span>
            );
          } else if (showKey && isErroneousPrintKey) {
            statusBadge = (
              <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-subtle)] uppercase">
                PRINT KEY
              </span>
            );
          }

          if (selfTest) {
            return (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedOption(option)}
                className={cellClasses}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] tabular-nums ${
                      highlightCell || isSelected
                        ? "text-[var(--ink)]"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {letter}
                  </span>
                  {statusBadge}
                </div>

                <p
                  className={`text-sm leading-[22px] ${
                    highlightCell || isSelected
                      ? "font-medium text-[var(--ink)]"
                      : "font-normal text-[var(--ink-muted)]"
                  }`}
                >
                  {text}
                </p>
              </button>
            );
          }

          return (
            <div key={option} className={cellClasses}>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] tabular-nums ${
                    highlightCell
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  {letter}
                </span>
                {statusBadge}
              </div>

              <p
                className={`text-sm leading-[22px] ${
                  highlightCell
                    ? "font-medium text-[var(--ink)]"
                    : "font-normal text-[var(--ink-muted)]"
                }`}
              >
                {text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
