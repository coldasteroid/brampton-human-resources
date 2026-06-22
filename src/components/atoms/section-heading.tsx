import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** Optional trailing slot (links, buttons, filters). */
  action?: React.ReactNode;
  /** Visual weight: `lg` for page sections, `md` for card headers. */
  size?: "md" | "lg";
  className?: string;
}

/**
 * Atom — a consistent title / description / action header used to introduce a
 * section or card.
 */
export function SectionHeading({
  title,
  description,
  action,
  size = "md",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="space-y-0.5">
        <h2
          className={cn(
            "font-heading font-semibold tracking-tight text-foreground",
            size === "lg" ? "text-lg" : "text-base"
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
