"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import {
  Star,
  Clock,
  BookOpen,
  Users,
  ArrowRight,
  Target,
  Shield,
  Laptop,
  Scale,
  BarChart3,
  Heart,
} from "lucide-react";

const learningPaths = [
  {
    id: "lp-001",
    title: "Leadership Development Program",
    description:
      "Comprehensive program designed for aspiring managers and team leads. Covers strategic thinking, team management, conflict resolution, and public sector governance. Aligned with the City's succession planning framework.",
    targetRole: "Manager / Team Lead",
    courses: 8,
    hours: 42,
    progress: 65,
    assigned: 34,
    icon: Star,
    color: "bg-primary",
    textColor: "text-primary",
    skills: ["Strategic Planning", "Team Management", "Decision Making", "Communication"],
  },
  {
    id: "lp-002",
    title: "Transit Operations Safety",
    description:
      "Mandatory safety certification pathway for all Brampton Transit operators. Includes defensive driving, passenger safety, emergency procedures, and accessibility standards compliance for transit services.",
    targetRole: "Transit Operator / Supervisor",
    courses: 10,
    hours: 55,
    progress: 78,
    assigned: 45,
    icon: Shield,
    color: "bg-emerald-600",
    textColor: "text-emerald-600",
    skills: ["Defensive Driving", "Emergency Response", "AODA Compliance", "Passenger Safety"],
  },
  {
    id: "lp-003",
    title: "Digital Government Skills",
    description:
      "Equip employees with modern digital competencies including data analytics, e-government platforms, digital communication tools, and cybersecurity awareness for municipal service transformation.",
    targetRole: "All Departments",
    courses: 6,
    hours: 30,
    progress: 42,
    assigned: 28,
    icon: Laptop,
    color: "bg-violet-600",
    textColor: "text-violet-600",
    skills: ["Data Analytics", "Digital Tools", "Cybersecurity", "Process Automation"],
  },
  {
    id: "lp-004",
    title: "Municipal Law & Policy",
    description:
      "Essential legal and regulatory knowledge for municipal government employees. Covers the Municipal Act, planning law, procurement regulations, MFIPPA, and employment standards in the public sector.",
    targetRole: "Policy Analyst / Clerk",
    courses: 7,
    hours: 38,
    progress: 55,
    assigned: 22,
    icon: Scale,
    color: "bg-amber-600",
    textColor: "text-amber-600",
    skills: ["Municipal Act", "MFIPPA", "Procurement Law", "Employment Standards"],
  },
  {
    id: "lp-005",
    title: "Data-Driven Decision Making",
    description:
      "Build analytical capabilities to leverage data for policy development, service optimization, and performance measurement. Covers statistical analysis, visualization tools, and KPI frameworks.",
    targetRole: "Analyst / Senior Staff",
    courses: 5,
    hours: 28,
    progress: 35,
    assigned: 18,
    icon: BarChart3,
    color: "bg-cyan-600",
    textColor: "text-cyan-600",
    skills: ["Statistical Analysis", "Data Visualization", "KPI Frameworks", "Report Writing"],
  },
  {
    id: "lp-006",
    title: "Community Engagement & DEI",
    description:
      "Develop competencies in community outreach, public consultation, diversity and inclusion practices, and culturally responsive service delivery for Brampton's diverse population.",
    targetRole: "Community Services Staff",
    courses: 6,
    hours: 32,
    progress: 50,
    assigned: 26,
    icon: Heart,
    color: "bg-pink-600",
    textColor: "text-pink-600",
    skills: ["Public Consultation", "Cultural Competency", "Inclusive Practices", "Community Outreach"],
  },
];

export default function LearningPathsPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Learning Paths</h1>
        <p className="text-sm text-muted-foreground">
          Structured programs to develop skills aligned with career goals and
          organizational needs
        </p>
      </div>

      <div className="grid gap-4">
        {learningPaths.map((path) => (
          <Card key={path.id} className="overflow-hidden">
            <div className={`h-1.5 ${path.color}`} />
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Icon & Info */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${path.color}/10`}
                    >
                      <path.icon className={`h-6 w-6 ${path.textColor}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold">{path.title}</h3>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        <Target className="h-3 w-3 mr-1" />
                        {path.targetRole}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {path.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {path.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Stats & Progress */}
                <div className="lg:w-72 shrink-0 space-y-4">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <p className="text-lg font-bold">{path.courses}</p>
                      <p className="text-xs text-muted-foreground">Courses</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <p className="text-lg font-bold">{path.hours}</p>
                      <p className="text-xs text-muted-foreground">Hours</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Users className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <p className="text-lg font-bold">{path.assigned}</p>
                      <p className="text-xs text-muted-foreground">Enrolled</p>
                    </div>
                  </div>

                  <Progress value={path.progress}>
                    <ProgressLabel className="text-xs">
                      Avg. Completion
                    </ProgressLabel>
                    <ProgressValue className="text-xs" />
                  </Progress>

                  <Button
                    className="w-full gap-1"
                    onClick={() => {
                      toast.success(`Opening "${path.title}"`, {
                        description: `${path.courses} courses · ${path.hours} hours · ${path.assigned} enrolled. Browse the included courses in the catalog.`,
                      });
                      router.push("/learning/catalog");
                    }}
                  >
                    View Path Details <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
