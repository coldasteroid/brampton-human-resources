import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { employees, departments } from "@/lib/db/schema";
import { eq, like, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const departmentId = searchParams.get("departmentId");

    let query = db
      .select({
        id: employees.id,
        employeeNumber: employees.employeeNumber,
        firstName: employees.firstName,
        lastName: employees.lastName,
        email: employees.email,
        jobTitle: employees.jobTitle,
        departmentId: employees.departmentId,
        departmentName: departments.name,
        hireDate: employees.hireDate,
        employmentStatus: employees.employmentStatus,
        employmentType: employees.employmentType,
        role: employees.role,
      })
      .from(employees)
      .leftJoin(departments, eq(employees.departmentId, departments.id));

    const conditions = [];

    if (search) {
      conditions.push(
        or(
          like(employees.firstName, `%${search}%`),
          like(employees.lastName, `%${search}%`),
          like(employees.email, `%${search}%`),
          like(employees.jobTitle, `%${search}%`)
        )
      );
    }

    if (departmentId) {
      conditions.push(eq(employees.departmentId, departmentId));
    }

    let results;
    if (conditions.length > 0) {
      results = query.where(conditions.length === 1 ? conditions[0]! : or(...conditions)).all();
    } else {
      results = query.all();
    }

    return NextResponse.json({ employees: results });
  } catch (error) {
    console.error("Employees API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}
