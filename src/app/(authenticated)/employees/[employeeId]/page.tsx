"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Mail,
  Calendar,
  Building2,
  User,
  Briefcase,
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Award,
  BookOpen,
  Shield,
  MapPin,
  Phone,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

// Demo employee data keyed by id
const employeesData: Record<string, EmployeeProfile> = {
  "emp-003": {
    id: "emp-003",
    firstName: "Priya",
    lastName: "Sharma",
    initials: "PS",
    title: "HR Analyst",
    department: "Corporate Support",
    division: "Human Resources",
    email: "priya.sharma@brampton.ca",
    phone: "(905) 874-2000 x4523",
    location: "City Hall, 2 Wellington St W",
    hireDate: "2021-03-15",
    status: "Active",
    employmentType: "Full-Time Permanent",
    manager: "Jennifer Walsh",
    managerTitle: "Director, Human Resources",
    bio: "Priya brings analytical expertise to HR operations, specializing in workforce analytics, compensation benchmarking, and talent management reporting. She has been instrumental in developing the City's employee engagement survey framework.",
    education: "MBA, Human Resources Management - York University",
    readiness: 71,
    avatarColor: "bg-violet-500/10 text-violet-600",
    skills: [
      { name: "HR Analytics", current: 5.5, required: 6.5, level: 85 },
      { name: "Data Visualization", current: 5.0, required: 6.0, level: 83 },
      { name: "Compensation Analysis", current: 5.8, required: 6.0, level: 97 },
      { name: "HRIS Management", current: 4.5, required: 6.0, level: 75 },
      { name: "Labour Relations", current: 3.8, required: 5.5, level: 69 },
      { name: "Policy Development", current: 4.2, required: 5.5, level: 76 },
      { name: "Project Management", current: 3.5, required: 5.0, level: 70 },
      { name: "Leadership", current: 3.2, required: 5.5, level: 58 },
      { name: "Communication", current: 5.2, required: 6.0, level: 87 },
      { name: "Employment Law", current: 4.0, required: 5.5, level: 73 },
      { name: "Change Management", current: 3.0, required: 5.0, level: 60 },
      { name: "Stakeholder Engagement", current: 4.5, required: 5.5, level: 82 },
    ],
    radarSkills: [
      { skill: "HR Analytics", current: 5.5, required: 6.5 },
      { skill: "Data Viz", current: 5.0, required: 6.0 },
      { skill: "Compensation", current: 5.8, required: 6.0 },
      { skill: "HRIS", current: 4.5, required: 6.0 },
      { skill: "Labour Rel.", current: 3.8, required: 5.5 },
      { skill: "Policy Dev.", current: 4.2, required: 5.5 },
      { skill: "Project Mgmt", current: 3.5, required: 5.0 },
      { skill: "Leadership", current: 3.2, required: 5.5 },
    ],
    training: [
      {
        id: "t-001",
        course: "Data-Driven Decision Making",
        provider: "LinkedIn Learning",
        status: "completed",
        completedDate: "2026-04-12",
        score: 92,
      },
      {
        id: "t-002",
        course: "AODA Accessibility Standards",
        provider: "Ontario Public Service",
        status: "completed",
        completedDate: "2026-03-05",
        score: 88,
      },
      {
        id: "t-003",
        course: "Leadership in Public Service",
        provider: "Schulich Executive Ed.",
        status: "in-progress",
        progress: 45,
        enrolledDate: "2026-05-20",
      },
      {
        id: "t-004",
        course: "Project Management Fundamentals",
        provider: "PMI Online",
        status: "in-progress",
        progress: 72,
        enrolledDate: "2026-04-01",
      },
      {
        id: "t-005",
        course: "Workplace Violence Prevention",
        provider: "Brampton Internal",
        status: "completed",
        completedDate: "2026-02-18",
        score: 95,
      },
      {
        id: "t-006",
        course: "Advanced Excel for Government",
        provider: "Microsoft Learn",
        status: "completed",
        completedDate: "2025-11-22",
        score: 90,
      },
      {
        id: "t-007",
        course: "Change Management Practitioner",
        provider: "Prosci",
        status: "not-started",
        enrolledDate: "2026-06-10",
      },
    ],
    certifications: [
      {
        id: "cert-001",
        name: "CHRP - Certified Human Resources Professional",
        issuer: "HRPA Ontario",
        issueDate: "2022-06-15",
        expiryDate: "2025-06-15",
        status: "expired",
      },
      {
        id: "cert-002",
        name: "AODA Customer Service Standard",
        issuer: "Ontario Public Service",
        issueDate: "2026-03-05",
        expiryDate: "2028-03-05",
        status: "active",
      },
      {
        id: "cert-003",
        name: "WHMIS 2015",
        issuer: "CCOHS",
        issueDate: "2025-09-10",
        expiryDate: "2026-09-10",
        status: "active",
      },
      {
        id: "cert-004",
        name: "Privacy & MFIPPA Compliance",
        issuer: "IPC Ontario",
        issueDate: "2024-11-20",
        expiryDate: "2026-11-20",
        status: "active",
      },
      {
        id: "cert-005",
        name: "Compensation Management Certificate",
        issuer: "WorldatWork",
        issueDate: "2023-08-12",
        expiryDate: "2026-08-12",
        status: "expiring-soon",
      },
    ],
  },
};

