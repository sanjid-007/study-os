import type { Metadata } from "next";
import { getFlaggedItems } from "@/lib/content";
import { MistakeVaultClient } from "@/components/MistakeVaultClient";

export const metadata: Metadata = {
  title: "Mistake Vault & Errata",
};

export default function MistakeVaultPage() {
  const items = getFlaggedItems();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-3 border-b border-[var(--hairline)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            HIGH-PRIORITY REVISION QUEUE
          </span>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            {String(items.length).padStart(2, "0")}{" "}
            {items.length === 1 ? "FLAGGED CARD" : "FLAGGED CARDS"}
          </span>
        </div>

        <h1 className="font-serif text-3xl leading-[1.12] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[42px]">
          Mistake Vault &amp; Errata
        </h1>

        <p className="max-w-prose text-sm leading-[22px] text-[var(--ink-muted)]">
          Dedicated ledger of printed book discrepancies and high-trap questions
          flagged for focused pre-exam revision.
        </p>
      </header>

      <MistakeVaultClient items={items} />
    </div>
  );
}
