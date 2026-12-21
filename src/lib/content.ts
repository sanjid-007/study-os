import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import {
  StudyItemFrontmatterSchema,
  type ExamPaperSummary,
  type FlaggedCardSummary,
  type SearchIndexItem,
  type StudyItem,
  type SubjectSummary,
  type TrackSummary,
} from "@/lib/schema";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const MANIFEST_PATH = path.join(CONTENT_ROOT, ".ingestion-manifest.json");

interface ManifestFileRecord {
  cardIds?: string[];
  ingestedAt?: string;
  relativePath?: string;
}

const getCardIngestionOrderMap = cache((): Map<string, number> => {
  const orderMap = new Map<string, number>();
  if (!fs.existsSync(MANIFEST_PATH)) {
    return orderMap;
  }

  try {
    const raw = fs.readFileSync(MANIFEST_PATH, "utf8");
    const parsed = JSON.parse(raw) as {
      processedFiles?: Record<string, ManifestFileRecord>;
    };
    const entries = Object.values(parsed.processedFiles ?? {});
    let seq = 0;
    for (const entry of entries) {
      if (!Array.isArray(entry.cardIds)) {
        continue;
      }
      for (const cardId of entry.cardIds) {
        if (!orderMap.has(cardId)) {
          orderMap.set(cardId, seq);
          seq += 1;
        }
      }
    }
  } catch {
    // Fall back cleanly if manifest cannot be read
  }

  return orderMap;
});

function collectMarkdownFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }

  return files;
}

function sortPaperQuestions(a: StudyItem, b: StudyItem): number {
  const orderA = a.questionOrder ?? Number.MAX_SAFE_INTEGER;
  const orderB = b.questionOrder ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) {
    return orderA - orderB;
  }
  return a.id.localeCompare(b.id);
}

function buildExamPaperSummary(
  examSlug: string,
  questions: StudyItem[],
  sequenceOrder = 1
): ExamPaperSummary {
  const sorted = [...questions].sort(sortPaperQuestions);
  const first = sorted[0];
  const errataCount = sorted.filter((q) => q.hasErrata).length;

  return {
    examSlug,
    examInstitute: first.examInstitute ?? examSlug.toUpperCase(),
    examPost: first.examPost ?? "Recruitment Examination",
    examYear: first.examYear ?? 0,
    examDate: first.examDate,
    examAuthority: first.examAuthority,
    track: first.track,
    trackLabel: first.trackLabel,
    questionCount: sorted.length,
    errataCount,
    sequenceOrder,
    firstCardHref: `/exams/${examSlug}/${first.id}`,
  };
}

