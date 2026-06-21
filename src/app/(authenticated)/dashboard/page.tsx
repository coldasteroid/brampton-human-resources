"use client";

import { KPICard } from "@/components/dashboard/kpi-card";
import {
  DepartmentChart,
  TrainingTrendChart,
  ComplianceRingChart,
  TopSkillGapsCard,
} from "@/components/dashboard/charts";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  Clock,
  BookOpen,
  Target,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const departmentData = [
  { name: "Transit", employees: 40, compliance: 92 },
  { name: "Community", employees: 40, compliance: 88 },
  { name: "Corp Support", employees: 35, compliance: 95 },
  { name: "Public Works", employees: 35, compliance: 85 },
  { name: "Planning", employees: 25, compliance: 90 },
  { name: "CAO", employees: 20, compliance: 97 },
  { name: "Legislative", employees: 15, compliance: 93 },
];

const trainingTrend = [
  { month: "Jul", completions: 45, enrollments: 62 },
  { month: "Aug", completions: 38, enrollments: 55 },
  { month: "Sep", completions: 72, enrollments: 85 },
  { month: "Oct", completions: 65, enrollments: 78 },
  { month: "Nov", completions: 58, enrollments: 70 },
  { month: "Dec", completions: 32, enrollments: 45 },
  { month: "Jan", completions: 68, enrollments: 90 },
  { month: "Feb", completions: 75, enrollments: 88 },
  { month: "Mar", completions: 82, enrollments: 95 },
  { month: "Apr", completions: 70, enrollments: 82 },
  { month: "May", completions: 88, enrollments: 102 },
  { month: "Jun", completions: 95, enrollments: 110 },
];

const complianceData = [
  { name: "Completed", value: 89 },
  { name: "In Progress", value: 7 },
  { name: "Overdue", value: 4 },
];

const topSkillGaps = [
  { skill: "Data Analytics", gap: 2.4, affected: 68 },
  { skill: "Digital Literacy", gap: 2.1, affected: 55 },
  { skill: "Project Management", gap: 1.8, affected: 42 },
  { skill: "Change Management", gap: 1.6, affected: 38 },
  { skill: "Public Speaking", gap: 1.5, affected: 35 },
];

const recentActivity = [
  {
    id: 1,
    user: "Anita Patel",
    initials: "AP",
    action: "completed",
    item: "AODA Accessibility Training",
    time: "2 hours ago",
    type: "course",
  },
  {
    id: 2,
    user: "David Kim",
    initials: "DK",
    action: "enrolled in",
    item: "Leadership Essentials",
    time: "3 hours ago",
    type: "course",
  },
  {
    id: 3,
    user: "Fatima Hassan",
    initials: "FH",
    action: "submitted",
    item: "Vacation Leave Request",
    time: "5 hours ago",
    type: "leave",
  },
  {
    id: 4,
    user: "Carlos Rodriguez",
    initials: "CR",
    action: "achieved",
    item: "Project Management Certification",
    time: "1 day ago",
    type: "cert",
  },
  {
    id: 5,
    user: "Wei Zhang",
    initials: "WZ",
    action: "completed skill assessment",
    item: "Technical Writing",
    time: "1 day ago",
    type: "skill",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          HR Analytics & Workforce Intelligence Overview
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Employees"
          value="210"
          icon={Users}
          variant="primary"
          trend={{ value: 3.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Training Compliance"
          value="89%"
          icon={ShieldCheck}
          variant="success"
          trend={{ value: 4.5, label: "vs last month" }}
        />
        <KPICard
          title="Active Learners"
          value="127"
          icon={GraduationCap}
          variant="accent"
          trend={{ value: 12.3, label: "vs last month" }}
          description="Currently enrolled in courses"
        />
        <KPICard
          title="Avg Skill Readiness"
          value="72%"
          icon={Target}
          variant="warning"
          trend={{ value: 2.1, label: "vs last quarter" }}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Courses Completed"
          value="95"
          icon={BookOpen}
          variant="primary"
          description="Last 30 days"
        />
        <KPICard
          title="Chatbot Interactions"
          value="342"
          icon={MessageSquare}
          variant="accent"
          description="Last 30 days"
        />
        <KPICard
          title="Pending Leave Requests"
          value="12"
          icon={Clock}
          variant="warning"
        />
        <KPICard
          title="Skill Assessments"
          value="48"
          icon={TrendingUp}
          variant="success"
          description="Completed this month"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DepartmentChart data={departmentData} />
        <TrainingTrendChart data={trainingTrend} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ComplianceRingChart data={complianceData} />
        <TopSkillGapsCard data={topSkillGaps} />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {activity.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-0.5">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{" "}
                    <span className="text-muted-foreground">
                      {activity.action}
                    </span>{" "}
                    <span className="font-medium">{activity.item}</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                      {activity.type}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
