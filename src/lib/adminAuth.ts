import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "prostuti_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE?.trim() ?? "";
}

function getSessionSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) {
    return explicit;
  }
  const passcode = getAdminPasscode();
  if (!passcode) {
    return "";
  }
  return crypto
    .createHash("sha256")
    .update(`prostuti-session-key:${passcode}`)
    .digest("hex");
}

function sha256Digest(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function isAdminConfigured(): boolean {
  return getAdminPasscode().length > 0;
}

export function verifyAdminPasscode(candidate: string): boolean {
  const expected = getAdminPasscode();
  if (!expected) {
    return false;
  }
  const a = sha256Digest(candidate.trim());
  const b = sha256Digest(expected);
  return crypto.timingSafeEqual(a, b);
}

export function createSignedAdminToken(): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("Admin session secret is not configured.");
  }

  const payloadObj = {
    role: "admin",
    exp: Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000,
  };
  const payload = Buffer.from(JSON.stringify(payloadObj), "utf8").toString(
    "base64url"
  );
  const signature = crypto
    .createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function verifySignedAdminToken(token: string | undefined): boolean {
  if (!token) {
    return false;
  }
  const secret = getSessionSecret();
  if (!secret) {
    return false;
  }

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0 || dotIdx === token.length - 1) {
    return false;
  }

  const payload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("base64url");

  const a = sha256Digest(providedSig);
  const b = sha256Digest(expectedSig);
  if (!crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { role?: unknown; exp?: unknown };
    return (
      parsed.role === "admin" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export async function isAdminRequest(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySignedAdminToken(token);
}
