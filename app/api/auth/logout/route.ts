import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth/session";

export function POST() {
  const response = NextResponse.json({ success: true });
  clearSessionCookie(response);
  return response;
}
