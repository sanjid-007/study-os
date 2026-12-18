"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  ariaLabel: string;
  variant?: "subtle" | "stealth";
  className?: string;
  title?: string;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export function CopyButton({
  text,
  label,
  copiedLabel = "Copied",
  ariaLabel,
  variant = "subtle",
  className = "",
  title,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(text);
    if (!ok) {
      return;
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 1800);
  };

  const baseClasses =
    variant === "stealth"
      ? "inline-flex cursor-pointer items-center gap-1 rounded-sm px-1 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
      : "inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2";

  const visibleLabel = copied ? copiedLabel : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${ariaLabel} (${copiedLabel})` : ariaLabel}
      title={title}
      className={`${baseClasses} ${className}`.trim()}
    >
      {variant === "stealth" ? (
        <>
          {visibleLabel ? <span>{visibleLabel}</span> : null}
          {copied ? (
            <Check
              className="h-3 w-3 shrink-0 text-[var(--ink)]"
              aria-hidden="true"
            />
          ) : null}
        </>
      ) : (
        <>
          {copied ? (
            <Check
              className="h-3 w-3 shrink-0 text-[var(--ink)]"
              aria-hidden="true"
            />
          ) : (
            <Copy className="h-3 w-3 shrink-0" aria-hidden="true" />
          )}
          {visibleLabel ? <span>{visibleLabel}</span> : null}
        </>
      )}
    </button>
  );
}
