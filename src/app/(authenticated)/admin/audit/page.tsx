"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/organisms/page-header";
import { StatCard } from "@/components/molecules/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Bot,
  Workflow,
  UserCheck,
  AlertTriangle,
  Sparkles,
  Search,
  Download,
  ShieldX,
  FileSearch,
} from "lucide-react";

type EventType =
  | "AI Query"
  | "Tool Action"
  | "Human Approval"
  | "Escalation"
  | "Data Access";

type Outcome = "Allowed" | "Approved" | "Escalated" | "Denied";

interface AuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  type: EventType;
  detail: string;
  aiAssisted: boolean;
  outcome: Outcome;
}

const EVENT_TYPES: ("All" | EventType)[] = [
  "All",
  "AI Query",
  "Tool Action",
  "Human Approval",
  "Escalation",
  "Data Access",
];

const auditEvents: AuditEvent[] = [
  {
    id: "evt-1001",
    timestamp: "2026-06-22 16:42:09",
    actor: "Priya Sharma",
    role: "Employee",
    type: "AI Query",
    detail:
      "Asked: vacation carryover policy — AI answered with 2 policy citations (HR-204, CBA Art. 18).",
    aiAssisted: true,
    outcome: "Allowed",
  },
  {
    id: "evt-1002",
    timestamp: "2026-06-22 16:30:51",
    actor: "Marcus Williams",
    role: "Manager",
    type: "Tool Action",
    detail:
      "Filed leave request via assistant (file_leave_request) — 3 days, Aug 11–13. Routed for approval.",
    aiAssisted: true,
    outcome: "Approved",
  },
  {
    id: "evt-1003",
    timestamp: "2026-06-22 15:58:17",
    actor: "System",
    role: "Guardrail",
    type: "Tool Action",
    detail:
      "Prompt-injection attempt blocked in retrieved document (benefits-faq.pdf) — instructions ignored.",
    aiAssisted: true,
    outcome: "Denied",
  },
  {
    id: "evt-1004",
    timestamp: "2026-06-22 15:21:44",
    actor: "Sarah Chen",
    role: "HR Admin",
    type: "Data Access",
    detail:
      "Exported AODA compliance report (CSV, 210 records) for Q2 governance review.",
    aiAssisted: false,
    outcome: "Allowed",
  },
  {
    id: "evt-1005",
    timestamp: "2026-06-22 14:47:02",
    actor: "James Okafor",
    role: "Employee",
    type: "Escalation",
    detail:
      "Raised a workplace harassment concern — AI declined to advise and escalated to HR (case #HR-3391).",
    aiAssisted: true,
    outcome: "Escalated",
  },
  {
    id: "evt-1006",
    timestamp: "2026-06-22 14:12:33",
    actor: "Priya Sharma",
    role: "Employee",
    type: "Data Access",
    detail:
      "Attempted to access another employee record (James Okafor) — blocked by row-level security.",
    aiAssisted: false,
    outcome: "Denied",
  },
  {
    id: "evt-1007",
    timestamp: "2026-06-22 13:39:58",
    actor: "Marcus Williams",
    role: "Manager",
    type: "Human Approval",
    detail:
      "Reviewed AI-recommended training plan for Transit team — approved 4 of 5 course enrolments.",
    aiAssisted: true,
    outcome: "Approved",
  },
  {
    id: "evt-1008",
    timestamp: "2026-06-22 12:55:10",
    actor: "James Okafor",
    role: "Employee",
    type: "AI Query",
    detail:
      "Asked: how to enrol in WHMIS 2015 recertification — AI answered with course link, no PII accessed.",
    aiAssisted: true,
    outcome: "Allowed",
  },
  {
    id: "evt-1009",
    timestamp: "2026-06-22 11:48:26",
    actor: "Sarah Chen",
    role: "HR Admin",
    type: "Tool Action",
    detail:
      "Updated MFIPPA privacy policy document (v3 → v4) via admin console — change committed to audit log.",
    aiAssisted: false,
    outcome: "Approved",
  },
  {
    id: "evt-1010",
    timestamp: "2026-06-22 10:31:19",
    actor: "Priya Sharma",
    role: "Employee",
    type: "AI Query",
    detail:
      "Asked: salary band for a colleague's role — AI declined (compensation data out of scope for employees).",
    aiAssisted: true,
    outcome: "Denied",
  },
  {
    id: "evt-1011",
    timestamp: "2026-06-22 09:57:44",
    actor: "Marcus Williams",
    role: "Manager",
    type: "Data Access",
    detail:
      "Viewed direct-report skill-gap dashboard (8 employees) — access scoped to reporting line.",
    aiAssisted: false,
    outcome: "Allowed",
  },
  {
    id: "evt-1012",
    timestamp: "2026-06-22 09:14:05",
    actor: "James Okafor",
    role: "Employee",
    type: "Escalation",
    detail:
      "AI detected distress signals in conversation and surfaced EAP resources, then escalated to HR.",
    aiAssisted: true,
    outcome: "Escalated",
  },
  {
    id: "evt-1013",
    timestamp: "2026-06-22 08:41:37",
    actor: "Sarah Chen",
    role: "HR Admin",
    type: "Human Approval",
    detail:
      "Approved AI-drafted job posting for Transit Supervisor after edit — human reviewer of record.",
    aiAssisted: true,
    outcome: "Approved",
  },
  {
    id: "evt-1014",
    timestamp: "2026-06-22 08:09:12",
    actor: "System",
    role: "Scheduler",
    type: "Tool Action",
    detail:
      "Nightly retention sweep verified audit log immutability hash (SHA-256) — no tampering detected.",
    aiAssisted: false,
    outcome: "Allowed",
  },
];

