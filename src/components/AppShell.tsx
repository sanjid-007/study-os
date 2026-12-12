"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ChevronRight, Home, Menu, X } from "lucide-react";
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
    return [{ label: "Dashboard" }];
  }

  const [trackSlug, subjectSlug, itemId] = parts;
  const track = tracks.find((t) => t.slug === trackSlug);
  const subject = track?.subjects.find((s) => s.slug === subjectSlug);

  const crumbs: BreadcrumbSegment[] = [];
  if (track) {
    crumbs.push({ label: track.label });
  } else if (trackSlug) {
    crumbs.push({ label: trackSlug });
  }

  if (subject) {
    crumbs.push({
      label: subject.label,
      href: itemId ? `/${trackSlug}/${subjectSlug}` : undefined,
    });
  } else if (subjectSlug) {
    crumbs.push({ label: subjectSlug });
  }

  if (itemId) {
    crumbs.push({ label: itemId });
  }

  return crumbs;
}

function SidebarNav({
  tracks,
  pathname,
  onNavigate,
}: {
  tracks: TrackSummary[];
  pathname: string;
  onNavigate?: () => void;
}) {
  const isHome = pathname === "/";

  return (
    <nav aria-label="Study tracks navigation" className="flex flex-col gap-6">
      <div>
        <Link
          href="/"
          onClick={onNavigate}
          className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            isHome
              ? "bg-[#0F766E]/10 text-[#0F766E] dark:bg-teal-400/15 dark:text-teal-300"
              : "text-[#44403C] hover:bg-[#F5F5F4] hover:text-[#1C1917] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          }`}
        >
          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Overview</span>
        </Link>
      </div>

      {tracks.map((track) => (
        <div key={track.slug} className="space-y-1.5">
          <div className="flex items-center justify-between px-3">
            <span className="text-xs font-semibold tracking-wide text-[#78716C] dark:text-slate-400">
              {track.label}
            </span>
            <span className="font-mono text-[11px] text-[#A8A29E] dark:text-slate-500">
              {track.totalCount}
            </span>
          </div>

          <ul className="space-y-0.5">
            {track.subjects.map((subject) => {
              const href = `/${track.slug}/${subject.slug}`;
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <li key={subject.slug}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-[#0F766E]/10 font-medium text-[#0F766E] dark:bg-teal-400/15 dark:text-teal-300"
                        : "text-[#44403C] hover:bg-[#F5F5F4] hover:text-[#1C1917] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                    }`}
                  >
                    <span className="truncate">{subject.label}</span>
                    <span
                      className={`ml-2 shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                        isActive
                          ? "bg-[#0F766E]/15 text-[#0F766E] dark:bg-teal-400/20 dark:text-teal-200"
                          : "bg-[#F5F5F4] text-[#78716C] dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {subject.count}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AppShell({ tracks, children }: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const breadcrumbs = resolveBreadcrumbs(pathname, tracks);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1917] dark:bg-[#0F172A] dark:text-[#F1F5F9]">
      {/* Mobile Drawer Backdrop */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      {/* Mobile Slide-Over Sidebar */}
      <aside
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 left-0 z-50 w-72 transform border-r border-[#E7E5E4] bg-[#FAFAF8] p-5 transition-transform duration-200 ease-out dark:border-slate-800 dark:bg-[#0F172A] lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 font-semibold tracking-tight text-[#1C1917] dark:text-slate-100"
          >
            <BookOpen
              className="h-5 w-5 text-[#0F766E] dark:text-teal-400"
              aria-hidden="true"
            />
            <span>StudyOS</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F5F5F4] dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <SidebarNav
          tracks={tracks}
          pathname={pathname}
          onNavigate={() => setMobileOpen(false)}
        />
      </aside>

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-[#E7E5E4] bg-[#FAFAF8] lg:flex lg:flex-col dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="sticky top-0 flex h-screen flex-col overflow-y-auto px-5 py-6">
            <Link
              href="/"
              className="mb-8 flex items-center gap-2.5 px-2 font-semibold tracking-tight text-[#1C1917] dark:text-slate-100"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white dark:bg-teal-500 dark:text-slate-950">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base">StudyOS</span>
            </Link>

            <SidebarNav tracks={tracks} pathname={pathname} />
          </div>
        </aside>

        {/* Main Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-[#E7E5E4] bg-[#FAFAF8]/90 backdrop-blur-sm dark:border-slate-800 dark:bg-[#0F172A]/90">
            <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open navigation menu"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-white text-[#57534E] hover:text-[#1C1917] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 lg:hidden"
                >
                  <Menu className="h-4 w-4" aria-hidden="true" />
                </button>

                <Link
                  href="/"
                  className="font-semibold tracking-tight text-[#1C1917] dark:text-slate-100 lg:hidden"
                >
                  StudyOS
                </Link>

                <nav
                  aria-label="Breadcrumb"
                  className="hidden min-w-0 items-center gap-1.5 text-sm text-[#78716C] sm:flex dark:text-slate-400"
                >
                  <Link
                    href="/"
                    className="font-medium text-[#44403C] hover:text-[#0F766E] dark:text-slate-300 dark:hover:text-teal-300"
                  >
                    StudyOS
                  </Link>
                  {breadcrumbs.map((crumb, index) => (
                    <span
                      key={`${crumb.label}-${index}`}
                      className="flex min-w-0 items-center gap-1.5"
                    >
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[#A8A29E] dark:text-slate-600"
                        aria-hidden="true"
                      />
                      {crumb.href ? (
                        <Link
                          href={crumb.href}
                          className="truncate hover:text-[#0F766E] dark:hover:text-teal-300"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="truncate font-medium text-[#1C1917] dark:text-slate-100">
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

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
