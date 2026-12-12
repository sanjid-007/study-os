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
  memoryHook: z.string().trim().min(1, "memoryHook must be a non-empty string"),
  version: z.number().int().positive().default(1),
  tags: z.array(z.string().trim().min(1)).default([]),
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
  subjects: SubjectSummary[];
}
