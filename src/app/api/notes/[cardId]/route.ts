import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminRequest } from "@/lib/adminAuth";
import { CARD_ID_REGEX, type CardCustomNotes } from "@/lib/customNotesSchema";
import { extractReferencedMediaPathnames } from "@/lib/diagramUtils";
import { normalizeGeminiMarkdown } from "@/lib/geminiFormat";
import {
  isNotesStorageConfigured,
  readCardCustomNotes,
  writeCardCustomNotes,
} from "@/lib/githubNotesStore";
import { deleteNoteDiagramBlobs } from "@/lib/notesMediaStore";

export const dynamic = "force-dynamic";

const MutationSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("save_explanation"),
    markdown: z.string().min(1).max(60000),
  }),
  z.object({
    action: z.literal("delete_explanation"),
  }),
  z.object({
    action: z.literal("add_concept"),
    title: z.string().max(160).optional(),
    markdown: z.string().min(1).max(60000),
  }),
  z.object({
    action: z.literal("update_concept"),
    conceptId: z.string().min(1).max(80),
    title: z.string().max(160).optional(),
    markdown: z.string().min(1).max(60000),
  }),
  z.object({
    action: z.literal("delete_concept"),
    conceptId: z.string().min(1).max(80),
  }),
]);

export async function GET(
  _request: Request,
  context: { params: Promise<{ cardId: string }> }
) {
  const { cardId } = await context.params;
  if (!CARD_ID_REGEX.test(cardId)) {
    return NextResponse.json({ error: "Invalid card ID." }, { status: 400 });
  }

  try {
    const { notes } = await readCardCustomNotes(cardId);
    return NextResponse.json(
      { notes },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load notes.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ cardId: string }> }
) {
  const { cardId } = await context.params;
  if (!CARD_ID_REGEX.test(cardId)) {
    return NextResponse.json({ error: "Invalid card ID." }, { status: 400 });
  }

  const isAdmin = await isAdminRequest();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Admin authentication required." },
      { status: 401 }
    );
  }

  if (!isNotesStorageConfigured()) {
    return NextResponse.json(
      {
        error:
          "GitHub notes storage is not configured yet. Add GITHUB_NOTES_TOKEN in Vercel Environment Variables and redeploy.",
      },
      { status: 503 }
    );
  }

  let bodyJson: unknown;
  try {
    bodyJson = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = MutationSchema.safeParse(bodyJson);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid note update payload." },
      { status: 400 }
    );
  }

  try {
    const { notes: existing, sha } = await readCardCustomNotes(cardId);
    const now = new Date().toISOString();
    const nextNotes: CardCustomNotes = {
      cardId,
      explanation: existing.explanation,
      concepts: [...existing.concepts],
      updatedAt: now,
    };

    let commitMessage = `notes(${cardId}): update custom notes`;
    const cmd = parsed.data;

    if (cmd.action === "save_explanation") {
      const clean = normalizeGeminiMarkdown(cmd.markdown);
      if (!clean) {
        return NextResponse.json(
          { error: "Explanation cannot be empty." },
          { status: 400 }
        );
      }
      nextNotes.explanation = {
        markdown: clean,
        updatedAt: now,
      };
      commitMessage = `notes(${cardId}): save custom explanation`;
    } else if (cmd.action === "delete_explanation") {
      nextNotes.explanation = null;
      commitMessage = `notes(${cardId}): delete custom explanation`;
    } else if (cmd.action === "add_concept") {
      const clean = normalizeGeminiMarkdown(cmd.markdown);
      if (!clean) {
        return NextResponse.json(
          { error: "Concept note cannot be empty." },
          { status: 400 }
        );
      }
      const nextIndex = nextNotes.concepts.length + 1;
      const cleanTitle =
        cmd.title && cmd.title.trim().length > 0
          ? cmd.title.trim()
          : `Concept ${nextIndex}`;
      nextNotes.concepts.push({
        id: `c-${crypto.randomBytes(6).toString("hex")}`,
        title: cleanTitle,
        markdown: clean,
        createdAt: now,
        updatedAt: now,
      });
      commitMessage = `notes(${cardId}): add concept "${cleanTitle.slice(0, 50)}"`;
    } else if (cmd.action === "update_concept") {
      const idx = nextNotes.concepts.findIndex((c) => c.id === cmd.conceptId);
      if (idx === -1) {
        return NextResponse.json(
          { error: "Concept note not found." },
          { status: 404 }
        );
      }
      const clean = normalizeGeminiMarkdown(cmd.markdown);
      if (!clean) {
        return NextResponse.json(
          { error: "Concept note cannot be empty." },
          { status: 400 }
        );
      }
      const current = nextNotes.concepts[idx];
      const cleanTitle =
        cmd.title && cmd.title.trim().length > 0
          ? cmd.title.trim()
          : current.title;
      nextNotes.concepts[idx] = {
        ...current,
        title: cleanTitle,
        markdown: clean,
        updatedAt: now,
      };
      commitMessage = `notes(${cardId}): update concept "${cleanTitle.slice(0, 50)}"`;
    } else if (cmd.action === "delete_concept") {
      const beforeCount = nextNotes.concepts.length;
      nextNotes.concepts = nextNotes.concepts.filter(
        (c) => c.id !== cmd.conceptId
      );
      if (nextNotes.concepts.length === beforeCount) {
        return NextResponse.json(
          { error: "Concept note not found." },
          { status: 404 }
        );
      }
      commitMessage = `notes(${cardId}): delete concept`;
    }

    const saved = await writeCardCustomNotes(
      cardId,
      nextNotes,
      sha,
      commitMessage
    );

    // Automatically delete any uploaded diagram blobs that are no longer referenced
    // anywhere in this card's explanation or concepts.
    const collectAllMedia = (doc: CardCustomNotes): Set<string> => {
      const refs = new Set<string>();
      if (doc.explanation?.markdown) {
        for (const p of extractReferencedMediaPathnames(
          doc.explanation.markdown,
          cardId
        )) {
          refs.add(p);
        }
      }
      for (const c of doc.concepts) {
        for (const p of extractReferencedMediaPathnames(c.markdown, cardId)) {
          refs.add(p);
        }
      }
      return refs;
    };

    const beforeRefs = collectAllMedia(existing);
    const afterRefs = collectAllMedia(saved);
    const orphanedPaths = Array.from(beforeRefs).filter(
      (p) => !afterRefs.has(p)
    );
    if (orphanedPaths.length > 0) {
      await deleteNoteDiagramBlobs(orphanedPaths);
    }

    return NextResponse.json(
      { notes: saved },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to save custom notes.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
