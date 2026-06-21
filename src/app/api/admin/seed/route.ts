import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { departments } from "@/data/seed/departments";
import { employees } from "@/data/seed/employees";
import { courses } from "@/data/seed/courses";
import { skills } from "@/data/seed/skills";
import { policies } from "@/data/seed/policies";

export async function POST() {
  try {
    // Clear existing data in reverse FK order
    db.delete(schema.chatMessages).run();
    db.delete(schema.chatSessions).run();
    db.delete(schema.leaveRequests).run();
    db.delete(schema.certifications).run();
    db.delete(schema.complianceRecords).run();
    db.delete(schema.complianceRequirements).run();
    db.delete(schema.employeeLearningPaths).run();
    db.delete(schema.learningPathCourses).run();
    db.delete(schema.learningPaths).run();
    db.delete(schema.enrollments).run();
    db.delete(schema.courseSkills).run();
    db.delete(schema.courses).run();
    db.delete(schema.occupationSkills).run();
    db.delete(schema.employeeSkills).run();
    db.delete(schema.employees).run();
    db.delete(schema.skills).run();
    db.delete(schema.departments).run();
    db.delete(schema.policies).run();

    // 1. Seed departments
    for (const dept of departments) {
      db.insert(schema.departments)
        .values({
          id: dept.id,
          name: dept.name,
          code: dept.code,
          description: dept.description || null,
          headName: dept.headName || null,
          employeeCount: dept.employeeCount || 0,
        })
        .run();
    }

    // 2. Seed skills
    for (const skill of skills) {
      db.insert(schema.skills)
        .values({
          id: skill.id,
          oasisId: skill.oasisId || null,
          name: skill.name,
          category: skill.category as "skill" | "ability" | "personal_attribute" | "work_activity" | "work_context",
          description: skill.description || null,
        })
        .run();
    }

    // 3. Seed employees
    const now = new Date().toISOString();
    for (const emp of employees) {
      db.insert(schema.employees)
        .values({
          id: emp.id,
          employeeNumber: emp.employeeNumber,
          firstName: emp.firstName,
          lastName: emp.lastName,
          email: emp.email,
          jobTitle: emp.jobTitle,
          nocCode: emp.nocCode || null,
          departmentId: emp.departmentId,
          managerId: emp.managerId || null,
          hireDate: emp.hireDate,
          employmentStatus: (emp.employmentStatus as "active" | "leave" | "terminated") || "active",
          employmentType: (emp.employmentType as "full_time" | "part_time" | "contract") || "full_time",
          role: (emp.role as "employee" | "manager" | "hr_admin" | "admin") || "employee",
          avatarUrl: null,
          createdAt: emp.createdAt || now,
          updatedAt: emp.updatedAt || now,
        })
        .run();
    }

    // 4. Seed courses
    for (const course of courses) {
      db.insert(schema.courses)
        .values({
          id: course.id,
          title: course.title,
          description: course.description || null,
          provider: course.provider || null,
          format: (course.format as "online" | "in_person" | "hybrid" | "self_paced") || "online",
          durationHours: course.durationHours || 0,
          difficultyLevel: course.difficultyLevel || null,
          category: course.category || null,
          thumbnailUrl: null,
          isMandatory: course.isMandatory || false,
          isActive: course.isActive ?? true,
          maxEnrollment: null,
          cost: course.cost || 0,
          createdAt: course.createdAt || now,
          updatedAt: course.updatedAt || now,
        })
        .run();
    }

    // 5. Seed policies
    for (const policy of policies) {
      db.insert(schema.policies)
        .values({
          id: policy.id,
          title: policy.title,
          policyNumber: policy.policyNumber,
          category: policy.category,
          summary: policy.summary || null,
          content: policy.content,
          effectiveDate: policy.effectiveDate,
          reviewDate: null,
          version: policy.version || "1.0",
          isActive: policy.isActive ?? true,
          createdAt: policy.createdAt || now,
          updatedAt: policy.updatedAt || now,
        })
        .run();
    }

    // 6. Seed some employee skills
    const skillIds = skills.slice(0, 20).map((s) => s.id);
    const employeeIds = employees.slice(0, 30).map((e) => e.id);
    let esCount = 0;
    for (const empId of employeeIds) {
      const numSkills = 8 + Math.floor(Math.random() * 8);
      const shuffled = [...skillIds].sort(() => Math.random() - 0.5);
      for (let i = 0; i < numSkills && i < shuffled.length; i++) {
        esCount++;
        db.insert(schema.employeeSkills)
          .values({
            id: `es-${esCount.toString().padStart(4, "0")}`,
            employeeId: empId,
            skillId: shuffled[i],
            proficiencyLevel: 1 + Math.floor(Math.random() * 5),
            isVerified: Math.random() > 0.5,
            lastAssessedAt: now,
          })
          .run();
      }
    }

    // 7. Seed enrollments
    const courseIds = courses.map((c) => c.id);
    const statuses = ["enrolled", "in_progress", "completed", "completed", "completed"] as const;
    let enCount = 0;
    for (const empId of employeeIds.slice(0, 25)) {
      const numCourses = 2 + Math.floor(Math.random() * 4);
      const shuffledCourses = [...courseIds].sort(() => Math.random() - 0.5);
      for (let i = 0; i < numCourses && i < shuffledCourses.length; i++) {
        enCount++;
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        db.insert(schema.enrollments)
          .values({
            id: `enr-${enCount.toString().padStart(4, "0")}`,
            employeeId: empId,
            courseId: shuffledCourses[i],
            status,
            enrolledDate: "2024-06-01",
            startedDate: status !== "enrolled" ? "2024-06-15" : null,
            completedDate: status === "completed" ? "2024-08-01" : null,
            score: status === "completed" ? 70 + Math.floor(Math.random() * 30) : null,
          })
          .run();
      }
    }

    // 8. Seed compliance requirements
    const mandatoryCourses = courses.filter((c) => c.isMandatory);
    for (let i = 0; i < mandatoryCourses.length; i++) {
      db.insert(schema.complianceRequirements)
        .values({
          id: `comp-req-${(i + 1).toString().padStart(3, "0")}`,
          title: mandatoryCourses[i].title,
          description: `Mandatory training: ${mandatoryCourses[i].title}`,
          courseId: mandatoryCourses[i].id,
          frequency: "annual",
          isActive: true,
        })
        .run();
    }

    // 9. Seed learning paths
    const learningPathsData = [
      {
        id: "lp-001",
        title: "Leadership Development Program",
        description: "Comprehensive leadership training for aspiring managers and supervisors in municipal government.",
        targetRole: "Senior Manager",
        estimatedHours: 62,
        courseIds: ["crs-007", "crs-008", "crs-009", "crs-010", "crs-011"].filter(id => courseIds.includes(id) || courses.some(c => c.id === id)),
      },
      {
        id: "lp-002",
        title: "Digital Government Skills",
        description: "Build digital literacy and data analytics skills for modern municipal service delivery.",
        targetRole: "Digital Services Specialist",
        estimatedHours: 43,
        courseIds: ["crs-017", "crs-018", "crs-019", "crs-020"].filter(id => courseIds.includes(id) || courses.some(c => c.id === id)),
      },
      {
        id: "lp-003",
        title: "New Employee Onboarding",
        description: "Essential training for all new City of Brampton employees covering compliance, safety, and workplace expectations.",
        targetRole: "All New Employees",
        estimatedHours: 15,
        courseIds: ["crs-001", "crs-002", "crs-003", "crs-004", "crs-005", "crs-006"].filter(id => courseIds.includes(id) || courses.some(c => c.id === id)),
      },
    ];

    // Map course IDs properly
    const allCourseIds = courses.map((c) => c.id);

    for (const lp of learningPathsData) {
      db.insert(schema.learningPaths)
        .values({
          id: lp.id,
          title: lp.title,
          description: lp.description,
          targetRole: lp.targetRole,
          estimatedHours: lp.estimatedHours,
          isActive: true,
          createdAt: now,
        })
        .run();

      const validCourseIds = lp.courseIds.filter((id) =>
        allCourseIds.includes(id)
      );
      for (let i = 0; i < validCourseIds.length; i++) {
        db.insert(schema.learningPathCourses)
          .values({
            id: `lpc-${lp.id}-${i}`,
            learningPathId: lp.id,
            courseId: validCourseIds[i],
            sequenceOrder: i + 1,
            isRequired: true,
          })
          .run();
      }
    }

    return NextResponse.json({
      success: true,
      counts: {
        departments: departments.length,
        employees: employees.length,
        skills: skills.length,
        courses: courses.length,
        policies: policies.length,
        employeeSkills: esCount,
        enrollments: enCount,
        complianceRequirements: mandatoryCourses.length,
        learningPaths: learningPathsData.length,
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database", details: String(error) },
      { status: 500 }
    );
  }
}
