import { NextResponse } from "next/server";
import { departments } from "@/data/seed/departments";
import { employees } from "@/data/seed/employees";
import { courses } from "@/data/seed/courses";
import { skills } from "@/data/seed/skills";
import { policies } from "@/data/seed/policies";

/**
 * In the hosted (Cloudflare Workers) build the platform serves its synthetic
 * demo dataset directly from bundled seed modules — there is no writable
 * database to (re)seed. This endpoint reports the dataset the app is serving so
 * the admin "Seed Database" control still confirms a known-good state.
 */
export async function POST() {
  const mandatoryCourses = courses.filter((c) => c.isMandatory);
  return NextResponse.json({
    success: true,
    mode: "static",
    counts: {
      departments: departments.length,
      employees: employees.length,
      skills: skills.length,
      courses: courses.length,
      policies: policies.length,
      complianceRequirements: mandatoryCourses.length,
    },
  });
}
