"use client";

import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/organisms/page-header";
import { SectionHeading } from "@/components/atoms/section-heading";
import { IconTile } from "@/components/atoms/icon-tile";
import { type Tone } from "@/components/design/tones";
import {
  ShieldCheck,
  Globe,
  Lock,
  Accessibility,
  Database,
  Cpu,
  Eye,
  FileText,
  Users,
  GitBranch,
  BookOpenCheck,
  Languages,
  ScrollText,
  Download,
  CheckCircle2,
  Sparkles,
  Scale,
  Server,
} from "lucide-react";

// ── The City's five technical asks (Brampton PoC submission form) ───────────
const SCORECARD: {
  icon: typeof Globe;
  tone: Tone;
  ask: string;
  answer: string;
}[] = [
  {
    icon: Server,
    tone: "primary",
    ask: "Deployment model & data residency",
    answer:
      "Single governed Next.js platform; storage and model inference pinned to Canadian regions. PoC runs locally; production swaps to Canadian-region Postgres + managed vectors via interfaces.",
  },
  {
    icon: Accessibility,
    tone: "info",
    ask: "Accessibility",
    answer:
      "Built to AODA / WCAG 2.0 Level AA from the first component — keyboard navigation, ARIA semantics, screen-reader labels, and AA contrast. Architected for English/French and multilingual responses.",
  },
  {
    icon: Lock,
    tone: "success",
    ask: "Encryption",
    answer:
      "TLS 1.2+ in transit and AES-256 at rest. Secrets never reach the client; the server, not the model, enforces authorization. Aligned to SOC 2 and a federal Protected B mindset.",
  },
  {
    icon: Database,
    tone: "accent",
    ask: "Data handling & integration",
    answer:
      "MFIPPA-aligned data minimization, row-level security, and PII redaction in logs. A thin adapter layer fronts HRIS / LMS / intranet so we never assume a vendor — integration-agnostic by design.",
  },
  {
    icon: Cpu,
    tone: "warning",
    ask: "AI methodology & base model",
    answer:
      "Retrieval-augmented generation grounded in Brampton's policies, with Anthropic Claude (latest Opus / Sonnet) for reasoning, tool-use, and structured extraction. Deterministic fallback keeps the assistant available.",
  },
];

// ── Governance principles ───────────────────────────────────────────────────
const PRINCIPLES: {
  icon: typeof Eye;
  tone: Tone;
  title: string;
  body: string;
}[] = [
  {
    icon: Eye,
    tone: "primary",
    title: "AI disclosed, always",
    body: "Every AI surface is labelled “AI-assisted.” Users always know when a machine helped — Ontario Bill 194 transparency, built in.",
  },
  {
    icon: Users,
    tone: "accent",
    title: "Human-in-the-loop",
    body: "No autonomous decisions about employees. The AI recommends; a person approves every consequential action.",
  },
  {
    icon: BookOpenCheck,
    tone: "success",
    title: "Grounded & cited",
    body: "The assistant answers only from retrieved Brampton policy with inline citations — and says “let me connect you to HR” when unsupported.",
  },
  {
    icon: Lock,
    tone: "info",
    title: "Row-level security",
    body: "An employee can never retrieve another employee's data. Access is enforced server-side, then audited.",
  },
  {
    icon: ScrollText,
    tone: "warning",
    title: "Everything audited",
    body: "Every AI interaction, tool call, and human approval is written to a queryable, write-once audit log.",
  },
  {
    icon: Scale,
    tone: "accent",
    title: "Bias & fairness controls",
    body: "Skill-gap and recommendation outputs carry fairness review and human sign-off — documented, not assumed.",
  },
];

// ── Compliance checklist (dossier §2) ───────────────────────────────────────
const CHECKLIST: { label: string; statute: string }[] = [
  { label: "Canadian data residency — storage and model inference", statute: "Data residency" },
  { label: "Encryption in transit + at rest; secrets never client-side", statute: "Security" },
  { label: "MFIPPA-aligned data minimization; PIA artifact shipped", statute: "MFIPPA" },
  { label: "Breach-readiness toward the RROSH notification standard", statute: "MFIPPA / IPC" },
  { label: "AI use disclosed in-product", statute: "Bill 194 (EDSTA)" },
  { label: "Human-in-the-loop on every consequential decision", statute: "Bill 194" },
  { label: "Bias / fairness controls + documentation", statute: "Responsible AI" },
  { label: "WCAG 2.0 AA accessibility; French / multilingual-ready", statute: "AODA" },
  { label: "RBAC + row-level security; employees see only their own data", statute: "MFIPPA" },
  { label: "Comprehensive, queryable audit log of AI actions", statute: "Bill 194" },
  { label: "AI-in-hiring disclosure; recommender, not decider", statute: "ESA (Jan 1 2026)" },
  { label: "Controls mapped to NIST AI RMF & ISO/IEC 42001", statute: "Frameworks" },
];

const FRAMEWORKS = [
  "MFIPPA",
  "Ontario Bill 194 (EDSTA)",
  "ESA — Working for Workers",
  "AODA / WCAG 2.0 AA",
  "NIST AI RMF",
  "ISO/IEC 42001",
  "OWASP LLM Top 10 (2025)",
  "SOC 2",
];

