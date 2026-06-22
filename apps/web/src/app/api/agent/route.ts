import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateSuggestionsForUser, handleChat } from "@/lib/agent/banking-agent";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { tool, message, params } = body;

  try {
    switch (tool) {
      case "chat": {
        const reply = await handleChat(user.id, message || "");
        return NextResponse.json({ success: true, message: reply });
      }

      case "analyze_spending_patterns":
      case "detect_life_events":
      case "generate_suggestions": {
        const result = await generateSuggestionsForUser(user.id);
        return NextResponse.json(result);
      }

      case "get_customer_profile": {
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("user_id", user.id)
          .single();
        const { data: accounts } = await supabase
          .from("accounts")
          .select("*")
          .eq("user_id", user.id);
        return NextResponse.json({ profile, accounts });
      }

      case "get_transactions": {
        const { data } = await supabase
          .from("transactions")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(params?.limit || 50);
        return NextResponse.json({ transactions: data });
      }

      case "create_fixed_deposit": {
        const { data, error } = await supabase
          .from("fixed_deposits")
          .insert({
            user_id: user.id,
            amount: params.amount,
            tenure_months: params.tenure_months,
            rate: params.rate,
            status: "draft",
          })
          .select()
          .single();
        if (error) throw error;
        return NextResponse.json({ success: true, data });
      }

      case "initiate_loan_application": {
        const { data, error } = await supabase
          .from("loan_applications")
          .insert({
            user_id: user.id,
            loan_type: params.loan_type,
            amount: params.amount,
            status: "draft",
            metadata: params.metadata || {},
          })
          .select()
          .single();
        if (error) throw error;
        return NextResponse.json({ success: true, data });
      }

      default:
        return NextResponse.json({ error: `Unknown tool: ${tool}` }, { status: 400 });
    }
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Agent error" },
      { status: 500 }
    );
  }
}
