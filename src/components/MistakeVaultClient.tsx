"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { FlaggedCardSummary } from "@/lib/schema";

interface MistakeVaultClientProps {
  items: FlaggedCardSummary[];
}

type VaultTab = "all" | "mcq" | "written" | "concept";

export function MistakeVaultClient({ items }: MistakeVaultClientProps) {
  const [activeTab, setActiveTab] = useState<VaultTab>("all");

  const counts = useMemo(() => {
    let mcq = 0;
    let written = 0;
    let concept = 0;
    for (const item of items) {
      if (item.itemType === "mcq") mcq += 1;
      else if (item.itemType === "written") written += 1;
      else if (item.itemType === "concept") concept += 1;
    }
    return {
      all: items.length,
      mcq,
      written,
      concept,
    };
  }, [items]);

  const filtered = useMemo(() => {
    if (activeTab === "all") {
      return items;
    }
    return items.filter((item) => item.itemType === activeTab);
  }, [items, activeTab]);

  const tabs: { id: VaultTab; label: string; count: number }[] = [
    { id: "all", label: "ALL", count: counts.all },
    { id: "mcq", label: "MCQ", count: counts.mcq },
    { id: "written", label: "WRITTEN", count: counts.written },
    { id: "concept", label: "CONCEPT", count: counts.concept },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Filter Tab Strip */}
      <div
        role="tablist"
        aria-label="Filter Mistake Vault cards by type"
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

      {/* Vault Ledger Table */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--hairline)] bg-[var(--surface)] p-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
            NO VAULT CARDS IN THIS CATEGORY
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
                  TITLE &amp; MEMORY HOOK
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
                      </span>
                      <span className="block text-[13px] leading-[20px] text-[var(--ink-muted)]">
                        {item.memoryHook}
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-4 align-top whitespace-nowrap">
                    <span className="inline-flex items-center rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                      {item.itemType}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                    <span className="inline-flex items-center rounded-sm border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase">
                      VAULT
                    </span>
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
