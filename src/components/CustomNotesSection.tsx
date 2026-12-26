"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Layers,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  emptyCardCustomNotes,
  type CardCustomNotes,
  type CustomConceptNote,
} from "@/lib/customNotesSchema";
import { normalizeGeminiMarkdown } from "@/lib/geminiFormat";
import { useAdminSession } from "@/components/AdminSessionProvider";
import { CopyButton } from "@/components/CopyButton";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface CustomNotesSectionProps {
  cardId: string;
}

type EditorModalState =
  | null
  | { mode: "explanation"; initialMarkdown: string }
  | { mode: "add_concept"; nextIndex: number }
  | { mode: "edit_concept"; concept: CustomConceptNote };

type PreviewTab = "paste" | "preview" | "split";

export function CustomNotesSection({ cardId }: CustomNotesSectionProps) {
  const { isAdmin } = useAdminSession();

  const [notes, setNotes] = useState<CardCustomNotes>(() =>
    emptyCardCustomNotes(cardId)
  );
  const [loaded, setLoaded] = useState(false);

  // Outer dropdown states (both closed by default)
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [conceptsOpen, setConceptsOpen] = useState(false);
  // Inner concept dropdown states (all closed by default)
  const [openConceptIds, setOpenConceptIds] = useState<Record<string, boolean>>(
    {}
  );

  // Two-click delete confirmation target ("explanation" or conceptId)
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [busyDeleteKey, setBusyDeleteKey] = useState<string | null>(null);
  const [inlineError, setInlineError] = useState<string | null>(null);

  // Paste & Preview Editor Modal state
  const [editor, setEditor] = useState<EditorModalState>(null);
  const [titleInput, setTitleInput] = useState("");
  const [rawInput, setRawInput] = useState("");
  const [previewTab, setPreviewTab] = useState<PreviewTab>("paste");
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/notes/${encodeURIComponent(cardId)}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { notes?: CardCustomNotes } | null) => {
        if (!controller.signal.aborted && data?.notes) {
          setNotes(data.notes);
        }
      })
      .catch(() => {
        // Silent fallback to empty notes when offline or aborted
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoaded(true);
        }
      });

    return () => controller.abort();
  }, [cardId]);

  useEffect(() => {
    if (!editor) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEditor(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [editor]);

  const formattedPreview = useMemo(
    () => normalizeGeminiMarkdown(rawInput),
    [rawInput]
  );

  const openExplanationEditor = () => {
    setModalError(null);
    setTitleInput("");
    setRawInput(notes.explanation?.markdown ?? "");
    setPreviewTab("paste");
    setEditor({
      mode: "explanation",
      initialMarkdown: notes.explanation?.markdown ?? "",
    });
  };

  const openAddConceptEditor = () => {
    const nextIndex = notes.concepts.length + 1;
    setModalError(null);
    setTitleInput("");
    setRawInput("");
    setPreviewTab("paste");
    setEditor({ mode: "add_concept", nextIndex });
  };

  const openEditConceptEditor = (concept: CustomConceptNote) => {
    setModalError(null);
    setTitleInput(concept.title);
    setRawInput(concept.markdown);
    setPreviewTab("paste");
    setEditor({ mode: "edit_concept", concept });
  };

  const handleFormatInPlace = () => {
    setRawInput((prev) => normalizeGeminiMarkdown(prev));
  };

  const handleSaveModal = async () => {
    if (!editor) return;
    const cleaned = normalizeGeminiMarkdown(rawInput);
    if (!cleaned) {
      setModalError("Please paste or write some content before saving.");
      return;
    }

    setSaving(true);
    setModalError(null);

    try {
      let payload: Record<string, unknown>;
      if (editor.mode === "explanation") {
        payload = {
          action: "save_explanation",
          markdown: cleaned,
        };
      } else if (editor.mode === "add_concept") {
        payload = {
          action: "add_concept",
          title: titleInput.trim() || `Concept ${editor.nextIndex}`,
          markdown: cleaned,
        };
      } else {
        payload = {
          action: "update_concept",
          conceptId: editor.concept.id,
          title: titleInput.trim() || editor.concept.title,
          markdown: cleaned,
        };
      }

      const res = await fetch(`/api/notes/${encodeURIComponent(cardId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        notes?: CardCustomNotes;
        error?: string;
      };

      if (!res.ok || !data.notes) {
        setModalError(data.error || "Failed to save note.");
        return;
      }

      setNotes(data.notes);
      if (editor.mode === "explanation") {
        setExplanationOpen(true);
      } else {
        setConceptsOpen(true);
        const newest =
          editor.mode === "add_concept"
            ? data.notes.concepts[data.notes.concepts.length - 1]
            : editor.concept;
        if (newest) {
          setOpenConceptIds((prev) => ({ ...prev, [newest.id]: true }));
        }
      }
      setEditor(null);
    } catch {
      setModalError("Network error while saving note.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExplanation = async () => {
    if (confirmDeleteKey !== "explanation") {
      setConfirmDeleteKey("explanation");
      return;
    }

    setBusyDeleteKey("explanation");
    setInlineError(null);
    try {
      const res = await fetch(`/api/notes/${encodeURIComponent(cardId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete_explanation" }),
      });
      const data = (await res.json()) as {
        notes?: CardCustomNotes;
        error?: string;
      };
      if (!res.ok || !data.notes) {
        setInlineError(data.error || "Could not delete explanation.");
        return;
      }
      setNotes(data.notes);
      setConfirmDeleteKey(null);
    } catch {
      setInlineError("Network error while deleting explanation.");
    } finally {
      setBusyDeleteKey(null);
    }
  };

  const handleDeleteConcept = async (conceptId: string) => {
    if (confirmDeleteKey !== conceptId) {
      setConfirmDeleteKey(conceptId);
      return;
    }

    setBusyDeleteKey(conceptId);
    setInlineError(null);
    try {
      const res = await fetch(`/api/notes/${encodeURIComponent(cardId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete_concept", conceptId }),
      });
      const data = (await res.json()) as {
        notes?: CardCustomNotes;
        error?: string;
      };
      if (!res.ok || !data.notes) {
        setInlineError(data.error || "Could not delete concept.");
        return;
      }
      setNotes(data.notes);
      setConfirmDeleteKey(null);
    } catch {
      setInlineError("Network error while deleting concept.");
    } finally {
      setBusyDeleteKey(null);
    }
  };

  const showExplanationSection = isAdmin || notes.explanation !== null;
  const showConceptsSection = isAdmin || notes.concepts.length > 0;

  if (!loaded && !isAdmin) {
    return null;
  }

  if (!showExplanationSection && !showConceptsSection) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      {inlineError ? (
        <div
          role="alert"
          className="border border-[var(--errata)] bg-[var(--errata-surface)] px-4 py-2.5 text-xs text-[var(--errata-ink)]"
        >
          {inlineError}
        </div>
      ) : null}

      {/* 1. MY EXPLANATION Dropdown (Closed by Default) */}
      {showExplanationSection ? (
        <section aria-label="My Explanation" className="flex flex-col">
          <button
            type="button"
            aria-expanded={explanationOpen}
            onClick={() => setExplanationOpen((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-none border border-[var(--hairline)] bg-[var(--surface)] px-5 py-3.5 text-left transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
          >
            <div className="flex min-w-0 items-start gap-3">
              <FileText
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  notes.explanation
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)]"
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-0.5">
                <span className="block font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase">
                  MY EXPLANATION
                </span>
                {!explanationOpen ? (
                  <span className="block text-xs leading-[18px] text-[var(--ink-muted)]">
                    {notes.explanation
                      ? "Click to read your saved Gemini / personal explanation"
                      : "Admin: click to paste and format your own explanation from Gemini"}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                {notes.explanation
                  ? explanationOpen
                    ? "HIDE"
                    : "SHOW"
                  : "EMPTY"}
              </span>
              {explanationOpen ? (
                <ChevronUp
                  className="h-4 w-4 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              ) : (
                <ChevronDown
                  className="h-4 w-4 text-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>

          {explanationOpen ? (
            <div className="flex flex-col gap-5 border-x border-b border-[var(--hairline)] bg-[var(--canvas)] p-5 sm:p-6">
              {notes.explanation ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                    <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      PERSONAL EXPLANATION
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <CopyButton
                        text={notes.explanation.markdown}
                        label="Copy"
                        ariaLabel="Copy my explanation"
                        variant="subtle"
                      />
                      {isAdmin ? (
                        <>
                          <button
                            type="button"
                            onClick={openExplanationEditor}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            disabled={busyDeleteKey === "explanation"}
                            onClick={handleDeleteExplanation}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out disabled:opacity-50 ${
                              confirmDeleteKey === "explanation"
                                ? "border-[var(--errata)] bg-[var(--errata)] text-[var(--errata-fg)]"
                                : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                            }`}
                          >
                            <Trash2 className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {busyDeleteKey === "explanation"
                                ? "Deleting..."
                                : confirmDeleteKey === "explanation"
                                  ? "Confirm Delete"
                                  : "Delete"}
                            </span>
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <MarkdownRenderer content={notes.explanation.markdown} />
                </>
              ) : (
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                    No personal explanation saved for this question yet. Copy a
                    helpful answer from Gemini and paste it here — it will
                    format automatically into readable prose, math, and tables.
                  </p>
                  {isAdmin ? (
                    <button
                      type="button"
                      onClick={openExplanationEditor}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--primary-bg)] bg-[var(--primary-bg)] px-3 py-1.5 font-mono text-[11px] leading-[14px] font-medium tracking-[0.06em] text-[var(--primary-fg)] uppercase transition-opacity duration-100 ease-out hover:opacity-85"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Upload Explanation</span>
                    </button>
                  ) : null}
                </div>
              )}
            </div>
          ) : null}
        </section>
      ) : null}

      {/* 2. EXTRA CONCEPTS & NOTES Dropdown (Closed by Default; Contains Concept 1, Concept 2... Dropdowns) */}
      {showConceptsSection ? (
        <section aria-label="Extra Concepts and Notes" className="flex flex-col">
          <button
            type="button"
            aria-expanded={conceptsOpen}
            onClick={() => setConceptsOpen((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-none border border-[var(--hairline)] bg-[var(--surface)] px-5 py-3.5 text-left transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
          >
            <div className="flex min-w-0 items-start gap-3">
              <Layers
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  notes.concepts.length > 0
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)]"
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-0.5">
                <span className="block font-mono text-[12px] leading-[16px] font-medium tracking-[0.06em] text-[var(--ink)] uppercase tabular-nums">
                  EXTRA CONCEPTS &amp; NOTES (
                  {String(notes.concepts.length).padStart(2, "0")})
                </span>
                {!conceptsOpen ? (
                  <span className="block text-xs leading-[18px] text-[var(--ink-muted)]">
                    {notes.concepts.length > 0
                      ? "Click to browse attached Concept 1, Concept 2... deep-dive notes"
                      : "Admin: attach extra concepts or follow-up facts learned on this question"}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                {conceptsOpen ? "HIDE" : "SHOW"}
              </span>
              {conceptsOpen ? (
                <ChevronUp
                  className="h-4 w-4 text-[var(--ink-muted)]"
                  aria-hidden="true"
                />
              ) : (
                <ChevronDown
                  className="h-4 w-4 text-[var(--ink)]"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>

          {conceptsOpen ? (
            <div className="flex flex-col gap-3 border-x border-b border-[var(--hairline)] bg-[var(--canvas)] p-5 sm:p-6">
              {isAdmin ? (
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                  <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                    {String(notes.concepts.length).padStart(2, "0")} ATTACHED{" "}
                    {notes.concepts.length === 1 ? "CONCEPT" : "CONCEPTS"}
                  </span>
                  <button
                    type="button"
                    onClick={openAddConceptEditor}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--primary-bg)] bg-[var(--primary-bg)] px-2.5 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--primary-fg)] uppercase transition-opacity duration-100 ease-out hover:opacity-85"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    <span>Add Concept {notes.concepts.length + 1}</span>
                  </button>
                </div>
              ) : null}

              {notes.concepts.length === 0 ? (
                <p className="text-[13px] leading-[20px] text-[var(--ink-muted)]">
                  No extra concepts attached yet. Click{" "}
                  <strong className="font-medium text-[var(--ink)]">
                    Add Concept 1
                  </strong>{" "}
                  above to paste a concept or follow-up explanation from Gemini.
                </p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {notes.concepts.map((concept, idx) => {
                    const isItemOpen = Boolean(openConceptIds[concept.id]);
                    const labelNumber = String(idx + 1).padStart(2, "0");
                    const showsPrefix = /^concept\s*\d+/i.test(concept.title);
                    const headingText = showsPrefix
                      ? concept.title
                      : `Concept ${labelNumber} \u00b7 ${concept.title}`;

                    return (
                      <div
                        key={concept.id}
                        className="rounded-none border border-[var(--hairline)] bg-[var(--surface)]"
                      >
                        <button
                          type="button"
                          aria-expanded={isItemOpen}
                          onClick={() =>
                            setOpenConceptIds((prev) => ({
                              ...prev,
                              [concept.id]: !prev[concept.id],
                            }))
                          }
                          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-100 ease-out hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
                        >
                          <span className="font-mono text-[12px] leading-[18px] font-medium tracking-[0.05em] text-[var(--ink)] uppercase">
                            {headingText}
                          </span>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                              {isItemOpen ? "HIDE" : "OPEN"}
                            </span>
                            {isItemOpen ? (
                              <ChevronUp
                                className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                                aria-hidden="true"
                              />
                            ) : (
                              <ChevronDown
                                className="h-3.5 w-3.5 text-[var(--ink)]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </button>

                        {isItemOpen ? (
                          <div className="flex flex-col gap-4 border-t border-[var(--hairline)] bg-[var(--canvas)] px-5 py-4 sm:px-6">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-2.5">
                              <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase tabular-nums">
                                CONCEPT {labelNumber}
                              </span>
                              <div className="flex flex-wrap items-center gap-2">
                                <CopyButton
                                  text={`${concept.title}\n\n${concept.markdown}`}
                                  label="Copy"
                                  ariaLabel={`Copy ${concept.title}`}
                                  variant="subtle"
                                />
                                {isAdmin ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openEditConceptEditor(concept)
                                      }
                                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
                                    >
                                      <Pencil
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                      <span>Edit</span>
                                    </button>
                                    <button
                                      type="button"
                                      disabled={busyDeleteKey === concept.id}
                                      onClick={() =>
                                        handleDeleteConcept(concept.id)
                                      }
                                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out disabled:opacity-50 ${
                                        confirmDeleteKey === concept.id
                                          ? "border-[var(--errata)] bg-[var(--errata)] text-[var(--errata-fg)]"
                                          : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                                      }`}
                                    >
                                      <Trash2
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        {busyDeleteKey === concept.id
                                          ? "Deleting..."
                                          : confirmDeleteKey === concept.id
                                            ? "Confirm Delete"
                                            : "Delete"}
                                      </span>
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </div>

                            <MarkdownRenderer content={concept.markdown} />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Admin Paste & Human-Readable Preview Dialog */}
      {editor ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-note-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) {
              setEditor(null);
            }
          }}
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-none border border-[var(--hairline-strong)] bg-[var(--surface)]">
            {/* Dialog Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] px-5 py-4">
              <div className="min-w-0">
                <h2
                  id="custom-note-dialog-title"
                  className="font-mono text-[12px] leading-[16px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase"
                >
                  {editor.mode === "explanation"
                    ? "UPLOAD MY EXPLANATION"
                    : editor.mode === "add_concept"
                      ? `ADD EXTRA CONCEPT ${String(editor.nextIndex).padStart(2, "0")}`
                      : `EDIT CONCEPT · ${editor.concept.title}`}
                </h2>
                <p className="mt-1 text-xs leading-[18px] text-[var(--ink-muted)]">
                  Click Copy in Gemini and paste directly below — LaTeX
                  formulas, tables, headings, and lists auto-format into clean
                  human-readable notes.
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditor(null)}
                aria-label="Close editor dialog"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Dialog Body */}
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
              {editor.mode !== "explanation" ? (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="concept-title-input"
                    className="font-mono text-[11px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase"
                  >
                    CONCEPT TITLE (OPTIONAL)
                  </label>
                  <input
                    id="concept-title-input"
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder={
                      editor.mode === "add_concept"
                        ? `e.g., Concept ${editor.nextIndex}: Differential Change Map (DCM)`
                        : "Concept title..."
                    }
                    className="w-full rounded-none border border-[var(--hairline)] bg-[var(--canvas)] px-3.5 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>
              ) : null}

              {/* Mode Tabs & Auto-Format Action */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { key: "paste", label: "Paste Raw" },
                      { key: "preview", label: "Human Preview" },
                      { key: "split", label: "Split View" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setPreviewTab(tab.key)}
                      className={`cursor-pointer rounded-sm border px-2.5 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-100 ease-out ${
                        tab.key === "split" ? "hidden md:inline-flex" : ""
                      } ${
                        previewTab === tab.key
                          ? "border-[var(--primary-bg)] bg-[var(--primary-bg)] text-[var(--primary-fg)]"
                          : "border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleFormatInPlace}
                  disabled={!rawInput.trim()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--hairline)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] disabled:opacity-40"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Clean Gemini Format</span>
                </button>
              </div>

              {/* Editor & Preview Panes */}
              <div
                className={
                  previewTab === "split"
                    ? "grid grid-cols-1 gap-4 md:grid-cols-2"
                    : "flex flex-col"
                }
              >
                {previewTab === "paste" || previewTab === "split" ? (
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      RAW PASTE (FROM GEMINI COPY BUTTON)
                    </span>
                    <textarea
                      rows={13}
                      value={rawInput}
                      onChange={(e) => setRawInput(e.target.value)}
                      placeholder="Paste text copied straight from Gemini chat here..."
                      className="min-h-[280px] w-full resize-y rounded-none border border-[var(--hairline)] bg-[var(--canvas)] p-3.5 font-mono text-[13px] leading-[21px] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--ink)] focus:outline-none"
                    />
                  </div>
                ) : null}

                {previewTab === "preview" || previewTab === "split" ? (
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] leading-[14px] font-medium tracking-[0.08em] text-[var(--ink-muted)] uppercase">
                      HUMAN-READABLE PREVIEW
                    </span>
                    <div className="min-h-[280px] max-h-[420px] overflow-y-auto rounded-none border border-[var(--hairline)] bg-[var(--canvas)] p-4">
                      {formattedPreview ? (
                        <MarkdownRenderer content={formattedPreview} />
                      ) : (
                        <p className="text-xs text-[var(--ink-subtle)]">
                          Nothing pasted yet. Paste from Gemini to preview clean
                          human-readable formatting, formulas, and tables here.
                        </p>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>

              {modalError ? (
                <p
                  role="alert"
                  className="border border-[var(--errata)] bg-[var(--errata-surface)] px-3.5 py-2.5 text-xs text-[var(--errata-ink)]"
                >
                  {modalError}
                </p>
              ) : null}
            </div>

            {/* Dialog Footer */}
            <div className="flex items-center justify-end gap-2 border-t border-[var(--hairline)] px-5 py-3.5">
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditor(null)}
                className="cursor-pointer rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--ink-muted)] uppercase transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:text-[var(--ink)]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving || !rawInput.trim()}
                onClick={handleSaveModal}
                className="cursor-pointer rounded-sm border border-[var(--primary-bg)] bg-[var(--primary-bg)] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--primary-fg)] uppercase transition-opacity duration-100 ease-out hover:opacity-85 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save & Publish"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
