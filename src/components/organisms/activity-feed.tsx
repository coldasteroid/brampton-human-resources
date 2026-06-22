import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityRow, type ActivityItem } from "@/components/molecules/activity-row";
import { cn } from "@/lib/utils";

interface ActivityFeedProps {
  items: ActivityItem[];
  title?: string;
  /** "View all" footer link target. */
  viewAllHref?: string;
  className?: string;
}

/**
 * Organism — a titled card listing recent activity as a connected timeline,
 * with an optional "view all" footer link.
 */
export function ActivityFeed({
  items,
  title = "Recent activity",
  viewAllHref,
  className,
}: ActivityFeedProps) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {items.map((activity, i) => (
            <ActivityRow
              key={activity.id}
              activity={activity}
              showRail={i < items.length - 1}
            />
          ))}
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            View all activity
            <ArrowRight className="size-3.5" />
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