// Fallback employee for any ID not in the lookup
const defaultEmployee: EmployeeProfile = {
  id: "emp-001",
  firstName: "Rajesh",
  lastName: "Kumar",
  initials: "RK",
  title: "Transit Supervisor",
  department: "Transit",
  division: "Brampton Transit",
  email: "rajesh.kumar@brampton.ca",
  phone: "(905) 874-2000 x3201",
  location: "Transit Operations Centre",
  hireDate: "2018-06-01",
  status: "Active",
  employmentType: "Full-Time Permanent",
  manager: "Steven Clarke",
  managerTitle: "Manager, Transit Operations",
  bio: "Rajesh oversees daily transit operations for multiple routes in the Brampton Transit network, ensuring safety and service reliability for thousands of daily riders.",
  education: "B.Eng, Civil Engineering - University of Waterloo",
  readiness: 58,
  avatarColor: "bg-blue-500/10 text-blue-600",
  skills: [
    { name: "Operations Management", current: 5.0, required: 6.0, level: 83 },
    { name: "Safety Compliance", current: 5.5, required: 6.5, level: 85 },
    { name: "Team Leadership", current: 4.5, required: 6.0, level: 75 },
    { name: "Route Planning", current: 4.8, required: 5.5, level: 87 },
    { name: "Customer Service", current: 5.0, required: 6.0, level: 83 },
    { name: "Data Analytics", current: 2.5, required: 5.0, level: 50 },
    { name: "Communication", current: 4.2, required: 5.5, level: 76 },
    { name: "Conflict Resolution", current: 3.8, required: 5.0, level: 76 },
  ],
  radarSkills: [
    { skill: "Ops Mgmt", current: 5.0, required: 6.0 },
    { skill: "Safety", current: 5.5, required: 6.5 },
    { skill: "Leadership", current: 4.5, required: 6.0 },
    { skill: "Route Planning", current: 4.8, required: 5.5 },
    { skill: "Customer Svc", current: 5.0, required: 6.0 },
    { skill: "Data Analytics", current: 2.5, required: 5.0 },
    { skill: "Communication", current: 4.2, required: 5.5 },
    { skill: "Conflict Res.", current: 3.8, required: 5.0 },
  ],
  training: [
    {
      id: "t-001",
      course: "Transit Safety Operations",
      provider: "Brampton Internal",
      status: "completed",
      completedDate: "2026-02-15",
      score: 94,
    },
    {
      id: "t-002",
      course: "AODA Accessibility Standards",
      provider: "Ontario Public Service",
      status: "completed",
      completedDate: "2026-01-20",
      score: 86,
    },
    {
      id: "t-003",
      course: "Leadership in Public Service",
      provider: "Schulich Executive Ed.",
      status: "in-progress",
      progress: 30,
      enrolledDate: "2026-05-10",
    },
  ],
  certifications: [
    {
      id: "cert-001",
      name: "AODA Customer Service Standard",
      issuer: "Ontario Public Service",
      issueDate: "2026-01-20",
      expiryDate: "2028-01-20",
      status: "active",
    },
    {
      id: "cert-002",
      name: "WHMIS 2015",
      issuer: "CCOHS",
      issueDate: "2025-08-15",
      expiryDate: "2026-08-15",
      status: "active",
    },
  ],
};

