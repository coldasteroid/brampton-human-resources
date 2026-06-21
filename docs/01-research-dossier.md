# Research Dossier — City of Brampton AI HR Modernization

**Prepared for:** AI Proof of Concept (PoC) Program response — Human Resources use cases
**Date:** June 2026
**Scope:** Two HR use cases from Brampton's AI PoC catalogue — *HR Learning & Development* and *HR Self-Service*

> This dossier grounds the solution we are building. Every major claim is cited. Where a fact could not be
> verified, it is explicitly flagged as an assumption to validate with the City.

---

## 1. The opportunity: Brampton's AI Proof of Concept Program

In late 2025 the City of Brampton launched a **two-year Artificial Intelligence Proof of Concept (PoC)
Program** inviting **Canadian-based AI companies, startups, and research institutions** to submit prototypes
that can "improve service delivery, optimize internal operations and enhance decision-making" across City
departments. ([brampton.ca/AI-POC](https://www.brampton.ca/EN/City-Hall/AI-POC))

The program catalogue lists **~12 use cases**. Two are Human Resources:

| # | Use case | One-line intent |
|---|----------|-----------------|
| 6 | **HR Learning & Development** | Personalized learning journeys, skill-gap analytics, automated training recommendations, mandatory/role-based completion tracking |
| 7 | **HR Self-Service** | Intranet AI assistant: policies, leave requests, benefits; automate routine inquiries/transactions; escalate complex cases to HR |

Other catalogue items (useful context for cross-sell and shared platform value): Building Permit Pre-Screening,
Zoning Review, Financial Forecasting, Development Charges monitoring, 311 Self-Serve Agent, Proactive
Enforcement Response, Administrative Penalty System modernization, Pothole Detection, Customer Service
Financial Monitoring. ([brampton.ca/AI-POC](https://www.brampton.ca/EN/City-Hall/AI-POC))

### What the City explicitly asks vendors to address

The submission form requires applicants to describe, per solution:
- **Deployment model and data residency location**
- **Accessibility** and **encryption** methods
- **Data handling and integration** approach
- **AI methodology and base model**
- **Implementation cost estimate** and quantified benefits (cost reduction, efficiency, CX)

Personal information on the form is collected "under the authority of the Municipal Act."
([Proof-of-Concept-Submission](https://www.brampton.ca/EN/City-Hall/AI-POC/Pages/Proof-of-Concept-Submission.aspx))

> **These five technical asks are our scorecard.** Our build is deliberately structured to demonstrate every
> one of them: Canadian data residency, AODA accessibility, encryption, clean integration boundaries, and a
> clearly stated model strategy (Anthropic Claude).

### Timeline & status reality check

- **Submission deadline:** November 13, 2025 — **now closed**. Evaluation by the City's IT Division is ongoing;
  "selected vendors will be announced upon completion of the evaluation process."
  ([brampton.ca/AI-POC](https://www.brampton.ca/EN/City-Hall/AI-POC))
- **Implication for us:** the formal intake window has passed. A working, compliance-aware prototype still has
  three concrete uses: (1) being ready if the City reopens intake or runs a follow-on RFP; (2) positioning for
  the **full-scale implementation contract** that follows a successful PoC; (3) a direct, credible approach to
  HR/IT leadership. The PoC catalogue tells us *exactly* what they want — we should build to it precisely.
- **Public scrutiny:** local journalism has criticized the program for unclear costs, privacy, and
  discrimination safeguards. ([The Pointer, 2026-03-11](https://thepointer.com/article/2026-03-11/brampton-studying-ai-for-city-business-residents-in-the-dark-about-costs-privacy-discrimination-concerns))
  **This is leverage:** a proposal that leads with transparency, privacy-by-design, and bias controls directly
  answers the City's reputational risk. We make governance a feature, not an afterthought.

### Brampton organizational context (to validate)

- Brampton is one of Canada's largest cities (~700k+ residents) with a correspondingly large municipal
  workforce (full-time, part-time, seasonal, unionized — typically CUPE plus fire/transit associations).
  **Exact headcount, HRIS/HCM, LMS, and intranet platform were not verifiable from public sources and must be
  confirmed during discovery.** Design assumption: a Microsoft-centric environment (M365 / SharePoint
  intranet / Azure) is most likely for a municipality of this size — our integration layer is built to be
  HRIS-agnostic regardless.

---

## 2. Regulatory & compliance landscape (Ontario municipality)

This is the part most vendors get wrong and the part the City is most nervous about. Treat it as a hard
design constraint, not paperwork.

### 2.1 Privacy — MFIPPA & PIAs

- Municipal employee personal information is governed by **MFIPPA** (Municipal Freedom of Information and
  Protection of Privacy Act). **Bill 194's privacy-impact-assessment (PIA) and breach-notification duties were
  added to *FIPPA* (provincial), and Schedule 2 did *not* extend equivalent statutory updates to *MFIPPA***.
  However, Ontario's IPC explicitly advises municipalities to **proactively conduct PIAs** anyway to manage
  risk and maintain public trust.
  ([IPC: FIPPA/MFIPPA updates](https://www.ipc.on.ca/en/resources/fippa-mfippa-updates),
  [IPC: Bill 194 FAQ](https://www.ipc.on.ca/en/resources/bill-194-strengthening-cyber-security-and-building-trust-public-sector-act/frequently-asked-questions-schedule-2-bill-194fippa-amendments))
- **Design consequence:** ship a **PIA template/artifact** with the product, minimize personal data, support
  data-subject access, and log access. Breach notification standard to design toward: **"real risk of
  significant harm" (RROSH)**. ([Dentons](https://www.dentonsdata.com/ontarios-new-public-sector-cybersecurity-and-ai-law-now-in-force-what-public-and-private-sector-organizations-need-to-know/))

### 2.2 AI governance — Ontario Bill 194 (EDSTA)

- **Bill 194, *Strengthening Cyber Security and Building Trust in the Public Sector Act, 2024*** received Royal
  Assent Nov 2024. Its **Enhancing Digital Security and Trust Act (EDSTA)** creates regulation-making power over
  **public-sector AI use** (transparency, accountability, risk management, possibly human oversight), with the
  detail to come via regulations. AI is defined broadly (OECD-style): a machine-based system that infers from
  input to produce predictions, content, recommendations, or decisions.
  ([IPC: Bill 194](https://www.ipc.on.ca/en/resources/bill-194-strengthening-cyber-security-and-building-trust-public-sector-act),
  [McCarthy Tétrault](https://www.mccarthy.ca/en/insights/blogs/techlex/ontario-bill-194-strengthening-cyber-security-and-building-trust-in-the-public-sector),
  [Norton Rose Fulbright](https://www.nortonrosefulbright.com/en-ca/knowledge/publications/77cb7a90/ontario-government-introduces-new-bill-for-strengthening-cyber-security-and-for-responsible-ai))
- **Design consequence:** build for **transparency (disclose AI use), human-in-the-loop on consequential
  outputs, documented risk management, and auditability** so the product is "regulation-ready" as EDSTA
  regulations land.

### 2.3 Employment law — AI disclosure in hiring (ESA)

- As of **January 1, 2026**, Ontario's *Employment Standards Act* (via the Working for Workers package)
  requires employers with **25+ employees** to **disclose use of AI to screen, assess, or select applicants**
  in publicly advertised job postings. Internal postings are currently out of scope; a simple statement that AI
  is used suffices.
  ([Osler](https://www.osler.com/en/insights/blogs/employment-and-labour-law-blog/ai-in-hiring-ontario-employers-grappling-with-new-job-posting-disclosure-requirement/),
  [Littler](https://www.littler.com/news-analysis/asap/canada-new-ontario-job-posting-requirements-force-january-1-2026),
  [Hicks Morley](https://hicksmorley.com/2025/12/16/new-year-new-rules-ontario-job-posting-requirements-take-effect-january-1-2026/))
- **Relevance:** our L&D module recommends upskilling and flags internal mobility — it must **not** drift into
  unautomated hiring/selection decisions. We keep AI as **recommender/decision-support with a human approver**,
  and surface an explicit "AI-assisted" label everywhere, future-proofing for scope expansion.

### 2.4 Accessibility & language — AODA / WCAG / French

- Public-facing and internal digital services must meet **AODA** with **WCAG 2.0 Level AA** as the operative
  bar. Build accessibility in from the first component (keyboard nav, contrast, ARIA, screen-reader support).
- Ontario context warrants **French-language support**; Brampton is also highly multilingual, so the assistant
  should be **architected for multilingual responses**.

### 2.5 Security & data residency

- The City's own form asks for **data residency location** and **encryption** — signal that **Canadian data
  residency** and strong crypto are expected.
- **Design targets:** data and AI inference in **Canadian regions**; encryption in transit (TLS 1.2+) and at
  rest (AES-256); role-based + row-level access control; full audit logging; alignment with **SOC 2** and the
  federal **Protected B** mindset for sensitive employee data.

### Compliance checklist (design against this)

- [ ] Canadian data residency for storage **and** model inference
- [ ] Encryption in transit + at rest; secrets never client-side
- [ ] MFIPPA-aligned data minimization; PIA artifact shipped
- [ ] Breach-readiness toward RROSH notification standard
- [ ] AI use disclosed in-product (Bill 194 transparency)
- [ ] Human-in-the-loop on every consequential decision (no autonomous decisions about employees)
- [ ] Bias/fairness controls + documentation for skill-gap & recommendation outputs
- [ ] WCAG 2.0 AA accessibility; multilingual/French-ready
- [ ] RBAC + row-level security so employees only see their own data
- [ ] Comprehensive, queryable audit log of AI actions and human approvals
- [ ] Map controls to **NIST AI RMF** and **ISO/IEC 42001** for credibility

---

## 3. HR Self-Service assistant — market & architecture

### 3.1 Competitive landscape

| Platform | Strength | Weakness / our wedge |
|----------|----------|----------------------|
| ServiceNow HR Service Delivery | Deep workflow/ticketing, enterprise scale | Costly, heavy implementation, generic AI; not municipality-tuned |
| Leena AI / Moveworks / Espressive | Mature HR/IT virtual agents, many integrations | US-centric data handling; data-residency & MFIPPA friction |
| Microsoft Copilot for HR | Native to M365/SharePoint | General-purpose; weak HR domain grounding & governance evidence |
| Workday Assistant | Tight HRIS coupling | Only valuable if Workday is the HRIS (unconfirmed at Brampton) |

**Our wedge:** Canadian-resident, governance-first, citation-grounded assistant purpose-built for a *municipal*
HR context, integration-agnostic, with auditability and privacy as first-class, demonstrable features.

### 3.2 RAG architecture (grounded policy Q&A)

Standard, proven pattern — *retrieval-augmented generation* grounds Claude in Brampton's actual HR policies so
answers are accurate and **cited**, not hallucinated:

1. **Ingest** HR policy docs → clean → **chunk** (semantic/heading-aware, with overlap), preserve source +
   section metadata.
2. **Embed** chunks → store in a **vector index**; keep a **keyword index** too.
3. **Hybrid retrieval** (semantic + keyword) → **rerank** → pass top-k as grounded context.
4. **Generate** with Claude, instructed to **answer only from retrieved context, cite the source section, and
   say "I don't know / let me connect you to HR" when unsupported** — then escalate.
5. **Evaluate** with the **RAG Triad**: context relevance, groundedness/faithfulness, answer relevance.
   ([Promptfoo: OWASP LLM Top 10](https://www.promptfoo.dev/docs/red-team/owasp-llm-top-10/),
   [OWASP Top 10 for LLM Apps 2025](https://owasp.org/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf))

### 3.3 Agentic actions (transactions, safely)

Beyond answering, the assistant **acts** via **Claude tool-use** — file a leave request, check a benefits
balance, raise an HR ticket. Guardrails:
- **Explicit user confirmation** before any state-changing action.
- **Server-side authorization** on every tool (the model proposes; the server enforces).
- **Audit log** of every tool call, parameters, approval, and outcome.
- **Human-in-the-loop / escalation** for anything sensitive or low-confidence.

### 3.4 Security & privacy (OWASP LLM Top 10, 2025)

Prompt Injection is the **#1** LLM risk for the second edition running; defense must be **layered**: input
validation + output filtering, least-privilege tools, human-in-the-loop on sensitive ops, and treating
retrieved documents as untrusted. We also enforce **row-level security** (an employee can never retrieve
another employee's data through the assistant), **PII redaction in logs**, and **deterministic validation** of
the model's structured outputs.
([OWASP LLM01: Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/),
[Mend: 2025 OWASP Top 10 for LLM](https://www.mend.io/blog/2025-owasp-top-10-for-llm-applications-a-quick-guide/))

### 3.5 Evaluation metrics

Groundedness/faithfulness, answer relevance, retrieval precision\@k, **deflection rate** (queries resolved
without human), **escalation precision**, and CSAT. Ship an eval harness so quality is provable, not asserted.

---

## 4. L&D & skill-gap platform — market & architecture

### 4.1 Competitive landscape

| Platform | Strength | Weakness / our wedge |
|----------|----------|----------------------|
| **Docebo** (Canadian) | Strong AI LMS, Canadian vendor | Catalogue/LMS-centric; lighter municipal workforce-planning analytics |
| Cornerstone OnDemand | Mature skills + learning suite | Heavy, expensive, complex to tailor |
| SAP SuccessFactors / Workday Skills Cloud | Deep HRIS-native skills graphs | Only if you live in that HRIS; costly |
| Degreed / EdCast / 360Learning / Sana | Modern content/skills experiences | Content-experience focus; thinner on municipal compliance training + planning |

**Our wedge:** a focused **skills-graph + gap-analytics + Claude-personalized learning paths** product wired to
**mandatory/role-based compliance tracking** — the exact triad Brampton named — with governance baked in and no
forced rip-and-replace of an existing LMS.

### 4.2 Skills taxonomy foundation

- Adopt an open, machine-readable skills taxonomy so we speak a standard language: **Lightcast Open Skills**
  (34,000+ skills, unique IDs, refreshed biweekly; categories→subcategories) and/or **ESCO**; align occupations
  to **NOC 2021** (Canada's national occupation classification).
  ([Lightcast Open Skills](https://lightcast.io/open-skills),
  [Lightcast taxonomy blog](https://lightcast.io/resources/blog/open-skills-taxonomy))
- Layer in the **Government of Canada "Skills for Success"** framework (9 foundational skills incl. Digital,
  Problem Solving, Collaboration, Adaptability) for public-sector foundational-skill alignment.

### 4.3 Skills-graph & gap-analytics methodology

- **Skills graph:** employees ↔ skills (with **proficiency levels**), roles ↔ required skills (with target
  levels), skill **adjacency** for mobility/recommendations.
- **Gap scoring:** required-vs-current per skill, weighted to **role-readiness %**; aggregate to team/division
  to surface **organizational skill gaps** and **future-skill demand**.
- **Workforce planning:** succession candidates, attrition/retirement risk, and prioritized upskilling plans —
  the "strategic, data-driven workforce planning" the City asked for.

### 4.4 AI personalization with Claude

- **Skill extraction** from job descriptions / resumes / role profiles (structured output → taxonomy IDs).
- **Personalized learning-path generation**: given a person's gaps, role target, and the course catalogue,
  Claude proposes an ordered path with rationale (RAG over the catalogue so it only recommends real courses).
- **Content curation**: summarize/tag/dedupe catalogue items; map courses → skills automatically.
- **Pitfalls to control:** hallucinated courses (→ constrain to catalogue via RAG + validation), biased
  recommendations (→ fairness review + human approval), over-trust (→ always "AI-assisted," human signs off).

### 4.5 Compliance training tracking

Mandatory + role-based training assignment, completion tracking, certification expiry, automated reminders, and
**audit-ready compliance reporting** — directly answering the City's "improving compliance reporting accuracy"
benefit.

### 4.6 Core data model (entities)

`Employee, Role, Skill, Proficiency, EmployeeSkill, RoleRequiredSkill, Course, CourseSkill, Enrollment,
Completion, Certification, LearningPath, LearningPathItem, TrainingRequirement (mandatory/role-based),
ComplianceRecord, AuditEvent`.

---

## 5. Why a unified platform (our strategic framing)

Both use cases share the same backbone: **Canadian-resident, governed, Claude-powered** services over **employee
+ HR-content data**, behind **RBAC + audit**, on a modern **Next.js + TypeScript** stack. Proposing **one
governed platform with two modules** (not two disconnected tools) signals lower total cost, consistent
governance, and a roadmap that can absorb the City's *other* PoC use cases (e.g., the 311 agent reuses the same
RAG + tool-use core). That is the story that wins the full-scale contract after the PoC.

---

## 6. Open questions for City discovery

1. Current **HRIS/HCM**, **LMS**, and **intranet** platforms? (drives integration adapters)
2. Exact **workforce size** and **union** composition? (drives data model + change management)
3. Required **data-residency** posture — Canadian region sufficient, or on-prem/sovereign-cloud?
4. Existing **AI governance / responsible-AI policy** to conform to?
5. Priority languages beyond English/French?
6. Source-of-truth **policy corpus** for the assistant, and **course catalogue** for L&D?

---

## 7. Source list

- City of Brampton — AI PoC Program: https://www.brampton.ca/EN/City-Hall/AI-POC
- City of Brampton — PoC Submission: https://www.brampton.ca/EN/City-Hall/AI-POC/Pages/Proof-of-Concept-Submission.aspx
- The Pointer (2026-03-11) — public scrutiny of Brampton AI: https://thepointer.com/article/2026-03-11/brampton-studying-ai-for-city-business-residents-in-the-dark-about-costs-privacy-discrimination-concerns
- IPC Ontario — Bill 194: https://www.ipc.on.ca/en/resources/bill-194-strengthening-cyber-security-and-building-trust-public-sector-act
- IPC Ontario — FIPPA/MFIPPA updates: https://www.ipc.on.ca/en/resources/fippa-mfippa-updates
- IPC Ontario — Bill 194 / FIPPA amendments FAQ: https://www.ipc.on.ca/en/resources/bill-194-strengthening-cyber-security-and-building-trust-public-sector-act/frequently-asked-questions-schedule-2-bill-194fippa-amendments
- Dentons — Ontario public-sector cyber & AI law in force: https://www.dentonsdata.com/ontarios-new-public-sector-cybersecurity-and-ai-law-now-in-force-what-public-and-private-sector-organizations-need-to-know/
- McCarthy Tétrault — Bill 194 analysis: https://www.mccarthy.ca/en/insights/blogs/techlex/ontario-bill-194-strengthening-cyber-security-and-building-trust-in-the-public-sector
- Norton Rose Fulbright — Ontario AI/cyber bill: https://www.nortonrosefulbright.com/en-ca/knowledge/publications/77cb7a90/ontario-government-introduces-new-bill-for-strengthening-cyber-security-and-for-responsible-ai
- Osler — AI in hiring disclosure (ESA): https://www.osler.com/en/insights/blogs/employment-and-labour-law-blog/ai-in-hiring-ontario-employers-grappling-with-new-job-posting-disclosure-requirement/
- Littler — Ontario job-posting rules in force Jan 1 2026: https://www.littler.com/news-analysis/asap/canada-new-ontario-job-posting-requirements-force-january-1-2026
- Hicks Morley — 2026 job-posting requirements: https://hicksmorley.com/2025/12/16/new-year-new-rules-ontario-job-posting-requirements-take-effect-january-1-2026/
- Lightcast Open Skills: https://lightcast.io/open-skills
- Lightcast Open Skills taxonomy (blog): https://lightcast.io/resources/blog/open-skills-taxonomy
- OWASP Top 10 for LLM Applications 2025 (PDF): https://owasp.org/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf
- OWASP LLM01 Prompt Injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- Promptfoo — OWASP LLM Top 10 (RAG Triad): https://www.promptfoo.dev/docs/red-team/owasp-llm-top-10/
- Mend — 2025 OWASP Top 10 for LLM: https://www.mend.io/blog/2025-owasp-top-10-for-llm-applications-a-quick-guide/
