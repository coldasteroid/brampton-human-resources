import { NextRequest, NextResponse } from "next/server";
import { employees, departments } from "@/data/seed";

const departmentNameById = new Map(departments.map((d) => [d.id, d.name]));

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.toLowerCase().trim();
    const departmentId = searchParams.get("departmentId");

    let results = employees.map((e) => ({
      id: e.id,
      employeeNumber: e.employeeNumber,
      firstName: e.firstName,
      lastName: e.lastName,
      email: e.email,
      jobTitle: e.jobTitle,
      departmentId: e.departmentId,
      departmentName: departmentNameById.get(e.departmentId) ?? null,
      hireDate: e.hireDate,
      employmentStatus: e.employmentStatus,
      employmentType: e.employmentType,
      role: e.role,
    }));

    if (search) {
      results = results.filter(
        (e) =>
          e.firstName.toLowerCase().includes(search) ||
          e.lastName.toLowerCase().includes(search) ||
          e.email.toLowerCase().includes(search) ||
          e.jobTitle.toLowerCase().includes(search)
      );
    }

    if (departmentId) {
      results = results.filter((e) => e.departmentId === departmentId);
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
