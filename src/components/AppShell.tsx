"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, X } from "lucide-react";
import type { TrackSummary } from "@/lib/schema";
import { ThemeToggle } from "@/components/ThemeToggle";

interface AppShellProps {
  tracks: TrackSummary[];
  children: ReactNode;
}

interface BreadcrumbSegment {
  label: string;
  href?: string;
}

function resolveBreadcrumbs(
  pathname: string,
  tracks: TrackSummary[]
): BreadcrumbSegment[] {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) {
    return [{ label: "OVERVIEW" }];
  }

  const [trackSlug, subjectSlug, itemId] = parts;
  const track = tracks.find((t) => t.slug === trackSlug);
  const subject = track?.subjects.find((s) => s.slug === subjectSlug);

  const crumbs: BreadcrumbSegment[] = [];
  if (track) {
    crumbs.push({ label: track.label.toUpperCase() });
  } else if (trackSlug) {
    crumbs.push({ label: trackSlug.toUpperCase() });
  }

  if (subject) {
    crumbs.push({
      label: subject.label.toUpperCase(),
      href: itemId ? `/${trackSlug}/${subjectSlug}` : undefined,
    });
  } else if (subjectSlug) {
    crumbs.push({ label: subjectSlug.toUpperCase() });
  }

  if (itemId) {
    crumbs.push({ label: itemId.toUpperCase() });
  }

  return crumbs;
}

function SidebarContent({
  tracks,
  pathname,
  totalCards,
  onNavigate,
}: {
  tracks: TrackSummary[];
  pathname: string;
  totalCards: number;
  onNavigate?: () => void;
}) {
  const isHome = pathname === "/";

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Editorial Brand Masthead */}
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-5">
          <Link
            href="/"
            onClick={onNavigate}
            className="font-serif text-[28px] leading-[32px] font-normal tracking-[-0.01em] text-[var(--ink)] transition-opacity duration-100 ease-out hover:opacity-80"
          >
            StudyOS
          </Link>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            ED. 2026
          </span>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Study tracks navigation"
          className="flex flex-col gap-6 p-4"
        >
          <div>
            <Link
              href="/"
              onClick={onNavigate}
              className={`flex items-center justify-between rounded-sm border px-3 py-2 text-[13px] leading-[18px] font-medium tracking-[0.01em] transition-colors duration-100 ease-out ${
                isHome
                  ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                  : "border-transparent text-[var(--ink-muted)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              }`}
            >
              <span>Overview</span>
              <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] tabular-nums">
                {String(totalCards).padStart(2, "0")}
              </span>
            </Link>
          </div>

          {tracks.map((track, trackIndex) => (
            <div
              key={track.slug}
              className="flex flex-col gap-1.5 border-t border-[var(--hairline)] pt-4"
            >
              <div className="flex items-center justify-between px-3">
                <span className="truncate font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                  {track.label}
                </span>
                <span className="ml-2 shrink-0 font-mono text-[11px] leading-[14px] tracking-[0.08em] text-[var(--ink-subtle)] tabular-nums">
                  {String(trackIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <ul className="mt-1 flex flex-col gap-1">
                {track.subjects.map((subject) => {
                  const href = `/${track.slug}/${subject.slug}`;
                  const isActive =
                    pathname === href || pathname.startsWith(`${href}/`);

                  return (
                    <li key={subject.slug}>
                      <Link
                        href={href}
                        onClick={onNavigate}
                        className={`flex items-center justify-between rounded-sm border px-3 py-2 text-[13px] leading-[18px] transition-colors duration-100 ease-out ${
                          isActive
                            ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] font-medium text-[var(--ink)]"
                            : "border-transparent font-normal text-[var(--ink-muted)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span className="truncate">{subject.label}</span>
                        <span
                          className={`ml-2 shrink-0 font-mono text-[11px] leading-[14px] tracking-[0.06em] tabular-nums ${
                            isActive
                              ? "text-[var(--ink)]"
                              : "text-[var(--ink-subtle)]"
                          }`}
                        >
                          {String(subject.count).padStart(2, "0")}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Archive Footer */}
      <div className="flex flex-col gap-1 border-t border-[var(--hairline)] px-6 py-5">
        <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          ARCHIVE STATUS
        </span>
        <span className="text-[13px] leading-[20px] text-[var(--ink)] tabular-nums">
          {totalCards} {totalCards === 1 ? "card" : "cards"} indexed
        </span>
      </div>
    </div>
  );
}

export function AppShell({ tracks, children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const breadcrumbs = resolveBreadcrumbs(pathname, tracks);
  const totalCards = tracks.reduce((sum, track) => sum + track.totalCount, 0);

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      {/* Mobile Drawer Backdrop */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      {/* Mobile Slide-Over Sidebar */}
      <aside
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-[var(--hairline)] bg-[var(--surface)] transition-transform duration-150 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-[var(--hairline)] px-4">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-serif text-2xl font-normal tracking-[-0.01em] text-[var(--ink)]"
          >
            StudyOS
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="h-[calc(100vh-3.5rem)] overflow-y-auto">
          <SidebarContent
            tracks={tracks}
            pathname={pathname}
            totalCards={totalCards}
            onNavigate={() => setMobileOpen(false)}
          />
        </div>
      </aside>

      <div className="flex min-h-screen">
        {/* Desktop 240px Left Rail Sidebar */}
        <aside className="hidden w-60 shrink-0 border-r border-[var(--hairline)] bg-[var(--surface)] lg:block">
          <div className="sticky top-0 h-screen overflow-y-auto">
            <SidebarContent
              tracks={tracks}
              pathname={pathname}
              totalCards={totalCards}
            />
          </div>
        </aside>

        {/* Fluid Main Column */}
        <div className="flex min-w-0 flex-1 flex-col bg-[var(--canvas)]">
          <header className="sticky top-0 z-30 h-14 border-b border-[var(--hairline)] bg-[var(--surface)]">
            <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-12">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open navigation menu"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)] lg:hidden"
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </button>

                <Link
                  href="/"
                  className="font-serif text-xl font-normal tracking-[-0.01em] text-[var(--ink)] lg:hidden"
                >
                  StudyOS
                </Link>

                <nav
                  aria-label="Breadcrumb"
                  className="hidden min-w-0 items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase sm:flex"
                >
                  <Link
                    href="/"
                    className="transition-colors duration-100 ease-out hover:text-[var(--ink)]"
                  >
                    STUDYOS
                  </Link>
                  {breadcrumbs.map((crumb, index) => (
                    <span
                      key={`${crumb.label}-${index}`}
                      className="flex min-w-0 items-center gap-1.5"
                    >
                      <ChevronRight
                        className="h-3 w-3 shrink-0 text-[var(--ink-subtle)]"
                        aria-hidden="true"
                      />
                      {crumb.href ? (
                        <Link
                          href={crumb.href}
                          className="truncate transition-colors duration-100 ease-out hover:text-[var(--ink)]"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="truncate text-[var(--ink)] tabular-nums">
                          {crumb.label}
                        </span>
                      )}
                    </span>
                  ))}
                </nav>
              </div>

              <ThemeToggle />
            </div>
          </header>

          <main className="w-full flex-1 px-6 py-8 lg:px-12 lg:py-12">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