interface EmployeeSkill {
  name: string;
  current: number;
  required: number;
  level: number;
}

interface EmployeeTraining {
  id: string;
  course: string;
  provider: string;
  status: string;
  completedDate?: string;
  enrolledDate?: string;
  score?: number;
  progress?: number;
}

interface EmployeeCertification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  status: string;
}

interface EmployeeProfile {
  id: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  department: string;
  division: string;
  email: string;
  phone: string;
  location: string;
  hireDate: string;
  status: string;
  employmentType: string;
  manager: string;
  managerTitle: string;
  bio: string;
  education: string;
  readiness: number;
  avatarColor: string;
  skills: EmployeeSkill[];
  radarSkills: { skill: string; current: number; required: number }[];
  training: EmployeeTraining[];
  certifications: EmployeeCertification[];
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getStatusBadge(status: string) {
  switch (status) {
    case "Active":
      return (
        <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0">
          Active
        </Badge>
      );
    case "On Leave":
      return (
        <Badge className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0">
          On Leave
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function getTrainingStatusBadge(status: string) {
  switch (status) {
    case "completed":
      return (
        <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0 gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Completed
        </Badge>
      );
    case "in-progress":
      return (
        <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400 border-0 gap-1">
          <Clock className="h-3 w-3" />
          In Progress
        </Badge>
      );
    case "not-started":
      return (
        <Badge className="bg-gray-500/10 text-gray-700 dark:text-gray-400 border-0 gap-1">
          <Clock className="h-3 w-3" />
          Not Started
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function getCertStatusBadge(status: string) {
  switch (status) {
    case "active":
      return (
        <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0 gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Active
        </Badge>
      );
    case "expiring-soon":
      return (
        <Badge className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0 gap-1">
          <AlertTriangle className="h-3 w-3" />
          Expiring Soon
        </Badge>
      );
    case "expired":
      return (
        <Badge className="bg-red-500/10 text-red-700 dark:text-red-400 border-0 gap-1">
          <AlertTriangle className="h-3 w-3" />
          Expired
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function getSkillColor(level: number) {
  if (level >= 85) return "bg-emerald-500";
  if (level >= 70) return "bg-amber-500";
  return "bg-red-500";
}

export default function EmployeeProfilePage() {
  const params = useParams();
  const employeeId = params.employeeId as string;
  const employee = employeesData[employeeId] || defaultEmployee;

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link href="/employees">
        <Button variant="ghost" size="sm" className="gap-1 -ml-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Directory
        </Button>
      </Link>

      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback
                className={`${employee.avatarColor} text-2xl font-bold`}
              >
                {employee.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold">
                  {employee.firstName} {employee.lastName}
                </h1>
                {getStatusBadge(employee.status)}
              </div>
              <p className="text-lg text-muted-foreground mb-3">
                {employee.title}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  {employee.department} - {employee.division}
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4" />
                  {employee.email}
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="h-4 w-4" />
                  {employee.phone}
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  Hired {formatDate(employee.hireDate)}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 shrink-0">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  employee.readiness >= 75
                    ? "bg-emerald-500/10"
                    : employee.readiness >= 65
                      ? "bg-amber-500/10"
                      : "bg-red-500/10"
                }`}
              >
                <span
                  className={`text-xl font-bold ${
                    employee.readiness >= 75
                      ? "text-emerald-700 dark:text-emerald-400"
                      : employee.readiness >= 65
                        ? "text-amber-700 dark:text-amber-400"
                        : "text-red-700 dark:text-red-400"
                  }`}
                >
                  {employee.readiness}%
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-medium">
                Readiness
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">
            <User className="h-4 w-4 mr-1.5" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="skills">
            <TrendingUp className="h-4 w-4 mr-1.5" />
            Skills
          </TabsTrigger>
          <TabsTrigger value="training">
            <BookOpen className="h-4 w-4 mr-1.5" />
            Training
          </TabsTrigger>
          <TabsTrigger value="certifications">
            <Shield className="h-4 w-4 mr-1.5" />
            Certifications
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid gap-4 lg:grid-cols-2 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Full Name
                    </p>
                    <p className="text-sm font-medium">
                      {employee.firstName} {employee.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Email
                    </p>
                    <p className="text-sm font-medium">{employee.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Phone
                    </p>
                    <p className="text-sm font-medium">{employee.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Location
                    </p>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <p className="text-sm font-medium">{employee.location}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    Education
                  </p>
                  <div className="flex items-center gap-1">
                    <GraduationCap className="h-3 w-3 text-muted-foreground" />
                    <p className="text-sm font-medium">{employee.education}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Bio</p>
                  <p className="text-sm text-muted-foreground">
                    {employee.bio}
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Employment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Employee ID
                    </p>
                    <p className="text-sm font-medium uppercase">
                      {employee.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Status
                    </p>
                    {getStatusBadge(employee.status)}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Department
                    </p>
                    <p className="text-sm font-medium">{employee.department}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Division
                    </p>
                    <p className="text-sm font-medium">{employee.division}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Employment Type
                    </p>
                    <p className="text-sm font-medium">
                      {employee.employmentType}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Hire Date
                    </p>
                    <p className="text-sm font-medium">
                      {formatDate(employee.hireDate)}
                    </p>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <p className="text-xs text-muted-foreground mb-2">
                    Reports To
                  </p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {employee.manager
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">
                        {employee.manager}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {employee.managerTitle}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Skills Tab */}
        <TabsContent value="skills">
          <div className="grid gap-4 lg:grid-cols-2 mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Skill Competency Radar
                </CardTitle>
                <CardDescription>
                  Current proficiency vs required levels for role
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="70%"
                    data={employee.radarSkills}
                  >
                    <PolarGrid opacity={0.3} />
                    <PolarAngleAxis dataKey="skill" fontSize={11} />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 7]}
                      fontSize={10}
                      tick={false}
                    />
                    <Radar
                      name="Current"
                      dataKey="current"
                      stroke="oklch(0.398 0.164 265)"
                      fill="oklch(0.398 0.164 265)"
                      fillOpacity={0.25}
                      strokeWidth={2}
                    />
                    <Radar
                      name="Required"
                      dataKey="required"
                      stroke="oklch(0.55 0.22 25)"
                      fill="oklch(0.55 0.22 25)"
                      fillOpacity={0.1}
                      strokeWidth={2}
                      strokeDasharray="5 5"
                    />
                    <Legend />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "8px",
                        border: "1px solid oklch(0.91 0.005 265)",
                        boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">All Skills</CardTitle>
                <CardDescription>
                  Proficiency levels across all assessed competencies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {employee.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground text-xs">
                        {skill.current}/{skill.required} ({skill.level}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full transition-all ${getSkillColor(skill.level)}`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Training Tab */}
        <TabsContent value="training">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-base">Training History</CardTitle>
              <CardDescription>
                Enrolled and completed courses for {employee.firstName}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Score / Progress</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employee.training.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{t.course}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {t.provider}
                      </TableCell>
                      <TableCell>{getTrainingStatusBadge(t.status)}</TableCell>
                      <TableCell className="text-sm">
                        {t.completedDate
                          ? formatDate(t.completedDate)
                          : t.enrolledDate
                            ? `Enrolled ${formatDate(t.enrolledDate)}`
                            : "-"}
                      </TableCell>
                      <TableCell>
                        {t.status === "completed" && t.score ? (
                          <span className="text-sm font-medium">
                            {t.score}%
                          </span>
                        ) : t.status === "in-progress" && t.progress ? (
                          <div className="w-24">
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span className="text-muted-foreground">
                                {t.progress}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-muted">
                              <div
                                className="h-full rounded-full bg-blue-500 transition-all"
                                style={{ width: `${t.progress}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            -
                          </span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Certifications Tab */}
        <TabsContent value="certifications">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-base">Certifications</CardTitle>
              <CardDescription>
                Professional certifications and compliance credentials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Certification</TableHead>
                    <TableHead>Issuer</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employee.certifications.map((cert) => (
                    <TableRow key={cert.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{cert.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {cert.issuer}
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(cert.issueDate)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(cert.expiryDate)}
                      </TableCell>
                      <TableCell>{getCertStatusBadge(cert.status)}</TableCell>
                      <TableCell className="text-right">
                        {cert.status === "expired" ||
                        cert.status === "expiring-soon" ? (
                          <Button variant="outline" size="sm">
                            Renew
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
