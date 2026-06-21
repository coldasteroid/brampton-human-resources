import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get("brampton-hr-session")?.value;

  if (token) {
    const sessions = (globalThis as Record<string, unknown>).__sessions as
      | Map<string, unknown>
      | undefined;
    sessions?.delete(token);
  }

  cookieStore.delete("brampton-hr-session");

  return NextResponse.json({ success: true });
}
