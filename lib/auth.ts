import "server-only";

import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import type { RowDataPacket } from "mysql2";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { getDb } from "@/lib/db";

const SESSION_COOKIE_NAME = "pia_admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7;

type SessionPayload = {
  adminId: number;
  email: string;
  exp: number;
};

type AdminRow = RowDataPacket & {
  id: number;
  email: string;
  password_hash: string;
};

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("Missing required environment variable: SESSION_SECRET");
  }

  return secret;
}

function toBase64Url(value: string) {
  return Buffer.from(value).toString("base64url");
}

function fromBase64Url(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function signValue(value: string) {
  return createHmac("sha256", getSessionSecret()).update(value).digest("base64url");
}

function encodeSession(payload: SessionPayload) {
  const body = toBase64Url(JSON.stringify(payload));
  const signature = signValue(body);
  return `${body}.${signature}`;
}

function decodeSession(token: string): SessionPayload | null {
  const [body, signature] = token.split(".");

  if (!body || !signature) {
    return null;
  }

  const expectedSignature = signValue(body);

  if (
    Buffer.byteLength(signature) !== Buffer.byteLength(expectedSignature) ||
    !timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(fromBase64Url(body)) as SessionPayload;

    if (payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function verifyPassword(password: string, storedHash: string) {
  const [salt, expectedHash] = storedHash.split(":");

  if (!salt || !expectedHash) {
    return false;
  }

  const candidateHash = scryptSync(password, salt, 64).toString("hex");

  return timingSafeEqual(Buffer.from(candidateHash), Buffer.from(expectedHash));
}

export async function authenticateAdmin(email: string, password: string) {
  const db = getDb();
  const [rows] = await db.execute<AdminRow[]>(
    `
      SELECT id, email, password_hash
      FROM admin_users
      WHERE email = ?
      LIMIT 1
    `,
    [email],
  );

  const admin = rows[0];

  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return null;
  }

  return {
    id: admin.id,
    email: admin.email,
  };
}

export async function createAdminSession(admin: { id: number; email: string }) {
  const cookieStore = await cookies();
  const expiresAt = Date.now() + SESSION_DURATION_MS;

  cookieStore.set(
    SESSION_COOKIE_NAME,
    encodeSession({
      adminId: admin.id,
      email: admin.email,
      exp: expiresAt,
    }),
    {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: new Date(expiresAt),
    },
  );
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export const getAdminSession = cache(async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  return decodeSession(token);
});

export async function requireAdminSession() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}
