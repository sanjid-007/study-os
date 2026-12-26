import { get as blobGet, put as blobPut } from "@vercel/blob";
import {
  CARD_ID_REGEX,
  CardCustomNotesSchema,
  emptyCardCustomNotes,
  type CardCustomNotes,
} from "@/lib/customNotesSchema";

const GITHUB_API_BASE = "https://api.github.com";

function getBlobToken(): string {
  return process.env.BLOB_READ_WRITE_TOKEN?.trim() || "";
}

function getRepoConfig() {
  return {
    owner: process.env.GITHUB_NOTES_OWNER?.trim() || "sanjid-007",
    repo: process.env.GITHUB_NOTES_REPO?.trim() || "study-os",
    branch: process.env.GITHUB_NOTES_BRANCH?.trim() || "user-notes",
    token:
      process.env.GITHUB_NOTES_TOKEN?.trim() ||
      process.env.GITHUB_TOKEN?.trim() ||
      "",
  };
}

export function isNotesStorageConfigured(): boolean {
  return getBlobToken().length > 0 || getRepoConfig().token.length > 0;
}

function buildGitHubHeaders(token: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "prostuti-notes-api",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function readFromVercelBlob(cardId: string): Promise<{
  notes: CardCustomNotes;
  sha: string | null;
}> {
  const pathname = `notes/${cardId}.json`;
  const result = await blobGet(pathname, {
    access: "private",
    useCache: false,
  });

  if (!result || result.statusCode !== 200 || !result.stream) {
    return {
      notes: emptyCardCustomNotes(cardId),
      sha: null,
    };
  }

  const rawText = await new Response(result.stream).text();
  try {
    const parsedJson: unknown = JSON.parse(rawText);
    const validated = CardCustomNotesSchema.safeParse(parsedJson);
    if (!validated.success) {
      return {
        notes: emptyCardCustomNotes(cardId),
        sha: result.blob.etag,
      };
    }
    return {
      notes: validated.data,
      sha: result.blob.etag,
    };
  } catch {
    return {
      notes: emptyCardCustomNotes(cardId),
      sha: result.blob.etag,
    };
  }
}

async function writeToVercelBlob(
  cardId: string,
  notes: CardCustomNotes
): Promise<CardCustomNotes> {
  const validated = CardCustomNotesSchema.parse(notes);
  const pathname = `notes/${cardId}.json`;

  await blobPut(pathname, `${JSON.stringify(validated, null, 2)}\n`, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json; charset=utf-8",
  });

  return validated;
}

export async function readCardCustomNotes(cardId: string): Promise<{
  notes: CardCustomNotes;
  sha: string | null;
}> {
  if (!CARD_ID_REGEX.test(cardId)) {
    throw new Error("Invalid card ID.");
  }

  if (getBlobToken()) {
    return readFromVercelBlob(cardId);
  }

  const { owner, repo, branch, token } = getRepoConfig();
  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/notes/${encodeURIComponent(cardId)}.json?ref=${encodeURIComponent(branch)}`;

  const response = await fetch(url, {
    method: "GET",
    headers: buildGitHubHeaders(token),
    cache: "no-store",
  });

  if (response.status === 404) {
    return {
      notes: emptyCardCustomNotes(cardId),
      sha: null,
    };
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Failed to read custom notes (${response.status}): ${detail.slice(0, 180)}`
    );
  }

  const payload = (await response.json()) as {
    content?: string;
    encoding?: string;
    sha?: string;
  };

  if (!payload.content || typeof payload.sha !== "string") {
    return {
      notes: emptyCardCustomNotes(cardId),
      sha: null,
    };
  }

  const rawJson = Buffer.from(
    payload.content.replace(/\n/g, ""),
    "base64"
  ).toString("utf8");
  const parsedJson: unknown = JSON.parse(rawJson);
  const validated = CardCustomNotesSchema.safeParse(parsedJson);

  if (!validated.success) {
    return {
      notes: emptyCardCustomNotes(cardId),
      sha: payload.sha,
    };
  }

  return {
    notes: validated.data,
    sha: payload.sha,
  };
}

export async function writeCardCustomNotes(
  cardId: string,
  notes: CardCustomNotes,
  expectedSha: string | null,
  commitMessage: string
): Promise<CardCustomNotes> {
  if (!CARD_ID_REGEX.test(cardId)) {
    throw new Error("Invalid card ID.");
  }

  if (getBlobToken()) {
    return writeToVercelBlob(cardId, notes);
  }

  const { owner, repo, branch, token } = getRepoConfig();
  if (!token) {
    throw new Error(
      "Cloud notes storage is not configured. Connect Vercel Blob (BLOB_READ_WRITE_TOKEN) or set GITHUB_NOTES_TOKEN."
    );
  }

  const validated = CardCustomNotesSchema.parse(notes);
  const encodedContent = Buffer.from(
    `${JSON.stringify(validated, null, 2)}\n`,
    "utf8"
  ).toString("base64");

  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/notes/${encodeURIComponent(cardId)}.json`;

  const body: Record<string, unknown> = {
    message: commitMessage,
    content: encodedContent,
    branch,
  };
  if (expectedSha) {
    body.sha = expectedSha;
  }

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      ...buildGitHubHeaders(token),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Failed to save custom notes (${response.status}): ${detail.slice(0, 220)}`
    );
  }

  return validated;
}
