"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const COLORS = [
  "oklch(0.398 0.164 265)",
  "oklch(0.55 0.22 25)",
  "oklch(0.6 0.15 145)",
  "oklch(0.65 0.18 45)",
  "oklch(0.55 0.2 300)",
  "oklch(0.5 0.15 200)",
  "oklch(0.7 0.12 80)",
];

interface DepartmentData {
  name: string;
  employees: number;
  compliance: number;
}

export function DepartmentChart({ data }: { data: DepartmentData[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Workforce by Department</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
            <XAxis type="number" fontSize={12} />
            <YAxis
              dataKey="name"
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
              }}
            />
            <Bar
              dataKey="employees"
              fill="oklch(0.398 0.164 265)"
              radius={[0, 4, 4, 0]}
              name="Employees"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

interface TrainingTrendData {
  month: string;
  completions: number;
  enrollments: number;
}

export function TrainingTrendChart({ data }: { data: TrainingTrendData[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          Training Activity (Last 12 Months)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorCompletions" x1="0" y1="0" x2="0" y2="1">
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
              <linearGradient id="colorEnrollments" x1="0" y1="0" x2="0" y2="1">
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
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="completions"
              stroke="oklch(0.398 0.164 265)"
              fillOpacity={1}
              fill="url(#colorCompletions)"
              name="Completions"
            />
            <Area
              type="monotone"
              dataKey="enrollments"
              stroke="oklch(0.55 0.22 25)"
              fillOpacity={1}
              fill="url(#colorEnrollments)"
              name="Enrollments"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

interface ComplianceData {
  name: string;
  value: number;
}

export function ComplianceRingChart({ data }: { data: ComplianceData[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Training Compliance</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid oklch(0.91 0.005 265)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

interface SkillRadarData {
  skill: string;
  current: number;
  required: number;
}

export function SkillRadarChart({ data }: { data: SkillRadarData[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          Department Skill Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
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
              fillOpacity={0.2}
            />
            <Radar
              name="Required"
              dataKey="required"
              stroke="oklch(0.55 0.22 25)"
              fill="oklch(0.55 0.22 25)"
              fillOpacity={0.1}
            />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

interface SkillGapItem {
  skill: string;
  gap: number;
  affected: number;
}

export function TopSkillGapsCard({ data }: { data: SkillGapItem[] }) {
  const maxGap = Math.max(...data.map((d) => d.gap));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Top Skill Gaps</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.map((item) => (
          <div key={item.skill} className="space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.skill}</span>
              <span className="text-muted-foreground">
                {item.affected} employees
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${(item.gap / maxGap) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
