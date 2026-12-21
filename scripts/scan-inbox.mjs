import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT_DIR = process.cwd();
const MANIFEST_PATH = path.join(ROOT_DIR, "content", ".ingestion-manifest.json");
const DEFAULT_INBOX_DIR = "G:\\My Drive\\Studyos";
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic"]);

function parseDirArg(argv) {
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dir" && i + 1 < argv.length) {
      return argv[i + 1];
    }
    if (arg.startsWith("--dir=")) {
      return arg.slice("--dir=".length);
    }
  }
  return null;
}

function loadManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    return { inboxDir: DEFAULT_INBOX_DIR, processedFiles: {} };
  }

  const raw = fs.readFileSync(MANIFEST_PATH, "utf8");
  const parsed = JSON.parse(raw);
  return {
    inboxDir:
      typeof parsed.inboxDir === "string" && parsed.inboxDir.trim().length > 0
        ? parsed.inboxDir.trim()
        : DEFAULT_INBOX_DIR,
    processedFiles:
      parsed.processedFiles && typeof parsed.processedFiles === "object"
        ? parsed.processedFiles
        : {},
  };
}

function collectImageFiles(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectImageFiles(fullPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

function sha256File(filePath) {
  const buffer = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function duplicateNamePenalty(fileName) {
  const stem = path.basename(fileName, path.extname(fileName));
  if (/\s*\(\d+\)\s*$/.test(stem)) {
    return 2;
  }
  if (/\bcopy\b/i.test(stem)) {
    return 1;
  }
  return 0;
}

function compareCandidatePriority(a, b) {
  const penaltyDiff =
    duplicateNamePenalty(a.fileName) - duplicateNamePenalty(b.fileName);
  if (penaltyDiff !== 0) {
    return penaltyDiff;
  }
  if (a.relativePath.length !== b.relativePath.length) {
    return a.relativePath.length - b.relativePath.length;
  }
  return a.relativePath.localeCompare(b.relativePath, undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function main() {
  const manifest = loadManifest();
  const cliDir = parseDirArg(process.argv.slice(2));
  const envDir = process.env.STUDYOS_INBOX_DIR?.trim() || null;
  const inboxDir = cliDir || envDir || manifest.inboxDir || DEFAULT_INBOX_DIR;
  const processedSet = new Set(Object.keys(manifest.processedFiles));

  if (!fs.existsSync(inboxDir)) {
    const emptyPayload = {
      inboxDir,
      exists: false,
      totalImages: 0,
      alreadyProcessed: 0,
      duplicateCount: 0,
      pendingCount: 0,
      pendingFiles: [],
      intraBatchDuplicates: [],
    };
    console.log(JSON.stringify(emptyPayload, null, 2));
    process.exit(0);
  }

  const allImagePaths = collectImageFiles(inboxDir);
  let alreadyProcessed = 0;
  const pendingByHash = new Map();

  for (const absolutePath of allImagePaths) {
    const sha256 = sha256File(absolutePath);
    if (processedSet.has(sha256)) {
      alreadyProcessed += 1;
      continue;
    }

    const stat = fs.statSync(absolutePath);
    const relativePath = path
      .relative(inboxDir, absolutePath)
      .replace(/\\/g, "/");
    const dirName = path.posix.dirname(relativePath);
    const folderPath = dirName === "." ? "" : dirName;
    const fileName = path.basename(absolutePath);
    const extension = path.extname(fileName).toLowerCase();

    const record = {
      sha256,
      fileName,
      extension,
      relativePath,
      folderPath,
      absolutePath,
      sizeBytes: stat.size,
    };

    const existingGroup = pendingByHash.get(sha256);
    if (existingGroup) {
      existingGroup.push(record);
    } else {
      pendingByHash.set(sha256, [record]);
    }
  }

  const pendingFiles = [];
  const intraBatchDuplicates = [];

  for (const group of pendingByHash.values()) {
    group.sort(compareCandidatePriority);
    const [canonical, ...duplicates] = group;
    pendingFiles.push(canonical);
    for (const dup of duplicates) {
      intraBatchDuplicates.push({
        sha256: dup.sha256,
        keptPath: canonical.relativePath,
        skippedPath: dup.relativePath,
      });
    }
  }

  pendingFiles.sort((a, b) =>
    a.relativePath.localeCompare(b.relativePath, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  );

  intraBatchDuplicates.sort((a, b) =>
    a.skippedPath.localeCompare(b.skippedPath, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  );

  const payload = {
    inboxDir,
    exists: true,
    totalImages: allImagePaths.length,
    alreadyProcessed,
    duplicateCount: intraBatchDuplicates.length,
    pendingCount: pendingFiles.length,
    pendingFiles,
    intraBatchDuplicates,
  };

  console.log(JSON.stringify(payload, null, 2));
}

main();
