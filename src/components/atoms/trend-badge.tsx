import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrendBadgeProps {
  /** Percentage delta, e.g. 3.2 or -1.4. */
  value: number;
  /** Trailing context, e.g. "vs last quarter". */
  label?: string;
  /**
   * Flip the colour logic for metrics where a decrease is good
   * (e.g. overdue trainings, attrition).
   */
  invert?: boolean;
  className?: string;
}

/**
 * Atom — a signed percentage delta with directional arrow, coloured green when
 * the movement is favourable and red when it is not.
 */
export function TrendBadge({ value, label, invert, className }: TrendBadgeProps) {
  const rising = value >= 0;
  const good = invert ? value <= 0 : value >= 0;
  const Icon = rising ? ArrowUpRight : ArrowDownRight;

  return (
    <span className={cn("inline-flex items-center gap-1 text-xs", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-0.5 font-semibold",
          good ? "text-success" : "text-destructive"
        )}
      >
        <Icon className="size-3.5" />
        {value > 0 ? "+" : ""}
        {value}%
      </span>
      {label && <span className="text-muted-foreground">{label}</span>}
    </span>
  );
}