export const getAllItems = cache((): StudyItem[] => {
  const filePaths = collectMarkdownFiles(CONTENT_ROOT);
  const items: StudyItem[] = [];

  for (const filePath of filePaths) {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = matter(raw);
    const result = StudyItemFrontmatterSchema.safeParse(parsed.data);

    if (!result.success) {
      const relativePath = path.relative(process.cwd(), filePath);
      const issues = result.error.issues
        .map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`)
        .join("; ");
      throw new Error(
        `Invalid study item frontmatter in "${relativePath}": ${issues}`
      );
    }

    const slug = path.basename(filePath, ".md");
    items.push({
      ...result.data,
      body: parsed.content.trim(),
      slug,
    });
  }

  return items.sort((a, b) => a.id.localeCompare(b.id));
});

export const getNavigationTree = cache((): TrackSummary[] => {
  const items = getAllItems();
  const trackMap = new Map<
    string,
    {
      slug: string;
      label: string;
      totalCount: number;
      conceptCount: number;
      subjects: Map<string, SubjectSummary>;
    }
  >();

  for (const item of items) {
    let trackEntry = trackMap.get(item.track);
    if (!trackEntry) {
      trackEntry = {
        slug: item.track,
        label: item.trackLabel,
        totalCount: 0,
        conceptCount: 0,
        subjects: new Map<string, SubjectSummary>(),
      };
      trackMap.set(item.track, trackEntry);
    }

    trackEntry.totalCount += 1;

    if (item.subject === "concepts") {
      trackEntry.conceptCount += 1;
      continue;
    }

    const existingSubject = trackEntry.subjects.get(item.subject);
    if (existingSubject) {
      existingSubject.count += 1;
    } else {
      trackEntry.subjects.set(item.subject, {
        slug: item.subject,
        label: item.subjectLabel,
        track: item.track,
        count: 1,
      });
    }
  }

  return Array.from(trackMap.values())
    .map((track) => ({
      slug: track.slug,
      label: track.label,
      totalCount: track.totalCount,
      conceptCount: track.conceptCount,
      subjects: Array.from(track.subjects.values()).sort((a, b) =>
        a.label.localeCompare(b.label)
      ),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
});

export const getItemsBySubject = cache(
  (track: string, subject: string): StudyItem[] => {
    return getAllItems().filter(
      (item) => item.track === track && item.subject === subject
    );
  }
);

export const getConceptsByTrack = cache((track: string): StudyItem[] => {
  return getAllItems()
    .filter((item) => item.track === track && item.subject === "concepts")
    .sort((a, b) => a.title.localeCompare(b.title));
});

export const getItemById = cache(
  (track: string, subject: string, id: string): StudyItem | null => {
    const match = getAllItems().find(
      (item) =>
        item.track === track && item.subject === subject && item.id === id
    );
    return match ?? null;
  }
);

export const getExamPapers = cache((): ExamPaperSummary[] => {
  const items = getAllItems();
  const ingestionOrderMap = getCardIngestionOrderMap();
  const paperGroups = new Map<string, StudyItem[]>();

  for (const item of items) {
    if (item.category !== "previous-year" || !item.examSlug) {
      continue;
    }

    const group = paperGroups.get(item.examSlug);
    if (group) {
      group.push(item);
    } else {
      paperGroups.set(item.examSlug, [item]);
    }
  }

  const ranked = Array.from(paperGroups.entries()).map(
    ([examSlug, questions]) => {
      let firstOrder = Number.MAX_SAFE_INTEGER;
      for (const q of questions) {
        const idx = ingestionOrderMap.get(q.id);
        if (idx !== undefined && idx < firstOrder) {
          firstOrder = idx;
        }
      }
      return {
        examSlug,
        questions,
        firstOrder,
        summary: buildExamPaperSummary(examSlug, questions),
      };
    }
  );

  ranked.sort((a, b) => {
    if (a.firstOrder !== b.firstOrder) {
      return a.firstOrder - b.firstOrder;
    }
    if (a.summary.examYear !== b.summary.examYear) {
      return a.summary.examYear - b.summary.examYear;
    }
    const dateCompare = (a.summary.examDate ?? "").localeCompare(
      b.summary.examDate ?? ""
    );
    if (dateCompare !== 0) {
      return dateCompare;
    }
    return a.summary.examInstitute.localeCompare(b.summary.examInstitute);
  });

  return ranked.map((entry, index) => ({
    ...entry.summary,
    sequenceOrder: index + 1,
  }));
});

export const getExamPaperBySlug = cache(
  (
    examSlug: string
  ): { summary: ExamPaperSummary; items: StudyItem[] } | null => {
    const matching = getAllItems()
      .filter(
        (item) =>
          item.category === "previous-year" && item.examSlug === examSlug
      )
      .sort(sortPaperQuestions);

    if (matching.length === 0) {
      return null;
    }

    const existingSummary = getExamPapers().find(
      (paper) => paper.examSlug === examSlug
    );

    return {
      summary:
        existingSummary ?? buildExamPaperSummary(examSlug, matching, 1),
      items: matching,
    };
  }
);

export const getSearchIndex = cache((): SearchIndexItem[] => {
  return getAllItems().map((item) => ({
    id: item.id,
    title: item.title,
    track: item.track,
    trackLabel: item.trackLabel,
    subject: item.subject,
    subjectLabel: item.subjectLabel,
    topic: item.topic,
    itemType: item.itemType,
    sourcePage: item.sourcePage,
    examSlug: item.examSlug,
    examInstitute: item.examInstitute,
    examYear: item.examYear,
    hasErrata: item.hasErrata,
    inMistakeVault: item.inMistakeVault,
    tags: item.tags,
    href: `/${item.track}/${item.subject}/${item.id}`,
  }));
});

export const getFlaggedItems = cache((): FlaggedCardSummary[] => {
  return getAllItems()
    .filter((item) => item.inMistakeVault)
    .map((item) => ({
      id: item.id,
      title: item.title,
      track: item.track,
      trackLabel: item.trackLabel,
      subject: item.subject,
      subjectLabel: item.subjectLabel,
      topic: item.topic,
      itemType: item.itemType,
      sourcePage: item.sourcePage,
      hasErrata: item.hasErrata,
      errataNote: item.errataNote,
      inMistakeVault: item.inMistakeVault,
      memoryHook: item.memoryHook,
      href: `/${item.track}/${item.subject}/${item.id}`,
    }));
});
