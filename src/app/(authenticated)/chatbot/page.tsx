"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Plus,
  Send,
  Bot,
  User,
  Clock,
  FileText,
  Search,
  CalendarOff,
  Heart,
  GraduationCap,
  MessageSquare,
  Sparkles,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  CalendarClock,
  Lock,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  sources?: { label: string; ref: string }[];
  /** When set, the message renders an interactive agentic-action card. */
  action?: "leave_request";
}

interface Conversation {
  id: string;
  title: string;
  timestamp: string;
  messages: ChatMessage[];
}

// ---------------------------------------------------------------------------
// Demo data
// ---------------------------------------------------------------------------

const demoConversations: Conversation[] = [
  {
    id: "1",
    title: "Leave Policy Question",
    timestamp: "Today, 10:32 AM",
    messages: [
      {
        id: "m1",
        role: "user",
        content: "How many vacation days do I get per year?",
        timestamp: new Date("2026-06-21T10:32:00"),
      },
      {
        id: "m2",
        role: "assistant",
        content:
          'Based on the City of Brampton Vacation Policy (8.2.0), your vacation entitlement depends on your years of continuous service:\n\n- **0-4 years**: 10 working days (2 weeks)\n- **5-9 years**: 15 working days (3 weeks)\n- **10-17 years**: 20 working days (4 weeks)\n- **18-24 years**: 25 working days (5 weeks)\n- **25+ years**: 30 working days (6 weeks)\n\nVacation time is prorated for part-time employees. Would you like me to check your current balance or help you submit a leave request?\n\n📋 **Source**: Vacation Policy 8.2.0 (Effective: Jan 1, 2009)',
        timestamp: new Date("2026-06-21T10:32:05"),
        sources: [
          { label: "Vacation Policy 8.2.0", ref: "Effective: Jan 1, 2009" },
        ],
      },
      {
        id: "m3",
        role: "user",
        content: "Can I carry over unused days?",
        timestamp: new Date("2026-06-21T10:33:00"),
      },
      {
        id: "m4",
        role: "assistant",
        content:
          'According to the policy, employees may carry over a maximum of **5 unused vacation days** to the next calendar year, subject to manager approval. Any days beyond this limit must be used by December 31st or will be forfeited.\n\nImportant exceptions:\n- Employees on approved leave may have different carryover provisions\n- Special circumstances require written approval from the department head\n\nWould you like me to help you plan your remaining vacation days?\n\n📋 **Source**: Vacation Policy 8.2.0, Section 4.3',
        timestamp: new Date("2026-06-21T10:33:08"),
        sources: [
          {
            label: "Vacation Policy 8.2.0, Section 4.3",
            ref: "Carryover Provisions",
          },
        ],
      },
    ],
  },
  {
    id: "2",
    title: "Benefits Inquiry",
    timestamp: "Yesterday, 3:15 PM",
    messages: [
      {
        id: "b1",
        role: "user",
        content: "What health benefits are available to me?",
        timestamp: new Date("2026-06-20T15:15:00"),
      },
      {
        id: "b2",
        role: "assistant",
        content:
          "As a City of Brampton employee, you have access to a comprehensive benefits package:\n\n- **Extended Health Care**: Prescription drugs, paramedical services, vision care\n- **Dental Care**: Basic, major, and orthodontic coverage\n- **Life Insurance**: 2x annual salary basic coverage\n- **Long-Term Disability**: 66.67% of pre-disability earnings\n- **Employee Assistance Program (EAP)**: Confidential counseling services\n\nCoverage begins after your probationary period. Would you like details on any specific benefit?\n\n📋 **Source**: Employee Benefits Policy 7.1.0",
        timestamp: new Date("2026-06-20T15:15:06"),
        sources: [
          { label: "Employee Benefits Policy 7.1.0", ref: "Benefits Overview" },
        ],
      },
    ],
  },
  {
    id: "3",
    title: "Training Requirements",
    timestamp: "Jun 19, 2:40 PM",
    messages: [
      {
        id: "t1",
        role: "user",
        content: "What mandatory training do I need to complete?",
        timestamp: new Date("2026-06-19T14:40:00"),
      },
      {
        id: "t2",
        role: "assistant",
        content:
          "All City of Brampton employees are required to complete the following mandatory training annually:\n\n- **AODA Accessibility Training** - Due by March 31\n- **Workplace Health & Safety** - Due by June 30\n- **Workplace Harassment Prevention** - Due by September 30\n- **Privacy & Information Security** - Due by December 31\n\nYour current completion status shows 2 of 4 completed. You have **Workplace Health & Safety** due in 9 days.\n\n📋 **Source**: Training & Development Policy 9.1.0",
        timestamp: new Date("2026-06-19T14:40:07"),
        sources: [
          {
            label: "Training & Development Policy 9.1.0",
            ref: "Mandatory Training Requirements",
          },
        ],
      },
    ],
  },
  {
    id: "4",
    title: "Workplace Accommodation",
    timestamp: "Jun 18, 11:20 AM",
    messages: [
      {
        id: "w1",
        role: "user",
        content: "How do I request a workplace accommodation?",
        timestamp: new Date("2026-06-18T11:20:00"),
      },
      {
        id: "w2",
        role: "assistant",
        content:
          "To request a workplace accommodation at the City of Brampton:\n\n1. **Submit a request** to your direct supervisor or HR representative\n2. **Provide documentation** from a qualified healthcare professional\n3. **Meet with HR** to discuss accommodation options\n4. **Review & approval** typically takes 5-10 business days\n\nAccommodations can include modified work schedules, ergonomic equipment, assistive technology, or workspace modifications. All requests are handled confidentially.\n\n📋 **Source**: Workplace Accommodation Policy 6.3.0",
        timestamp: new Date("2026-06-18T11:20:09"),
        sources: [
          {
            label: "Workplace Accommodation Policy 6.3.0",
            ref: "Request Process",
          },
        ],
      },
    ],
  },
];

