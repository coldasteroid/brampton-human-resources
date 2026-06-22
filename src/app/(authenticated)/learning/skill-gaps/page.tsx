"use client";

import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { KPICard } from "@/components/dashboard/kpi-card";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Target,
  AlertTriangle,
  TrendingUp,
  Users,
  ArrowRight,
  BarChart3,
  Sparkles,
} from "lucide-react";

const departments = [
  "All Departments",
  "Transit",
  "Community Services",
  "Corporate Support",
  "Public Works & Engineering",
  "Planning & Development",
  "CAO's Office",
  "Legislative Services",
];

const skillCategories = [
  "Data Analytics",
  "Digital Literacy",
  "Leadership",
  "Communication",
  "Project Mgmt",
  "Change Mgmt",
  "Technical Skills",
  "Customer Service",
];

const departmentSkillData: Record<string, { skill: string; current: number; target: number }[]> = {
  "All Departments": [
    { skill: "Data Analytics", current: 3.8, target: 6.2 },
    { skill: "Digital Literacy", current: 4.2, target: 6.0 },
    { skill: "Leadership", current: 4.5, target: 5.8 },
    { skill: "Communication", current: 5.0, target: 6.5 },
    { skill: "Project Mgmt", current: 4.0, target: 5.5 },
    { skill: "Change Mgmt", current: 3.5, target: 5.2 },
    { skill: "Technical Skills", current: 4.8, target: 6.0 },
    { skill: "Customer Service", current: 5.2, target: 6.3 },
  ],
  Transit: [
    { skill: "Data Analytics", current: 2.8, target: 4.5 },
    { skill: "Digital Literacy", current: 3.2, target: 5.0 },
    { skill: "Leadership", current: 4.0, target: 5.5 },
    { skill: "Communication", current: 5.5, target: 6.5 },
    { skill: "Project Mgmt", current: 3.2, target: 4.5 },
    { skill: "Change Mgmt", current: 2.8, target: 4.0 },
    { skill: "Technical Skills", current: 5.8, target: 6.5 },
    { skill: "Customer Service", current: 5.8, target: 7.0 },
  ],
  "Community Services": [
    { skill: "Data Analytics", current: 3.5, target: 5.5 },
    { skill: "Digital Literacy", current: 4.5, target: 6.0 },
    { skill: "Leadership", current: 4.2, target: 6.0 },
    { skill: "Communication", current: 5.8, target: 7.0 },
    { skill: "Project Mgmt", current: 4.5, target: 5.5 },
    { skill: "Change Mgmt", current: 3.8, target: 5.5 },
    { skill: "Technical Skills", current: 3.5, target: 4.5 },
    { skill: "Customer Service", current: 6.0, target: 7.0 },
  ],
  "Corporate Support": [
    { skill: "Data Analytics", current: 4.5, target: 6.5 },
    { skill: "Digital Literacy", current: 5.5, target: 6.5 },
    { skill: "Leadership", current: 4.8, target: 6.0 },
    { skill: "Communication", current: 5.2, target: 6.0 },
    { skill: "Project Mgmt", current: 5.0, target: 6.5 },
    { skill: "Change Mgmt", current: 4.2, target: 6.0 },
    { skill: "Technical Skills", current: 5.5, target: 6.5 },
    { skill: "Customer Service", current: 4.5, target: 5.5 },
  ],
  "Public Works & Engineering": [
    { skill: "Data Analytics", current: 3.2, target: 5.5 },
    { skill: "Digital Literacy", current: 3.8, target: 5.5 },
    { skill: "Leadership", current: 4.2, target: 5.5 },
    { skill: "Communication", current: 4.0, target: 5.5 },
    { skill: "Project Mgmt", current: 5.2, target: 6.5 },
    { skill: "Change Mgmt", current: 3.0, target: 5.0 },
    { skill: "Technical Skills", current: 6.2, target: 7.0 },
    { skill: "Customer Service", current: 4.0, target: 5.0 },
  ],
  "Planning & Development": [
    { skill: "Data Analytics", current: 5.0, target: 7.0 },
    { skill: "Digital Literacy", current: 5.2, target: 6.5 },
    { skill: "Leadership", current: 4.0, target: 5.5 },
    { skill: "Communication", current: 5.5, target: 6.5 },
    { skill: "Project Mgmt", current: 5.0, target: 6.5 },
    { skill: "Change Mgmt", current: 3.8, target: 5.5 },
    { skill: "Technical Skills", current: 5.8, target: 7.0 },
    { skill: "Customer Service", current: 4.8, target: 5.5 },
  ],
  "CAO's Office": [
    { skill: "Data Analytics", current: 4.8, target: 6.0 },
    { skill: "Digital Literacy", current: 5.5, target: 6.0 },
    { skill: "Leadership", current: 5.8, target: 7.0 },
    { skill: "Communication", current: 6.2, target: 7.0 },
    { skill: "Project Mgmt", current: 5.0, target: 6.0 },
    { skill: "Change Mgmt", current: 5.0, target: 6.5 },
    { skill: "Technical Skills", current: 4.5, target: 5.0 },
    { skill: "Customer Service", current: 5.5, target: 6.0 },
  ],
  "Legislative Services": [
    { skill: "Data Analytics", current: 3.5, target: 5.0 },
    { skill: "Digital Literacy", current: 4.8, target: 6.0 },
    { skill: "Leadership", current: 4.5, target: 5.5 },
    { skill: "Communication", current: 6.0, target: 7.0 },
    { skill: "Project Mgmt", current: 4.0, target: 5.0 },
    { skill: "Change Mgmt", current: 3.5, target: 5.0 },
    { skill: "Technical Skills", current: 4.0, target: 5.0 },
    { skill: "Customer Service", current: 5.0, target: 6.0 },
  ],
};

