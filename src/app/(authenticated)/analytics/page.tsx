"use client";

import Link from "next/link";
import { KPICard } from "@/components/dashboard/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  TrendingUp,
  GraduationCap,
  DollarSign,
  Building2,
  LineChart,
  ArrowRight,
  BarChart3,
  Target,
} from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Data-driven insights into workforce planning and training effectiveness
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Headcount"
          value="210"
          icon={Users}
          variant="primary"
          trend={{ value: 3.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Turnover Rate"
          value="8.4%"
          icon={TrendingUp}
          variant="warning"
          trend={{ value: -1.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Training Spend"
          value="$284K"
          icon={DollarSign}
          variant="accent"
          description="FY 2025-2026"
        />
        <KPICard
          title="Avg. Training Score"
          value="4.2/5"
          icon={Target}
          variant="success"
          trend={{ value: 0.3, label: "vs last quarter" }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="group hover:ring-2 hover:ring-primary/20 transition-all">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <Badge variant="secondary">7 Departments</Badge>
            </div>
            <CardTitle className="text-lg mt-3">Workforce Analytics</CardTitle>
            <CardDescription>
              Analyze headcount trends, department distribution, employment types,
              and tenure patterns across the organization.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">210</p>
                <p className="text-xs text-muted-foreground">Headcount</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">78%</p>
                <p className="text-xs text-muted-foreground">Full-Time</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">4.6yr</p>
                <p className="text-xs text-muted-foreground">Avg Tenure</p>
              </div>
            </div>
            <Link href="/analytics/workforce">
              <Button variant="default" className="w-full gap-2">
                View Workforce Analytics
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="group hover:ring-2 hover:ring-primary/20 transition-all">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <LineChart className="h-6 w-6 text-accent" />
              </div>
              <Badge variant="secondary">12 Categories</Badge>
            </div>
            <CardTitle className="text-lg mt-3">Training Analytics</CardTitle>
            <CardDescription>
              Measure training ROI, completion rates, satisfaction scores, and
              identify top-performing departments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">89%</p>
                <p className="text-xs text-muted-foreground">Completion</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">4.2</p>
                <p className="text-xs text-muted-foreground">Satisfaction</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent">$284K</p>
                <p className="text-xs text-muted-foreground">Invested</p>
              </div>
            </div>
            <Link href="/analytics/training">
              <Button variant="default" className="w-full gap-2">
                View Training Analytics
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Local Badge for this page (inline since we only need the variant here)
function Badge({
  variant = "default",
  className,
  children,
}: {
  variant?: "default" | "secondary";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        variant === "secondary"
          ? "bg-secondary text-secondary-foreground"
          : "bg-primary text-primary-foreground"
      } ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
