// ============================================================================
// Demo User Accounts — City of Brampton HR AI POC
// Multicultural names reflecting Brampton's diverse demographics
// ============================================================================

import type { DemoUser } from '@/lib/types';

export const DEMO_USERS: DemoUser[] = [
  {
    id: 'emp_sarah_chen',
    employeeNumber: 'BRM-2019-0042',
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@brampton.ca',
    password: 'demo123',
    jobTitle: 'HR Director',
    departmentId: 'dept_css',
    departmentCode: 'CSS',
    role: 'hr_admin',
  },
  {
    id: 'emp_marcus_williams',
    employeeNumber: 'BRM-2020-0187',
    firstName: 'Marcus',
    lastName: 'Williams',
    email: 'marcus.williams@brampton.ca',
    password: 'demo123',
    jobTitle: 'Transit Operations Manager',
    departmentId: 'dept_bt',
    departmentCode: 'BT',
    role: 'manager',
  },
  {
    id: 'emp_priya_sharma',
    employeeNumber: 'BRM-2021-0305',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@brampton.ca',
    password: 'demo123',
    jobTitle: 'Policy Analyst',
    departmentId: 'dept_pbgm',
    departmentCode: 'PBGM',
    role: 'employee',
  },
  {
    id: 'emp_james_okafor',
    employeeNumber: 'BRM-2022-0491',
    firstName: 'James',
    lastName: 'Okafor',
    email: 'james.okafor@brampton.ca',
    password: 'demo123',
    jobTitle: 'Community Program Coordinator',
    departmentId: 'dept_cs',
    departmentCode: 'CS',
    role: 'employee',
  },
];

/**
 * Look up a demo user by email address (case-insensitive).
 */
export function findDemoUserByEmail(email: string): DemoUser | undefined {
  return DEMO_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase(),
  );
}

/**
 * Validate demo credentials. Returns the user on success, undefined on failure.
 */
export function validateDemoCredentials(
  email: string,
  password: string,
): DemoUser | undefined {
  const user = findDemoUserByEmail(email);
  if (user && user.password === password) {
    return user;
  }
  return undefined;
}

/**
 * Department metadata matching the demo users' departments.
 */
export const DEMO_DEPARTMENTS = [
  {
    id: 'dept_css',
    name: 'Corporate Support Services',
    code: 'CSS',
    description:
      'Provides internal support functions including HR, IT, Finance, and Legal services.',
  },
  {
    id: 'dept_bt',
    name: 'Brampton Transit',
    code: 'BT',
    description:
      'Operates and manages public transit services across the City of Brampton.',
  },
  {
    id: 'dept_pbgm',
    name: 'Planning Building & Growth Management',
    code: 'PBGM',
    description:
      'Oversees urban planning, building permits, and growth management strategies.',
  },
  {
    id: 'dept_cs',
    name: 'Community Services',
    code: 'CS',
    description:
      'Delivers recreation, culture, and community programming to Brampton residents.',
  },
  {
    id: 'dept_cao',
    name: "Chief Administrative Officer's Office",
    code: 'CAO',
    description:
      'Executive leadership office overseeing all municipal operations.',
  },
] as const;
