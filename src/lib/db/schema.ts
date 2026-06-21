// ============================================================================
// Drizzle ORM Schema — SQLite / better-sqlite3
// City of Brampton HR AI POC
// ============================================================================

import {
  sqliteTable,
  text,
  integer,
  real,
  type AnySQLiteColumn,
} from 'drizzle-orm/sqlite-core';

// ---------------------------------------------------------------------------
// Departments
// ---------------------------------------------------------------------------

export const departments = sqliteTable('departments', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull().unique(),
  description: text('description'),
  headName: text('head_name'),
  employeeCount: integer('employee_count').notNull().default(0),
});

// ---------------------------------------------------------------------------
// Employees
// ---------------------------------------------------------------------------

export const employees = sqliteTable('employees', {
  id: text('id').primaryKey(),
  employeeNumber: text('employee_number').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull().unique(),
  jobTitle: text('job_title').notNull(),
  nocCode: text('noc_code'),
  departmentId: text('department_id')
    .notNull()
    .references(() => departments.id),
  managerId: text('manager_id').references((): AnySQLiteColumn => employees.id),
  hireDate: text('hire_date').notNull(),
  employmentStatus: text('employment_status', {
    enum: ['active', 'leave', 'terminated'],
  })
    .notNull()
    .default('active'),
  employmentType: text('employment_type', {
    enum: ['full_time', 'part_time', 'contract'],
  })
    .notNull()
    .default('full_time'),
  role: text('role', {
    enum: ['employee', 'manager', 'hr_admin', 'admin'],
  })
    .notNull()
    .default('employee'),
  avatarUrl: text('avatar_url'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const skills = sqliteTable('skills', {
  id: text('id').primaryKey(),
  oasisId: text('oasis_id'),
  name: text('name').notNull(),
  category: text('category', {
    enum: [
      'skill',
      'ability',
      'personal_attribute',
      'work_activity',
      'work_context',
    ],
  }).notNull(),
  description: text('description'),
});

// ---------------------------------------------------------------------------
// Employee Skills (proficiency mapping)
// ---------------------------------------------------------------------------

export const employeeSkills = sqliteTable('employee_skills', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  skillId: text('skill_id')
    .notNull()
    .references(() => skills.id),
  proficiencyLevel: integer('proficiency_level').notNull().default(1), // 1-5
  isVerified: integer('is_verified', { mode: 'boolean' })
    .notNull()
    .default(false),
  verifiedBy: text('verified_by').references(() => employees.id),
  verifiedAt: text('verified_at'),
  lastAssessedAt: text('last_assessed_at'),
});

// ---------------------------------------------------------------------------
// Occupation Skills (NOC-based requirements)
// ---------------------------------------------------------------------------

export const occupationSkills = sqliteTable('occupation_skills', {
  id: text('id').primaryKey(),
  nocCode: text('noc_code').notNull(),
  skillId: text('skill_id')
    .notNull()
    .references(() => skills.id),
  requiredLevel: integer('required_level').notNull().default(1), // 1-5
  importance: integer('importance').notNull().default(1), // 1-5
});

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------

export const courses = sqliteTable('courses', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  provider: text('provider'),
  format: text('format', {
    enum: ['online', 'in_person', 'hybrid', 'self_paced'],
  })
    .notNull()
    .default('online'),
  durationHours: real('duration_hours').notNull().default(0),
  difficultyLevel: text('difficulty_level'),
  category: text('category'),
  thumbnailUrl: text('thumbnail_url'),
  isMandatory: integer('is_mandatory', { mode: 'boolean' })
    .notNull()
    .default(false),
  isActive: integer('is_active', { mode: 'boolean' })
    .notNull()
    .default(true),
  maxEnrollment: integer('max_enrollment'),
  cost: real('cost'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// ---------------------------------------------------------------------------
// Course Skills (which skills a course develops)
// ---------------------------------------------------------------------------

export const courseSkills = sqliteTable('course_skills', {
  id: text('id').primaryKey(),
  courseId: text('course_id')
    .notNull()
    .references(() => courses.id),
  skillId: text('skill_id')
    .notNull()
    .references(() => skills.id),
  skillLevelGained: integer('skill_level_gained').notNull().default(1), // 1-5
});

// ---------------------------------------------------------------------------
// Enrollments
// ---------------------------------------------------------------------------

export const enrollments = sqliteTable('enrollments', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  courseId: text('course_id')
    .notNull()
    .references(() => courses.id),
  status: text('status', {
    enum: ['enrolled', 'in_progress', 'completed', 'dropped'],
  })
    .notNull()
    .default('enrolled'),
  enrolledDate: text('enrolled_date').notNull(),
  startedDate: text('started_date'),
  completedDate: text('completed_date'),
  score: real('score'),
  certificateUrl: text('certificate_url'),
});

// ---------------------------------------------------------------------------
// Learning Paths
// ---------------------------------------------------------------------------

export const learningPaths = sqliteTable('learning_paths', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  targetRole: text('target_role'),
  estimatedHours: real('estimated_hours').notNull().default(0),
  isActive: integer('is_active', { mode: 'boolean' })
    .notNull()
    .default(true),
  createdAt: text('created_at').notNull(),
});

// ---------------------------------------------------------------------------
// Learning Path Courses (ordered list of courses in a path)
// ---------------------------------------------------------------------------

export const learningPathCourses = sqliteTable('learning_path_courses', {
  id: text('id').primaryKey(),
  learningPathId: text('learning_path_id')
    .notNull()
    .references(() => learningPaths.id),
  courseId: text('course_id')
    .notNull()
    .references(() => courses.id),
  sequenceOrder: integer('sequence_order').notNull().default(0),
  isRequired: integer('is_required', { mode: 'boolean' })
    .notNull()
    .default(true),
});

// ---------------------------------------------------------------------------
// Employee Learning Paths (assignments)
// ---------------------------------------------------------------------------

export const employeeLearningPaths = sqliteTable('employee_learning_paths', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  learningPathId: text('learning_path_id')
    .notNull()
    .references(() => learningPaths.id),
  assignedDate: text('assigned_date').notNull(),
  targetCompletionDate: text('target_completion_date'),
  completedDate: text('completed_date'),
  status: text('status', {
    enum: ['assigned', 'in_progress', 'completed'],
  })
    .notNull()
    .default('assigned'),
});

// ---------------------------------------------------------------------------
// Compliance Requirements
// ---------------------------------------------------------------------------

export const complianceRequirements = sqliteTable('compliance_requirements', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  courseId: text('course_id').references(() => courses.id),
  frequency: text('frequency'), // 'annual', 'biennial', etc.
  applicableDepartments: text('applicable_departments'), // comma-separated codes; null = all
  isActive: integer('is_active', { mode: 'boolean' })
    .notNull()
    .default(true),
});

