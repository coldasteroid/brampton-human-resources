"use client";

import { KPICard } from "@/components/dashboard/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Users,
  GraduationCap,
  Award,
  Sparkles,
  Clock,
  TrendingUp,
  ArrowRight,
  Star,
  BarChart3,
} from "lucide-react";
import Link from "next/link";

const featuredPaths = [
  {
    id: "lp-001",
    title: "Leadership Development Program",
    description: "Build essential leadership skills for aspiring managers and team leads across municipal departments.",
    courses: 8,
    hours: 42,
    enrolled: 34,
    color: "bg-primary",
    icon: Star,
  },
  {
    id: "lp-002",
    title: "Digital Government Skills",
    description: "Master digital tools, data analytics, and e-government platforms for modern public service delivery.",
    courses: 6,
    hours: 30,
    enrolled: 28,
    color: "bg-accent",
    icon: BarChart3,
  },
  {
    id: "lp-003",
    title: "Transit Operations Safety",
    description: "Comprehensive safety training for Brampton Transit operators and supervisory personnel.",
    courses: 10,
    hours: 55,
    enrolled: 45,
    color: "bg-emerald-600",
    icon: Award,
  },
];

const popularCourses = [
  {
    id: "c-001",
    title: "AODA Accessibility Standards",
    provider: "Ontario Public Service",
    enrollments: 185,
    rating: 4.7,
    duration: "2h",
    category: "Compliance",
  },
  {
    id: "c-002",
    title: "Effective Public Communication",
    provider: "Brampton Internal",
    enrollments: 142,
    rating: 4.5,
    duration: "4h",
    category: "Communication",
  },
  {
    id: "c-003",
    title: "Data-Driven Decision Making",
    provider: "LinkedIn Learning",
    enrollments: 128,
    rating: 4.8,
    duration: "6h",
    category: "Analytics",
  },
  {
    id: "c-004",
    title: "Workplace Health & Safety",
    provider: "WSIB Ontario",
    enrollments: 118,
    rating: 4.3,
    duration: "3h",
    category: "Safety",
  },
  {
    id: "c-005",
    title: "Project Management Fundamentals",
    provider: "PMI Online",
    enrollments: 105,
    rating: 4.6,
    duration: "8h",
    category: "Management",
  },
  {
    id: "c-006",
    title: "Indigenous Cultural Awareness",
    provider: "Brampton Internal",
    enrollments: 97,
    rating: 4.9,
    duration: "3h",
    category: "DEI",
  },
];

export default function LearningHubPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Learning Hub</h1>
          <p className="text-sm text-muted-foreground">
            Employee development, training programs & skill building
          </p>
        </div>
        <Button className="gap-2">
          <Sparkles className="h-4 w-4" />
          Get AI Recommendation
        </Button>
      </div>

      {/* KPI Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Courses"
          value="156"
          icon={BookOpen}
          variant="primary"
          trend={{ value: 8.2, label: "vs last quarter" }}
        />
        <KPICard
          title="Active Learners"
          value="127"
          icon={Users}
          variant="accent"
          trend={{ value: 12.3, label: "vs last month" }}
          description="Currently enrolled"
        />
        <KPICard
          title="Completion Rate"
          value="78%"
          icon={GraduationCap}
          variant="success"
          trend={{ value: 5.1, label: "vs last quarter" }}
        />
        <KPICard
          title="Avg Assessment Score"
          value="82%"
          icon={Award}
          variant="warning"
          trend={{ value: 3.4, label: "vs last quarter" }}
        />
      </div>

      {/* Featured Learning Paths */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Featured Learning Paths</h2>
          <Link href="/learning/paths">
            <Button variant="ghost" size="sm" className="gap-1">
              View All Paths <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredPaths.map((path) => (
            <Card key={path.id} className="relative overflow-hidden">
              <div className={`h-1.5 ${path.color}`} />
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${path.color}/10`}>
                    <path.icon className={`h-5 w-5 ${path.color === "bg-primary" ? "text-primary" : path.color === "bg-accent" ? "text-accent" : "text-emerald-600"}`} />
                  </div>
                  <Badge variant="secondary">{path.courses} courses</Badge>
                </div>
                <CardTitle className="text-base mt-2">{path.title}</CardTitle>
                <CardDescription>{path.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {path.hours} hours
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {path.enrolled} enrolled
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Popular Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Popular Courses</h2>
          <Link href="/learning/catalog">
            <Button variant="ghost" size="sm" className="gap-1">
              Browse Catalog <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {popularCourses.map((course) => (
            <Card key={course.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {course.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {course.rating}
                  </div>
                </div>
                <h3 className="font-medium mb-1">{course.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {course.provider}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {course.enrollments} enrolled
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-4">
        <Link href="/learning/catalog">
          <Card className="cursor-pointer transition-colors hover:bg-muted/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Course Catalog</p>
                <p className="text-xs text-muted-foreground">Browse all courses</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/learning/paths">
          <Card className="cursor-pointer transition-colors hover:bg-muted/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-sm">Learning Paths</p>
                <p className="text-xs text-muted-foreground">Guided programs</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/learning/skill-gaps">
          <Card className="cursor-pointer transition-colors hover:bg-muted/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                <BarChart3 className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Skill Gap Analysis</p>
                <p className="text-xs text-muted-foreground">Identify gaps</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/learning/compliance">
          <Card className="cursor-pointer transition-colors hover:bg-muted/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <Award className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Compliance</p>
                <p className="text-xs text-muted-foreground">Track requirements</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
