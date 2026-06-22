"use client";

import { useState, useMemo } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Clock,
  Users,
  Star,
  BookOpen,
  Monitor,
  Video,
  Headphones,
} from "lucide-react";

const categoryColors: Record<string, string> = {
  Compliance: "bg-emerald-600",
  Leadership: "bg-primary",
  Technical: "bg-violet-600",
  Communication: "bg-amber-500",
  Analytics: "bg-cyan-600",
  Safety: "bg-red-600",
  DEI: "bg-pink-600",
  Management: "bg-blue-600",
  "IT & Digital": "bg-indigo-600",
  Finance: "bg-teal-600",
  "Customer Service": "bg-orange-500",
  "HR & People": "bg-rose-600",
};

const formatIcons: Record<string, React.ElementType> = {
  "Online Self-Paced": Monitor,
  "Virtual Instructor-Led": Video,
  "In-Person Workshop": Users,
  "Audio Course": Headphones,
  Blended: BookOpen,
};

const courses = [
  {
    id: "c-001",
    title: "AODA Accessibility Standards",
    provider: "Ontario Public Service",
    duration: "2h",
    difficulty: "Beginner",
    format: "Online Self-Paced",
    category: "Compliance",
    enrollments: 185,
    rating: 4.7,
    description: "Learn about the Accessibility for Ontarians with Disabilities Act and how to create inclusive services.",
  },
  {
    id: "c-002",
    title: "Effective Public Communication",
    provider: "Brampton Internal",
    duration: "4h",
    difficulty: "Intermediate",
    format: "Virtual Instructor-Led",
    category: "Communication",
    enrollments: 142,
    rating: 4.5,
    description: "Master the art of communicating with residents and stakeholders in municipal government settings.",
  },
  {
    id: "c-003",
    title: "Data-Driven Decision Making",
    provider: "LinkedIn Learning",
    duration: "6h",
    difficulty: "Intermediate",
    format: "Online Self-Paced",
    category: "Analytics",
    enrollments: 128,
    rating: 4.8,
    description: "Use data analytics to inform policy decisions and improve city service delivery outcomes.",
  },
  {
    id: "c-004",
    title: "Workplace Health & Safety",
    provider: "WSIB Ontario",
    duration: "3h",
    difficulty: "Beginner",
    format: "Online Self-Paced",
    category: "Safety",
    enrollments: 118,
    rating: 4.3,
    description: "Comprehensive workplace safety training covering OHSA requirements for municipal employees.",
  },
  {
    id: "c-005",
    title: "Project Management Fundamentals",
    provider: "PMI Online",
    duration: "8h",
    difficulty: "Intermediate",
    format: "Blended",
    category: "Management",
    enrollments: 105,
    rating: 4.6,
    description: "Learn project planning, execution, and monitoring skills for municipal infrastructure projects.",
  },
  {
    id: "c-006",
    title: "Indigenous Cultural Awareness",
    provider: "Brampton Internal",
    duration: "3h",
    difficulty: "Beginner",
    format: "In-Person Workshop",
    category: "DEI",
    enrollments: 97,
    rating: 4.9,
    description: "Build understanding of Indigenous history, culture, and perspectives in the Canadian municipal context.",
  },
  {
    id: "c-007",
    title: "Advanced Excel for Government",
    provider: "Microsoft Learn",
    duration: "5h",
    difficulty: "Advanced",
    format: "Online Self-Paced",
    category: "Technical",
    enrollments: 89,
    rating: 4.4,
    description: "Master advanced spreadsheet techniques for budget analysis, reporting, and data management.",
  },
  {
    id: "c-008",
    title: "Leadership in Public Service",
    provider: "Schulich Executive Ed.",
    duration: "16h",
    difficulty: "Advanced",
    format: "In-Person Workshop",
    category: "Leadership",
    enrollments: 76,
    rating: 4.7,
    description: "Develop transformational leadership skills tailored for senior municipal government leaders.",
  },
  {
    id: "c-009",
    title: "WHMIS 2015 Training",
    provider: "CCOHS",
    duration: "1.5h",
    difficulty: "Beginner",
    format: "Online Self-Paced",
    category: "Compliance",
    enrollments: 172,
    rating: 4.2,
    description: "Workplace Hazardous Materials Information System training required for all employees.",
  },
  {
    id: "c-010",
    title: "Municipal Finance Essentials",
    provider: "AMCTO",
    duration: "10h",
    difficulty: "Intermediate",
    format: "Virtual Instructor-Led",
    category: "Finance",
    enrollments: 54,
    rating: 4.5,
    description: "Understanding municipal budgeting, taxation, reserves, and financial reporting requirements.",
  },
  {
    id: "c-011",
    title: "Cybersecurity Awareness",
    provider: "SANS Institute",
    duration: "2h",
    difficulty: "Beginner",
    format: "Online Self-Paced",
    category: "IT & Digital",
    enrollments: 165,
    rating: 4.3,
    description: "Protect city systems and data from cyber threats. Learn phishing prevention and secure practices.",
  },
  {
    id: "c-012",
    title: "Conflict Resolution & Mediation",
    provider: "ADR Institute",
    duration: "6h",
    difficulty: "Intermediate",
    format: "In-Person Workshop",
    category: "HR & People",
    enrollments: 68,
    rating: 4.6,
    description: "Develop skills to manage workplace conflicts and facilitate productive resolutions.",
  },
  {
    id: "c-013",
    title: "GIS for Municipal Planning",
    provider: "Esri Canada",
    duration: "12h",
    difficulty: "Advanced",
    format: "Blended",
    category: "Technical",
    enrollments: 42,
    rating: 4.8,
    description: "Use Geographic Information Systems for urban planning, zoning, and infrastructure analysis.",
  },
  {
    id: "c-014",
    title: "Customer Service Excellence",
    provider: "Brampton Internal",
    duration: "4h",
    difficulty: "Beginner",
    format: "Virtual Instructor-Led",
    category: "Customer Service",
    enrollments: 134,
    rating: 4.4,
    description: "Deliver exceptional service to Brampton residents across all touchpoints and channels.",
  },
  {
    id: "c-015",
    title: "Change Management Practitioner",
    provider: "Prosci",
    duration: "14h",
    difficulty: "Advanced",
    format: "Blended",
    category: "Management",
    enrollments: 38,
    rating: 4.7,
    description: "Lead organizational change initiatives using the ADKAR model in government settings.",
  },
];

