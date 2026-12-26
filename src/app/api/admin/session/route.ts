import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createSignedAdminToken,
  isAdminConfigured,
  isAdminRequest,
  verifyAdminPasscode,
} from "@/lib/adminAuth";
import { isNotesStorageConfigured } from "@/lib/githubNotesStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAdmin = await isAdminRequest();
  return NextResponse.json(
    {
      isAdmin,
      adminConfigured: isAdminConfigured(),
      storageConfigured: isNotesStorageConfigured(),
    },
    {
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin passcode is not configured on this server yet. Add ADMIN_PASSCODE in Vercel Environment Variables and redeploy.",
      },
      { status: 503 }
    );
  }

  let passcode = "";
  try {
    const body = (await request.json()) as { passcode?: unknown };
    if (typeof body.passcode === "string") {
      passcode = body.passcode;
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!passcode.trim() || !verifyAdminPasscode(passcode)) {
    return NextResponse.json(
      { error: "Incorrect admin passcode." },
      { status: 401 }
    );
  }

  const token = createSignedAdminToken();
  const response = NextResponse.json({
    isAdmin: true,
    adminConfigured: true,
    storageConfigured: isNotesStorageConfigured(),
  });

  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({
    isAdmin: false,
    adminConfigured: isAdminConfigured(),
    storageConfigured: isNotesStorageConfigured(),
  });

  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return response;
}
