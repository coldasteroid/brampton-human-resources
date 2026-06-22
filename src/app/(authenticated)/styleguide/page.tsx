"use client";

import {
  Users,
  ShieldCheck,
  GraduationCap,
  Target,
  CalendarClock,
  AlertTriangle,
  Palette,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/organisms/page-header";
import { AttentionPanel } from "@/components/organisms/attention-panel";
import { ActivityFeed } from "@/components/organisms/activity-feed";
import { SectionHeading } from "@/components/atoms/section-heading";
import { Sparkline } from "@/components/atoms/sparkline";
import { TrendBadge } from "@/components/atoms/trend-badge";
import { IconTile } from "@/components/atoms/icon-tile";
import { StatCard } from "@/components/molecules/stat-card";
import { AttentionTile } from "@/components/molecules/attention-tile";
import { ActivityRow } from "@/components/molecules/activity-row";
import { TrustBadge } from "@/components/molecules/trust-badge";
import { type Tone, toneText } from "@/components/design/tones";

const TONES: Tone[] = ["primary", "accent", "success", "warning", "info", "neutral"];

const brandColors = [
  { name: "Primary", className: "bg-primary", token: "oklch(0.398 0.164 265)" },
  { name: "Accent", className: "bg-accent", token: "oklch(0.55 0.22 25)" },
  { name: "Success", className: "bg-success", token: "oklch(0.55 0.17 145)" },
  { name: "Warning", className: "bg-warning", token: "oklch(0.72 0.16 65)" },
  { name: "Info", className: "bg-info", token: "oklch(0.55 0.13 230)" },
  { name: "Sidebar", className: "bg-sidebar", token: "oklch(0.22 0.08 265)" },
];

function Block({
  level,
  title,
  description,
  children,
}: {
  level: "Token" | "Atom" | "Molecule" | "Organism";
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  const levelTone: Record<string, string> = {
    Token: "bg-muted text-muted-foreground",
    Atom: "bg-primary/10 text-primary",
    Molecule: "bg-accent/10 text-accent",
    Organism: "bg-success/10 text-success",
  };
  return (
    <section className="space-y-3">
      <SectionHeading
        title={title}
        description={description}
        size="lg"
        action={
          <Badge variant="outline" className={levelTone[level]}>
            {level}
          </Badge>
        }
      />
      <Card>
        <CardContent className="p-6">{children}</CardContent>
      </Card>
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <div className="space-y-8 pb-10">
      <PageHeader
        eyebrow="Design system"
        title="Component Library"
        description="The atomic building blocks of the Brampton HR platform — tokens, atoms, molecules and organisms."
        actions={
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <Palette className="size-4" /> Atomic design
          </span>
        }
      />

      {/* TOKENS */}
      <Block level="Token" title="Brand colours" description="City of Brampton palette, expressed as oklch design tokens.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brandColors.map((c) => (
            <div key={c.name} className="space-y-2">
              <div className={`h-16 rounded-lg ring-1 ring-foreground/10 ${c.className}`} />
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="font-mono text-[10px] text-muted-foreground">{c.token}</p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block level="Token" title="Typography" description="Heading and body scale.">
        <div className="space-y-3">
          <p className="font-heading text-3xl font-bold tracking-tight">Display / 3xl bold</p>
          <p className="font-heading text-2xl font-bold tracking-tight">Page title / 2xl bold</p>
          <p className="text-base font-semibold">Section heading / base semibold</p>
          <p className="text-sm">Body text — the quick brown fox jumps over the lazy dog.</p>
          <p className="text-xs text-muted-foreground">Muted caption / xs</p>
        </div>
      </Block>

      {/* ATOMS */}
      <Block level="Atom" title="Buttons" description="Primary actions, secondary and ghost variants.">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Block>

      <Block level="Atom" title="Badges & tones" description="The shared tone vocabulary used across the system.">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          {TONES.map((tone) => (
            <IconTile key={tone} icon={ShieldCheck} tone={tone} />
          ))}
        </div>
      </Block>

      <Block level="Atom" title="Sparkline" description="Axis-less trend line — colour inherited from its tone wrapper.">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {(["primary", "success", "accent", "warning"] as Tone[]).map((tone) => (
            <div key={tone} className={`h-12 ${toneText[tone]}`}>
              <Sparkline data={[4, 6, 5, 8, 7, 10, 9, 12]} height={48} />
            </div>
          ))}
        </div>
      </Block>

      <Block level="Atom" title="Trend badge" description="Signed delta with directional colour.">
        <div className="flex flex-wrap items-center gap-6">
          <TrendBadge value={3.2} label="vs last quarter" />
          <TrendBadge value={-1.4} label="vs last year" />
          <TrendBadge value={-8} label="overdue items" invert />
        </div>
      </Block>

      {/* MOLECULES */}
      <Block level="Molecule" title="Stat card" description="KPI tile with value, delta and trend sparkline.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Employees" value="210" icon={Users} tone="primary" trend={{ value: 3.2, label: "vs Q1" }} series={[196, 200, 198, 204, 207, 210]} />
          <StatCard label="Compliance" value="89%" icon={ShieldCheck} tone="success" trend={{ value: 4.5, label: "vs last mo." }} series={[80, 82, 84, 85, 88, 89]} />
          <StatCard label="Active Learners" value="127" icon={GraduationCap} tone="accent" trend={{ value: 12.3 }} series={[98, 110, 115, 118, 122, 127]} />
          <StatCard label="Skill Readiness" value="72%" icon={Target} tone="warning" hint="Updated hourly" series={[67, 69, 70, 71, 71, 72]} />
        </div>
      </Block>

      <Block level="Molecule" title="Attention tile" description="Accent-bordered alert with a count and call to action.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AttentionTile icon={CalendarClock} count={12} title="Pending leave requests" description="Awaiting approval" tone="primary" />
          <AttentionTile icon={AlertTriangle} count={8} title="Overdue training" description="Across 3 depts" tone="warning" />
          <AttentionTile icon={Target} count={5} title="Critical skill gaps" description="Flagged by AI" tone="accent" />
        </div>
      </Block>

      <Block level="Molecule" title="Activity row & trust badge" description="A timeline entry and the governance reassurance strip.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <ActivityRow activity={{ id: 1, user: "Anita Patel", initials: "AP", action: "completed", item: "AODA Training", time: "2 hours ago", tag: "course" }} showRail />
            <ActivityRow activity={{ id: 2, user: "David Kim", initials: "DK", action: "enrolled in", item: "Leadership Essentials", time: "3 hours ago", tag: "course" }} />
          </div>
          <div className="flex items-start">
            <TrustBadge />
          </div>
        </div>
      </Block>

      {/* ORGANISMS */}
      <Block level="Organism" title="Attention panel" description="A titled band of attention tiles.">
        <AttentionPanel
          title="Needs your attention"
          items={[
            { id: "a", icon: CalendarClock, count: 12, title: "Pending leave requests", tone: "primary" },
            { id: "b", icon: AlertTriangle, count: 8, title: "Overdue training", tone: "warning" },
            { id: "c", icon: Target, count: 5, title: "Critical skill gaps", tone: "accent" },
            { id: "d", icon: ShieldCheck, count: 3, title: "Certs expiring", tone: "info" },
          ]}
        />
      </Block>

      <Block level="Organism" title="Activity feed" description="A card listing recent activity as a connected timeline.">
        <div className="max-w-md">
          <ActivityFeed
            items={[
              { id: 1, user: "Anita Patel", initials: "AP", action: "completed", item: "AODA Training", time: "2h ago", tag: "course" },
              { id: 2, user: "David Kim", initials: "DK", action: "enrolled in", item: "Leadership Essentials", time: "3h ago", tag: "course" },
              { id: 3, user: "Fatima Hassan", initials: "FH", action: "submitted", item: "Leave Request", time: "5h ago", tag: "leave" },
            ]}
            viewAllHref="/employees"
          />
        </div>
      </Block>
    </div>
  );
}
