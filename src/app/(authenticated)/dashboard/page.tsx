"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/context";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  Target,
  CalendarClock,
  AlertTriangle,
  BadgeCheck,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/organisms/page-header";
import { AttentionPanel, type AttentionItem } from "@/components/organisms/attention-panel";
import { ActivityFeed } from "@/components/organisms/activity-feed";
import { StatCard } from "@/components/molecules/stat-card";
import { TrustBadge } from "@/components/molecules/trust-badge";
import { type ActivityItem } from "@/components/molecules/activity-row";
import {
  DepartmentChart,
  TrainingTrendChart,
  ComplianceRingChart,
  TopSkillGapsCard,
} from "@/components/dashboard/charts";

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

const kpis = [
  {
    label: "Total Employees",
    value: "210",
    icon: Users,
    tone: "primary" as const,
    trend: { value: 3.2, label: "vs last quarter" },
    series: [196, 198, 197, 201, 204, 203, 207, 210],
  },
  {
    label: "Training Compliance",
    value: "89%",
    icon: ShieldCheck,
    tone: "success" as const,
    trend: { value: 4.5, label: "vs last month" },
    series: [80, 82, 81, 84, 85, 86, 88, 89],
  },
  {
    label: "Active Learners",
    value: "127",
    icon: GraduationCap,
    tone: "accent" as const,
    trend: { value: 12.3, label: "vs last month" },
    series: [98, 104, 101, 110, 115, 118, 122, 127],
  },
  {
    label: "Avg Skill Readiness",
    value: "72%",
    icon: Target,
    tone: "warning" as const,
    trend: { value: 2.1, label: "vs last quarter" },
    series: [67, 68, 69, 68, 70, 71, 71, 72],
  },
];

const attentionItems: AttentionItem[] = [
  {
    id: "leave",
    icon: CalendarClock,
    count: 12,
    title: "Pending leave requests",
    description: "Awaiting manager approval",
    tone: "primary",
    ctaLabel: "Review queue",
    href: "/employees",
  },
  {
    id: "overdue",
    icon: AlertTriangle,
    count: 8,
    title: "Overdue compliance training",
    description: "Across 3 departments",
    tone: "warning",
    ctaLabel: "View overdue",
    href: "/learning/compliance",
  },
  {
    id: "gaps",
    icon: Target,
    count: 5,
    title: "Critical skill gaps",
    description: "Flagged by analysis",
    tone: "accent",
    ctaLabel: "View gaps",
    href: "/learning/skill-gaps",
  },
  {
    id: "certs",
    icon: BadgeCheck,
    count: 3,
    title: "Certifications expiring",
    description: "Within the next 30 days",
    tone: "info",
    ctaLabel: "View details",
    href: "/employees",
  },
];

const recentActivity: ActivityItem[] = [
  { id: 1, user: "Anita Patel", initials: "AP", action: "completed", item: "AODA Accessibility Training", time: "2 hours ago", tag: "course" },
  { id: 2, user: "David Kim", initials: "DK", action: "enrolled in", item: "Leadership Essentials", time: "3 hours ago", tag: "course" },
  { id: 3, user: "Fatima Hassan", initials: "FH", action: "submitted", item: "Vacation Leave Request", time: "5 hours ago", tag: "leave" },
  { id: 4, user: "Carlos Rodriguez", initials: "CR", action: "achieved", item: "Project Management Certification", time: "1 day ago", tag: "cert" },
  { id: 5, user: "Wei Zhang", initials: "WZ", action: "completed assessment", item: "Technical Writing", time: "1 day ago", tag: "skill" },
];

const aiInsights = [
  {
    id: 1,
    title: "Transit dept. at risk of compliance dip",
    detail: "8 staff have overdue WHMIS renewals trending toward Q3 deadline.",
    tone: "warning" as const,
  },
  {
    id: 2,
    title: "Reskilling opportunity detected",
    detail: "42 employees match prerequisites for the Project Management path.",
    tone: "primary" as const,
  },
  {
    id: 3,
    title: "Digital literacy gap widening",
    detail: "Recommend targeted enrolment for Public Works and Planning teams.",
    tone: "accent" as const,
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [period, setPeriod] = useState("quarter");
  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title={`Welcome back, ${firstName}`}
        description="Here's what's happening across your workforce today."
        actions={
          <>
            <TrustBadge className="hidden xl:inline-flex" />
            <Select
              value={period}
              onValueChange={(val) => setPeriod(val ?? "quarter")}
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">This month</SelectItem>
                <SelectItem value="quarter">This quarter</SelectItem>
                <SelectItem value="year">This fiscal year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="lg" className="gap-1.5">
              <RefreshCw className="size-4" />
              Refresh
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <StatCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            icon={kpi.icon}
            tone={kpi.tone}
            trend={kpi.trend}
            series={kpi.series}
          />
        ))}
      </div>

      <AttentionPanel items={attentionItems} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrainingTrendChart data={trainingTrend} />
        </div>
        <ComplianceRingChart data={complianceData} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <DepartmentChart data={departmentData} />

        <Card>
          <CardHeader className="border-b">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="size-4 text-accent" />
              AI insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-4">
            {aiInsights.map((insight) => (
              <div
                key={insight.id}
                className="rounded-lg border bg-muted/30 p-3"
              >
                <p className="text-sm font-medium text-foreground">
                  {insight.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {insight.detail}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <ActivityFeed items={recentActivity} viewAllHref="/employees" />
      </div>

      <TopSkillGapsCard data={topSkillGaps} />

      <div className="flex justify-center pt-2 xl:hidden">
        <TrustBadge />
      </div>
    </div>
  );
}