const employees = [
  {
    id: "emp-001",
    name: "Rajesh Kumar",
    initials: "RK",
    department: "Transit",
    role: "Transit Supervisor",
    readiness: 58,
    topGap: "Data Analytics",
    gapScore: 2.8,
  },
  {
    id: "emp-002",
    name: "Maria Santos",
    initials: "MS",
    department: "Community Services",
    role: "Program Coordinator",
    readiness: 62,
    topGap: "Change Management",
    gapScore: 2.5,
  },
  {
    id: "emp-003",
    name: "Priya Sharma",
    initials: "PS",
    department: "Corporate Support",
    role: "HR Analyst",
    readiness: 71,
    topGap: "Leadership",
    gapScore: 2.2,
  },
  {
    id: "emp-004",
    name: "James O'Brien",
    initials: "JO",
    department: "Public Works & Engineering",
    role: "Civil Engineer",
    readiness: 55,
    topGap: "Change Management",
    gapScore: 3.0,
  },
  {
    id: "emp-005",
    name: "Amara Okafor",
    initials: "AO",
    department: "Planning & Development",
    role: "Urban Planner",
    readiness: 68,
    topGap: "Project Management",
    gapScore: 2.1,
  },
  {
    id: "emp-006",
    name: "Wei Chen",
    initials: "WC",
    department: "Corporate Support",
    role: "IT Support Specialist",
    readiness: 64,
    topGap: "Communication",
    gapScore: 2.3,
  },
  {
    id: "emp-007",
    name: "Fatima Al-Rashid",
    initials: "FA",
    department: "CAO's Office",
    role: "Policy Advisor",
    readiness: 75,
    topGap: "Data Analytics",
    gapScore: 1.8,
  },
  {
    id: "emp-008",
    name: "Carlos Rodriguez",
    initials: "CR",
    department: "Community Services",
    role: "Recreation Coordinator",
    readiness: 60,
    topGap: "Digital Literacy",
    gapScore: 2.6,
  },
  {
    id: "emp-009",
    name: "Simone Baptiste",
    initials: "SB",
    department: "Transit",
    role: "Route Planner",
    readiness: 52,
    topGap: "Technical Skills",
    gapScore: 3.2,
  },
  {
    id: "emp-010",
    name: "David Kim",
    initials: "DK",
    department: "Legislative Services",
    role: "Committee Clerk",
    readiness: 66,
    topGap: "Digital Literacy",
    gapScore: 2.0,
  },
  {
    id: "emp-011",
    name: "Aisha Patel",
    initials: "AP",
    department: "Public Works & Engineering",
    role: "Environmental Technician",
    readiness: 57,
    topGap: "Data Analytics",
    gapScore: 2.9,
  },
  {
    id: "emp-012",
    name: "Michael Thompson",
    initials: "MT",
    department: "Planning & Development",
    role: "Development Review Analyst",
    readiness: 70,
    topGap: "Change Management",
    gapScore: 1.9,
  },
];

function getReadinessColor(score: number) {
  if (score >= 75) return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400";
  if (score >= 65) return "bg-amber-500/10 text-amber-700 dark:text-amber-400";
  return "bg-red-500/10 text-red-700 dark:text-red-400";
}

function getGapSeverity(gap: number) {
  if (gap >= 2.5) return { label: "Critical", color: "destructive" as const };
  if (gap >= 2.0) return { label: "Moderate", color: "secondary" as const };
  return { label: "Low", color: "outline" as const };
}

