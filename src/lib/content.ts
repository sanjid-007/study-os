import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import {
  StudyItemFrontmatterSchema,
  type StudyItem,
  type SubjectSummary,
  type TrackSummary,
} from "@/lib/schema";

const CONTENT_ROOT = path.join(process.cwd(), "content");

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
        subjects: new Map<string, SubjectSummary>(),
      };
      trackMap.set(item.track, trackEntry);
    }

    trackEntry.totalCount += 1;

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

export const getItemById = cache(
  (track: string, subject: string, id: string): StudyItem | null => {
    const match = getAllItems().find(
      (item) =>
        item.track === track && item.subject === subject && item.id === id
    );
    return match ?? null;
  }
);