// ---------------------------------------------------------------------------
// Compliance Records
// ---------------------------------------------------------------------------

export const complianceRecords = sqliteTable('compliance_records', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  requirementId: text('requirement_id')
    .notNull()
    .references(() => complianceRequirements.id),
  completedDate: text('completed_date'),
  expiryDate: text('expiry_date'),
  status: text('status', {
    enum: ['compliant', 'non_compliant', 'expiring_soon'],
  })
    .notNull()
    .default('non_compliant'),
});

// ---------------------------------------------------------------------------
// Policies
// ---------------------------------------------------------------------------

export const policies = sqliteTable('policies', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  policyNumber: text('policy_number').notNull().unique(),
  category: text('category').notNull(),
  summary: text('summary'),
  content: text('content').notNull(),
  effectiveDate: text('effective_date').notNull(),
  reviewDate: text('review_date'),
  version: text('version').notNull().default('1.0'),
  isActive: integer('is_active', { mode: 'boolean' })
    .notNull()
    .default(true),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// ---------------------------------------------------------------------------
// Chat Sessions
// ---------------------------------------------------------------------------

export const chatSessions = sqliteTable('chat_sessions', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  title: text('title'),
  status: text('status', {
    enum: ['active', 'resolved', 'escalated'],
  })
    .notNull()
    .default('active'),
  escalatedTo: text('escalated_to').references(() => employees.id),
  escalationReason: text('escalation_reason'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// ---------------------------------------------------------------------------
// Chat Messages
// ---------------------------------------------------------------------------

export const chatMessages = sqliteTable('chat_messages', {
  id: text('id').primaryKey(),
  sessionId: text('session_id')
    .notNull()
    .references(() => chatSessions.id),
  role: text('role', {
    enum: ['user', 'assistant', 'system'],
  }).notNull(),
  content: text('content').notNull(),
  metadata: text('metadata'), // JSON string: { sources, confidence }
  createdAt: text('created_at').notNull(),
});

// ---------------------------------------------------------------------------
// Leave Requests
// ---------------------------------------------------------------------------

export const leaveRequests = sqliteTable('leave_requests', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  leaveType: text('leave_type').notNull(),
  startDate: text('start_date').notNull(),
  endDate: text('end_date').notNull(),
  status: text('status', {
    enum: ['pending', 'approved', 'denied'],
  })
    .notNull()
    .default('pending'),
  reason: text('reason'),
  submittedVia: text('submitted_via'), // 'chatbot' | 'portal'
  reviewedBy: text('reviewed_by').references(() => employees.id),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------

export const certifications = sqliteTable('certifications', {
  id: text('id').primaryKey(),
  employeeId: text('employee_id')
    .notNull()
    .references(() => employees.id),
  name: text('name').notNull(),
  issuingOrganization: text('issuing_organization'),
  issueDate: text('issue_date').notNull(),
  expiryDate: text('expiry_date'),
  credentialId: text('credential_id'),
  credentialUrl: text('credential_url'),
});
