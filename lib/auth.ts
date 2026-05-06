// lib/auth.ts
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const SESSION_COOKIE = "admin_session";
const SESSION_VALUE = "authenticated";

export async function verifyPassword(password: string): Promise<boolean> {
  return password === process.env.ADMIN_PASSWORD;
}

export function setAdminSession(): void {
  cookies().set(SESSION_COOKIE, SESSION_VALUE, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

export function clearAdminSession(): void {
  cookies().delete(SESSION_COOKIE);
}

export function isAuthenticated(): boolean {
  return cookies().get(SESSION_COOKIE)?.value === SESSION_VALUE;
}
