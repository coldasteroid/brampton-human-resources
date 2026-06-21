"use client";

import { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Users,
  Award,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface ApiEmployee {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  departmentId: string;
  departmentName: string | null;
  hireDate: string;
  employmentStatus: string;
  employmentType: string;
  role: string;
}

const avatarColors = [
  "bg-blue-500/10 text-blue-600",
  "bg-pink-500/10 text-pink-600",
  "bg-violet-500/10 text-violet-600",
  "bg-emerald-500/10 text-emerald-600",
  "bg-amber-500/10 text-amber-600",
  "bg-cyan-500/10 text-cyan-600",
  "bg-rose-500/10 text-rose-600",
  "bg-orange-500/10 text-orange-600",
  "bg-indigo-500/10 text-indigo-600",
  "bg-teal-500/10 text-teal-600",
  "bg-lime-600/10 text-lime-700",
  "bg-sky-500/10 text-sky-600",
  "bg-purple-500/10 text-purple-600",
  "bg-red-500/10 text-red-600",
  "bg-fuchsia-500/10 text-fuchsia-600",
  "bg-green-500/10 text-green-600",
];

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function deriveSkills(id: string): number {
  return 8 + (hashStr(id) % 9);
}

function deriveReadiness(id: string): number {
  return 50 + (hashStr(id + "r") % 35);
}

const departmentOptions = [
  "All Departments",
  "Transit",
  "Community Services",
  "Corporate Support",
  "Public Works & Engineering",
  "Planning & Development",
  "CAO's Office",
  "Legislative Services",
];

function getReadinessBadge(score: number) {
  if (score >= 75)
    return (
      <span className="inline-flex items-center rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
        {score}% Ready
      </span>
    );
  if (score >= 65)
    return (
      <span className="inline-flex items-center rounded-md bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
        {score}% Ready
      </span>
    );
  return (
    <span className="inline-flex items-center rounded-md bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-700 dark:text-red-400">
      {score}% Ready
    </span>
  );
}

export default function EmployeeDirectoryPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [apiEmployees, setApiEmployees] = useState<ApiEmployee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/employees")
      .then((res) => res.json())
      .then((data) => {
        setApiEmployees(data.employees ?? []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const employees = useMemo(() => {
    return apiEmployees.map((emp) => {
      const name = `${emp.firstName} ${emp.lastName}`;
      const h = hashStr(name);
      return {
        id: emp.id,
        name,
        initials: `${emp.firstName[0]}${emp.lastName[0]}`,
        title: emp.jobTitle,
        department: emp.departmentName ?? "Unknown",
        skills: deriveSkills(emp.id),
        readiness: deriveReadiness(emp.id),
        avatarColor: avatarColors[h % avatarColors.length],
      };
    });
  }, [apiEmployees]);

  const filtered = useMemo(() => {
    return employees.filter((emp) => {
      const matchesSearch =
        search === "" ||
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.title.toLowerCase().includes(search.toLowerCase());
      const matchesDept =
        department === "All Departments" || emp.department === department;
      return matchesSearch && matchesDept;
    });
  }, [search, department, employees]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Employee Directory
        </h1>
        <p className="text-sm text-muted-foreground">
          Browse and manage {employees.length} employees across all departments
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or title..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={department} onValueChange={(val) => setDepartment(val ?? "All Departments")}>
          <SelectTrigger className="w-[220px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {departmentOptions.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {employees.length} employees
      </p>

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Loader2 className="h-8 w-8 text-primary animate-spin mb-4" />
          <p className="text-sm text-muted-foreground">Loading employees...</p>
        </div>
      )}

      {/* Employee Grid */}
      {!loading && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((emp) => (
            <Link key={emp.id} href={`/employees/${emp.id}`}>
              <Card className="cursor-pointer transition-all hover:ring-2 hover:ring-primary/20 hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex flex-col items-center text-center">
                    <Avatar className="mb-3 h-14 w-14">
                      <AvatarFallback
                        className={`${emp.avatarColor} text-base font-semibold`}
                      >
                        {emp.initials}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-semibold mb-0.5">{emp.name}</h3>
                    <p className="text-xs text-muted-foreground mb-1">
                      {emp.title}
                    </p>
                    <Badge variant="outline" className="text-xs mb-3">
                      {emp.department}
                    </Badge>
                    <div className="w-full flex items-center justify-between pt-3 border-t">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Award className="h-3 w-3" />
                        {emp.skills} skills
                      </div>
                      {getReadinessBadge(emp.readiness)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Users className="h-12 w-12 text-muted-foreground/50 mb-4" />
          <h3 className="font-medium mb-1">No employees found</h3>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
