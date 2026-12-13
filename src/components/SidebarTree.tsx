"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";

export interface NavTreeNode {
  id: string;
  label: string;
  href?: string;
  count?: number;
  children?: NavTreeNode[];
}

interface SidebarTreeProps {
  nodes: NavTreeNode[];
  pathname: string;
  onNavigate?: () => void;
}

function isHrefActive(href: string | undefined, pathname: string): boolean {
  if (!href) return false;
  if (pathname === href) return true;
  if (href === "/" || href === "/exams") return false;
  return pathname.startsWith(`${href}/`);
}

function collectActiveAncestors(
  nodes: NavTreeNode[],
  pathname: string,
  ancestors: Set<string>
): boolean {
  let anyActive = false;

  for (const node of nodes) {
    const selfActive = isHrefActive(node.href, pathname);
    let childActive = false;

    if (node.children && node.children.length > 0) {
      childActive = collectActiveAncestors(node.children, pathname, ancestors);
      if (childActive) {
        ancestors.add(node.id);
      }
    }

    if (selfActive || childActive) {
      anyActive = true;
    }
  }

  return anyActive;
}

function TreeNodeList({
  nodes,
  depth,
  pathname,
  activeAncestors,
  overrides,
  onToggle,
  onNavigate,
}: {
  nodes: NavTreeNode[];
  depth: number;
  pathname: string;
  activeAncestors: Set<string>;
  overrides: Record<string, boolean>;
  onToggle: (id: string, currentlyOpen: boolean) => void;
  onNavigate?: () => void;
}) {
  return (
    <ul
      className={
        depth === 0
          ? "flex flex-col gap-1"
          : "mt-1 ml-3 flex flex-col gap-0.5 border-l border-[var(--hairline)] pl-2.5"
      }
    >
      {nodes.map((node) => {
        const hasChildren = Boolean(node.children && node.children.length > 0);

        if (hasChildren) {
          const isOpen =
            overrides[node.id] !== undefined
              ? overrides[node.id]
              : activeAncestors.has(node.id);
          const hasActiveChild = activeAncestors.has(node.id);

          return (
            <li key={node.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                title={node.label}
                onClick={() => onToggle(node.id, isOpen)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm border px-2.5 py-2 text-left transition-colors duration-100 ease-out ${
                  hasActiveChild
                    ? "border-transparent text-[var(--ink)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)]"
                    : "border-transparent text-[var(--ink-muted)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  {isOpen ? (
                    <ChevronDown
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ink-subtle)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ink-subtle)]"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`truncate ${
                      depth === 0
                        ? "text-[13px] leading-[18px] font-medium"
                        : "text-[12px] leading-[17px] font-medium"
                    }`}
                  >
                    {node.label}
                  </span>
                </span>

                {node.count !== undefined ? (
                  <span className="shrink-0 font-mono text-[11px] leading-[14px] tracking-[0.06em] text-[var(--ink-subtle)] tabular-nums">
                    {String(node.count).padStart(2, "0")}
                  </span>
                ) : null}
              </button>

              {isOpen && node.children ? (
                <TreeNodeList
                  nodes={node.children}
                  depth={depth + 1}
                  pathname={pathname}
                  activeAncestors={activeAncestors}
                  overrides={overrides}
                  onToggle={onToggle}
                  onNavigate={onNavigate}
                />
              ) : null}
            </li>
          );
        }

        const isActive = isHrefActive(node.href, pathname);

        return (
          <li key={node.id}>
            <Link
              href={node.href ?? "/"}
              title={node.label}
              onClick={onNavigate}
              className={`flex items-center justify-between gap-2 rounded-sm border px-2.5 py-1.5 text-[12px] leading-[17px] transition-colors duration-100 ease-out ${
                isActive
                  ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] font-medium text-[var(--ink)]"
                  : "border-transparent font-normal text-[var(--ink-muted)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              }`}
            >
              <span className="truncate">{node.label}</span>
              {node.count !== undefined ? (
                <span
                  className={`shrink-0 font-mono text-[11px] leading-[14px] tracking-[0.06em] tabular-nums ${
                    isActive
                      ? "text-[var(--ink)]"
                      : "text-[var(--ink-subtle)]"
                  }`}
                >
                  {String(node.count).padStart(2, "0")}
                </span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SidebarTree({
  nodes,
  pathname,
  onNavigate,
}: SidebarTreeProps) {
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  const activeAncestors = useMemo(() => {
    const set = new Set<string>();
    collectActiveAncestors(nodes, pathname, set);
    return set;
  }, [nodes, pathname]);

  const handleToggle = (id: string, currentlyOpen: boolean) => {
    setOverrides((prev) => ({
      ...prev,
      [id]: !currentlyOpen,
    }));
  };

  return (
    <TreeNodeList
      nodes={nodes}
      depth={0}
      pathname={pathname}
      activeAncestors={activeAncestors}
      overrides={overrides}
      onToggle={handleToggle}
      onNavigate={onNavigate}
    />
  );
}