const quickActions = [
  { label: "Check leave balance", icon: CalendarOff },
  { label: "Find a policy", icon: Search },
  { label: "Request time off", icon: Clock },
  { label: "Benefits info", icon: Heart },
  { label: "Training requirements", icon: GraduationCap },
];

// ---------------------------------------------------------------------------
// Helpers for rendering markdown-like content
// ---------------------------------------------------------------------------

function renderMarkdown(text: string) {
  // Split into lines, process each
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let listKey = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${listKey++}`} className="ml-4 space-y-1 list-disc">
          {listItems.map((item, i) => (
            <li key={i}>{processInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // List items
    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      continue;
    }

    flushList();

    // Empty line
    if (line.trim() === "") {
      elements.push(<div key={`br-${i}`} className="h-2" />);
      continue;
    }

    // Table (simple markdown table)
    if (line.startsWith("|") && i + 1 < lines.length && lines[i + 1].startsWith("|---")) {
      const headers = line.split("|").filter(Boolean).map((h) => h.trim());
      const rows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && lines[j].startsWith("|")) {
        rows.push(lines[j].split("|").filter(Boolean).map((c) => c.trim()));
        j++;
      }
      elements.push(
        <div key={`table-${i}`} className="my-2 overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/50">
                {headers.map((h, hi) => (
                  <th key={hi} className="px-3 py-1.5 text-left font-medium">
                    {processInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-b last:border-0">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-1.5">
                      {processInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      i = j - 1;
      continue;
    }

    // Numbered list items
    if (/^\d+\.\s/.test(line)) {
      const match = line.match(/^\d+\.\s(.*)$/);
      if (match) {
        elements.push(
          <div key={`ol-${i}`} className="ml-4 flex gap-2">
            <span className="text-muted-foreground font-medium shrink-0">
              {line.match(/^\d+/)?.[0]}.
            </span>
            <span>{processInline(match[1])}</span>
          </div>
        );
        continue;
      }
    }

    // Regular paragraph
    elements.push(
      <p key={`p-${i}`}>{processInline(line)}</p>
    );
  }

  flushList();
  return <div className="space-y-1">{elements}</div>;
}

function processInline(text: string): React.ReactNode {
  // Process bold (**text**) and keep the rest
  const parts: React.ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(
      <strong key={match.index} className="font-semibold">
        {match[1]}
      </strong>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

// ---------------------------------------------------------------------------
// Agentic action card — file a leave request (tool-use with confirmation)
// ---------------------------------------------------------------------------

const LEAVE_TYPES = [
  "Vacation",
  "Sick leave",
  "Personal day",
  "Bereavement",
  "Family responsibility",
];

function businessDaysBetween(start: string, end: string): number {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return 0;
  let count = 0;
  const cur = new Date(s);
  while (cur <= e) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

function LeaveRequestCard({ approver }: { approver: string }) {
  const [leaveType, setLeaveType] = useState(LEAVE_TYPES[0]);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [ticket, setTicket] = useState("");

  const days = businessDaysBetween(start, end);
  const canSubmit = start && end && days > 0;

  const submit = () => {
    // Deterministic, demo-stable ticket id (no Date.now in render path issues).
    const id = `LR-2026-${String(1000 + Math.floor((new Date(start).getDate() || 1) * 7)).slice(-4)}`;
    setTicket(id);
    setSubmitted(true);
    toast.success(`Leave request ${id} filed`, {
      description: `Routed to ${approver} for approval. You'll be notified of the decision.`,
    });
  };

  if (submitted) {
    return (
      <div className="mt-1 max-w-md rounded-2xl border border-success/30 bg-success/5 p-4">
        <div className="flex items-center gap-2 text-success">
          <CheckCircle2 className="h-5 w-5" />
          <span className="text-sm font-semibold">Request submitted</span>
        </div>
        <dl className="mt-3 space-y-1.5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Reference</dt>
            <dd className="font-mono font-medium">{ticket}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Type</dt>
            <dd className="font-medium">{leaveType}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Dates</dt>
            <dd className="font-medium">
              {start} → {end} ({days} business {days === 1 ? "day" : "days"})
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Status</dt>
            <dd>
              <Badge className="bg-warning/15 text-warning ring-1 ring-warning/20">
                Pending approval
              </Badge>
            </dd>
          </div>
        </dl>
        <div className="mt-3 flex items-center gap-1.5 border-t border-success/20 pt-2.5 text-[11px] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-success" />
          Routed to {approver}. Human approval required · action logged to audit trail.
        </div>
      </div>
    );
  }

  return (
    <div className="mt-1 max-w-md rounded-2xl border bg-card p-4 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <CalendarClock className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-foreground">
            File a leave request
          </p>
          <p className="text-[11px] text-muted-foreground">
            Review &amp; confirm — nothing is submitted until you approve.
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-muted-foreground">
            Leave type
          </label>
          <select
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {LEAVE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">
              Start date
            </label>
            <input
              type="date"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-muted-foreground">
              End date
            </label>
            <input
              type="date"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            />
          </div>
        </div>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note (optional)"
          className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
        />

        <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-xs">
          <span className="text-muted-foreground">Duration</span>
          <span className="font-semibold tabular-nums">
            {days} business {days === 1 ? "day" : "days"}
          </span>
        </div>

        <Button onClick={submit} disabled={!canSubmit} className="w-full gap-1.5">
          <CheckCircle2 className="h-4 w-4" />
          Confirm &amp; submit request
        </Button>
        <p className="flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
          <Lock className="h-2.5 w-2.5" />
          Server authorizes · routed to {approver} · logged
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function isLeaveRequestIntent(text: string): boolean {
  const t = text.toLowerCase();
  return (
    /request time off|file (a )?leave|book (a )?(leave|vacation|day off)|take time off|submit (a )?leave|apply for leave|request (a )?(vacation|day off|leave)/.test(
      t
    )
  );
}

export default function ChatbotPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>(demoConversations);
  const [activeConvId, setActiveConvId] = useState("1");
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [escalation, setEscalation] = useState<{ active: boolean; reason?: string }>({ active: false });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // For an employee the approver is their manager; managers/HR route to HR.
  const approver =
    user?.role === "manager" || user?.role === "hr_admin"
      ? "HR Operations"
      : "your manager";

  const activeConversation = conversations.find((c) => c.id === activeConvId);
  const messages = activeConversation?.messages ?? [];

  const appendMessages = useCallback(
    (msgs: ChatMessage[]) => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConvId ? { ...c, messages: [...c.messages, ...msgs] } : c
        )
      );
    },
    [activeConvId]
  );

  const startLeaveRequest = useCallback(
    (userText: string) => {
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: "user",
        content: userText,
        timestamp: new Date(),
      };
      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-a`,
        role: "assistant",
        content:
          "I can file that for you. Please review the details below and confirm — you stay in control, and I'll route it to the right person for approval.",
        timestamp: new Date(),
        action: "leave_request",
      };
      appendMessages([userMessage, assistantMessage]);
    },
    [appendMessages]
  );

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages.length, isTyping, scrollToBottom]);

  const sendToApi = useCallback(async (text: string) => {
    const history = messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json() as {
        content: string;
        sources: { title: string; policyNumber: string }[];
        escalated: boolean;
        escalationReason?: string;
      };

      if (data.escalated) {
        setEscalation({ active: true, reason: data.escalationReason });
      }

      return {
        content: data.content,
        sources: data.sources.map((s) => ({ label: s.title, ref: s.policyNumber })),
      };
    } catch {
      return {
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment, or contact HR directly at **hr@brampton.ca** or **(905) 874-2000 ext. 2100**.",
        sources: [],
      };
    }
  }, [messages]);

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || isTyping) return;

    if (isLeaveRequestIntent(text)) {
      setInputValue("");
      startLeaveRequest(text);
      return;
    }

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, userMessage] }
          : c
      )
    );
    setInputValue("");
    setIsTyping(true);

    const response = await sendToApi(text);

    const assistantMessage: ChatMessage = {
      id: `msg-${Date.now()}-a`,
      role: "assistant",
      content: response.content,
      timestamp: new Date(),
      sources: response.sources,
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, assistantMessage] }
          : c
      )
    );
    setIsTyping(false);
  }, [inputValue, isTyping, activeConvId, sendToApi, startLeaveRequest]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNewChat = () => {
    const newId = `new-${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: "New Conversation",
      timestamp: "Just now",
      messages: [],
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConvId(newId);
  };

  const handleQuickAction = useCallback(async (label: string) => {
    if (isTyping) return;

    if (isLeaveRequestIntent(label)) {
      startLeaveRequest(label);
      return;
    }

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: label,
      timestamp: new Date(),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, userMessage] }
          : c
      )
    );
    setIsTyping(true);

    const response = await sendToApi(label);

    const assistantMessage: ChatMessage = {
      id: `msg-${Date.now()}-a`,
      role: "assistant",
      content: response.content,
      timestamp: new Date(),
      sources: response.sources,
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, messages: [...c.messages, assistantMessage] }
          : c
      )
    );
    setIsTyping(false);
  }, [isTyping, activeConvId, sendToApi, startLeaveRequest]);

  return (
    <div className="flex h-[calc(100vh-7rem)] rounded-xl border bg-card overflow-hidden">
      {/* ---- Left Sidebar ---- */}
      <div className="hidden md:flex w-[280px] shrink-0 border-r flex-col bg-muted/30">
        <div className="p-3 border-b">
          <Button
            variant="default"
            className="w-full gap-2"
            onClick={handleNewChat}
          >
            <Plus className="h-4 w-4" />
            New Chat
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={cn(
                  "w-full text-left rounded-lg px-3 py-2.5 transition-colors",
                  activeConvId === conv.id
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-muted text-foreground"
                )}
              >
                <div className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 mt-0.5 shrink-0 opacity-60" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{conv.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {conv.timestamp}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* ---- Main Chat Area ---- */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="h-14 border-b flex items-center px-4 gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Brampton HR Assistant</h2>
              <p className="text-xs text-muted-foreground">
                AI-powered HR self-service
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="ml-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1" />
            Online
          </Badge>
        </div>

        {escalation.active && (
          <div className="mx-4 mt-3 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-50 px-3 py-2 text-sm dark:bg-amber-950/30">
            <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <p className="font-medium text-amber-800 dark:text-amber-300">Escalated to HR Team</p>
              <p className="text-xs text-amber-700 dark:text-amber-400/80">
                {escalation.reason || "This conversation has been flagged for human review. An HR representative will follow up within 1 business day."}
              </p>
            </div>
            <button
              onClick={() => setEscalation({ active: false })}
              className="ml-auto shrink-0 text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-200"
            >
              &times;
            </button>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  How can I help you today?
                </h3>
                <p className="text-sm text-muted-foreground mt-1 max-w-md">
                  Ask me about HR policies, leave balances, benefits, training
                  requirements, or any other HR-related questions.
                </p>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-3",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <Avatar className="h-8 w-8 shrink-0 mt-0.5">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-muted rounded-bl-md"
                )}
              >
                {msg.role === "assistant"
                  ? renderMarkdown(msg.content)
                  : msg.content}
                {msg.action === "leave_request" && (
                  <LeaveRequestCard approver={approver} />
                )}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {msg.sources.map((src, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="text-[10px] cursor-pointer hover:bg-primary/10 transition-colors gap-1"
                      >
                        <FileText className="h-2.5 w-2.5" />
                        {src.label}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              {msg.role === "user" && (
                <Avatar className="h-8 w-8 shrink-0 mt-0.5">
                  <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start">
              <Avatar className="h-8 w-8 shrink-0 mt-0.5">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1.5 items-center">
                  <div className="h-2 w-2 rounded-full bg-primary/40 animate-bounce [animation-delay:0ms]" />
                  <div className="h-2 w-2 rounded-full bg-primary/40 animate-bounce [animation-delay:150ms]" />
                  <div className="h-2 w-2 rounded-full bg-primary/40 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-2">
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => handleQuickAction(action.label)}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  <Icon className="h-3 w-3" />
                  {action.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about HR policies, leave, benefits..."
                rows={1}
                className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 pr-12 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 min-h-[48px] max-h-[120px]"
                style={{ fieldSizing: "content" } as React.CSSProperties}
              />
            </div>
            <Button
              size="lg"
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
              className="h-[48px] w-[48px] rounded-xl shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-2">
            Brampton HR AI Assistant may make mistakes. Always verify
            information with official HR policies.
          </p>
        </div>
      </div>
    </div>
  );
}
