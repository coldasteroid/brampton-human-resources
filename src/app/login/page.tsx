"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Building2, Eye, EyeOff, Loader2 } from "lucide-react";

const DEMO_ACCOUNTS = [
  {
    name: "Sarah Chen",
    role: "HR Director",
    email: "sarah.chen@brampton.ca",
    badge: "HR Admin",
  },
  {
    name: "Marcus Williams",
    role: "Transit Ops Manager",
    email: "marcus.williams@brampton.ca",
    badge: "Manager",
  },
  {
    name: "Priya Sharma",
    role: "Policy Analyst",
    email: "priya.sharma@brampton.ca",
    badge: "Employee",
  },
  {
    name: "James Okafor",
    role: "Program Coordinator",
    email: "james.okafor@brampton.ca",
    badge: "Employee",
  },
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
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-4">
      <div className="w-full max-w-5xl grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold text-lg">
              B
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                City of Brampton
              </h1>
              <p className="text-sm text-muted-foreground">
                Human Resources AI Platform
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight">
              Modernizing HR with{" "}
              <span className="text-primary">Artificial Intelligence</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              AI-powered learning pathways, skill gap analysis, and instant HR
              self-service — built for the City of Brampton&apos;s 4,100+ municipal
              employees.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border bg-card p-4">
              <div className="text-2xl font-bold text-primary">240+</div>
              <div className="text-sm text-muted-foreground">
                Skill Descriptors (OaSIS)
              </div>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <div className="text-2xl font-bold text-accent">30+</div>
              <div className="text-sm text-muted-foreground">
                HR Policies Indexed
              </div>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <div className="text-2xl font-bold text-primary">7</div>
              <div className="text-sm text-muted-foreground">
                City Departments
              </div>
            </div>
            <div className="rounded-lg border bg-card p-4">
              <div className="text-2xl font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground">
                AI HR Assistant
              </div>
            </div>
          </div>
        </div>

        <Card className="border-2">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold">Sign In</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Use a demo account or enter your credentials
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Quick Access — Demo Accounts
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleDemoLogin(account.email)}
                    className="flex flex-col items-start rounded-lg border p-3 text-left transition-colors hover:bg-secondary hover:border-primary/30"
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="text-sm font-medium">
                        {account.name}
                      </span>
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                        {account.badge}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {account.role}
                    </span>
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                <p className="text-sm text-destructive font-medium">{error}</p>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground">
              Proof of Concept — All demo accounts use password:{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono">
                demo123
              </code>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
