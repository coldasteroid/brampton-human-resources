import Link from "next/link";
import { type LucideIcon, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconTile } from "@/components/atoms/icon-tile";
import { type Tone, toneBorder } from "@/components/design/tones";
import { cn } from "@/lib/utils";

interface AttentionTileProps {
  icon: LucideIcon;
  count: number | string;
  title: string;
  description?: string;
  tone?: Tone;
  /** CTA — renders as a link when `href` is set, otherwise a button. */
  ctaLabel?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Molecule — a "Needs your attention" tile: a count, a short label and a CTA,
 * marked with a coloured left border that signals urgency by {@link Tone}.
 */
export function AttentionTile({
  icon: Icon,
  count,
  title,
  description,
  tone = "primary",
  ctaLabel = "Review now",
  href,
  onClick,
  className,
}: AttentionTileProps) {
  const cta = (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover/attention:text-primary">
      {ctaLabel}
      <ArrowRight className="size-3.5 transition-transform group-hover/attention:translate-x-0.5" />
    </span>
  );

  const body = (
    <Card
      size="sm"
      className={cn(
        "group/attention h-full justify-between border-l-4 transition-shadow hover:shadow-md",
        toneBorder[tone],
        (href || onClick) && "cursor-pointer",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
        <div>
          <p className="font-heading text-2xl font-bold tracking-tight tabular-nums">
            {count}
          </p>
          <p className="mt-0.5 text-sm font-medium text-foreground">{title}</p>
          {description && (
            <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <IconTile icon={Icon} tone={tone} size="sm" />
      </div>
      <div className="px-(--card-spacing)">{cta}</div>
    </Card>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {body}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="block h-full w-full text-left">
        {body}
      </button>
    );
  }
  return body;
}
