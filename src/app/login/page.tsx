"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Building2,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Lock,
  Globe,
  Accessibility,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const DEMO_ACCOUNTS = [
  {
    name: "Sarah Chen",
    role: "HR Director",
    email: "sarah.chen@brampton.ca",
    badge: "HR Admin",
    initials: "SC",
  },
  {
    name: "Marcus Williams",
    role: "Transit Ops Manager",
    email: "marcus.williams@brampton.ca",
    badge: "Manager",
    initials: "MW",
  },
  {
    name: "Priya Sharma",
    role: "Policy Analyst",
    email: "priya.sharma@brampton.ca",
    badge: "Employee",
    initials: "PS",
  },
  {
    name: "James Okafor",
    role: "Program Coordinator",
    email: "james.okafor@brampton.ca",
    badge: "Employee",
    initials: "JO",
  },
];

const TRUST_SIGNALS = [
  { icon: Globe, label: "Canadian data residency" },
  { icon: Lock, label: "AES-256 · TLS 1.2+" },
  { icon: Accessibility, label: "AODA / WCAG 2.0 AA" },
  { icon: ShieldCheck, label: "Human-in-the-loop AI" },
];

const STATS = [
  { value: "4,100+", label: "Municipal employees served", tone: "primary" },
  { value: "240+", label: "OaSIS skill descriptors", tone: "accent" },
  { value: "30+", label: "HR policies indexed", tone: "primary" },
  { value: "24/7", label: "AI HR assistant", tone: "accent" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = await login(email, password);
    if (success) {
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
    setLoading(false);
  }

  function handleDemoLogin(demoEmail: string) {
    setEmail(demoEmail);
    setPassword("demo123");
    setError("");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4 sm:p-6">
      {/* Layered brand backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-aurora" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl animate-float [animation-delay:-3s]" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_minmax(0,28rem)]">
        {/* Brand / value panel */}
        <div className="flex flex-col justify-center space-y-8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.3_0.13_265)] text-primary-foreground shadow-lg ring-1 ring-white/20">
              <Building2 className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                City of Brampton
              </h1>
              <p className="text-sm text-muted-foreground">
                Human Resources Intelligence Platform
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              AI Proof of Concept — Human Resources
            </div>
            <h2 className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              Modernizing HR with{" "}
              <span className="text-gradient-brand">trustworthy AI</span>
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              A single governed platform uniting{" "}
              <span className="font-medium text-foreground">
                Learning &amp; Development
              </span>{" "}
              and{" "}
              <span className="font-medium text-foreground">
                HR Self-Service
              </span>{" "}
              — grounded, cited, auditable, and built for Ontario&apos;s public
              sector.
            </p>
          </div>

          {/* Trust signals — the City's scorecard, front and centre */}
          <div className="flex flex-wrap gap-2.5">
            {TRUST_SIGNALS.map((signal) => (
              <div
                key={signal.label}
                className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground shadow-xs backdrop-blur-sm"
              >
                <signal.icon className="h-3.5 w-3.5 text-primary" />
                {signal.label}
              </div>
            ))}
          </div>

          <div className="grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border bg-card/80 p-3.5 shadow-sm backdrop-blur-sm transition-transform hover:-translate-y-0.5"
              >
                <div
                  className={
                    stat.tone === "accent"
                      ? "text-2xl font-bold text-accent"
                      : "text-2xl font-bold text-primary"
                  }
                >
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sign-in card */}
        <Card className="border-0 shadow-2xl ring-1 ring-foreground/10 backdrop-blur-xl glass">
          <CardHeader className="space-y-1 pb-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Lock className="h-4 w-4" />
              </div>
              <h3 className="text-xl font-semibold">Sign in</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Use a demo account or enter your credentials
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Quick access — demo accounts
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleDemoLogin(account.email)}
                    className={`group flex flex-col items-start rounded-xl border p-3 text-left transition-all hover:border-primary/40 hover:bg-primary/[0.04] hover:shadow-md ${
                      email === account.email
                        ? "border-primary/50 bg-primary/[0.06] ring-1 ring-primary/30"
                        : ""
                    }`}
                  >
                    <div className="flex w-full items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.3_0.13_265)] text-[10px] font-semibold text-primary-foreground">
                        {account.initials}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {account.name}
                      </span>
                    </div>
                    <div className="mt-2 flex w-full items-center justify-between">
                      <span className="truncate text-[11px] text-muted-foreground">
                        {account.role}
                      </span>
                      <span className="ml-1 shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-primary">
                        {account.badge}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  Or sign in manually
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@brampton.ca"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm font-medium text-destructive">{error}</p>
              )}

              <Button
                type="submit"
                size="lg"
                className="group w-full"
                disabled={loading}
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign in
                {!loading && (
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground">
              Proof of Concept — all demo accounts use password{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-foreground">
                demo123
              </code>
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Compliance footer — reinforces the governance wedge */}
      <div className="absolute bottom-4 left-0 right-0 z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 text-[11px] text-muted-foreground">
        <span>MFIPPA-aligned</span>
        <span className="text-border">•</span>
        <span>Ontario Bill 194 ready</span>
        <span className="text-border">•</span>
        <span>NIST AI RMF · ISO/IEC 42001</span>
        <span className="text-border">•</span>
        <span>Powered by Anthropic Claude</span>
      </div>
    </div>
  );
}
