import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, "content");
const MANIFEST_PATH = path.join(CONTENT_DIR, ".ingestion-manifest.json");

const StudyItemFrontmatterSchema = z.object({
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

const isoTimestampSchema = z
  .string()
  .trim()
  .min(1)
  .refine(
    (value) => !Number.isNaN(Date.parse(value)),
    "must be a valid ISO timestamp string"
  );

const ManifestEntrySchema = z.object({
  fileName: z.string().trim().min(1, "fileName must be a non-empty string"),
  relativePath: z
    .string()
    .trim()
    .min(1, "relativePath must be a non-empty string"),
  ingestedAt: isoTimestampSchema,
  cardIds: z.array(z.string().trim().min(1)),
  status: z.enum(["ingested", "skipped"]),
});

const IngestionManifestSchema = z.object({
  schemaVersion: z.literal(1),
  inboxDir: z.string().trim().min(1, "inboxDir must be a non-empty string"),
  lastRunAt: z.union([z.null(), isoTimestampSchema]),
  processedFiles: z.record(
    z
      .string()
      .regex(/^[a-f0-9]{64}$/, "processedFiles keys must be lowercase hex sha256"),
    ManifestEntrySchema
  ),
});

const MOJIBAKE_PATTERNS = [
  "\u00c2\u00b7",
  "\u00e2\u20ac\u201d",
  "\u00e2\u0080\u0094",
];

function collectMarkdownFiles(dirPath) {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }

  return files.sort((a, b) => a.localeCompare(b));
}

function main() {
  const errors = [];
  const markdownFiles = collectMarkdownFiles(CONTENT_DIR);
  const seenIds = new Map();

  for (const filePath of markdownFiles) {
    const relativePath = path.relative(ROOT_DIR, filePath).replace(/\\/g, "/");
    const raw = fs.readFileSync(filePath, "utf8");

    // Guard 4: UTF-8 mojibake check
    for (const seq of MOJIBAKE_PATTERNS) {
      if (raw.includes(seq)) {
        errors.push(
          `${relativePath}: contains corrupted UTF-8 mojibake sequence`
        );
        break;
      }
    }

    let parsed;
    try {
      parsed = matter(raw);
    } catch (err) {
      errors.push(
        `${relativePath}: failed to parse YAML frontmatter (${err instanceof Error ? err.message : String(err)})`
      );
      continue;
    }

    const result = StudyItemFrontmatterSchema.safeParse(parsed.data);
    if (!result.success) {
      const issues = result.error.issues
        .map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`)
        .join("; ");
      errors.push(`${relativePath}: invalid frontmatter -> ${issues}`);
      continue;
    }

    const data = result.data;

    // Guard 1: Duplicate ID check
    const existingPath = seenIds.get(data.id);
    if (existingPath) {
      errors.push(
        `${relativePath}: duplicate id "${data.id}" (already defined in ${existingPath})`
      );
    } else {
      seenIds.set(data.id, relativePath);
    }

    // Guard 2: previous-year required metadata check
    if (data.category === "previous-year") {
      const missing = [];
      if (!data.examSlug) missing.push("examSlug");
      if (!data.examInstitute) missing.push("examInstitute");
      if (data.examYear === undefined) missing.push("examYear");
      if (data.questionOrder === undefined) missing.push("questionOrder");
      if (missing.length > 0) {
        errors.push(
          `${relativePath}: category "previous-year" is missing required field(s): ${missing.join(", ")}`
        );
      }
    }

    // Guard 3: Disallow book-critique callout blocks and textbook brand references
    if (/Book Errata Breakdown|Book Discrepancy Note/i.test(parsed.content)) {
      errors.push(
        `${relativePath}: body contains forbidden book-critique callout ("Book Errata Breakdown" / "Book Discrepancy Note")`
      );
    }

    if (/Compact IT/i.test(raw)) {
      errors.push(
        `${relativePath}: contains forbidden book reference ("Compact IT")`
      );
    }
  }

  // Validate content/.ingestion-manifest.json
  let manifestRecordCount = 0;
  const manifestRelPath = path
    .relative(ROOT_DIR, MANIFEST_PATH)
    .replace(/\\/g, "/");

  if (!fs.existsSync(MANIFEST_PATH)) {
    errors.push(`${manifestRelPath}: manifest file does not exist`);
  } else {
    try {
      const rawManifest = fs.readFileSync(MANIFEST_PATH, "utf8");
      const json = JSON.parse(rawManifest);
      const manifestResult = IngestionManifestSchema.safeParse(json);
      if (!manifestResult.success) {
        const issues = manifestResult.error.issues
          .map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`)
          .join("; ");
        errors.push(`${manifestRelPath}: invalid manifest schema -> ${issues}`);
      } else {
        manifestRecordCount = Object.keys(
          manifestResult.data.processedFiles
        ).length;
      }
    } catch (err) {
      errors.push(
        `${manifestRelPath}: failed to parse JSON (${err instanceof Error ? err.message : String(err)})`
      );
    }
  }

  if (errors.length > 0) {
    console.error(`Validation failed with ${errors.length} error(s):`);
    for (const error of errors) {
      console.error(`  - ${error}`);
    }
    process.exit(1);
  }

  console.log(
    `Validated ${markdownFiles.length} study cards and ${manifestRecordCount} manifest records. 0 errors.`
  );
}

main();
