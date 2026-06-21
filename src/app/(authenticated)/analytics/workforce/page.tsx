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
  Users,
  Building2,
  Clock,
  TrendingUp,
  TrendingDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from "recharts";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const departmentBreakdown = [
  { name: "Transit", value: 40, color: "oklch(0.398 0.164 265)" },
  { name: "Community Services", value: 40, color: "oklch(0.55 0.22 25)" },
  { name: "Corporate Support", value: 35, color: "oklch(0.6 0.15 145)" },
  { name: "Public Works", value: 35, color: "oklch(0.65 0.18 45)" },
  { name: "Planning & Development", value: 25, color: "oklch(0.55 0.2 300)" },
  { name: "CAO Office", value: 20, color: "oklch(0.5 0.15 200)" },
  { name: "Legislative Services", value: 15, color: "oklch(0.7 0.12 80)" },
];

const employmentType = [
  { type: "Full-Time", count: 164, percentage: 78 },
  { type: "Part-Time", count: 25, percentage: 12 },
  { type: "Contract", count: 15, percentage: 7 },
  { type: "Seasonal", count: 6, percentage: 3 },
];

const tenureDistribution = [
  { range: "<1 yr", count: 22 },
  { range: "1-2 yr", count: 35 },
  { range: "3-5 yr", count: 48 },
  { range: "6-10 yr", count: 42 },
  { range: "11-15 yr", count: 30 },
  { range: "16-20 yr", count: 18 },
  { range: "20+ yr", count: 15 },
];

const headcountTrend = [
  { month: "Jul", headcount: 195, hires: 5, separations: 2 },
  { month: "Aug", headcount: 197, hires: 4, separations: 2 },
  { month: "Sep", headcount: 199, hires: 6, separations: 4 },
  { month: "Oct", headcount: 200, hires: 3, separations: 2 },
  { month: "Nov", headcount: 201, hires: 4, separations: 3 },
  { month: "Dec", headcount: 199, hires: 1, separations: 3 },
  { month: "Jan", headcount: 202, hires: 7, separations: 4 },
  { month: "Feb", headcount: 204, hires: 5, separations: 3 },
  { month: "Mar", headcount: 206, hires: 6, separations: 4 },
  { month: "Apr", headcount: 208, hires: 4, separations: 2 },
  { month: "May", headcount: 209, hires: 3, separations: 2 },
  { month: "Jun", headcount: 210, hires: 5, separations: 4 },
];

const departmentTable = [
  { name: "Transit", headcount: 40, growth: 5.3, turnover: 6.2, avgTenure: 5.1, openPositions: 3 },
  { name: "Community Services", headcount: 40, growth: 8.1, turnover: 9.1, avgTenure: 3.8, openPositions: 4 },
  { name: "Corporate Support", headcount: 35, growth: 2.9, turnover: 5.7, avgTenure: 6.2, openPositions: 1 },
  { name: "Public Works", headcount: 35, growth: 4.5, turnover: 7.3, avgTenure: 4.5, openPositions: 2 },
  { name: "Planning & Development", headcount: 25, growth: -2.0, turnover: 12.0, avgTenure: 3.2, openPositions: 3 },
  { name: "CAO Office", headcount: 20, growth: 0.0, turnover: 5.0, avgTenure: 7.8, openPositions: 0 },
  { name: "Legislative Services", headcount: 15, growth: 7.1, turnover: 6.7, avgTenure: 5.5, openPositions: 1 },
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function WorkforceAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Workforce Analytics
        </h1>
        <p className="text-sm text-muted-foreground">
          Headcount, department distribution, and workforce composition insights
        </p>
      </div>

      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Headcount"
          value="210"
          icon={Users}
          variant="primary"
          trend={{ value: 3.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Departments"
          value="7"
          icon={Building2}
          variant="accent"
        />
        <KPICard
          title="Avg Tenure"
          value="4.6 yrs"
          icon={Clock}
          variant="success"
          trend={{ value: 0.3, label: "vs last year" }}
        />
        <KPICard
          title="Open Positions"
          value="14"
          icon={TrendingUp}
          variant="warning"
          description="Across all departments"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Department donut */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Department Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                  label={(props) =>
                    `${props.name ?? ""} ${(((props.percent as number | undefined) ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={{ stroke: "oklch(0.5 0 0)", strokeWidth: 1 }}
                >
                  {departmentBreakdown.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [`${String(value)} employees`, "Headcount"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Employment type bar chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Employment Type Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={employmentType} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis type="number" fontSize={12} />
                <YAxis
                  dataKey="type"
                  type="category"
                  width={80}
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
                  formatter={(value, _name, entry) => [
                    `${String(value)} employees (${(entry as { payload: { percentage: number } }).payload.percentage}%)`,
                    "Count",
                  ]}
                />
                <Bar
                  dataKey="count"
                  fill="oklch(0.398 0.164 265)"
                  radius={[0, 4, 4, 0]}
                  name="Employees"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Tenure histogram */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Tenure Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={tenureDistribution}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="range" fontSize={11} />
                <YAxis fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid oklch(0.91 0.005 265)",
                    boxShadow: "0 4px 12px oklch(0 0 0 / 0.1)",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [`${String(value)} employees`, "Count"]}
                />
                <Bar
                  dataKey="count"
                  fill="oklch(0.55 0.22 25)"
                  radius={[4, 4, 0, 0]}
                  name="Employees"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Headcount trend area chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Headcount Trend (Last 12 Months)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={headcountTrend}>
                <defs>
                  <linearGradient id="headcountGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="oklch(0.398 0.164 265)"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="oklch(0.398 0.164 265)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis domain={[190, 215]} fontSize={12} />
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
                  dataKey="headcount"
                  stroke="oklch(0.398 0.164 265)"
                  fillOpacity={1}
                  fill="url(#headcountGrad)"
                  name="Headcount"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Department table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Department Headcount Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department</TableHead>
                <TableHead className="text-right">Headcount</TableHead>
                <TableHead className="text-right">Growth</TableHead>
                <TableHead className="text-right">Turnover</TableHead>
                <TableHead className="text-right">Avg Tenure</TableHead>
                <TableHead className="text-right">Open Positions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departmentTable.map((dept) => (
                <TableRow key={dept.name}>
                  <TableCell className="font-medium">{dept.name}</TableCell>
                  <TableCell className="text-right">{dept.headcount}</TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        dept.growth >= 0
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {dept.growth >= 0 ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : (
                        <ArrowDown className="h-3 w-3" />
                      )}
                      {Math.abs(dept.growth)}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <span
                      className={
                        dept.turnover > 10
                          ? "text-red-600 dark:text-red-400 font-medium"
                          : ""
                      }
                    >
                      {dept.turnover}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    {dept.avgTenure} yrs
                  </TableCell>
                  <TableCell className="text-right">
                    {dept.openPositions > 0 ? (
                      <Badge variant="secondary">{dept.openPositions}</Badge>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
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
