import { createClient, SupabaseClient } from "@supabase/supabase-js";
import OpenAI from "openai";
import type { Transaction, Profile } from "@sbi/shared";

export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export function getOpenAI(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

export interface DetectedTrigger {
  type: "salary_credit" | "marriage_detected" | "new_child_detected" | "spending_anomaly";
  confidence: number;
  suggested_products: string[];
  evidence: string;
}

export function detectPatternsRuleBased(transactions: Transaction[]): DetectedTrigger[] {
  const triggers: DetectedTrigger[] = [];

  const salaryCredits = transactions.filter(
    (tx) =>
      tx.type === "credit" &&
      tx.amount >= 30000 &&
      /salary|payroll|sal cr|credit salary/i.test(tx.description)
  );

  if (salaryCredits.length >= 1) {
    const latest = salaryCredits[0];
    triggers.push({
      type: "salary_credit",
      confidence: 0.95,
      suggested_products: ["FD", "MF-SIP"],
      evidence: `Salary credit of ₹${latest.amount} detected: ${latest.description}`,
    });
  }

  const jewelryTx = transactions.filter(
    (tx) => tx.type === "debit" && /jewel|jewelry|gold|tanishq|kalyan|venue|wedding/i.test(tx.description)
  );
  if (jewelryTx.length >= 1) {
    triggers.push({
      type: "marriage_detected",
      confidence: 0.85,
      suggested_products: ["Home Loan", "Joint Account"],
      evidence: `Marriage-related spending detected: ${jewelryTx[0].description}`,
    });
  }

  const childTx = transactions.filter(
    (tx) => tx.type === "debit" && /hospital|maternity|baby|pediatric|child|nursery/i.test(tx.description)
  );
  if (childTx.length >= 1) {
    triggers.push({
      type: "new_child_detected",
      confidence: 0.8,
      suggested_products: ["PPF", "Child MF SIP", "Education Loan"],
      evidence: `Child-related expense detected: ${childTx[0].description}`,
    });
  }

  return triggers;
}

export async function enhanceWithOpenAI(
  transactions: Transaction[],
  profile: Profile | null,
  ruleTriggers: DetectedTrigger[]
): Promise<DetectedTrigger[]> {
  const openai = getOpenAI();
  if (!openai) return ruleTriggers;

  const summary = transactions.slice(0, 30).map((tx) => ({
    type: tx.type,
    amount: tx.amount,
    category: tx.category,
    description: tx.description.slice(0, 50),
    date: tx.created_at.split("T")[0],
  }));

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `You are an SBI banking AI analyst. Analyze transaction patterns and detect life events.
Return JSON: { "triggers": [{ "type": "salary_credit"|"marriage_detected"|"new_child_detected"|"spending_anomaly", "confidence": 0-1, "suggested_products": [], "evidence": "brief reason" }] }
Only include triggers with confidence >= 0.6. Do not include PII.`,
        },
        {
          role: "user",
          content: JSON.stringify({
            profile: profile
              ? { marital_status: profile.marital_status, has_children: profile.has_children, risk_profile: profile.risk_profile }
              : null,
            transactions: summary,
            rule_triggers: ruleTriggers.map((t) => t.type),
          }),
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const parsed = JSON.parse(response.choices[0]?.message?.content || "{}");
    const aiTriggers: DetectedTrigger[] = parsed.triggers || [];

    const merged = [...ruleTriggers];
    for (const ai of aiTriggers) {
      if (!merged.find((r) => r.type === ai.type)) {
        merged.push(ai);
      }
    }
    return merged;
  } catch {
    return ruleTriggers;
  }
}

export function triggerToSuggestion(trigger: DetectedTrigger) {
  const map: Record<string, { title: string; body: string; cta_label: string; cta_route: string; suggestion_type: string }> = {
    salary_credit: {
      title: "Salary Credited — Invest Your Surplus",
      body: `${trigger.evidence}. Consider investing ₹20,000 in Fixed Deposit @ 7.1% p.a. or start an MF SIP.`,
      cta_label: "Explore FD",
      cta_route: "/deposits?product=fd&amount=20000&tenure=12",
      suggestion_type: "fd",
    },
    marriage_detected: {
      title: "Congratulations! Home Loan Pre-Approved",
      body: `${trigger.evidence}. You may be eligible for a Home Loan up to ₹50 Lakhs at 8.5% p.a.`,
      cta_label: "Check Eligibility",
      cta_route: "/loans?type=home&amount=2500000",
      suggestion_type: "home_loan",
    },
    new_child_detected: {
      title: "Plan for Your Child's Future",
      body: `${trigger.evidence}. Start PPF + Child MF SIP from ₹5,000/month for education planning.`,
      cta_label: "Start Planning",
      cta_route: "/investments?product=ppf&amount=5000",
      suggestion_type: "education_planning",
    },
    spending_anomaly: {
      title: "Unusual Spending Detected",
      body: trigger.evidence,
      cta_label: "View Analysis",
      cta_route: "/accounts?tab=spend",
      suggestion_type: "investment",
    },
  };

  return {
    trigger_type: trigger.type,
    ...map[trigger.type] || map.spending_anomaly,
  };
}

