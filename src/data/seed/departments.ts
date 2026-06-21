// ============================================================================
// Seed Data — Departments (City of Brampton)
// ============================================================================

import type { Department } from '@/lib/types';

export const departments: Department[] = [
  {
    id: 'dept-cao',
    name: 'Office of the Chief Administrative Officer',
    code: 'CAO',
    description:
      'Executive leadership office responsible for overall municipal strategy, intergovernmental relations, economic development, and corporate performance management.',
    headName: 'Marlon Kallideen',
    employeeCount: 20,
  },
  {
    id: 'dept-css',
    name: 'Corporate Support Services',
    code: 'CSS',
    description:
      'Includes HR, IT, Finance, Communications. Delivers internal corporate functions that enable all other City departments to operate effectively.',
    headName: 'Jason Tamming',
    employeeCount: 35,
  },
  {
    id: 'dept-cs',
    name: 'Community Services',
    code: 'CS',
    description:
      'Recreation, Fire, Animal Services, Cultural Services. Provides programs and services that enrich the quality of life for Brampton residents.',
    headName: 'Bill Boyes',
    employeeCount: 40,
  },
  {
    id: 'dept-pwe',
    name: 'Public Works & Engineering',
    code: 'PWE',
    description:
      'Roads, Facilities, Capital Works, Fleet. Responsible for the planning, design, construction, and maintenance of the City\'s infrastructure and public assets.',
    headName: 'Peter Pilateris',
    employeeCount: 35,
  },
  {
    id: 'dept-pbgm',
    name: 'Planning, Building & Growth Management',
    code: 'PBGM',
    description:
      'Building, Development, Environment Engineering. Guides sustainable growth through land-use planning, development approvals, and building code enforcement.',
    headName: 'Steve Ganesh',
    employeeCount: 25,
  },
  {
    id: 'dept-ls',
    name: 'Legislative Services',
    code: 'LS',
    description:
      'Legal, Clerk, Court, By-law Enforcement. Provides legal counsel, manages Council proceedings, enforces municipal by-laws, and administers provincial offences court.',
    headName: 'Laura Johnston',
    employeeCount: 15,
  },
  {
    id: 'dept-bt',
    name: 'Brampton Transit',
    code: 'BT',
    description:
      'Transit Operations, Development, Services. Plans and operates the City\'s public transit system including conventional, express, and specialized transit services.',
    headName: 'Heidi Dempster',
    employeeCount: 40,
  },
];
