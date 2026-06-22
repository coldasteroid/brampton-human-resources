"use client";

import { type LucideIcon, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Sparkline } from "@/components/atoms/sparkline";
import { TrendBadge } from "@/components/atoms/trend-badge";
import { IconTile } from "@/components/atoms/icon-tile";
import { type Tone, toneText } from "@/components/design/tones";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  tone?: Tone;
  trend?: { value: number; label?: string; invert?: boolean };
  /** Series powering the sparkline; omit to hide it. */
  series?: number[];
  /** Secondary line shown when no trend is supplied. */
  hint?: string;
  className?: string;
}

/**
 * Molecule — the headline KPI tile from the reference dashboard: a label, a
 * large value, a coloured delta and a tinted trend sparkline.
 */
export function StatCard({
  label,
  value,
  icon,
  tone = "primary",
  trend,
  series,
  hint,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("gap-0 transition-shadow hover:shadow-md", className)}>
      <div className="flex items-start justify-between px-(--card-spacing)">
        <div className="flex items-center gap-2.5">
          {icon && <IconTile icon={icon} tone={tone} size="sm" />}
          <span className="text-sm font-medium text-muted-foreground">
            {label}
          </span>
        </div>
        <MoreHorizontal className="size-4 text-muted-foreground/50" />
      </div>

      <div className="mt-3 px-(--card-spacing)">
        <p className="font-heading text-3xl font-bold tracking-tight tabular-nums">
          {value}
        </p>
        <div className="mt-1 min-h-5">
          {trend ? (
            <TrendBadge
              value={trend.value}
              label={trend.label}
              invert={trend.invert}
            />
          ) : (
            hint && <span className="text-xs text-muted-foreground">{hint}</span>
          )}
        </div>
      </div>

      {series && series.length > 1 && (
        <div className={cn("mt-3 h-9", toneText[tone])}>
          <Sparkline data={series} height={36} />
        </div>
      )}
    </Card>
  );
}
