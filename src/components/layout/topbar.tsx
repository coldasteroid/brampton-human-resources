"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CommandPalette } from "@/components/layout/command-palette";
import {
  Sun,
  Moon,
  Bell,
  Search,
  LogOut,
  User,
  Shield,
  Menu,
  Check,
  CalendarClock,
  AlertTriangle,
  BadgeCheck,
  Eye,
} from "lucide-react";

interface TopbarProps {
  user?: {
    name: string;
    email: string;
    role: string;
    initials: string;
  };
  onMenuClick?: () => void;
}

const ROLE_LABEL: Record<string, string> = {
  hr_admin: "HR Administrator",
  admin: "System Admin",
  manager: "Manager",
  employee: "Employee",
};

// Canonical demo account per role — "View as" re-authenticates as this user so
// the RBAC effect (nav gating, admin access) is genuine, not faked.
const ROLE_PERSONAS: { role: string; label: string; email: string; name: string }[] = [
  { role: "hr_admin", label: "HR Administrator", email: "sarah.chen@brampton.ca", name: "Sarah Chen" },
  { role: "manager", label: "Manager", email: "marcus.williams@brampton.ca", name: "Marcus Williams" },
  { role: "employee", label: "Employee", email: "priya.sharma@brampton.ca", name: "Priya Sharma" },
];

const NOTIFICATIONS = [
  {
    icon: CalendarClock,
    tone: "text-primary",
    title: "12 leave requests awaiting approval",
    time: "Updated 10 min ago",
  },
  {
    icon: AlertTriangle,
    tone: "text-warning",
    title: "8 overdue compliance trainings flagged",
    time: "Updated 1 hour ago",
  },
  {
    icon: BadgeCheck,
    tone: "text-info",
    title: "3 certifications expiring within 30 days",
    time: "Updated today",
  },
];

export function Topbar({ user, onMenuClick }: TopbarProps) {
  const { theme, setTheme } = useTheme();
  const { login } = useAuth();
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const handleSwitchRole = async (persona: (typeof ROLE_PERSONAS)[number]) => {
    if (persona.role === user?.role) return;
    const ok = await login(persona.email, "demo123");
    if (ok) {
      toast.success(`Now viewing as ${persona.label}`, {
        description: `${persona.name} — row-level access and permissions applied.`,
      });
      router.refresh();
    } else {
      toast.error("Could not switch role");
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-card/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="lg:hidden text-muted-foreground"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div className="hidden sm:flex sm:flex-col sm:justify-center">
          <h2 className="text-sm font-semibold leading-tight text-foreground">
            City of Brampton
          </h2>
          <span className="text-xs leading-tight text-muted-foreground">
            Human Resources Intelligence Platform
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Command palette trigger */}
        <button
          onClick={() => setPaletteOpen(true)}
          className="group hidden h-9 items-center gap-2 rounded-lg border bg-muted/40 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted md:flex"
        >
          <Search className="h-4 w-4" />
          <span className="pr-6">Search…</span>
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-0.5 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            ⌘K
          </kbd>
        </button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setPaletteOpen(true)}
          className="text-muted-foreground md:hidden"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </Button>

        {/* Notifications */}
        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="relative text-muted-foreground"
                aria-label="Notifications"
              />
            }
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b px-3.5 py-2.5">
              <span className="text-sm font-semibold">Notifications</span>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                3 new
              </span>
            </div>
            <div className="divide-y">
              {NOTIFICATIONS.map((n, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 px-3.5 py-3 transition-colors hover:bg-muted/50"
                >
                  <n.icon className={`mt-0.5 h-4 w-4 shrink-0 ${n.tone}`} />
                  <div className="min-w-0">
                    <p className="text-sm leading-snug text-foreground">
                      {n.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {n.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t p-1.5">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-center text-muted-foreground"
                onClick={() => router.push("/dashboard")}
              >
                View all activity
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-muted-foreground"
          aria-label="Toggle theme"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className="ml-1 flex h-11 items-center gap-2 px-2"
                />
              }
            >
              <Avatar className="h-8 w-8 ring-2 ring-primary/15">
                <AvatarFallback className="bg-gradient-to-br from-primary to-[oklch(0.3_0.13_265)] text-xs font-medium text-primary-foreground">
                  {user.initials}
                </AvatarFallback>
              </Avatar>
              <div className="hidden flex-col items-start md:flex">
                <span className="text-sm font-medium leading-tight">
                  {user.name}
                </span>
                <span className="text-xs leading-tight text-muted-foreground">
                  {ROLE_LABEL[user.role] || user.role}
                </span>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>
                <div className="flex flex-col">
                  <span>{user.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {user.email}
                  </span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Eye className="h-3 w-3" /> View as role
              </DropdownMenuLabel>
              {ROLE_PERSONAS.map((persona) => (
                <DropdownMenuItem
                  key={persona.role}
                  onClick={() => handleSwitchRole(persona)}
                >
                  <Shield className="mr-2 h-4 w-4" />
                  <span className="flex-1">{persona.label}</span>
                  {user.role === persona.role && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/governance")}>
                <User className="mr-2 h-4 w-4" />
                Trust &amp; Governance
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </header>
  );
}
