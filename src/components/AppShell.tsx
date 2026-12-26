"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, Search, X } from "lucide-react";
import type {
  ExamPaperSummary,
  SearchIndexItem,
  TrackSummary,
} from "@/lib/schema";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CommandPalette } from "@/components/CommandPalette";
import { SidebarTree, type NavTreeNode } from "@/components/SidebarTree";
import { ProstutiMark } from "@/components/ProstutiLogo";
import {
  AdminLockButton,
  AdminSessionProvider,
} from "@/components/AdminSessionProvider";

const SIDEBAR_STORAGE_KEY = "study-os-sidebar-width";
const DEFAULT_SIDEBAR_WIDTH = 260;
const MIN_SIDEBAR_WIDTH = 220;
const MAX_SIDEBAR_WIDTH = 440;

function clampSidebarWidth(value: number): number {
  return Math.min(MAX_SIDEBAR_WIDTH, Math.max(MIN_SIDEBAR_WIDTH, Math.round(value)));
}

let cachedSidebarWidth: number | null = null;
const sidebarWidthListeners = new Set<() => void>();

function readStoredSidebarWidth(): number {
  if (cachedSidebarWidth !== null) {
    return cachedSidebarWidth;
  }
  if (typeof window === "undefined") {
    return DEFAULT_SIDEBAR_WIDTH;
  }
  try {
    const raw = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        cachedSidebarWidth = clampSidebarWidth(parsed);
        return cachedSidebarWidth;
      }
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  cachedSidebarWidth = DEFAULT_SIDEBAR_WIDTH;
  return cachedSidebarWidth;
}

function updateSidebarWidth(nextWidth: number, persist: boolean) {
  const clamped = clampSidebarWidth(nextWidth);
  cachedSidebarWidth = clamped;
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage access errors
    }
  }
  sidebarWidthListeners.forEach((listener) => listener());
}

function subscribeSidebarWidth(listener: () => void): () => void {
  sidebarWidthListeners.add(listener);
  return () => {
    sidebarWidthListeners.delete(listener);
  };
}

function getServerSidebarWidth(): number {
  return DEFAULT_SIDEBAR_WIDTH;
}

interface AppShellProps {
  tracks: TrackSummary[];
  papers: ExamPaperSummary[];
  searchIndex: SearchIndexItem[];
  flaggedCount: number;
  children: ReactNode;
}

interface BreadcrumbSegment {
  label: string;
  href?: string;
}