const categories = ["All", ...Array.from(new Set(courses.map((c) => c.category))).sort()];
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];
const formats = ["All", ...Array.from(new Set(courses.map((c) => c.format))).sort()];

const difficultyColors: Record<string, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Intermediate: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Advanced: "bg-red-500/10 text-red-700 dark:text-red-400",
};

export default function CourseCatalogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [format, setFormat] = useState("All");

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        search === "" ||
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.provider.toLowerCase().includes(search.toLowerCase()) ||
        course.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || course.category === category;
      const matchesDifficulty = difficulty === "All" || course.difficulty === difficulty;
      const matchesFormat = format === "All" || course.format === format;
      return matchesSearch && matchesCategory && matchesDifficulty && matchesFormat;
    });
  }, [search, category, difficulty, format]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Course Catalog</h1>
        <p className="text-sm text-muted-foreground">
          Browse and enroll in {courses.length} available training courses
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses by title, provider, or description..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={category} onValueChange={(val) => setCategory(val ?? "")}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={difficulty} onValueChange={(val) => setDifficulty(val ?? "")}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              {difficulties.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={format} onValueChange={(val) => setFormat(val ?? "")}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Format" />
            </SelectTrigger>
            <SelectContent>
              {formats.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {courses.length} courses
      </p>

      {/* Course Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => {
          const FormatIcon = formatIcons[course.format] || BookOpen;
          return (
            <Card key={course.id} className="overflow-hidden">
              <div className={`h-1.5 ${categoryColors[course.category] || "bg-primary"}`} />
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="outline" className="text-xs">
                    {course.category}
                  </Badge>
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${difficultyColors[course.difficulty]}`}
                  >
                    {course.difficulty}
                  </span>
                </div>
                <h3 className="font-semibold mb-1 leading-snug">{course.title}</h3>
                <p className="text-xs text-muted-foreground mb-1">{course.provider}</p>
                <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                  {course.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <FormatIcon className="h-3 w-3" />
                    {course.format.split(" ")[0]}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {course.rating}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    <Users className="inline h-3 w-3 mr-1" />
                    {course.enrollments} enrolled
                  </span>
                  <Button
                    size="sm"
                    onClick={() =>
                      toast.success(`Enrolled in "${course.title}"`, {
                        description: `${course.format} · ${course.duration} · ${course.provider}. Added to your learning dashboard.`,
                      })
                    }
                  >
                    Enroll
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="font-medium mb-1">No courses found</h3>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
