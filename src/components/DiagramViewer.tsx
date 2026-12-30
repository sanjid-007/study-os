"use client";

import {
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Contrast, Maximize2, X } from "lucide-react";
import { sanitizeSvgMarkup } from "@/lib/diagramUtils";

interface DiagramLightboxProps {
  open: boolean;
  onClose: () => void;
  title: string;
  canInvert?: boolean;
  inverted?: boolean;
  onToggleInvert?: () => void;
  children: ReactNode;
}

function DiagramLightbox({
  open,
  onClose,
  title,
  canInvert = false,
  inverted = false,
  onToggleInvert,
  children,
}: DiagramLightboxProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Diagram viewer"}
      className="fixed inset-0 z-[70] flex flex-col bg-black/92 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 border border-[var(--hairline-strong)] bg-[var(--surface)] px-4 py-3">
        <span className="truncate font-mono text-[11px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase">
          {title || "DIAGRAM"}
        </span>
        <div className="flex shrink-0 items-center gap-2">
          {canInvert && onToggleInvert ? (
            <button
              type="button"
              onClick={onToggleInvert}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
                inverted
                  ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                  : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
              }`}
            >
              <Contrast className="h-3 w-3" aria-hidden="true" />
              <span>{inverted ? "Inverted" : "Invert"}</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close zoomed diagram"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center overflow-auto border-x border-b border-[var(--hairline-strong)] bg-[var(--canvas)] p-4 sm:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

interface DiagramImageProps {
  src?: string;
  alt?: string;
}

/**
 * Renders uploaded or external diagram images inside a sharp monochrome Swiss frame.
 * Uses block-level `<span>` wrappers so it stays 100% valid HTML inside Markdown `<p>` tags.
 */
export function DiagramImage({ src, alt }: DiagramImageProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [inverted, setInverted] = useState(false);

  if (!src) return null;

  const caption = alt?.trim() || "Diagram";
  const invertClass = inverted ? "invert hue-rotate-180" : "";

  return (
    <span className="my-5 block rounded-none border border-[var(--hairline)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={() => setZoomOpen(true)}
        aria-label={`Zoom diagram: ${caption}`}
        className="group relative flex w-full cursor-zoom-in items-center justify-center bg-[var(--surface-elevated)] p-3 transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)] sm:p-4"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={caption}
          loading="lazy"
          className={`max-h-[480px] w-auto max-w-full object-contain transition-[filter] duration-100 ease-out ${invertClass}`}
        />
      </button>

      <span className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2">
        <span className="min-w-0 flex-1 font-mono text-[11px] leading-[16px] tracking-[0.04em] text-[var(--ink-muted)]">
          {caption}
        </span>

        <span className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setInverted((prev) => !prev)}
            title="Invert diagram colors for dark/light readability"
            className={`inline-flex cursor-pointer items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
              inverted
                ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
            }`}
          >
            <Contrast className="h-3 w-3" aria-hidden="true" />
            <span>Invert</span>
          </button>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            title="Open fullscreen zoom view"
            className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>Zoom</span>
          </button>
        </span>
      </span>

      <DiagramLightbox
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title={caption}
        canInvert
        inverted={inverted}
        onToggleInvert={() => setInverted((prev) => !prev)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={caption}
          className={`max-h-[82vh] w-auto max-w-full object-contain ${invertClass}`}
        />
      </DiagramLightbox>
    </span>
  );
}

function useIsDarkTheme(): boolean {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const sync = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark;
}

interface MermaidDiagramProps {
  code: string;
}

/**
 * Dynamically loads `mermaid` only when a note actually contains a ```mermaid block,
 * theming it cleanly to Prostuti's monochrome Light/Dark palette with error fallback.
 */
export function MermaidDiagram({ code }: MermaidDiagramProps) {
  const reactId = useId();
  const isDark = useIsDarkTheme();
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  const safeId = useMemo(
    () => `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`,
    [reactId]
  );

  useEffect(() => {
    let active = true;
    const trimmed = code.trim();
    if (!trimmed) return;

    (async () => {
      try {
        const mermaidMod = await import("mermaid");
        const mermaid = mermaidMod.default;

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "var(--font-jetbrains-mono), monospace",
          themeVariables: isDark
            ? {
                background: "#09090b",
                primaryColor: "#121215",
                primaryTextColor: "#fafafa",
                primaryBorderColor: "#3f3f46",
                secondaryColor: "#18181b",
                secondaryTextColor: "#fafafa",
                secondaryBorderColor: "#3f3f46",
                tertiaryColor: "#09090b",
                lineColor: "#a1a1aa",
                textColor: "#fafafa",
                mainBkg: "#121215",
                nodeBorder: "#3f3f46",
                clusterBkg: "#09090b",
                clusterBorder: "#27272a",
                edgeLabelBackground: "#09090b",
                actorBkg: "#121215",
                actorBorder: "#3f3f46",
                actorTextColor: "#fafafa",
                signalColor: "#fafafa",
                signalTextColor: "#fafafa",
              }
            : {
                background: "#fafafa",
                primaryColor: "#f4f4f5",
                primaryTextColor: "#09090b",
                primaryBorderColor: "#d4d4d8",
                secondaryColor: "#ffffff",
                secondaryTextColor: "#09090b",
                secondaryBorderColor: "#d4d4d8",
                tertiaryColor: "#fafafa",
                lineColor: "#52525b",
                textColor: "#09090b",
                mainBkg: "#f4f4f5",
                nodeBorder: "#a1a1aa",
                clusterBkg: "#ffffff",
                clusterBorder: "#e4e4e7",
                edgeLabelBackground: "#ffffff",
                actorBkg: "#f4f4f5",
                actorBorder: "#a1a1aa",
                actorTextColor: "#09090b",
                signalColor: "#09090b",
                signalTextColor: "#09090b",
              },
        });

        const uniqueRenderId = `${safeId}-${isDark ? "d" : "l"}-${Date.now()}`;
        const { svg } = await mermaid.render(uniqueRenderId, trimmed);
        if (active) {
          setSvgMarkup(svg);
          setRenderError(null);
        }
      } catch (err) {
        if (active) {
          setSvgMarkup(null);
          setRenderError(
            err instanceof Error ? err.message : "Invalid Mermaid syntax"
          );
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [code, isDark, safeId]);

  if (renderError) {
    return (
      <div className="my-5 rounded-none border border-[var(--hairline)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--hairline)] bg-[var(--surface-elevated)] px-3.5 py-2 font-mono text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          <span>MERMAID DIAGRAM (RAW FALLBACK)</span>
          <span className="truncate pl-2">SYNTAX ERROR</span>
        </div>
        <pre className="m-0 overflow-x-auto bg-[var(--surface-elevated)] p-4 font-mono text-[13px] leading-[22px] text-[var(--ink)]">
          <code>{code}</code>
        </pre>
      </div>
    );
  }

  return (
    <div className="my-5 rounded-none border border-[var(--hairline)] bg-[var(--surface)]">
      {svgMarkup ? (
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Zoom Mermaid diagram"
          className="flex w-full cursor-zoom-in items-center justify-center overflow-x-auto bg-[var(--surface)] p-4 transition-colors duration-100 ease-out hover:bg-[var(--surface-elevated)] [&_svg]:max-h-[480px] [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      ) : (
        <div className="flex h-32 items-center justify-center bg-[var(--surface-elevated)] font-mono text-[11px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          RENDERING DIAGRAM...
        </div>
      )}

      <div className="flex items-center justify-between border-t border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2">
        <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          MERMAID DIAGRAM
        </span>
        <button
          type="button"
          disabled={!svgMarkup}
          onClick={() => setZoomOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] disabled:opacity-40"
        >
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span>Zoom</span>
        </button>
      </div>

      {svgMarkup ? (
        <DiagramLightbox
          open={zoomOpen}
          onClose={() => setZoomOpen(false)}
          title="MERMAID DIAGRAM"
        >
          <div
            className="flex max-h-[82vh] w-full items-center justify-center [&_svg]:h-auto [&_svg]:max-h-[78vh] [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        </DiagramLightbox>
      ) : null}
    </div>
  );
}

interface SvgDiagramProps {
  svg: string;
}

/**
 * Safely renders sanitized ```svg fenced code blocks pasted from Gemini
 * with click-to-zoom lightbox and optional color invert toggle.
 */
export function SvgDiagram({ svg }: SvgDiagramProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [inverted, setInverted] = useState(false);

  const cleanSvg = useMemo(() => sanitizeSvgMarkup(svg), [svg]);

  if (!cleanSvg) {
    return (
      <pre className="my-5 overflow-x-auto rounded-none border border-[var(--hairline)] bg-[var(--surface-elevated)] p-4 font-mono text-[13px] leading-[22px] text-[var(--ink)]">
        <code>{svg}</code>
      </pre>
    );
  }

  const invertClass = inverted ? "invert hue-rotate-180" : "";

  return (
    <div className="my-5 rounded-none border border-[var(--hairline)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={() => setZoomOpen(true)}
        aria-label="Zoom SVG diagram"
        className={`flex w-full cursor-zoom-in items-center justify-center overflow-x-auto bg-[var(--surface-elevated)] p-4 transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)] [&_svg]:max-h-[480px] [&_svg]:max-w-full ${invertClass}`}
        dangerouslySetInnerHTML={{ __html: cleanSvg }}
      />

      <div className="flex items-center justify-between border-t border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2">
        <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          SVG DIAGRAM
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setInverted((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
              inverted
                ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
            }`}
          >
            <Contrast className="h-3 w-3" aria-hidden="true" />
            <span>Invert</span>
          </button>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>Zoom</span>
          </button>
        </div>
      </div>

      <DiagramLightbox
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title="SVG DIAGRAM"
        canInvert
        inverted={inverted}
        onToggleInvert={() => setInverted((prev) => !prev)}
      >
        <div
          className={`flex max-h-[82vh] w-full items-center justify-center [&_svg]:h-auto [&_svg]:max-h-[78vh] [&_svg]:max-w-full ${invertClass}`}
          dangerouslySetInnerHTML={{ __html: cleanSvg }}
        />
      </DiagramLightbox>
    </div>
  );
}
