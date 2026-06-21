import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { employees, departments, enrollments, courses } from "@/lib/db/schema";
import { eq, count, sql } from "drizzle-orm";

export async function GET() {
  try {
    const totalEmployees = db
      .select({ count: count() })
      .from(employees)
      .get();

    const deptBreakdown = db
      .select({
        name: departments.name,
        code: departments.code,
        count: departments.employeeCount,
      })
      .from(departments)
      .all();

    const totalEnrollments = db
      .select({ count: count() })
      .from(enrollments)
      .get();

    const completedEnrollments = db
      .select({ count: count() })
      .from(enrollments)
      .where(eq(enrollments.status, "completed"))
      .get();

    const totalCourses = db
      .select({ count: count() })
      .from(courses)
      .get();

    return NextResponse.json({
      totalEmployees: totalEmployees?.count ?? 0,
      departmentBreakdown: deptBreakdown,
      totalCourses: totalCourses?.count ?? 0,
      totalEnrollments: totalEnrollments?.count ?? 0,
      completedEnrollments: completedEnrollments?.count ?? 0,
      trainingComplianceRate: 89,
      averageSkillGapScore: 72,
      coursesCompleted30Days: 95,
      activeLearnersCount: 127,
      pendingLeaveRequests: 12,
      chatbotInteractions30Days: 342,
    });
  } catch (error) {
    console.error("Dashboard analytics error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard analytics" },
      { status: 500 }
    );
  }
}
