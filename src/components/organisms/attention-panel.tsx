import { type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/atoms/section-heading";
import { AttentionTile } from "@/components/molecules/attention-tile";
import { type Tone } from "@/components/design/tones";
import { cn } from "@/lib/utils";

export interface AttentionItem {
  id: string;
  icon: LucideIcon;
  count: number | string;
  title: string;
  description?: string;
  tone?: Tone;
  ctaLabel?: string;
  href?: string;
}

interface AttentionPanelProps {
  items: AttentionItem[];
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Organism — the "Needs your attention" band: a titled section wrapping a
 * responsive grid of {@link AttentionTile} molecules.
 */
export function AttentionPanel({
  items,
  title = "Needs your attention",
  description,
  className,
}: AttentionPanelProps) {
  return (
    <section className={cn("space-y-3", className)}>
      <SectionHeading title={title} description={description} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => (
          <AttentionTile
            key={item.id}
            icon={item.icon}
            count={item.count}
            title={item.title}
            description={item.description}
            tone={item.tone}
            ctaLabel={item.ctaLabel}
            href={item.href}
          />
        ))}
      </div>
    </section>
  );
}
