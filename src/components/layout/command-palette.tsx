"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import {
  LayoutDashboard,
  BookOpen,
  Route,
  BarChart3,
  ClipboardCheck,
  MessageSquare,
  Users,
  Building2,
  LineChart,
  Shield,
  ScrollText,
  Settings,
  FileText,
  UserCog,
} from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NAV = [
  {
    heading: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "HR Assistant", href: "/chatbot", icon: MessageSquare },
      { label: "Employees", href: "/employees", icon: Users },
    ],
  },
  {
    heading: "Learning & Development",
    items: [
      { label: "Course Catalog", href: "/learning/catalog", icon: BookOpen },
      { label: "Learning Paths", href: "/learning/paths", icon: Route },
      { label: "Skill Gap Analysis", href: "/learning/skill-gaps", icon: BarChart3 },
      { label: "Compliance Training", href: "/learning/compliance", icon: ClipboardCheck },
    ],
  },
  {
    heading: "Analytics",
    items: [
      { label: "Workforce Planning", href: "/analytics/workforce", icon: Building2 },
      { label: "Training Effectiveness", href: "/analytics/training", icon: LineChart },
    ],
  },
  {
    heading: "Governance & Admin",
    items: [
      { label: "Trust & Governance", href: "/governance", icon: Shield },
      { label: "Audit Log", href: "/admin/audit", icon: ScrollText },
      { label: "Manage Courses", href: "/admin/courses", icon: BookOpen },
      { label: "Manage Policies", href: "/admin/policies", icon: FileText },
      { label: "Manage Users", href: "/admin/users", icon: UserCog },
      { label: "Admin Console", href: "/admin", icon: Settings },
    ],
  },
] as const;

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search pages, modules, tools…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {NAV.map((group) => (
          <CommandGroup key={group.heading} heading={group.heading}>
            {group.items.map((item) => (
              <CommandItem
                key={item.href}
                value={`${item.label} ${group.heading}`}
                onSelect={() => go(item.href)}
              >
                <item.icon className="text-muted-foreground" />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