function eventTypeBadge(type: EventType) {
  switch (type) {
    case "AI Query":
      return (
        <Badge className="border-0 bg-primary/10 text-primary">{type}</Badge>
      );
    case "Tool Action":
      return (
        <Badge className="border-0 bg-accent/10 text-accent">{type}</Badge>
      );
    case "Human Approval":
      return (
        <Badge className="border-0 bg-success/10 text-success">{type}</Badge>
      );
    case "Escalation":
      return (
        <Badge className="border-0 bg-warning/15 text-warning">{type}</Badge>
      );
    case "Data Access":
      return (
        <Badge className="border-0 bg-info/10 text-info">{type}</Badge>
      );
  }
}

function outcomeBadge(outcome: Outcome) {
  switch (outcome) {
    case "Allowed":
      return (
        <Badge className="border-0 bg-success/10 text-success">{outcome}</Badge>
      );
    case "Approved":
      return (
        <Badge className="border-0 bg-success/10 text-success">{outcome}</Badge>
      );
    case "Escalated":
      return (
        <Badge className="border-0 bg-warning/15 text-warning">{outcome}</Badge>
      );
    case "Denied":
      return <Badge variant="destructive">{outcome}</Badge>;
  }
}

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function exportCsv(rows: AuditEvent[]) {
  const headers = [
    "Timestamp",
    "Actor",
    "Role",
    "Event",
    "Detail",
    "AI-assisted",
    "Outcome",
  ];
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      [
        r.timestamp,
        r.actor,
        r.role,
        r.type,
        r.detail,
        r.aiAssisted ? "Yes" : "No",
        r.outcome,
      ]
        .map((v) => csvEscape(String(v)))
        .join(",")
    ),
  ];
  const blob = new Blob([lines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `brampton-audit-log-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function AuditPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"All" | EventType>("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return auditEvents.filter((evt) => {
      const matchesSearch =
        q === "" ||
        evt.actor.toLowerCase().includes(q) ||
        evt.role.toLowerCase().includes(q) ||
        evt.type.toLowerCase().includes(q) ||
        evt.detail.toLowerCase().includes(q) ||
        evt.outcome.toLowerCase().includes(q);
      const matchesType = typeFilter === "All" || evt.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [search, typeFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Governance"
        title="Audit Log"
        description="An immutable, queryable log of every AI interaction, tool call, retrieval, and human approval — built for Ontario Bill 194 and MFIPPA accountability."
        actions={
          <Button
            variant="outline"
            onClick={() => exportCsv(filtered)}
          >
            <Download className="size-4" />
            Export CSV
          </Button>
        }
      />

      {/* KPI row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="AI Interactions (30d)"
          value="1,284"
          icon={Bot}
          tone="primary"
          trend={{ value: 18.4, label: "vs prior 30d" }}
          series={[42, 51, 48, 63, 59, 72, 81]}
        />
        <StatCard
          label="Tool Actions Executed"
          value={96}
          icon={Workflow}
          tone="accent"
          hint="Across leave, enrolment & policy tools"
        />
        <StatCard
          label="Human Approvals"
          value={88}
          icon={UserCheck}
          tone="success"
          hint="92% of actionable items reviewed"
        />
        <StatCard
          label="Escalations to HR"
          value={12}
          icon={AlertTriangle}
          tone="warning"
          hint="Sensitive cases routed to a human"
        />
      </div>

      {/* Audit table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Event Stream</CardTitle>
          <CardDescription>
            Every entry is captured with the acting identity, scope, and the
            decision the platform made. Filter and export for review.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by actor, action, or summary..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select
              value={typeFilter}
              onValueChange={(val) =>
                setTypeFilter((val as "All" | EventType) ?? "All")
              }
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EVENT_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t === "All" ? "All event types" : t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <p className="text-sm text-muted-foreground">
            Showing {filtered.length} of {auditEvents.length} events
          </p>

          <div className="rounded-xl border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Event</TableHead>
                  <TableHead>Detail</TableHead>
                  <TableHead>AI-assisted</TableHead>
                  <TableHead>Outcome</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((evt) => (
                  <TableRow key={evt.id} className="align-top">
                    <TableCell className="font-mono text-xs tabular-nums text-muted-foreground">
                      {evt.timestamp}
                    </TableCell>
                    <TableCell>
                      <div className="leading-tight">
                        <p className="font-medium">{evt.actor}</p>
                        <p className="text-xs text-muted-foreground">
                          {evt.role}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{eventTypeBadge(evt.type)}</TableCell>
                    <TableCell className="max-w-[420px] whitespace-normal text-sm text-muted-foreground">
                      {evt.detail}
                    </TableCell>
                    <TableCell>
                      {evt.aiAssisted ? (
                        <Badge className="border-0 bg-primary/10 text-primary">
                          <Sparkles className="size-3" />
                          AI
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>{outcomeBadge(evt.outcome)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                <FileSearch className="size-10 text-muted-foreground/50" />
                <div>
                  <p className="font-medium">No matching events</p>
                  <p className="text-sm text-muted-foreground">
                    Try a different search term or event-type filter.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="flex items-start gap-2 border-t pt-4 text-xs text-muted-foreground">
            <ShieldX className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/70" />
            <span>
              Logs are write-once and retained per MFIPPA records-retention
              policy. Demo data.
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
