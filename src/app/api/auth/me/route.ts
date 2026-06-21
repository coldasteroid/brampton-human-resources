import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("brampton-hr-session")?.value;

  if (!token) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const sessions = (globalThis as Record<string, unknown>).__sessions as
    | Map<string, { userId: string; expires: number }>
    | undefined;
  const demoUsers = (globalThis as Record<string, unknown>).__demoUsers as
    | Array<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: string;
        title: string;
        department: string;
        departmentId: string;
      }>
    | undefined;

  if (!sessions || !demoUsers) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const session = sessions.get(token);
  if (!session || session.expires < Date.now()) {
    if (session) sessions.delete(token);
    return NextResponse.json({ error: "Session expired" }, { status: 401 });
  }

  const user = demoUsers.find((u) => u.id === session.userId);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 401 });
  }

  const initials = user.firstName[0] + user.lastName[0];

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: `${user.firstName} ${user.lastName}`,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      title: user.title,
      department: user.department,
      departmentId: user.departmentId,
      initials,
    },
  });
}
