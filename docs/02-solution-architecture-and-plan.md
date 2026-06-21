# Solution Architecture & Implementation Plan

**Product working name:** **Brampton HR Intelligence Platform** — a single governed platform with two modules:
- **Module A — HR Self-Service Assistant** ("Ask HR")
- **Module B — Learning & Development / Skills Intelligence** ("Grow")

Built to Brampton's PoC scorecard: Canadian data residency, AODA accessibility, encryption, clean integration,
and a stated model strategy (**Anthropic Claude**). See [01-research-dossier.md](01-research-dossier.md).

---

## 1. Architecture principles

1. **Governance-first** — every AI output is disclosed, cited where possible, human-approvable, and audited.
2. **Integration-agnostic** — a thin adapter layer fronts the HRIS/LMS/intranet so we never assume a vendor.
3. **Canadian-resident by design** — storage and model inference pinned to Canadian regions.
4. **Least privilege + row-level security** — users see only their own data; the server, not the model, enforces auth.
5. **Provable quality** — RAG grounding + an eval harness, not vibes.
6. **Accessible & multilingual** — WCAG 2.0 AA from the first component; French-ready.

## 2. High-level architecture

```
┌──────────────────────────── Next.js (App Router, TypeScript, Tailwind) ─────────────────────────────┐
│  UI: Ask HR chat  │  L&D dashboards  │  Admin/Governance console  │  Accessibility + i18n baked in    │
├──────────────────────────────────── API routes / Server Actions ────────────────────────────────────┤
│  Auth & RBAC  │  Audit logger  │  PII redaction  │  Rate limiting  │  AI-use disclosure middleware     │
├───────────────┬───────────────────────────────┬─────────────────────────────────────────────────────┤
│  RAG service  │  Agent/Tool-use orchestrator   │  Skills & Analytics engine                          │
│  (hybrid      │  (Claude tool calling w/        │  (skills graph, gap scoring, learning-path gen,     │
│   retrieval + │   server-enforced actions +     │   compliance tracking)                              │
│   rerank +    │   confirmation + escalation)    │                                                     │
│   citations)  │                                 │                                                     │
├───────────────┴───────────────────────────────┴─────────────────────────────────────────────────────┤
│  Anthropic Claude (messages + tool use + structured output)   │  Vector index   │  Relational store   │
├───────────────────────────────────────────────────────────────┴─────────────────┴─────────────────────┤
│  Integration adapters (interfaces): HRIS  │  LMS/Catalogue  │  Intranet/SharePoint  │  Ticketing       │
└──────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

## 3. Technology choices (and why)

- **Next.js 15 + TypeScript + App Router** — single deployable for UI + API; server components keep secrets server-side; great a11y story. (User-selected stack.)
- **Tailwind CSS + accessible component primitives** — fast, consistent, WCAG-friendly UI.
- **Anthropic Claude** (`@anthropic-ai/sdk`) — assistant reasoning, tool use, structured extraction, learning-path generation. Latest Claude models (Opus/Sonnet) per task.
- **Vector search** — start with a local/in-repo embedded index for the PoC (no external data egress); interface designed so it swaps to a Canadian-region managed vector DB in production.
- **Relational store** — Prisma + SQLite for the PoC demo (zero-config, runs anywhere a reviewer clones it); interface swaps to Postgres (Canadian region) in production.
- **Auth** — pluggable; PoC uses a seeded session/role switcher to demo RBAC + row-level security without standing up an IdP. Production: SSO/Entra ID.

> **PoC pragmatism:** SQLite + embedded vectors mean *anyone can clone and run the demo offline-ish* (only Claude calls leave the machine). The architecture is written against interfaces so the production swap to Canadian-region Postgres + managed vectors is mechanical, not a rewrite. This is called out explicitly so reviewers see the production path.

## 4. Module A — HR Self-Service Assistant ("Ask HR")

**Capabilities**
- Grounded Q&A over Brampton HR policies (RAG) with **inline citations** to policy + section.
- **Actions** via Claude tool-use: file a leave request, check leave/benefits balance, raise an HR ticket — each behind explicit confirmation + server-side authorization.
- **Escalation** to human HR with full context when confidence is low, the topic is sensitive, or the user asks.
- **Guardrails:** answer-only-from-context, "I don't know → escalate," row-level security, prompt-injection defenses, audited tool calls.

**Key flows**
1. User asks → hybrid retrieval over policy chunks → rerank → Claude answers with citations or escalates.
2. User requests an action → Claude proposes a tool call → UI shows a confirmation card → server authorizes + executes + audits.

**Evals:** groundedness, answer relevance, retrieval precision\@k, deflection rate, escalation precision.

## 5. Module B — L&D / Skills Intelligence ("Grow")

**Capabilities**
- **Skills graph**: employees↔skills (proficiency), roles↔required skills (target level), adjacency.
- **Gap analytics**: per-employee role-readiness %, team/division skill-gap heatmaps, future-skill demand.
- **Claude-personalized learning paths**: ordered, rationale'd, **constrained to the real catalogue** via RAG + validation; human approves.
- **Compliance tracking**: mandatory/role-based assignments, completion, certification expiry, reminders, audit-ready reports.
- **Workforce planning**: succession candidates, attrition/retirement risk, prioritized upskilling.

**Data model:** see dossier §4.6.

## 6. Governance & compliance layer (cross-cutting, demoable)

- **Audit console** — searchable log of every AI interaction, tool call, and human approval.
- **AI disclosure** — persistent "AI-assisted" labeling + an in-app AI transparency notice (Bill 194-ready).
- **PIA artifact** — a shipped Privacy Impact Assessment template populated for this system (MFIPPA-aligned).
- **Responsible-AI page** — data residency, encryption, human-in-the-loop, bias controls, RBAC, mapped to NIST AI RMF / ISO 42001.
- **RBAC + role switcher** — demonstrate Employee / Manager / HR Admin views and row-level security.

## 7. Build phases

| Phase | Deliverable |
|-------|-------------|
| 0 | Scaffold: Next.js+TS+Tailwind, layout, nav, theme, a11y baseline, seed data, env config |
| 1 | **Ask HR**: RAG pipeline + chat UI + citations + escalation |
| 2 | **Ask HR**: tool-use actions (leave/benefits/ticket) + confirmation + audit |
| 3 | **Grow**: skills graph + gap analytics dashboards |
| 4 | **Grow**: Claude learning-path generation + compliance tracking |
| 5 | Governance console, AI disclosure, PIA + Responsible-AI pages |
| 6 | Eval harness, README, demo script, polish, run & verify |

## 8. Demo data strategy

- Synthetic, realistic Brampton-flavoured data only — **no real PII**: ~sample employees across divisions, a set of representative HR policy documents (leave, benefits, code of conduct, accommodation), a course catalogue, role profiles with required skills, and mandatory-training requirements.

## 9. Risks & mitigations

| Risk | Mitigation |
|------|-----------|
| Hallucinated answers/courses | RAG grounding + "answer only from context" + catalogue-constrained generation + validation |
| Prompt injection via documents | Treat retrieved content as untrusted; instruction hierarchy; output filtering; least-privilege tools |
| Privacy / cross-employee leakage | Row-level security enforced server-side; PII redaction in logs |
| "Black box" perception (public scrutiny) | Citations, audit log, AI disclosure, PIA, Responsible-AI page |
| Procurement window closed | Position for follow-on RFP / full-scale contract; build precisely to PoC asks |
