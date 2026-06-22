import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Tone, toneSoft } from "@/components/design/tones";

interface IconTileProps {
  icon: LucideIcon;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "size-8 rounded-md [&>svg]:size-4",
  md: "size-10 rounded-lg [&>svg]:size-5",
  lg: "size-12 rounded-xl [&>svg]:size-6",
} as const;

/**
 * Atom — a rounded, tinted container for a single icon. The visual anchor for
 * KPI cards, attention tiles and list rows.
 */
export function IconTile({
  icon: Icon,
  tone = "primary",
  size = "md",
  className,
}: IconTileProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center",
        sizeMap[size],
        toneSoft[tone],
        className
      )}
    >
      <Icon />
    </div>
  );
}