function resolveBreadcrumbs(
  pathname: string,
  tracks: TrackSummary[],
  papers: ExamPaperSummary[]
): BreadcrumbSegment[] {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) {
    return [{ label: "OVERVIEW" }];
  }

  if (parts[0] === "exams") {
    if (parts.length === 1) {
      return [{ label: "PREVIOUS YEAR PAPERS" }];
    }
    const slug = parts[1];
    const itemId = parts[2];
    const paper = papers.find((p) => p.examSlug === slug);
    const paperLabel = paper
      ? `${paper.examInstitute} ${paper.examYear}`.toUpperCase()
      : slug.toUpperCase();
    if (itemId) {
      return [
        { label: "PREVIOUS YEAR PAPERS", href: "/exams" },
        { label: paperLabel, href: `/exams/${slug}` },
        { label: itemId.toUpperCase() },
      ];
    }
    return [
      { label: "PREVIOUS YEAR PAPERS", href: "/exams" },
      { label: paperLabel },
    ];
  }

  if (parts[0] === "mistake-vault") {
    return [{ label: "MISTAKE VAULT" }];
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

  if (subjectSlug === "concepts") {
    crumbs.push({
      label: "CONCEPTS",
      href: itemId ? `/${trackSlug}/concepts` : undefined,
    });
  } else if (subject) {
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

function buildNavTree(
  papers: ExamPaperSummary[],
  tracks: TrackSummary[]
): NavTreeNode[] {
  return tracks.map((track) => {
    const trackPapers = papers.filter((paper) => paper.track === track.slug);
    const children: NavTreeNode[] = [];

    if (trackPapers.length > 0) {
      const yearGroups = new Map<number, ExamPaperSummary[]>();
      for (const paper of trackPapers) {
        const group = yearGroups.get(paper.examYear);
        if (group) {
          group.push(paper);
        } else {
          yearGroups.set(paper.examYear, [paper]);
        }
      }

      const sortedYears = Array.from(yearGroups.keys()).sort((a, b) => b - a);
      const yearBranchNodes: NavTreeNode[] = sortedYears.map((year) => {
        const yearPapers = yearGroups.get(year) ?? [];
        return {
          id: `nav-track-${track.slug}-year-${year}`,
          label: String(year),
          count: yearPapers.length,
          children: yearPapers.map((paper) => ({
            id: `nav-exam-${paper.examSlug}`,
            label: `${String(paper.sequenceOrder).padStart(2, "0")}. ${paper.examInstitute} \u2014 ${paper.examPost}`,
            href: `/exams/${paper.examSlug}`,
            count: paper.questionCount,
          })),
        };
      });

      children.push({
        id: `nav-track-${track.slug}-exams`,
        label: "Previous Year Papers",
        count: trackPapers.length,
        children: yearBranchNodes,
      });
    }

    if (track.conceptCount > 0) {
      children.push({
        id: `nav-track-${track.slug}-concepts`,
        label: "Concepts",
        href: `/${track.slug}/concepts`,
        count: track.conceptCount,
      });
    }

    children.push({
      id: `nav-track-${track.slug}-topics`,
      label: "Topics",
      count: track.subjects.length,
      children: track.subjects.map((subject) => ({
        id: `nav-subject-${track.slug}-${subject.slug}`,
        label: subject.label,
        href: `/${track.slug}/${subject.slug}`,
        count: subject.count,
      })),
    });

    return {
      id: `nav-track-${track.slug}`,
      label: track.label,
      count: track.totalCount,
      children,
    };
  });
}

function SidebarContent({
  navNodes,
  pathname,
  totalCards,
  paperCount,
  flaggedCount,
  onNavigate,
}: {
  navNodes: NavTreeNode[];
  pathname: string;
  totalCards: number;
  paperCount: number;
  flaggedCount: number;
  onNavigate?: () => void;
}) {
  const isHome = pathname === "/";
  const isExamsDirectory = pathname === "/exams";
  const isVault = pathname === "/mistake-vault";

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Editorial Brand Masthead */}
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-5">
          <Link
            href="/"
            onClick={onNavigate}
            className="inline-flex items-center gap-2.5 font-serif text-[28px] leading-[32px] font-normal tracking-[-0.01em] text-[var(--ink)] transition-opacity duration-100 ease-out hover:opacity-80"
          >
            <ProstutiMark className="h-[26px] w-[26px]" />
            <span>Prostuti</span>
          </Link>
          <span className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
            ED. 2026
          </span>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Study navigation"
          className="flex flex-col gap-4 p-4"
        >
          {/* Primary Single-Click Links */}
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={onNavigate}
              className={`flex items-center justify-between rounded-sm border px-2.5 py-2 text-[13px] leading-[18px] font-medium tracking-[0.01em] transition-colors duration-100 ease-out ${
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

            <Link
              href="/exams"
              onClick={onNavigate}
              className={`flex items-center justify-between rounded-sm border px-2.5 py-2 text-[13px] leading-[18px] font-medium tracking-[0.01em] transition-colors duration-100 ease-out ${
                isExamsDirectory
                  ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                  : "border-transparent text-[var(--ink-muted)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              }`}
            >
              <span>All Exam Papers</span>
              <span
                className={`font-mono text-[11px] tracking-[0.08em] tabular-nums ${
                  isExamsDirectory
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-subtle)]"
                }`}
              >
                {String(paperCount).padStart(2, "0")}
              </span>
            </Link>

            <Link
              href="/mistake-vault"
              onClick={onNavigate}
              className={`flex items-center justify-between rounded-sm border px-2.5 py-2 text-[13px] leading-[18px] font-medium tracking-[0.01em] transition-colors duration-100 ease-out ${
                isVault
                  ? "border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                  : "border-transparent text-[var(--ink-muted)] hover:border-[var(--hairline)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
              }`}
            >
              <span>Mistake Vault</span>
              <span
                className={`font-mono text-[11px] tracking-[0.08em] tabular-nums ${
                  isVault
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-subtle)]"
                }`}
              >
                {String(flaggedCount).padStart(2, "0")}
              </span>
            </Link>
          </div>

          {/* Subject-First Recursive Collapsible Tree */}
          <div className="border-t border-[var(--hairline)] pt-4">
            <span className="mb-2 block px-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
              SUBJECTS
            </span>
            <SidebarTree
              nodes={navNodes}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          </div>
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

export function AppShell({
  tracks,
  papers,
  searchIndex,
  flaggedCount,
  children,
}: AppShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStartRef = useRef<{ startX: number; startWidth: number } | null>(
    null
  );

  const sidebarWidth = useSyncExternalStore(
    subscribeSidebarWidth,
    readStoredSidebarWidth,
    getServerSidebarWidth
  );

  const handleCloseSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => {
      setSearchOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("studyos:open-search", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("studyos:open-search", handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!isResizing) {
      return;
    }

    const previousUserSelect = document.body.style.userSelect;
    const previousCursor = document.body.style.cursor;
    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";

    const handlePointerMove = (event: PointerEvent) => {
      const drag = dragStartRef.current;
      if (!drag) return;
      const delta = event.clientX - drag.startX;
      updateSidebarWidth(drag.startWidth + delta, false);
    };

    const handlePointerUp = () => {
      const drag = dragStartRef.current;
      dragStartRef.current = null;
      setIsResizing(false);
      if (drag) {
        updateSidebarWidth(readStoredSidebarWidth(), true);
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      document.body.style.userSelect = previousUserSelect;
      document.body.style.cursor = previousCursor;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [isResizing]);

  const handleResizePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    dragStartRef.current = {
      startX: event.clientX,
      startWidth: sidebarWidth,
    };
    setIsResizing(true);
  };

  const handleResizeDoubleClick = () => {
    updateSidebarWidth(DEFAULT_SIDEBAR_WIDTH, true);
  };

  const navNodes = useMemo(
    () => buildNavTree(papers, tracks),
    [papers, tracks]
  );
  const breadcrumbs = resolveBreadcrumbs(pathname, tracks, papers);
  const totalCards = tracks.reduce((sum, track) => sum + track.totalCount, 0);

  return (
    <AdminSessionProvider>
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
            className="inline-flex items-center gap-2 font-serif text-2xl font-normal tracking-[-0.01em] text-[var(--ink)]"
          >
            <ProstutiMark className="h-[22px] w-[22px]" />
            <span>Prostuti</span>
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
            navNodes={navNodes}
            pathname={pathname}
            totalCards={totalCards}
            paperCount={papers.length}
            flaggedCount={flaggedCount}
            onNavigate={() => setMobileOpen(false)}
          />
        </div>
      </aside>

      <div className="flex min-h-screen">
        {/* Desktop Resizable Left Rail Sidebar */}
        <aside
          style={{ width: sidebarWidth }}
          className="relative hidden shrink-0 border-r border-[var(--hairline)] bg-[var(--surface)] lg:block"
        >
          <div className="sticky top-0 h-screen overflow-y-auto">
            <SidebarContent
              navNodes={navNodes}
              pathname={pathname}
              totalCards={totalCards}
              paperCount={papers.length}
              flaggedCount={flaggedCount}
            />
          </div>

          {/* Vertical Hairline Resize Handle */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize sidebar"
            aria-valuemin={MIN_SIDEBAR_WIDTH}
            aria-valuemax={MAX_SIDEBAR_WIDTH}
            aria-valuenow={sidebarWidth}
            title="Drag to resize sidebar (double-click to reset)"
            onPointerDown={handleResizePointerDown}
            onDoubleClick={handleResizeDoubleClick}
            className="group absolute top-0 right-0 z-30 flex h-full w-3 translate-x-1/2 cursor-col-resize touch-none items-center justify-center"
          >
            <span
              className={`h-full w-0.5 transition-colors duration-100 ease-out group-hover:bg-[var(--hairline-strong)] ${
                isResizing ? "bg-[var(--ink-subtle)]" : "bg-transparent"
              }`}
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
                  className="inline-flex items-center gap-2 font-serif text-xl font-normal tracking-[-0.01em] text-[var(--ink)] lg:hidden"
                >
                  <ProstutiMark className="h-5 w-5" />
                  <span>Prostuti</span>
                </Link>

                <nav
                  aria-label="Breadcrumb"
                  className="hidden min-w-0 items-center gap-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase sm:flex"
                >
                  <Link
                    href="/"
                    className="transition-colors duration-100 ease-out hover:text-[var(--ink)]"
                  >
                    PROSTUTI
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

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open quick jump search"
                  title="Quick Jump (Cmd/Ctrl+K)"
                  className="inline-flex h-8 items-center gap-2 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{"\u2318"}K</span>
                </button>
                <AdminLockButton />
                <ThemeToggle />
              </div>
            </div>
          </header>

          <main className="w-full flex-1 px-6 py-8 lg:px-12 lg:py-12">
            {children}
          </main>
        </div>
      </div>

      <CommandPalette
        items={searchIndex}
        papers={papers}
        open={searchOpen}
        onClose={handleCloseSearch}
      />
      </div>
    </AdminSessionProvider>
  );
}
