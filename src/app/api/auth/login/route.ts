import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const DEMO_USERS = [
  {
    id: "emp-001",
    email: "sarah.chen@brampton.ca",
    password: "demo123",
    firstName: "Sarah",
    lastName: "Chen",
    role: "hr_admin",
    title: "HR Director",
    department: "Corporate Support Services",
    departmentId: "dept-css",
  },
  {
    id: "emp-002",
    email: "marcus.williams@brampton.ca",
    password: "demo123",
    firstName: "Marcus",
    lastName: "Williams",
    role: "manager",
    title: "Transit Operations Manager",
    department: "Brampton Transit",
    departmentId: "dept-bt",
  },
  {
    id: "emp-003",
    email: "priya.sharma@brampton.ca",
    password: "demo123",
    firstName: "Priya",
    lastName: "Sharma",
    role: "employee",
    title: "Policy Analyst",
    department: "Planning, Building & Growth Management",
    departmentId: "dept-pbgm",
  },
  {
    id: "emp-004",
    email: "james.okafor@brampton.ca",
    password: "demo123",
    firstName: "James",
    lastName: "Okafor",
    role: "employee",
    title: "Community Program Coordinator",
    department: "Community Services",
    departmentId: "dept-cs",
  },
];

const sessions = new Map<string, { userId: string; expires: number }>();

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, password } = body;

  const user = DEMO_USERS.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = crypto.randomUUID();
  const expires = Date.now() + 24 * 60 * 60 * 1000;

  sessions.set(token, { userId: user.id, expires });

  // Store sessions map reference globally for other routes
  (globalThis as Record<string, unknown>).__sessions = sessions;
  (globalThis as Record<string, unknown>).__demoUsers = DEMO_USERS;

  const cookieStore = await cookies();
  cookieStore.set("brampton-hr-session", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 86400,
    path: "/",
  });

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