export default function SkillGapAnalysisPage() {
  const [department, setDepartment] = useState("All Departments");

  const radarData = departmentSkillData[department] || departmentSkillData["All Departments"];

  const filteredEmployees = useMemo(() => {
    const list =
      department === "All Departments"
        ? employees
        : employees.filter((e) => e.department === department);
    return [...list].sort((a, b) => a.readiness - b.readiness);
  }, [department]);

  const avgReadiness =
    filteredEmployees.length > 0
      ? Math.round(
          filteredEmployees.reduce((sum, e) => sum + e.readiness, 0) /
            filteredEmployees.length
        )
      : 0;

  const criticalGaps = filteredEmployees.filter((e) => e.gapScore >= 2.5).length;

  const avgGap =
    radarData.length > 0
      ? (
          radarData.reduce((sum, d) => sum + (d.target - d.current), 0) /
          radarData.length
        ).toFixed(1)
      : "0";

  const gapBarData = radarData
    .map((d) => ({
      skill: d.skill,
      gap: Number((d.target - d.current).toFixed(1)),
    }))
    .sort((a, b) => b.gap - a.gap);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Skill Gap Analysis
          </h1>
          <p className="text-sm text-muted-foreground">
            Identify skill deficiencies and target development opportunities
            across the workforce
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() =>
            toast.success("AI analysis complete", {
              description:
                "42 employees match the Project Management path; 18 flagged for Digital Literacy upskilling.",
            })
          }
        >
          <Sparkles className="h-4 w-4" />
          AI Recommendations
        </Button>
      </div>

      {/* Department Selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">Department:</span>
        <Select value={department} onValueChange={(val) => setDepartment(val ?? "")}>
          <SelectTrigger className="w-[260px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Summary KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Avg Readiness Score"
          value={`${avgReadiness}%`}
          icon={Target}
          variant={avgReadiness >= 65 ? "success" : "warning"}
          description={department === "All Departments" ? "Across all departments" : department}
        />
        <KPICard
          title="Avg Skill Gap"
          value={`${avgGap} pts`}
          icon={BarChart3}
          variant="accent"
          description="Average gap across categories"
        />
        <KPICard
          title="Critical Gaps"
          value={criticalGaps}
          icon={AlertTriangle}
          variant="warning"
          description="Employees with gap > 2.5"
        />
        <KPICard
          title="Employees Analyzed"
          value={filteredEmployees.length}
          icon={Users}
          variant="primary"
          description={department === "All Departments" ? "All departments" : department}
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Radar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Skill Profile: Current vs Target
            </CardTitle>
            <CardDescription>
              {department === "All Departments"
                ? "Organization-wide average"
                : `${department} department average`}{" "}
              skill levels compared to target competency
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={380}>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid opacity={0.3} />
                <PolarAngleAxis dataKey="skill" fontSize={11} />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 7]}
                  fontSize={10}
                  tick={false}
                />
                <Radar
                  name="Current Level"
                  dataKey="current"
                  stroke="oklch(0.398 0.164 265)"
                  fill="oklch(0.398 0.164 265)"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
                <Radar
                  name="Target Level"
                  dataKey="target"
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

        {/* Gap Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Skill Gap Magnitude
            </CardTitle>
            <CardDescription>
              Difference between target and current skill levels (higher = larger gap)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={gapBarData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis type="number" domain={[0, 3]} fontSize={12} />
                <YAxis
                  dataKey="skill"
                  type="category"
                  width={100}
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                  }}
                  formatter={(value) => [`${value} pts`, "Gap"]}
                />
                <Bar
                  dataKey="gap"
                  fill="oklch(0.55 0.22 25)"
                  radius={[0, 4, 4, 0]}
                  name="Gap"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Employee Gap Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">
                Employee Skill Gap Details
              </CardTitle>
              <CardDescription>
                Sorted by readiness score (lowest first) to prioritize
                development
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-xs">
              {filteredEmployees.length} employees
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Current Role</TableHead>
                <TableHead>Readiness</TableHead>
                <TableHead>Top Gap</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((emp) => {
                const severity = getGapSeverity(emp.gapScore);
                return (
                  <TableRow key={emp.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {emp.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{emp.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {emp.department}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {emp.role}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${getReadinessColor(emp.readiness)}`}
                      >
                        {emp.readiness}%
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm">{emp.topGap}</span>
                        <span className="text-xs text-muted-foreground">
                          ({emp.gapScore} pts)
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={severity.color}>{severity.label}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1"
                        onClick={() =>
                          toast.info(`Development plan drafted for ${emp.name}`, {
                            description: `Targeting ${emp.topGap} (gap ${emp.gapScore} pts). Recommended courses added to their learning path.`,
                          })
                        }
                      >
                        Plan <ArrowRight className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
