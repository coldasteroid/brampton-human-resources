import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustBadgeProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Molecule — a reassurance strip for the government context: signals data
 * residency and the "AI assists, humans decide" governance stance.
 */
export function TrustBadge({
  title = "Data resident in Canada",
  subtitle = "AI assists. HR decides.",
  className,
}: TrustBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg border border-success/20 bg-success/5 px-3 py-2",
        className
      )}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-success/10 text-success">
        <ShieldCheck className="size-4" />
      </span>
      <div className="leading-tight">
        <p className="text-xs font-semibold text-foreground">{title}</p>
        <p className="text-[11px] text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}
