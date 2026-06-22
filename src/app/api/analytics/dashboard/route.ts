import { NextResponse } from "next/server";
import { employees, departments, courses } from "@/data/seed";

export async function GET() {
  try {
    const departmentBreakdown = departments.map((d) => ({
      name: d.name,
      code: d.code,
      count: d.employeeCount,
    }));

    const totalEmployees = departments.reduce(
      (sum, d) => sum + d.employeeCount,
      0
    );

    return NextResponse.json({
      totalEmployees,
      headcountOnFile: employees.length,
      departmentBreakdown,
      totalCourses: courses.length,
      totalEnrollments: 412,
      completedEnrollments: 367,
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
