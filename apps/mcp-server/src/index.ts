#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { createClient } from "@supabase/supabase-js";
import OpenAI from "openai";
import { z } from "zod";

const supabase = createClient(
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const TOOLS = [
  {
    name: "get_customer_profile",
    description: "Fetch customer profile and accounts",
    inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] },
  },
  {
    name: "get_transactions",
    description: "Fetch customer transactions",
    inputSchema: {
      type: "object",
      properties: { user_id: { type: "string" }, limit: { type: "number" } },
      required: ["user_id"],
    },
  },
  {
    name: "analyze_spending_patterns",
    description: "Detect salary credits, recurring bills, and spending anomalies",
    inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] },
  },
  {
    name: "detect_life_events",
    description: "Infer marriage, new child, or job change from transactions",
    inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] },
  },
  {
    name: "generate_suggestions",
    description: "Create proactive AI suggestion cards for the customer",
    inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] },
  },
  {
    name: "create_fixed_deposit",
    description: "Create a fixed deposit application",
    inputSchema: {
      type: "object",
      properties: {
        user_id: { type: "string" },
        amount: { type: "number" },
        tenure_months: { type: "number" },
        rate: { type: "number" },
      },
      required: ["user_id", "amount", "tenure_months", "rate"],
    },
  },
  {
    name: "initiate_loan_application",
    description: "Start a loan application",
    inputSchema: {
      type: "object",
      properties: {
        user_id: { type: "string" },
        loan_type: { type: "string" },
        amount: { type: "number" },
      },
      required: ["user_id", "loan_type", "amount"],
    },
  },
  {
    name: "log_audit_event",
    description: "Write an audit log entry",
    inputSchema: {
      type: "object",
      properties: {
        user_id: { type: "string" },
        action: { type: "string" },
        metadata: { type: "object" },
      },
      required: ["user_id", "action"],
    },
  },
];

async function analyzePatterns(userId: string) {
  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(90);

  const triggers = [];
  const txs = transactions || [];

  const salary = txs.find(
    (tx) => tx.type === "credit" && tx.amount >= 30000 && /salary|payroll/i.test(tx.description)
  );
  if (salary) triggers.push({ type: "salary_credit", amount: salary.amount, confidence: 0.95 });

  const marriage = txs.find((tx) => /jewel|wedding|venue/i.test(tx.description));
  if (marriage) triggers.push({ type: "marriage_detected", confidence: 0.85 });

  const child = txs.find((tx) => /hospital|maternity|baby/i.test(tx.description));
  if (child) triggers.push({ type: "new_child_detected", confidence: 0.8 });

  if (openai && txs.length > 0) {
    try {
      const res = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "Analyze transactions and return JSON { triggers: [] }" },
          { role: "user", content: JSON.stringify(txs.slice(0, 20)) },
        ],
        response_format: { type: "json_object" },
      });
      const ai = JSON.parse(res.choices[0]?.message?.content || "{}");
      return { rule_based: triggers, ai_enhanced: ai.triggers || triggers };
    } catch {
      return { rule_based: triggers };
    }
  }

  return { rule_based: triggers };
}

const server = new Server(
  { name: "sbi-banking-agent", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const a = args as Record<string, unknown>;

  try {
    switch (name) {
      case "get_customer_profile": {
        const { data: profile } = await supabase.from("profiles").select("*").eq("user_id", a.user_id).single();
        const { data: accounts } = await supabase.from("accounts").select("*").eq("user_id", a.user_id);
        return { content: [{ type: "text", text: JSON.stringify({ profile, accounts }) }] };
      }
      case "get_transactions": {
        const { data } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", a.user_id)
          .limit((a.limit as number) || 50);
        return { content: [{ type: "text", text: JSON.stringify({ transactions: data }) }] };
      }
      case "analyze_spending_patterns":
      case "detect_life_events": {
        const result = await analyzePatterns(a.user_id as string);
        return { content: [{ type: "text", text: JSON.stringify(result) }] };
      }
      case "generate_suggestions": {
        const patterns = await analyzePatterns(a.user_id as string);
        return { content: [{ type: "text", text: JSON.stringify({ patterns, message: "Use web API /api/agent/analyze for full suggestion creation" }) }] };
      }
      case "create_fixed_deposit": {
        const { data, error } = await supabase.from("fixed_deposits").insert({
          user_id: a.user_id,
          amount: a.amount,
          tenure_months: a.tenure_months,
          rate: a.rate,
          status: "draft",
        }).select().single();
        if (error) throw error;
        return { content: [{ type: "text", text: JSON.stringify(data) }] };
      }
      case "initiate_loan_application": {
        const { data, error } = await supabase.from("loan_applications").insert({
          user_id: a.user_id,
          loan_type: a.loan_type,
          amount: a.amount,
          status: "draft",
        }).select().single();
        if (error) throw error;
        return { content: [{ type: "text", text: JSON.stringify(data) }] };
      }
      case "log_audit_event": {
        await supabase.from("audit_logs").insert({
          user_id: a.user_id,
          action: a.action,
          metadata: a.metadata || {},
        });
        return { content: [{ type: "text", text: JSON.stringify({ success: true }) }] };
      }
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (err) {
    return {
      content: [{ type: "text", text: JSON.stringify({ error: String(err) }) }],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("SBI Banking MCP Server running on stdio");
}

main();
