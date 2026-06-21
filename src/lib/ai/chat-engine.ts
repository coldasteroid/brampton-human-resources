import Anthropic from "@anthropic-ai/sdk";
import {
  HR_ASSISTANT_SYSTEM_PROMPT,
  shouldEscalate,
  buildContextPrompt,
} from "./prompts";
import { db } from "@/lib/db";
import { policies } from "@/lib/db/schema";
import { like, or } from "drizzle-orm";

const anthropic = new Anthropic();

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatResult {
  content: string;
  sources: { title: string; policyNumber: string }[];
  escalated: boolean;
  escalationReason?: string;
}

function searchPolicies(query: string) {
  const keywords = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3);

  if (keywords.length === 0) return [];

  const conditions = keywords.map((kw) =>
    or(
      like(policies.content, `%${kw}%`),
      like(policies.title, `%${kw}%`),
      like(policies.summary, `%${kw}%`)
    )
  );

  try {
    const results = db
      .select({
        title: policies.title,
        policyNumber: policies.policyNumber,
        content: policies.content,
        category: policies.category,
      })
      .from(policies)
      .where(or(...conditions))
      .limit(5)
      .all();

    return results;
  } catch {
    return [];
  }
}

export async function processChat(
  message: string,
  history: ChatMessage[]
): Promise<ChatResult> {
  if (shouldEscalate(message)) {
    return {
      content:
        "I understand this is a sensitive matter. I've flagged your concern for our HR team, and a representative will reach out to you within **1 business day**.\n\nIn the meantime, if this is urgent, you can:\n- Contact HR directly at **hr@brampton.ca** or **(905) 874-2000 ext. 2100**\n- For emergencies, call **911**\n- Access the Employee Assistance Program (EAP) at **1-800-387-4765**\n\nYour well-being matters to us.",
      sources: [],
      escalated: true,
      escalationReason: "Sensitive topic detected requiring human HR intervention",
    };
  }

  const relevantPolicies = searchPolicies(message);
  const policyContext = buildContextPrompt(
    relevantPolicies.map((p) => ({
      content: p.content,
      title: p.title,
      policyNumber: p.policyNumber,
    }))
  );

  const systemPrompt = `${HR_ASSISTANT_SYSTEM_PROMPT}\n\n## Relevant Policy Documents\n${policyContext}`;

  const messages: Anthropic.MessageParam[] = [
    ...history.map(
      (msg) =>
        ({
          role: msg.role,
          content: msg.content,
        }) as Anthropic.MessageParam
    ),
    { role: "user", content: message },
  ];

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    });

    const content =
      response.content[0].type === "text" ? response.content[0].text : "";

    return {
      content,
      sources: relevantPolicies.map((p) => ({
        title: p.title,
        policyNumber: p.policyNumber,
      })),
      escalated: false,
    };
  } catch (error) {
    console.error("Chat engine error:", error);

    // Fallback response when API is unavailable
    return generateFallbackResponse(message, relevantPolicies);
  }
}

function generateFallbackResponse(
  message: string,
  relevantPolicies: { title: string; policyNumber: string; content: string }[]
): ChatResult {
  const lower = message.toLowerCase();

  if (lower.includes("vacation") || lower.includes("leave") || lower.includes("time off")) {
    return {
      content: `Based on the **City of Brampton Vacation Policy (8.2.0)**, your vacation entitlement depends on your years of continuous service:

- **0-4 years**: 10 working days (2 weeks)
- **5-9 years**: 15 working days (3 weeks)
- **10-17 years**: 20 working days (4 weeks)
- **18-24 years**: 25 working days (5 weeks)
- **25+ years**: 30 working days (6 weeks)

Vacation time is prorated for part-time employees. You may carry over a maximum of **5 unused vacation days** to the next calendar year, subject to manager approval.

Would you like me to help you understand any other leave entitlements?

📋 **Source**: Vacation Policy (8.2.0)`,
      sources: [{ title: "Vacation Policy", policyNumber: "8.2.0" }],
      escalated: false,
    };
  }

  if (lower.includes("hours") || lower.includes("work from home") || lower.includes("remote") || lower.includes("flexible")) {
    return {
      content: `The **Hours of Work and Disconnecting from Work Policy (HRM-200)** and the **Flexible Work Administrative Directive (HRM-180)** address your question:

**Standard Hours:**
- Office-based positions: **35 hours/week**
- Operational positions: **40 hours/week**
- Core hours: **9:00 AM to 3:00 PM**

**Flexible Work Options:**
- **Remote Work**: Working from home for all or part of the week
- **Hybrid Work**: Combination of in-office and remote days
- **Flexible Hours**: Adjusting start/end times (7:00 AM – 9:30 AM start)
- **Compressed Work Week**: Full hours in fewer days

**Right to Disconnect:** You are not expected to respond to work communications outside regular hours.

Would you like more details about applying for flexible work arrangements?

📋 **Source**: HRM-200, HRM-180`,
      sources: [
        { title: "Hours of Work and Disconnecting from Work", policyNumber: "HRM-200" },
        { title: "Flexible Work Administrative Directive", policyNumber: "HRM-180" },
      ],
      escalated: false,
    };
  }

  if (lower.includes("benefits") || lower.includes("pension") || lower.includes("retirement")) {
    return {
      content: `Here's an overview of your benefits as a City of Brampton employee:

**Pension:** All eligible employees participate in **OMERS** (Ontario Municipal Employees Retirement System). Both the City and employee contribute equal percentages of pensionable earnings.

**Health Benefits:** The City provides comprehensive health and dental coverage for eligible employees, including prescription drugs, vision care, and paramedical services.

**Retirement Planning:** The City offers annual retirement planning workshops. Employees are encouraged to begin planning at least **5 years** before their anticipated retirement date.

For specific questions about your individual benefits, please contact HR directly or review your benefits booklet on the employee portal.

📋 **Source**: Retirement Policy (10.2.0), Salary Administration Policy (HRM-210)`,
      sources: [
        { title: "Retirement Policy", policyNumber: "10.2.0" },
        { title: "Salary Administration Policy", policyNumber: "HRM-210" },
      ],
      escalated: false,
    };
  }

  if (relevantPolicies.length > 0) {
    const topPolicy = relevantPolicies[0];
    const snippet = topPolicy.content.substring(0, 500);
    return {
      content: `I found relevant information in **${topPolicy.title} (${topPolicy.policyNumber})**:\n\n${snippet}...\n\nWould you like me to explain any specific section in more detail?\n\n📋 **Source**: ${topPolicy.title} (${topPolicy.policyNumber})`,
      sources: [{ title: topPolicy.title, policyNumber: topPolicy.policyNumber }],
      escalated: false,
    };
  }

  return {
    content: `Thank you for your question. I'd be happy to help with HR-related inquiries about:

- **Leave & Vacation** — entitlements, carryover, requesting time off
- **Benefits & Pension** — health coverage, OMERS, retirement planning
- **Workplace Policies** — code of conduct, hours of work, flexible work
- **Safety & Compliance** — OH&S, workplace violence prevention
- **Training & Development** — available courses, certifications

Could you provide more details about what you'd like to know? Or you can contact HR directly at **hr@brampton.ca**.`,
    sources: [],
    escalated: false,
  };
}
