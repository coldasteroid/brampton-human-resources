import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface ActivityItem {
  id: string | number;
  user: string;
  initials: string;
  action: string;
  item: string;
  time: string;
  tag?: string;
}

interface ActivityRowProps {
  activity: ActivityItem;
  /** Draw the connecting timeline rail to the next row. */
  showRail?: boolean;
  className?: string;
}

/**
 * Molecule — a single entry in an activity feed: who did what, when, with an
 * optional category tag and timeline rail.
 */
export function ActivityRow({ activity, showRail, className }: ActivityRowProps) {
  return (
    <div className={cn("relative flex gap-3", className)}>
      {showRail && (
        <span
          aria-hidden
          className="absolute left-4 top-9 bottom-0 w-px -translate-x-1/2 bg-border"
        />
      )}
      <Avatar className="size-8 shrink-0">
        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
          {activity.initials}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-0.5 pb-1">
        <p className="text-sm leading-snug">
          <span className="font-medium text-foreground">{activity.user}</span>{" "}
          <span className="text-muted-foreground">{activity.action}</span>{" "}
          <span className="font-medium text-foreground">{activity.item}</span>
        </p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{activity.time}</span>
          {activity.tag && (
            <Badge variant="outline" className="px-1.5 py-0 text-[10px] capitalize">
              {activity.tag}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
