// ============================================================================
// Shared TypeScript Types — City of Brampton HR AI POC
// ============================================================================

// ---------------------------------------------------------------------------
// Enums / union types
// ---------------------------------------------------------------------------

export type EmploymentStatus = 'active' | 'leave' | 'terminated';
export type EmploymentType = 'full_time' | 'part_time' | 'contract';
export type UserRole = 'employee' | 'manager' | 'hr_admin' | 'admin';

export type SkillCategory =
  | 'skill'
  | 'ability'
  | 'personal_attribute'
  | 'work_activity'
  | 'work_context';

export type CourseFormat = 'online' | 'in_person' | 'hybrid' | 'self_paced';

export type EnrollmentStatus =
  | 'enrolled'
  | 'in_progress'
  | 'completed'
  | 'dropped';

export type ChatSessionStatus = 'active' | 'resolved' | 'escalated';
export type ChatMessageRole = 'user' | 'assistant' | 'system';

export type LeaveRequestStatus = 'pending' | 'approved' | 'denied';

export type SkillGapPriority = 'low' | 'medium' | 'high' | 'critical';

// ---------------------------------------------------------------------------
// Core domain models
// ---------------------------------------------------------------------------

export interface Employee {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  nocCode: string | null;
  departmentId: string;
  managerId: string | null;
  hireDate: string;
  employmentStatus: EmploymentStatus;
  employmentType: EmploymentType;
  role: UserRole;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  code: string; // e.g. 'CAO', 'CSS', 'CS'
  description: string | null;
  headName: string | null;
  employeeCount: number;
}

export interface Skill {
  id: string;
  oasisId: string | null;
  name: string;
  category: SkillCategory;
  description: string | null;
}

export interface EmployeeSkill {
  id: string;
  employeeId: string;
  skillId: string;
  proficiencyLevel: number; // 1-5
  isVerified: boolean;
  verifiedBy: string | null;
  verifiedAt: string | null;
  lastAssessedAt: string | null;
}

export interface OccupationSkill {
  id: string;
  nocCode: string;
  skillId: string;
  requiredLevel: number; // 1-5
  importance: number; // 1-5
}

// ---------------------------------------------------------------------------
// Learning & development
// ---------------------------------------------------------------------------

export interface Course {
  id: string;
  title: string;
  description: string | null;
  provider: string | null;
  format: CourseFormat;
  durationHours: number;
  difficultyLevel: string | null;
  category: string | null;
  thumbnailUrl: string | null;
  isMandatory: boolean;
  isActive: boolean;
  maxEnrollment: number | null;
  cost: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CourseSkill {
  id: string;
  courseId: string;
  skillId: string;
  skillLevelGained: number; // 1-5
}

export interface Enrollment {
  id: string;
  employeeId: string;
  courseId: string;
  status: EnrollmentStatus;
  enrolledDate: string;
  startedDate: string | null;
  completedDate: string | null;
  score: number | null;
  certificateUrl: string | null;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string | null;
  targetRole: string | null;
  estimatedHours: number;
  isActive: boolean;
  createdAt: string;
}

export interface LearningPathCourse {
  id: string;
  learningPathId: string;
  courseId: string;
  sequenceOrder: number;
  isRequired: boolean;
}

export interface EmployeeLearningPath {
  id: string;
  employeeId: string;
  learningPathId: string;
  assignedDate: string;
  targetCompletionDate: string | null;
  completedDate: string | null;
  status: 'assigned' | 'in_progress' | 'completed';
}

// ---------------------------------------------------------------------------
// Compliance
// ---------------------------------------------------------------------------

export interface ComplianceRequirement {
  id: string;
  title: string;
  description: string | null;
  courseId: string | null;
  frequency: string | null; // e.g. 'annual', 'biennial'
  applicableDepartments: string | null; // comma-separated dept codes, null = all
  isActive: boolean;
}

export interface ComplianceRecord {
  id: string;
  employeeId: string;
  requirementId: string;
  completedDate: string | null;
  expiryDate: string | null;
  status: 'compliant' | 'non_compliant' | 'expiring_soon';
}

// ---------------------------------------------------------------------------
// Policy
// ---------------------------------------------------------------------------

export interface Policy {
  id: string;
  title: string;
  policyNumber: string;
  category: string;
  summary: string | null;
  content: string;
  effectiveDate: string;
  reviewDate: string | null;
  version: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Chat / AI assistant
// ---------------------------------------------------------------------------

export interface ChatSession {
  id: string;
  employeeId: string;
  title: string | null;
  status: ChatSessionStatus;
  escalatedTo: string | null;
  escalationReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: ChatMessageRole;
  content: string;
  metadata: string | null; // JSON string with sources / confidence
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Leave management
// ---------------------------------------------------------------------------

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  status: LeaveRequestStatus;
  reason: string | null;
  submittedVia: string | null; // 'chatbot' | 'portal'
  reviewedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Certifications
// ---------------------------------------------------------------------------

export interface Certification {
  id: string;
  employeeId: string;
  name: string;
  issuingOrganization: string | null;
  issueDate: string;
  expiryDate: string | null;
  credentialId: string | null;
  credentialUrl: string | null;
}

// ---------------------------------------------------------------------------
// Analytics / dashboard
// ---------------------------------------------------------------------------

export interface DepartmentBreakdown {
  departmentId: string;
  departmentName: string;
  count: number;
}

export interface TrainingTrendPoint {
  month: string;
  completions: number;
  enrollments: number;
}

export interface SkillGapSummary {
  skillName: string;
  averageGap: number;
  affectedEmployees: number;
}

export interface DashboardKPIs {
  totalEmployees: number;
  departmentBreakdown: DepartmentBreakdown[];
  trainingComplianceRate: number;
  averageSkillGapScore: number;
  coursesCompleted30Days: number;
  activeLearnersCount: number;
  pendingLeaveRequests: number;
  chatbotInteractions30Days: number;
  topSkillGaps: SkillGapSummary[];
  trainingTrend: TrainingTrendPoint[];
}

// ---------------------------------------------------------------------------
// Skill gap analysis
// ---------------------------------------------------------------------------

export interface SkillGap {
  skill: Skill;
  currentLevel: number;
  requiredLevel: number;
  gapSize: number;
  priority: SkillGapPriority;
  recommendedCourses: Course[];
}

export interface SkillGapResult {
  employee: Employee;
  targetRole: string;
  gaps: SkillGap[];
  overallReadiness: number; // 0-100 percentage
  strengths: Skill[];
}

// ---------------------------------------------------------------------------
// API request / response types
// ---------------------------------------------------------------------------

export interface ChatRequest {
  sessionId?: string;
  message: string;
  employeeId: string;
}

export interface ChatResponse {
  sessionId: string;
  message: ChatMessage;
  suggestedActions?: string[];
}

// ---------------------------------------------------------------------------
// Auth / demo
// ---------------------------------------------------------------------------

export interface DemoUser {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  jobTitle: string;
  departmentId: string;
  departmentCode: string;
  role: UserRole;
}