const PIA_DOCUMENT = `PRIVACY IMPACT ASSESSMENT (PIA) — SUMMARY ARTIFACT
City of Brampton — HR Intelligence Platform (AI PoC)
Prepared under the spirit of MFIPPA and IPC Ontario guidance.

1. SYSTEM OVERVIEW
   A governed HR platform with two modules — HR Self-Service ("Ask HR")
   and Learning & Development ("Grow") — powered by Anthropic Claude.

2. PERSONAL INFORMATION COLLECTED
   Employee profile, role, skills/proficiency, training & compliance records,
   leave/benefits balances, and assistant conversation history. No more than
   necessary for the stated HR purposes (data minimization).

3. LEGAL AUTHORITY
   Collected under the authority of the Municipal Act; governed by MFIPPA.

4. DATA RESIDENCY & SECURITY
   Storage and model inference pinned to Canadian regions. TLS 1.2+ in transit,
   AES-256 at rest. RBAC + row-level security. PII redacted in logs.

5. AI GOVERNANCE (Bill 194 / EDSTA-ready)
   AI use disclosed in-product; human-in-the-loop on all consequential outputs;
   grounded + cited responses; documented risk management; queryable audit log.

6. DATA SUBJECT RIGHTS
   Access and correction supported; access events logged.

7. BREACH READINESS
   Notification designed toward the "real risk of significant harm" (RROSH) standard.

8. RESIDUAL RISK & MITIGATIONS
   Prompt injection (treated as untrusted input; layered defenses), hallucination
   (RAG grounding + "answer only from context"), cross-employee leakage (RLS).

— Demo artifact. Final PIA to be completed with the City during discovery. —`;

export default function GovernancePage() {
  const downloadPIA = () => {
    const blob = new Blob([PIA_DOCUMENT], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Brampton-HR-AI-PIA-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("PIA summary downloaded", {
      description: "MFIPPA-aligned Privacy Impact Assessment artifact.",
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Responsible AI"
        title="Trust & Governance"
        description="How this platform earns the public's trust — privacy-by-design, transparent AI, and human accountability, mapped to Ontario law."
        actions={
          <>
            <Button variant="outline" size="lg" className="gap-1.5" onClick={downloadPIA}>
              <Download className="size-4" />
              Download PIA
            </Button>
            <Button
              size="lg"
              className="gap-1.5"
              render={<a href="/admin/audit" />}
            >
              <ScrollText className="size-4" />
              View audit log
            </Button>
          </>
        }
      />

      {/* Hero posture banner */}
      <Card className="relative overflow-hidden border-0 ring-1 ring-foreground/10">
        <div className="pointer-events-none absolute inset-0 bg-aurora" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
        <CardContent className="relative z-10 flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success">
              <ShieldCheck className="size-3.5" />
              Governance is a feature, not an afterthought
            </div>
            <h2 className="font-heading text-2xl font-bold tracking-tight">
              Privacy-by-design, transparent, and{" "}
              <span className="text-gradient-brand">accountable AI</span>
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Public scrutiny of municipal AI is real. We answer it directly: every
              answer is grounded and cited, every consequential action has a human
              approver, every interaction is audited, and every employee&apos;s data
              stays their own — resident in Canada.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
            {FRAMEWORKS.map((f) => (
              <Badge
                key={f}
                variant="outline"
                className="border-foreground/15 bg-card/70 font-medium backdrop-blur-sm"
              >
                {f}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* The City's five technical asks */}
      <div className="space-y-3">
        <SectionHeading
          size="lg"
          title="The City's scorecard — answered"
          description="The five technical asks on Brampton's PoC submission form, addressed point for point."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SCORECARD.map((item) => (
            <Card key={item.ask} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={item.icon} tone={item.tone} size="md" />
                  <Badge className="gap-1 bg-success/10 text-success ring-1 ring-success/20">
                    <CheckCircle2 className="size-3" />
                    Addressed
                  </Badge>
                </div>
                <CardTitle className="mt-3 text-base">{item.ask}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Governance principles */}
      <div className="space-y-3">
        <SectionHeading
          size="lg"
          title="How our AI is governed"
          description="Six controls that run across both modules."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <Card key={p.title}>
              <CardContent className="flex gap-3.5 py-5">
                <IconTile icon={p.icon} tone={p.tone} size="md" />
                <div className="space-y-1">
                  <p className="font-medium text-foreground">{p.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Compliance checklist + model strategy */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="border-b">
            <CardTitle className="flex items-center gap-2 text-base">
              <ScrollText className="size-4 text-primary" />
              Compliance posture
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {CHECKLIST.map((c) => (
                <li key={c.label} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  <span className="text-sm leading-snug">
                    {c.label}
                    <span className="ml-1.5 rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                      {c.statute}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <IconTile icon={Cpu} tone="primary" size="sm" />
                Model strategy
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Anthropic Claude</span>{" "}
                (latest Opus / Sonnet) powers reasoning, tool-use, and structured
                extraction.
              </p>
              <p>
                Responses are grounded with retrieval-augmented generation over
                Brampton&apos;s own policies — accurate and cited, not invented.
              </p>
              <p>
                A deterministic keyword fallback keeps the assistant available even
                without a live model key.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-primary">
            <CardContent className="flex gap-3 py-4">
              <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="space-y-1.5">
                <p className="text-sm font-medium">AI disclosure notice</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  This platform uses artificial intelligence to assist HR. AI output
                  is advisory; City staff review and decide. You can always reach a
                  human in HR.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Framework alignment footer */}
      <Card className="bg-muted/30">
        <CardContent className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <IconTile icon={GitBranch} tone="neutral" size="md" />
            <div>
              <p className="text-sm font-medium">Mapped to recognized frameworks</p>
              <p className="text-xs text-muted-foreground">
                NIST AI RMF · ISO/IEC 42001 · OWASP LLM Top 10 (2025) · SOC 2
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Languages className="size-4" />
            English / French-ready
            <span className="text-border">•</span>
            <FileText className="size-4" />
            PIA artifact shipped
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
