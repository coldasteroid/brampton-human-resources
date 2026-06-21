"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { KPICard } from "@/components/dashboard/kpi-card";
import {
  GraduationCap,
  DollarSign,
  Target,
  Clock,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from "recharts";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const completionByCategory = [
  { category: "Compliance", completion: 94, enrolled: 210, completed: 197 },
  { category: "Leadership", completion: 82, enrolled: 65, completed: 53 },
  { category: "Technical", completion: 78, enrolled: 85, completed: 66 },
  { category: "Safety", completion: 91, enrolled: 150, completed: 137 },
  { category: "Soft Skills", completion: 75, enrolled: 48, completed: 36 },
  { category: "IT & Digital", completion: 70, enrolled: 72, completed: 50 },
  { category: "Project Mgmt", completion: 85, enrolled: 42, completed: 36 },
  { category: "DEI", completion: 88, enrolled: 95, completed: 84 },
];

const monthlyTrainingHours = [
  { month: "Jul", hours: 320, sessions: 18 },
  { month: "Aug", hours: 280, sessions: 15 },
  { month: "Sep", hours: 450, sessions: 24 },
  { month: "Oct", hours: 410, sessions: 22 },
  { month: "Nov", hours: 380, sessions: 20 },
  { month: "Dec", hours: 220, sessions: 12 },
  { month: "Jan", hours: 480, sessions: 26 },
  { month: "Feb", hours: 520, sessions: 28 },
  { month: "Mar", hours: 560, sessions: 30 },
  { month: "Apr", hours: 490, sessions: 25 },
  { month: "May", hours: 580, sessions: 32 },
  { month: "Jun", hours: 610, sessions: 34 },
];

const topDepartments = [
  {
    department: "CAO Office",
    completion: 97,
    avgScore: 4.6,
    hoursPerEmployee: 24,
    compliance: 100,
  },
  {
    department: "Corporate Support",
    completion: 95,
    avgScore: 4.4,
    hoursPerEmployee: 22,
    compliance: 98,
  },
  {
    department: "Legislative Services",
    completion: 93,
    avgScore: 4.3,
    hoursPerEmployee: 20,
    compliance: 96,
  },
  {
    department: "Transit",
    completion: 92,
    avgScore: 4.2,
    hoursPerEmployee: 18,
    compliance: 94,
  },
  {
    department: "Community Services",
    completion: 88,
    avgScore: 4.1,
    hoursPerEmployee: 16,
    compliance: 90,
  },
  {
    department: "Public Works",
    completion: 85,
    avgScore: 3.9,
    hoursPerEmployee: 15,
    compliance: 88,
  },
  {
    department: "Planning & Development",
    completion: 80,
    avgScore: 3.8,
    hoursPerEmployee: 14,
    compliance: 85,
  },
];

const costVsCompletions = [
  { category: "Compliance", cost: 45000, completions: 197, size: 210 },
  { category: "Safety", cost: 38000, completions: 137, size: 150 },
  { category: "DEI", cost: 22000, completions: 84, size: 95 },
  { category: "Technical", cost: 52000, completions: 66, size: 85 },
  { category: "Leadership", cost: 65000, completions: 53, size: 65 },
  { category: "IT & Digital", cost: 28000, completions: 50, size: 72 },
  { category: "Soft Skills", cost: 18000, completions: 36, size: 48 },
  { category: "Project Mgmt", cost: 16000, completions: 36, size: 42 },
];

const SCATTER_COLORS = [
  "oklch(0.398 0.164 265)",
  "oklch(0.55 0.22 25)",
  "oklch(0.6 0.15 145)",
  "oklch(0.65 0.18 45)",
  "oklch(0.55 0.2 300)",
  "oklch(0.5 0.15 200)",
  "oklch(0.7 0.12 80)",
  "oklch(0.45 0.18 340)",
];

const satisfactionScores = [
  { category: "Compliance", score: 4.1 },
  { category: "Leadership", score: 4.5 },
  { category: "Technical", score: 4.3 },
  { category: "Safety", score: 3.9 },
  { category: "Soft Skills", score: 4.6 },
  { category: "IT & Digital", score: 4.0 },
  { category: "Project Mgmt", score: 4.4 },
  { category: "DEI", score: 4.2 },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function TrainingAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Training Analytics
        </h1>
        <p className="text-sm text-muted-foreground">
          Training effectiveness, ROI, and completion insights
        </p>
      </div>

      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Training Hours"
          value="5,300"
          icon={Clock}
          variant="primary"
          trend={{ value: 18.5, label: "vs last year" }}
        />
        <KPICard
          title="Completion Rate"
          value="89%"
          icon={GraduationCap}
          variant="success"
          trend={{ value: 4.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Training Investment"
          value="$284K"
          icon={DollarSign}
          variant="accent"
          description="FY 2025-2026"
        />
        <KPICard
          title="Avg Satisfaction"
          value="4.2/5"
          icon={Star}
          variant="warning"
          trend={{ value: 0.3, label: "vs last quarter" }}
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Completion by category */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Completion Rate by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={completionByCategory} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis type="number" domain={[0, 100]} fontSize={12} unit="%" />
                <YAxis
                  dataKey="category"
                  type="category"
                  width={85}
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [`${String(value)}%`, "Completion Rate"]}
                />
                <Bar
                  dataKey="completion"
                  fill="oklch(0.398 0.164 265)"
                  radius={[0, 4, 4, 0]}
                  name="Completion %"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly training hours trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Monthly Training Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={monthlyTrainingHours}>
                <defs>
                  <linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="oklch(0.55 0.22 25)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="oklch(0.55 0.22 25)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="oklch(0.55 0.22 25)"
                  fillOpacity={1}
                  fill="url(#hoursGrad)"
                  name="Training Hours"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Training cost vs completions scatter */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Training Cost vs Completions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart margin={{ bottom: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis
                  dataKey="cost"
                  name="Cost"
                  fontSize={11}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
                  label={{
                    value: "Investment ($)",
                    position: "bottom",
                    offset: 0,
                    fontSize: 11,
                  }}
                />
                <YAxis
                  dataKey="completions"
                  name="Completions"
                  fontSize={11}
                  label={{
                    value: "Completions",
                    angle: -90,
                    position: "insideLeft",
                    fontSize: 11,
                  }}
                />
                <ZAxis dataKey="size" range={[60, 400]} name="Enrolled" />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                  formatter={(value, name) => {
                    if (name === "Cost") return [`$${Number(value).toLocaleString()}`, name];
                    return [String(value), String(name)];
                  }}
                  labelFormatter={(_: unknown, payload: readonly { payload?: { category?: string } }[]) => {
                    if (payload && payload[0]?.payload) {
                      return payload[0].payload.category ?? "";
                    }
                    return "";
                  }}
                />
                <Scatter data={costVsCompletions} name="Categories">
                  {costVsCompletions.map((_, index) => (
                    <Cell
                      key={index}
                      fill={SCATTER_COLORS[index % SCATTER_COLORS.length]}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Satisfaction scores by category */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Average Satisfaction by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={satisfactionScores}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="category" fontSize={10} angle={-30} textAnchor="end" height={60} />
                <YAxis domain={[0, 5]} fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [`${String(value)}/5.0`, "Satisfaction"]}
                />
                <Bar
                  dataKey="score"
                  fill="oklch(0.6 0.15 145)"
                  radius={[4, 4, 0, 0]}
                  name="Satisfaction Score"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top performing departments table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Department Training Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Department</TableHead>
                <TableHead className="text-right">Completion Rate</TableHead>
                <TableHead className="text-right">Avg Score</TableHead>
                <TableHead className="text-right">Hours / Employee</TableHead>
                <TableHead className="text-right">Compliance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topDepartments.map((dept, index) => (
                <TableRow key={dept.department}>
                  <TableCell>
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        index === 0
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                          : index === 1
                          ? "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                          : index === 2
                          ? "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{dept.department}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-2 rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${dept.completion}%` }}
                        />
                      </div>
                      <span className="text-sm">{dept.completion}%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                      {dept.avgScore}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {dept.hoursPerEmployee}h
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={
                        dept.compliance >= 95
                          ? "default"
                          : dept.compliance >= 90
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {dept.compliance}%
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
