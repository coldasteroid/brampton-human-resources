/**
 * Shared semantic "tone" vocabulary used across atoms, molecules and organisms.
 * Keeping the tone keys in one place is what makes the design system feel
 * coherent — a `primary` icon tile, a `primary` attention tile and a `primary`
 * sparkline all read from the same source of truth.
 */
export type Tone =
  | "neutral"
  | "primary"
  | "accent"
  | "success"
  | "warning"
  | "info";

/** Soft tinted background + matching foreground — used by icon tiles & chips. */
export const toneSoft: Record<Tone, string> = {
  neutral: "bg-muted text-foreground",
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  success: "bg-success/10 text-success",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/10 text-info",
};

/** Foreground text colour only. */
export const toneText: Record<Tone, string> = {
  neutral: "text-muted-foreground",
  primary: "text-primary",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
};

/** Left accent border used by "Needs your attention" tiles. */
export const toneBorder: Record<Tone, string> = {
  neutral: "border-l-border",
  primary: "border-l-primary",
  accent: "border-l-accent",
  success: "border-l-success",
  warning: "border-l-warning",
  info: "border-l-info",
};
