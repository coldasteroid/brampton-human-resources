"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Route,
  BarChart3,
  MessageSquare,
  Users,
  TrendingUp,
  LineChart,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  ClipboardCheck,
  FileText,
  UserCog,
  Building2,
  Palette,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  children?: { label: string; href: string; icon: React.ElementType }[];
  roles?: string[];
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Learning & Development",
    href: "/learning",
    icon: GraduationCap,
    children: [
      { label: "Course Catalog", href: "/learning/catalog", icon: BookOpen },
      { label: "Learning Paths", href: "/learning/paths", icon: Route },
      {
        label: "Skill Gap Analysis",
        href: "/learning/skill-gaps",
        icon: BarChart3,
      },
      {
        label: "Compliance",
        href: "/learning/compliance",
        icon: ClipboardCheck,
      },
    ],
  },
  {
    label: "HR Assistant",
    href: "/chatbot",
    icon: MessageSquare,
  },
  {
    label: "Employees",
    href: "/employees",
    icon: Users,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: TrendingUp,
    children: [
      {
        label: "Workforce Planning",
        href: "/analytics/workforce",
        icon: Building2,
      },
      {
        label: "Training Effectiveness",
        href: "/analytics/training",
        icon: LineChart,
      },
    ],
  },
  {
    label: "Admin",
    href: "/admin",
    icon: Settings,
    roles: ["hr_admin", "admin"],
    children: [
      { label: "Manage Courses", href: "/admin/courses", icon: BookOpen },
      { label: "Manage Policies", href: "/admin/policies", icon: FileText },
      { label: "Manage Users", href: "/admin/users", icon: UserCog },
    ],
  },
  {
    label: "Design System",
    href: "/styleguide",
    icon: Palette,
    roles: ["hr_admin", "admin"],
  },
];

interface SidebarProps {
  userRole?: string;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ userRole = "employee", mobileOpen = false, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([
    "Learning & Development",
  ]);

  const toggleGroup = (label: string) => {
    setExpandedGroups((prev) =>
      prev.includes(label)
        ? prev.filter((g) => g !== label)
        : [...prev, label]
    );
  };

  const isActive = (href: string) => pathname === href;
  const isGroupActive = (item: NavItem) =>
    pathname.startsWith(item.href) ||
    item.children?.some((c) => pathname === c.href);

  const filteredItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(userRole)
  );

  const renderNav = (isMobile: boolean) => (
    <ul className="space-y-1">
      {filteredItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        const groupActive = isGroupActive(item);
        const expanded = expandedGroups.includes(item.label);

        if (item.children) {
          return (
            <li key={item.label}>
              {!isMobile && collapsed ? (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Link
                        href={item.href}
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-md mx-auto transition-colors",
                          groupActive
                            ? "bg-sidebar-accent text-sidebar-primary"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        )}
                      />
                    }
                  >
                    <Icon className="h-5 w-5" />
                  </TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              ) : (
                <>
                  <button
                    onClick={() => toggleGroup(item.label)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      groupActive
                        ? "text-sidebar-primary"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        expanded && "rotate-90"
                      )}
                    />
                  </button>
                  {expanded && (
                    <ul className="mt-1 space-y-1 pl-4">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const childActive = isActive(child.href);
                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={isMobile ? onMobileClose : undefined}
                              className={cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                                childActive
                                  ? "bg-sidebar-accent text-sidebar-primary font-medium"
                                  : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                              )}
                            >
                              <ChildIcon className="h-4 w-4 shrink-0" />
                              <span>{child.label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              )}
            </li>
          );
        }

        return (
          <li key={item.href}>
            {!isMobile && collapsed ? (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      href={item.href}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-md mx-auto transition-colors",
                        active
                          ? "bg-sidebar-accent text-sidebar-primary"
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      )}
                    />
                  }
                >
                  <Icon className="h-5 w-5" />
                </TooltipTrigger>
                <TooltipContent side="right" className="font-medium">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            ) : (
              <Link
                href={item.href}
                onClick={isMobile ? onMobileClose : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );

  const header = (
    <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground font-bold text-sm">
        B
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-semibold tracking-tight">
          Brampton HR
        </span>
        <span className="text-xs text-sidebar-foreground/60">
          AI Platform
        </span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300",
          collapsed ? "w-16" : "w-64"
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground font-bold text-sm">
            B
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                Brampton HR
              </span>
              <span className="text-xs text-sidebar-foreground/60">
                AI Platform
              </span>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-4">
          {renderNav(false)}
        </nav>

        <div className="border-t border-sidebar-border p-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="h-10 w-10 mx-auto text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </aside>

      {/* Mobile sidebar (Sheet) */}
      <Sheet open={mobileOpen} onOpenChange={(open) => !open && onMobileClose?.()}>
        <SheetContent side="left" showCloseButton={false} className="w-64 p-0 bg-sidebar text-sidebar-foreground">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          {header}
          <nav className="flex-1 overflow-y-auto px-2 py-4">
            {renderNav(true)}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
