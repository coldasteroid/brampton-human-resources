"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import { Search, FileText, AlertTriangle } from "lucide-react";

// ---------------------------------------------------------------------------
// Data - 34 Brampton HR Policies
// ---------------------------------------------------------------------------

interface Policy {
  id: string;
  title: string;
  policyNumber: string;
  category: string;
  effectiveDate: string;
  status: "active" | "under_review" | "archived";
}

const policies: Policy[] = [
  // Employment Standards
  { id: "p1", title: "Code of Conduct", policyNumber: "1.1.0", category: "Employment Standards", effectiveDate: "2022-01-01", status: "active" },
  { id: "p2", title: "Employment Equity", policyNumber: "1.2.0", category: "Employment Standards", effectiveDate: "2021-06-15", status: "active" },
  { id: "p3", title: "Conflict of Interest", policyNumber: "1.3.0", category: "Employment Standards", effectiveDate: "2020-03-01", status: "active" },
  { id: "p4", title: "Confidentiality Agreement", policyNumber: "1.4.0", category: "Employment Standards", effectiveDate: "2019-09-01", status: "active" },

  // Compensation & Benefits
  { id: "p5", title: "Compensation Framework", policyNumber: "2.1.0", category: "Compensation & Benefits", effectiveDate: "2023-01-01", status: "active" },
  { id: "p6", title: "Pay Equity", policyNumber: "2.2.0", category: "Compensation & Benefits", effectiveDate: "2022-07-01", status: "active" },
  { id: "p7", title: "Overtime & Premium Pay", policyNumber: "2.3.0", category: "Compensation & Benefits", effectiveDate: "2021-01-01", status: "active" },
  { id: "p8", title: "Pension & Retirement", policyNumber: "2.4.0", category: "Compensation & Benefits", effectiveDate: "2020-01-01", status: "under_review" },

  // Work Arrangements
  { id: "p9", title: "Hours of Work", policyNumber: "3.1.0", category: "Work Arrangements", effectiveDate: "2022-04-01", status: "active" },
  { id: "p10", title: "Flexible Work Arrangements", policyNumber: "3.2.0", category: "Work Arrangements", effectiveDate: "2023-03-01", status: "active" },
  { id: "p11", title: "Hybrid Work Policy", policyNumber: "3.3.0", category: "Work Arrangements", effectiveDate: "2023-09-01", status: "active" },
  { id: "p12", title: "Remote Work Policy", policyNumber: "3.4.0", category: "Work Arrangements", effectiveDate: "2023-01-15", status: "active" },

  // Recruitment & Staffing
  { id: "p13", title: "Recruitment & Selection", policyNumber: "4.1.0", category: "Recruitment & Staffing", effectiveDate: "2021-11-01", status: "active" },
  { id: "p14", title: "Onboarding & Orientation", policyNumber: "4.2.0", category: "Recruitment & Staffing", effectiveDate: "2022-05-01", status: "active" },
  { id: "p15", title: "Probationary Period", policyNumber: "4.3.0", category: "Recruitment & Staffing", effectiveDate: "2019-01-01", status: "active" },
  { id: "p16", title: "Internal Job Posting", policyNumber: "4.4.0", category: "Recruitment & Staffing", effectiveDate: "2020-06-01", status: "active" },

  // Attendance & Leave
  { id: "p17", title: "Attendance Management", policyNumber: "5.1.0", category: "Attendance & Leave", effectiveDate: "2022-01-01", status: "active" },
  { id: "p18", title: "Sick Leave", policyNumber: "5.2.0", category: "Attendance & Leave", effectiveDate: "2021-04-01", status: "active" },
  { id: "p19", title: "Family & Medical Leave", policyNumber: "5.3.0", category: "Attendance & Leave", effectiveDate: "2022-09-01", status: "active" },
  { id: "p20", title: "Bereavement Leave", policyNumber: "5.4.0", category: "Attendance & Leave", effectiveDate: "2020-01-01", status: "active" },

  // Health & Safety
  { id: "p21", title: "Workplace Health & Safety", policyNumber: "6.1.0", category: "Health & Safety", effectiveDate: "2023-06-01", status: "active" },
  { id: "p22", title: "Workplace Violence Prevention", policyNumber: "6.2.0", category: "Health & Safety", effectiveDate: "2022-03-01", status: "active" },
  { id: "p23", title: "Workplace Accommodation", policyNumber: "6.3.0", category: "Health & Safety", effectiveDate: "2021-08-01", status: "active" },
  { id: "p24", title: "Return to Work Program", policyNumber: "6.4.0", category: "Health & Safety", effectiveDate: "2020-10-01", status: "under_review" },
  { id: "p25", title: "Substance Abuse Policy", policyNumber: "6.5.0", category: "Health & Safety", effectiveDate: "2019-07-01", status: "active" },

  // Benefits
  { id: "p26", title: "Employee Benefits", policyNumber: "7.1.0", category: "Benefits", effectiveDate: "2023-01-01", status: "active" },
  { id: "p27", title: "Employee Assistance Program", policyNumber: "7.2.0", category: "Benefits", effectiveDate: "2022-01-01", status: "active" },
  { id: "p28", title: "Wellness Program", policyNumber: "7.3.0", category: "Benefits", effectiveDate: "2023-04-01", status: "active" },

  // Leave Policies
  { id: "p29", title: "Leave Management", policyNumber: "8.1.0", category: "Leave Policies", effectiveDate: "2022-01-01", status: "active" },
  { id: "p30", title: "Vacation Policy", policyNumber: "8.2.0", category: "Leave Policies", effectiveDate: "2009-01-01", status: "active" },
  { id: "p31", title: "Parental Leave", policyNumber: "8.3.0", category: "Leave Policies", effectiveDate: "2022-06-01", status: "active" },

  // Training & Development
  { id: "p32", title: "Training & Development", policyNumber: "9.1.0", category: "Training & Development", effectiveDate: "2023-01-01", status: "active" },
  { id: "p33", title: "Tuition Reimbursement", policyNumber: "9.2.0", category: "Training & Development", effectiveDate: "2021-09-01", status: "active" },
  { id: "p34", title: "Professional Development", policyNumber: "9.3.0", category: "Training & Development", effectiveDate: "2022-04-01", status: "under_review" },
];

