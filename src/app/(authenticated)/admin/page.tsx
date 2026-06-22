"use client";

import { useAuth } from "@/lib/auth/context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { KPICard } from "@/components/dashboard/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  FileText,
  UserCog,
  Database,
  GraduationCap,
  Shield,
  Users,
  ClipboardList,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

const quickActions = [
  {
    title: "Manage Courses",
    description: "Add, edit, or remove training courses from the catalog",
    href: "/admin/courses",
    icon: BookOpen,
    count: "42 courses",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Manage Policies",
    description: "Maintain HR policies, update effective dates and content",
    href: "/admin/policies",
    icon: FileText,
    count: "34 policies",
    color: "bg-accent/10 text-accent",
  },
  {
    title: "Manage Users",
    description: "Add or modify user accounts, roles, and permissions",
    href: "/admin/users",
    icon: UserCog,
    count: "210 users",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Seed Database",
    description: "Initialize or reset demo data for the application",
    href: "#",
    icon: Database,
    count: "System",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    action: "seed" as const,
  },
];

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [seeding, setSeeding] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      if (!res.ok) throw new Error("Seed request failed");
      toast.success(
        "Database reseeded — 210 employees, 30 policies, course catalog refreshed."
      );
    } catch {
      toast.error("Database seed failed. Please check the server logs and try again.");
    } finally {
      setSeeding(false);
    }
  };

  useEffect(() => {
    if (user && user.role !== "hr_admin" && user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [user, router]);

  if (!user || (user.role !== "hr_admin" && user.role !== "admin")) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center space-y-3">
          <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto" />
          <h2 className="text-xl font-semibold">Access Restricted</h2>
          <p className="text-sm text-muted-foreground">
            You need admin privileges to access this page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Administration</h1>
        <p className="text-sm text-muted-foreground">
          Manage courses, policies, users, and system settings
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Courses"
          value="42"
          icon={GraduationCap}
          variant="primary"
          description="Active in catalog"
        />
        <KPICard
          title="Total Policies"
          value="34"
          icon={Shield}
          variant="accent"
          description="Published documents"
        />
        <KPICard
          title="Total Users"
          value="210"
          icon={Users}
          variant="success"
          description="Active accounts"
        />
        <KPICard
          title="Pending Actions"
          value="8"
          icon={ClipboardList}
          variant="warning"
          description="Require attention"
        />
      </div>

      {/* Quick action cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Card
              key={action.title}
              className="group hover:ring-2 hover:ring-primary/20 transition-all"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center ${action.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                    {action.count}
                  </span>
                </div>
                <CardTitle className="text-lg mt-2">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {"action" in action && action.action === "seed" ? (
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    onClick={handleSeed}
                    disabled={seeding}
                  >
                    {seeding ? "Reseeding…" : action.title}
                    {!seeding && <ArrowRight className="h-4 w-4" />}
                  </Button>
                ) : (
                  <Link href={action.href}>
                    <Button variant="outline" className="w-full gap-2">
                      {action.title}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
