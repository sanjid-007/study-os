"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import type { FlaggedCardSummary } from "@/lib/schema";

interface MistakeVaultClientProps {
  items: FlaggedCardSummary[];
}

type VaultTab = "all" | "errata" | "vault";

export function MistakeVaultClient({ items }: MistakeVaultClientProps) {
  const [activeTab, setActiveTab] = useState<VaultTab>("all");

  const counts = useMemo(() => {
    let errata = 0;
    let vault = 0;
    for (const item of items) {
      if (item.hasErrata) errata += 1;
      if (item.inMistakeVault) vault += 1;
    }
    return {
      all: items.length,
      errata,
      vault,
    };
  }, [items]);

  const filtered = useMemo(() => {
    if (activeTab === "errata") {
      return items.filter((item) => item.hasErrata);
    }
    if (activeTab === "vault") {
      return items.filter((item) => item.inMistakeVault);
    }
    return items;
  }, [items, activeTab]);

  const tabs: { id: VaultTab; label: string; count: number }[] = [
    { id: "all", label: "ALL FLAGGED", count: counts.all },
    { id: "errata", label: "BOOK ERRATA", count: counts.errata },
    { id: "vault", label: "MISTAKE VAULT", count: counts.vault },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Filter Tab Strip */}
      <div
        role="tablist"
        aria-label="Filter flagged study cards"
        className="flex flex-wrap gap-px border border-[var(--hairline)] bg-[var(--hairline)]"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-between gap-3 px-4 py-3 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out sm:flex-none ${
                isActive
                  ? "bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                  : "bg-[var(--surface)] text-[var(--ink-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              }`}
            >
              <span>{tab.label}</span>
              <span className="tabular-nums">
                {String(tab.count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Flagged Ledger Table */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--hairline)] bg-[var(--surface)] p-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            NO FLAGGED CARDS IN THIS VIEW
          </p>
        </div>
      ) : (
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
                  TITLE, MEMORY HOOK &amp; ERRATA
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
                  FLAGS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {filtered.map((item) => (
                <tr
                  key={item.href}
                  className="transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)]"
                >
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <Link
                      href={item.href}
                      className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums"
                    >
                      {item.id}
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top">
                    <Link href={item.href} className="block space-y-1.5">
                      <span className="block text-[15px] leading-[22px] font-medium text-[var(--ink)]">
                        {item.title}
                      </span>
                      <span className="block text-xs text-[var(--ink-muted)]">
                        {item.trackLabel} &middot; {item.subjectLabel}
                        {item.sourcePage ? ` \u00b7 ${item.sourcePage}` : ""}
                      </span>
                      <span className="block text-[13px] leading-[20px] text-[var(--ink-muted)]">
                        {item.memoryHook}
                      </span>
                      {item.hasErrata && item.errataNote ? (
                        <span className="mt-2 block border border-[var(--errata)] bg-[var(--errata-surface)] px-3 py-2 text-xs leading-5 text-[var(--errata-ink)]">
                          {item.errataNote}
                        </span>
                      ) : null}
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                      {item.itemType}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                    <div className="flex flex-col items-end gap-1.5">
                      {item.hasErrata ? (
                        <span className="inline-flex items-center gap-1 rounded-sm bg-[var(--errata)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--errata-fg)] uppercase">
                          <AlertTriangle
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span>BOOK ERRATA</span>
                        </span>
                      ) : null}
                      {item.inMistakeVault ? (
                        <span className="inline-flex items-center rounded-sm border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                          VAULT
                        </span>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
