"use client";

import { toast } from "sonner";
import { KPICard } from "@/components/dashboard/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ShieldCheck,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  FileText,
  ArrowRight,
} from "lucide-react";

const complianceRequirements = [
  {
    id: "cr-001",
    name: "AODA Accessibility Training",
    description: "Accessibility for Ontarians with Disabilities Act compliance training",
    appliesTo: "All Employees",
    frequency: "Every 2 years",
    dueDate: "2026-09-30",
    completionRate: 94,
    totalRequired: 210,
    completed: 197,
    status: "on-track",
  },
  {
    id: "cr-002",
    name: "WHMIS 2015 Certification",
    description: "Workplace Hazardous Materials Information System training",
    appliesTo: "Operations & Facilities",
    frequency: "Annual",
    dueDate: "2026-07-31",
    completionRate: 82,
    totalRequired: 85,
    completed: 70,
    status: "at-risk",
  },
  {
    id: "cr-003",
    name: "Workplace Violence Prevention",
    description: "Bill 168 workplace violence and harassment prevention training",
    appliesTo: "All Employees",
    frequency: "Annual",
    dueDate: "2026-08-15",
    completionRate: 88,
    totalRequired: 210,
    completed: 185,
    status: "on-track",
  },
  {
    id: "cr-004",
    name: "Occupational Health & Safety",
    description: "OHSA compliance and workplace safety awareness training",
    appliesTo: "All Employees",
    frequency: "Annual",
    dueDate: "2026-07-15",
    completionRate: 72,
    totalRequired: 210,
    completed: 151,
    status: "at-risk",
  },
  {
    id: "cr-005",
    name: "MFIPPA Privacy Training",
    description: "Municipal Freedom of Information and Protection of Privacy Act",
    appliesTo: "All Employees",
    frequency: "Every 2 years",
    dueDate: "2026-12-31",
    completionRate: 96,
    totalRequired: 210,
    completed: 202,
    status: "on-track",
  },
  {
    id: "cr-006",
    name: "Anti-Harassment & Discrimination",
    description: "Ontario Human Rights Code and workplace anti-harassment policy",
    appliesTo: "All Employees",
    frequency: "Annual",
    dueDate: "2026-06-30",
    completionRate: 65,
    totalRequired: 210,
    completed: 137,
    status: "overdue",
  },
  {
    id: "cr-007",
    name: "Cybersecurity Awareness",
    description: "IT security best practices, phishing prevention, and data protection",
    appliesTo: "Office-Based Staff",
    frequency: "Annual",
    dueDate: "2026-09-30",
    completionRate: 78,
    totalRequired: 145,
    completed: 113,
    status: "at-risk",
  },
  {
    id: "cr-008",
    name: "First Aid & CPR Certification",
    description: "Standard First Aid and CPR/AED certification",
    appliesTo: "Designated First Aiders",
    frequency: "Every 3 years",
    dueDate: "2026-11-30",
    completionRate: 91,
    totalRequired: 45,
    completed: 41,
    status: "on-track",
  },
];

function getStatusBadge(status: string) {
  switch (status) {
    case "on-track":
      return (
        <Badge className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-0 gap-1">
          <CheckCircle2 className="h-3 w-3" />
          On Track
        </Badge>
      );
    case "at-risk":
      return (
        <Badge className="bg-amber-500/10 text-amber-700 dark:text-amber-400 border-0 gap-1">
          <AlertTriangle className="h-3 w-3" />
          At Risk
        </Badge>
      );
    case "overdue":
      return (
        <Badge className="bg-red-500/10 text-red-700 dark:text-red-400 border-0 gap-1">
          <XCircle className="h-3 w-3" />
          Overdue
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}

function getProgressColor(rate: number) {
  if (rate >= 90) return "bg-emerald-500";
  if (rate >= 75) return "bg-amber-500";
  return "bg-red-500";
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getDaysUntil(dateStr: string) {
  const now = new Date();
  const due = new Date(dateStr);
  const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

export default function ComplianceTrackingPage() {
  const totalRequirements = complianceRequirements.length;
  const onTrackCount = complianceRequirements.filter((r) => r.status === "on-track").length;
  const atRiskCount = complianceRequirements.filter((r) => r.status === "at-risk").length;
  const overdueCount = complianceRequirements.filter((r) => r.status === "overdue").length;
  const overallCompliance = Math.round(
    complianceRequirements.reduce((sum, r) => sum + r.completionRate, 0) /
      totalRequirements
  );
  const upcomingDeadlines = complianceRequirements.filter(
    (r) => getDaysUntil(r.dueDate) <= 60 && getDaysUntil(r.dueDate) > 0
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Compliance Tracking
        </h1>
        <p className="text-sm text-muted-foreground">
          Monitor mandatory training requirements and regulatory compliance
          across the organization
        </p>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Requirements"
          value={totalRequirements}
          icon={FileText}
          variant="primary"
          description="Active compliance programs"
        />
        <KPICard
          title="Overall Compliance"
          value={`${overallCompliance}%`}
          icon={ShieldCheck}
          variant="success"
          trend={{ value: 3.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Overdue Items"
          value={overdueCount}
          icon={AlertTriangle}
          variant="warning"
          description="Require immediate action"
        />
        <KPICard
          title="Upcoming Deadlines"
          value={upcomingDeadlines}
          icon={Calendar}
          variant="accent"
          description="Within next 60 days"
        />
      </div>

      {/* Status Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{onTrackCount}</p>
              <p className="text-sm text-muted-foreground">On Track</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/10">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{atRiskCount}</p>
              <p className="text-sm text-muted-foreground">At Risk</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{overdueCount}</p>
              <p className="text-sm text-muted-foreground">Overdue</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Requirements Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Compliance Requirements</CardTitle>
          <CardDescription>
            All mandatory training and certification requirements for the City of Brampton
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Requirement</TableHead>
                <TableHead>Applies To</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Completion</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complianceRequirements.map((req) => {
                const daysUntil = getDaysUntil(req.dueDate);
                return (
                  <TableRow key={req.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{req.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 max-w-[280px] truncate">
                          {req.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {req.appliesTo}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {req.frequency}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{formatDate(req.dueDate)}</p>
                        <p
                          className={`text-xs ${
                            daysUntil <= 0
                              ? "text-red-600 dark:text-red-400"
                              : daysUntil <= 30
                                ? "text-amber-600 dark:text-amber-400"
                                : "text-muted-foreground"
                          }`}
                        >
                          {daysUntil <= 0
                            ? `${Math.abs(daysUntil)} days overdue`
                            : `${daysUntil} days remaining`}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="w-32">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">
                            {req.completed}/{req.totalRequired}
                          </span>
                          <span className="font-medium">
                            {req.completionRate}%
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-muted">
                          <div
                            className={`h-full rounded-full transition-all ${getProgressColor(req.completionRate)}`}
                            style={{ width: `${req.completionRate}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(req.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-1"
                        onClick={() =>
                          toast.info(req.name, {
                            description: `${req.completed} of ${req.totalRequired} complete (${req.completionRate}%). ${req.frequency}, due ${formatDate(req.dueDate)}. ${req.totalRequired - req.completed} employees outstanding.`,
                          })
                        }
                      >
                        Details <ArrowRight className="h-3 w-3" />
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
