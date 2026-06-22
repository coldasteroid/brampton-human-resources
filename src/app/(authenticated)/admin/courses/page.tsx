"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth/context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Search,
  GraduationCap,
  AlertTriangle,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface Course {
  id: string;
  title: string;
  category: string;
  format: string;
  duration: string;
  enrolled: number;
  active: boolean;
}

const initialCourses: Course[] = [
  { id: "c1", title: "AODA Accessibility Training", category: "Compliance", format: "Online", duration: "2h", enrolled: 210, active: true },
  { id: "c2", title: "Workplace Health & Safety", category: "Safety", format: "Online", duration: "3h", enrolled: 198, active: true },
  { id: "c3", title: "Workplace Harassment Prevention", category: "Compliance", format: "Online", duration: "1.5h", enrolled: 210, active: true },
  { id: "c4", title: "Privacy & Information Security", category: "Compliance", format: "Online", duration: "2h", enrolled: 185, active: true },
  { id: "c5", title: "Leadership Essentials", category: "Leadership", format: "In-Person", duration: "16h", enrolled: 42, active: true },
  { id: "c6", title: "Project Management Fundamentals", category: "Technical", format: "Hybrid", duration: "24h", enrolled: 38, active: true },
  { id: "c7", title: "Effective Communication Skills", category: "Soft Skills", format: "In-Person", duration: "8h", enrolled: 55, active: true },
  { id: "c8", title: "Data Analytics for Government", category: "Technical", format: "Online", duration: "12h", enrolled: 32, active: true },
  { id: "c9", title: "Change Management", category: "Leadership", format: "Hybrid", duration: "16h", enrolled: 28, active: true },
  { id: "c10", title: "Public Speaking & Presentations", category: "Soft Skills", format: "In-Person", duration: "8h", enrolled: 25, active: true },
  { id: "c11", title: "Diversity, Equity & Inclusion", category: "DEI", format: "Online", duration: "4h", enrolled: 180, active: true },
  { id: "c12", title: "Emergency Preparedness", category: "Safety", format: "Hybrid", duration: "6h", enrolled: 145, active: true },
  { id: "c13", title: "Financial Management Basics", category: "Technical", format: "Online", duration: "10h", enrolled: 22, active: false },
  { id: "c14", title: "Customer Service Excellence", category: "Soft Skills", format: "Online", duration: "4h", enrolled: 88, active: true },
  { id: "c15", title: "Digital Transformation Essentials", category: "IT & Digital", format: "Online", duration: "8h", enrolled: 65, active: true },
];

const categories = ["Compliance", "Safety", "Leadership", "Technical", "Soft Skills", "DEI", "IT & Digital"];
const formats = ["Online", "In-Person", "Hybrid"];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function AdminCoursesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);

  // New course form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newFormat, setNewFormat] = useState("");
  const [newDuration, setNewDuration] = useState("");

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

  const filteredCourses = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "all" || c.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleCourseStatus = (id: string) => {
    const target = courses.find((c) => c.id === id);
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c))
    );
    if (target) {
      toast.info(
        `"${target.title}" is now ${!target.active ? "active" : "inactive"}`
      );
    }
  };

  const handleAddCourse = () => {
    if (!newTitle || !newCategory || !newFormat || !newDuration) return;
    const newCourse: Course = {
      id: `c-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      format: newFormat,
      duration: newDuration,
      enrolled: 0,
      active: true,
    };
    setCourses((prev) => [newCourse, ...prev]);
    setNewTitle("");
    setNewCategory("");
    setNewFormat("");
    setNewDuration("");
    setDialogOpen(false);
    toast.success(`"${newCourse.title}" added to the catalog`, {
      description: `${newCourse.category} · ${newCourse.format} · ${newCourse.duration}`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manage Courses</h1>
          <p className="text-sm text-muted-foreground">
            {courses.length} courses in the catalog
          </p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger
            render={
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Course
              </Button>
            }
          />
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Course</DialogTitle>
              <DialogDescription>
                Add a new training course to the catalog.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="course-title">Course Title</Label>
                <Input
                  id="course-title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Enter course title"
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={newCategory} onValueChange={(val) => setNewCategory(val ?? "")}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Format</Label>
                <Select value={newFormat} onValueChange={(val) => setNewFormat(val ?? "")}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formats.map((fmt) => (
                      <SelectItem key={fmt} value={fmt}>
                        {fmt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="course-duration">Duration</Label>
                <Input
                  id="course-duration"
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value)}
                  placeholder="e.g. 4h, 16h"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose
                render={<Button variant="outline" />}
              >
                Cancel
              </DialogClose>
              <Button onClick={handleAddCourse}>Add Course</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterCategory} onValueChange={(val) => setFilterCategory(val ?? "")}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Courses table */}
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Course Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Format</TableHead>
                <TableHead className="text-right">Duration</TableHead>
                <TableHead className="text-right">Enrolled</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="font-medium">{course.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{course.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                    >
                      {course.format}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{course.duration}</TableCell>
                  <TableCell className="text-right">{course.enrolled}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Switch
                        checked={course.active}
                        onCheckedChange={() => toggleCourseStatus(course.id)}
                        size="sm"
                      />
                      <span
                        className={`text-xs ${
                          course.active
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-muted-foreground"
                        }`}
                      >
                        {course.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredCourses.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <p className="text-muted-foreground">No courses found.</p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
