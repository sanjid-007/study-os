import { z } from "zod";

export const StudyItemFrontmatterSchema = z.object({
  id: z.string().trim().min(1, "id must be a non-empty string"),
  title: z.string().trim().min(1, "title must be a non-empty string"),
  track: z.string().trim().min(1, "track must be a non-empty slug"),
  trackLabel: z.string().trim().min(1, "trackLabel must be a non-empty string"),
  subject: z.string().trim().min(1, "subject must be a non-empty slug"),
  subjectLabel: z
    .string()
    .trim()
    .min(1, "subjectLabel must be a non-empty string"),
  topic: z.string().trim().min(1, "topic must be a non-empty string"),
  itemType: z.enum(["mcq", "written", "concept"]),
  sourcePage: z.string().trim().min(1).optional(),
  options: z.array(z.string().trim().min(1)).optional(),
  bookAnswer: z.string().trim().min(1).optional(),
  verifiedAnswer: z.string().trim().min(1).optional(),
  hasErrata: z.boolean().default(false),
  errataNote: z.string().trim().min(1).optional(),
  quickSummary: z.string().trim().min(1).optional(),
  memoryHook: z.string().trim().min(1, "memoryHook must be a non-empty string"),
  version: z.number().int().positive().default(1),
  tags: z.array(z.string().trim().min(1)).default([]),
  category: z
    .enum(["previous-year", "concept-note", "practice"])
    .default("concept-note"),
  examSlug: z.string().trim().min(1).optional(),
  examInstitute: z.string().trim().min(1).optional(),
  examPost: z.string().trim().min(1).optional(),
  examYear: z.number().int().min(1990).max(2100).optional(),
  examDate: z.string().trim().min(1).optional(),
  examAuthority: z.string().trim().min(1).optional(),
  questionOrder: z.number().int().positive().optional(),
  inMistakeVault: z.boolean().default(false),
});

export type StudyItemFrontmatter = z.infer<typeof StudyItemFrontmatterSchema>;

export interface StudyItem extends StudyItemFrontmatter {
  body: string;
  slug: string;
}

export interface SubjectSummary {
  slug: string;
  label: string;
  track: string;
  count: number;
}

export interface TrackSummary {
  slug: string;
  label: string;
  totalCount: number;
  conceptCount: number;
  subjects: SubjectSummary[];
}

export interface ExamPaperSummary {
  examSlug: string;
  examInstitute: string;
  examPost: string;
  examYear: number;
  examDate?: string;
  examAuthority?: string;
  track: string;
  trackLabel: string;
  questionCount: number;
  errataCount: number;
  sequenceOrder: number;
  firstCardHref: string;
}

export interface SearchIndexItem {
  id: string;
  title: string;
  track: string;
  trackLabel: string;
  subject: string;
  subjectLabel: string;
  topic: string;
  itemType: StudyItem["itemType"];
  sourcePage?: string;
  examSlug?: string;
  examInstitute?: string;
  examYear?: number;
  hasErrata: boolean;
  inMistakeVault: boolean;
  tags: string[];
  href: string;
}

export interface FlaggedCardSummary {
  id: string;
  title: string;
  track: string;
  trackLabel: string;
  subject: string;
  subjectLabel: string;
  topic: string;
  itemType: StudyItem["itemType"];
  sourcePage?: string;
  hasErrata: boolean;
  errataNote?: string;
  inMistakeVault: boolean;
  memoryHook: string;
  href: string;
}
