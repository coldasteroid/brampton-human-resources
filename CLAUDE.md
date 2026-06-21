# City of Brampton HR AI Platform — POC

## Overview

Unified HR platform combining **Learning & Development** and **HR Self-Service** for the City of Brampton's AI POC program. Built to present to the mayor for contract award.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript + React 19
- **Styling**: Tailwind CSS v4 (`@theme inline`, `@custom-variant`) + shadcn/ui (base-nova style, uses `@base-ui/react`)
- **Database**: SQLite via better-sqlite3 + Drizzle ORM (compatible with Cloudflare D1)
- **AI**: Anthropic Claude API (`@anthropic-ai/sdk`) with fallback keyword responses
- **Charts**: Recharts
- **Icons**: Lucide React
- **Auth**: Demo cookie-based sessions (4 hardcoded users, password: `demo123`)

## Critical: shadcn/ui Uses base-ui, NOT Radix

- Use `render={<Component />}` prop instead of `asChild`
- `TooltipProvider` uses `delay` not `delayDuration`
- `Select.onValueChange` passes `(value: string | null, eventDetails)` — wrap with `(val) => setter(val ?? "")`
- Individual `<Tooltip>` components do NOT accept a `delay` prop

## Commands

```bash
npm run dev          # Start dev server (port 3000)
npx tsc --noEmit     # Type-check
npx drizzle-kit generate  # Generate migrations
npx drizzle-kit push      # Push schema to DB
```

## Seed the Database

```bash
curl -X POST http://localhost:3000/api/admin/seed
```

## Demo Accounts (password: demo123)

| Email | Name | Role |
|-------|------|------|
| sarah.chen@brampton.ca | Sarah Chen | HR Admin |
| marcus.williams@brampton.ca | Marcus Williams | Manager |
| priya.sharma@brampton.ca | Priya Sharma | Employee |
| james.okafor@brampton.ca | James Okafor | Employee |

## Project Structure

- `src/app/(authenticated)/` — All protected pages (dashboard, learning, chatbot, employees, analytics, admin)
- `src/app/api/` — API routes (auth, chat, employees, courses, analytics, admin/seed)
- `src/components/` — UI components (layout, dashboard, chatbot, learning)
- `src/lib/db/` — Drizzle schema (18 tables), migrations, database connection
- `src/lib/ai/` — Chat engine (Anthropic + fallback), prompts, escalation detection
- `src/data/seed/` — Seed data generators (departments, employees, courses, policies, skills)
- `data/hr-brampton.db` — SQLite database file

## Branding

- Primary blue: `oklch(0.398 0.164 265)`
- Accent red: `oklch(0.55 0.22 25)`
- Sidebar: dark blue theme
