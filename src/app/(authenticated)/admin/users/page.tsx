"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, AlertTriangle } from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

interface UserRecord {
  id: string;
  name: string;
  email: string;
  department: string;
  role: "hr_admin" | "manager" | "employee";
  status: "active" | "inactive";
  initials: string;
}

const users: UserRecord[] = [
  { id: "u1", name: "Sarah Chen", email: "sarah.chen@brampton.ca", department: "Corporate Support", role: "hr_admin", status: "active", initials: "SC" },
  { id: "u2", name: "Michael Torres", email: "michael.torres@brampton.ca", department: "Transit", role: "manager", status: "active", initials: "MT" },
  { id: "u3", name: "Anita Patel", email: "anita.patel@brampton.ca", department: "Community Services", role: "employee", status: "active", initials: "AP" },
  { id: "u4", name: "David Kim", email: "david.kim@brampton.ca", department: "Planning & Development", role: "employee", status: "active", initials: "DK" },
  { id: "u5", name: "Fatima Hassan", email: "fatima.hassan@brampton.ca", department: "CAO Office", role: "manager", status: "active", initials: "FH" },
  { id: "u6", name: "Carlos Rodriguez", email: "carlos.rodriguez@brampton.ca", department: "Public Works", role: "employee", status: "active", initials: "CR" },
  { id: "u7", name: "Wei Zhang", email: "wei.zhang@brampton.ca", department: "Corporate Support", role: "employee", status: "active", initials: "WZ" },
  { id: "u8", name: "Priya Sharma", email: "priya.sharma@brampton.ca", department: "Legislative Services", role: "manager", status: "active", initials: "PS" },
  { id: "u9", name: "James Wilson", email: "james.wilson@brampton.ca", department: "Transit", role: "employee", status: "active", initials: "JW" },
  { id: "u10", name: "Amara Okafor", email: "amara.okafor@brampton.ca", department: "Community Services", role: "employee", status: "active", initials: "AO" },
  { id: "u11", name: "Robert Nguyen", email: "robert.nguyen@brampton.ca", department: "Public Works", role: "manager", status: "active", initials: "RN" },
  { id: "u12", name: "Lisa Thompson", email: "lisa.thompson@brampton.ca", department: "Corporate Support", role: "hr_admin", status: "active", initials: "LT" },
  { id: "u13", name: "Ahmed Al-Rashidi", email: "ahmed.alrashidi@brampton.ca", department: "Planning & Development", role: "employee", status: "inactive", initials: "AA" },
  { id: "u14", name: "Emma Dubois", email: "emma.dubois@brampton.ca", department: "CAO Office", role: "employee", status: "active", initials: "ED" },
  { id: "u15", name: "Raj Mehta", email: "raj.mehta@brampton.ca", department: "Transit", role: "employee", status: "inactive", initials: "RM" },
];

const departments = [
  "CAO Office",
  "Community Services",
  "Corporate Support",
  "Legislative Services",
  "Planning & Development",
  "Public Works",
  "Transit",
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function AdminUsersPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");
  const [filterDept, setFilterDept] = useState<string>("all");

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

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || u.role === filterRole;
    const matchesDept = filterDept === "all" || u.department === filterDept;
    return matchesSearch && matchesRole && matchesDept;
  });

  const roleBadge = (role: UserRecord["role"]) => {
    switch (role) {
      case "hr_admin":
        return (
          <Badge variant="default">
            HR Admin
          </Badge>
        );
      case "manager":
        return (
          <Badge variant="secondary">
            Manager
          </Badge>
        );
      case "employee":
        return (
          <Badge variant="outline">
            Employee
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manage Users</h1>
        <p className="text-sm text-muted-foreground">
          {users.filter((u) => u.status === "active").length} active users across{" "}
          {departments.length} departments
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterRole} onValueChange={(v) => setFilterRole(v ?? "all")}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="hr_admin">HR Admin</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="employee">Employee</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterDept} onValueChange={(v) => setFilterDept(v ?? "all")}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users table */}
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[280px]">Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Department</TableHead>
                <TableHead className="text-center">Role</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                          {u.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {u.email}
                  </TableCell>
                  <TableCell>{u.department}</TableCell>
                  <TableCell className="text-center">
                    {roleBadge(u.role)}
                  </TableCell>
                  <TableCell className="text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        u.status === "active"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          u.status === "active"
                            ? "bg-emerald-500"
                            : "bg-muted-foreground"
                        }`}
                      />
                      {u.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    <p className="text-muted-foreground">No users found.</p>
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