export async function generateSuggestionsForUser(userId: string) {
  const supabase = getSupabase();
  if (!supabase) return { success: false, error: "Supabase not configured" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", userId)
    .single();

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(90);

  if (!transactions?.length) {
    return { success: true, suggestions: [], message: "No transactions to analyze" };
  }

  const ruleTriggers = detectPatternsRuleBased(transactions as Transaction[]);
  const triggers = await enhanceWithOpenAI(
    transactions as Transaction[],
    profile as Profile | null,
    ruleTriggers
  );

  const suggestions = [];
  for (const trigger of triggers) {
    const suggestion = triggerToSuggestion(trigger);

    const { data: existing } = await supabase
      .from("ai_suggestions")
      .select("id")
      .eq("user_id", userId)
      .eq("trigger_type", trigger.type)
      .eq("status", "pending")
      .maybeSingle();

    if (existing) continue;

    const { data: inserted } = await supabase
      .from("ai_suggestions")
      .insert({
        user_id: userId,
        trigger_type: suggestion.trigger_type,
        suggestion_type: suggestion.suggestion_type,
        title: suggestion.title,
        body: suggestion.body,
        cta_label: suggestion.cta_label,
        cta_route: suggestion.cta_route,
        status: "pending",
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      })
      .select()
      .single();

    if (inserted) suggestions.push(inserted);

    await supabase.from("life_events").insert({
      user_id: userId,
      event_type: trigger.type,
      confidence: trigger.confidence,
      evidence: { description: trigger.evidence, products: trigger.suggested_products },
    });
  }

  return { success: true, suggestions, triggers };
}

export async function handleChat(userId: string, message: string): Promise<string> {
  const supabase = getSupabase();
  const openai = getOpenAI();

  let context = "";
  if (supabase) {
    const { data: profile } = await supabase.from("profiles").select("*").eq("user_id", userId).single();
    const { data: accounts } = await supabase.from("accounts").select("*").eq("user_id", userId);
    const { data: transactions } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10);

    context = JSON.stringify({ profile, accounts, recent_transactions: transactions });
  }

  if (!openai) {
    const lower = message.toLowerCase();
    if (lower.includes("salary")) {
      return "Based on your recent salary credits, I recommend investing ₹20,000 in a 12-month Fixed Deposit at 7.1% p.a. You could also start an MF SIP of ₹5,000/month. Visit Deposits or Investments to get started.";
    }
    if (lower.includes("marri") || lower.includes("home")) {
      return "Congratulations! Based on your profile, you're pre-approved for a Home Loan up to ₹50 Lakhs at 8.5% p.a. with EMI starting from ₹21,698/month for 20 years. Visit Loans > Home Loan to apply.";
    }
    if (lower.includes("child") || lower.includes("education")) {
      return "For your child's education planning, I recommend: (1) PPF account with ₹1.5L/year limit, (2) SBI Child MF SIP from ₹5,000/month, (3) Education Loan when needed. Visit Investments to start.";
    }
    return "I'm your SBI Personal Finance Manager. Ask me about salary investments, home loans, education planning, or your spending patterns.";
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content: `You are an SBI YONO Personal Finance Manager AI. Provide helpful, concise banking advice.
Available products: Fixed Deposits (7.1%), Mutual Funds, Home Loans (8.5%), Education Loans, PPF, NPS.
Customer context: ${context}
Be proactive and suggest specific SBI products with amounts when relevant.`,
      },
      { role: "user", content: message },
    ],
    temperature: 0.7,
    max_tokens: 500,
  });

  return response.choices[0]?.message?.content || "I couldn't generate a response.";
}