const policyCategories = [
  "Employment Standards",
  "Compensation & Benefits",
  "Work Arrangements",
  "Recruitment & Staffing",
  "Attendance & Leave",
  "Health & Safety",
  "Benefits",
  "Leave Policies",
  "Training & Development",
];

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function AdminPoliciesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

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

  const filteredPolicies = policies.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.policyNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || p.category === filterCategory;
    const matchesStatus =
      filterStatus === "all" || p.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const statusBadge = (status: Policy["status"]) => {
    switch (status) {
      case "active":
        return <Badge variant="default">Active</Badge>;
      case "under_review":
        return (
          <Badge variant="secondary">
            Under Review
          </Badge>
        );
      case "archived":
        return (
          <Badge variant="outline">
            Archived
          </Badge>
        );
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Manage Policies</h1>
        <p className="text-sm text-muted-foreground">
          {policies.length} HR policies across {policyCategories.length}{" "}
          categories
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or policy number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterCategory} onValueChange={(val) => setFilterCategory(val ?? "")}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {policyCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={(val) => setFilterStatus(val ?? "")}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="under_review">Under Review</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Policies table */}
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[320px]">Policy Title</TableHead>
                <TableHead>Policy #</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Effective Date</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPolicies.map((policy) => (
                <TableRow key={policy.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                      <span className="font-medium">{policy.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                      {policy.policyNumber}
                    </code>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{policy.category}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(policy.effectiveDate)}</TableCell>
                  <TableCell className="text-center">
                    {statusBadge(policy.status)}
                  </TableCell>
                </TableRow>
              ))}
              {filteredPolicies.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    <p className="text-muted-foreground">No policies found.</p>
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
