"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

interface SparklineProps {
  /** Series of numeric values, oldest → newest. Needs at least 2 points. */
  data: number[];
  className?: string;
  /** Logical drawing width (the SVG still scales to its container). */
  width?: number;
  height?: number;
  /** Render the soft gradient area beneath the line. */
  filled?: boolean;
  strokeWidth?: number;
}

/**
 * Smooth a list of points into an SVG path using a Catmull-Rom → Bézier
 * conversion. Produces the gentle curves seen on enterprise KPI sparklines.
 */
function smoothPath(points: readonly (readonly [number, number])[]): string {
  if (points.length < 2) return "";
  const d = [`M ${points[0][0]},${points[0][1]}`];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d.push(`C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2[0]},${p2[1]}`);
  }
  return d.join(" ");
}

/**
 * Atom — a tiny, axis-less trend line. Colour is inherited via `currentColor`,
 * so wrap it in any `text-*` class (or a {@link Tone}) to recolour it.
 */
export function Sparkline({
  data,
  className,
  width = 120,
  height = 36,
  filled = true,
  strokeWidth = 1.75,
}: SparklineProps) {
  const gradientId = useId();

  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = strokeWidth;
  const innerH = height - pad * 2;

  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = pad + innerH - ((value - min) / range) * innerH;
    return [x, y] as const;
  });

  const line = smoothPath(points);
  const area = `${line} L ${width},${height} L 0,${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={cn("overflow-visible", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.16} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0} />
        </linearGradient>
      </defs>
      {filled && <path d={area} fill={`url(#${gradientId})`} />}
      <path
        d={line}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
