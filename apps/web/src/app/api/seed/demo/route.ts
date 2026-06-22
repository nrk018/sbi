import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Login first" }, { status: 401 });
  }

  const admin = createServiceClient();

  await admin.from("profiles").upsert({
    user_id: user.id,
    email: user.email!,
    full_name: user.user_metadata?.full_name || "Demo User",
    marital_status: "single",
    has_children: false,
    risk_profile: "moderate",
  });

  const { data: existingAccount } = await admin
    .from("accounts")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  let accountId = existingAccount?.id;

  if (!accountId) {
    const { data: account } = await admin
      .from("accounts")
      .insert({
        user_id: user.id,
        type: "savings",
        account_number_masked: "XXXXXXXX4794",
        balance: 396584.99,
        interest_rate: 2.5,
        description: "REGULAR SB CHQ-INDIVIDUALS",
      })
      .select()
      .single();
    accountId = account?.id;
  }

  if (accountId) {
    const { count } = await admin
      .from("transactions")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    if (!count) {
      const now = new Date();
      const transactions = [
        { type: "credit", amount: 85000, description: "SALARY CREDIT - TECH CORP PVT LTD", category: "salary", daysAgo: 1 },
        { type: "credit", amount: 85000, description: "SALARY CREDIT - TECH CORP PVT LTD", category: "salary", daysAgo: 32 },
        { type: "credit", amount: 85000, description: "SALARY CREDIT - TECH CORP PVT LTD", category: "salary", daysAgo: 62 },
        { type: "debit", amount: 150000, description: "TANISHQ JEWELLERS - WEDDING COLLECTION", category: "shopping", daysAgo: 5 },
        { type: "debit", amount: 45000, description: "APOLLO HOSPITAL - MATERNITY CARE", category: "healthcare", daysAgo: 10 },
        { type: "debit", amount: 25000, description: "RENT PAYMENT", category: "rent", daysAgo: 3 },
        { type: "debit", amount: 8500, description: "BIGBASKET GROCERIES", category: "groceries", daysAgo: 2 },
        { type: "debit", amount: 15000, description: "ELECTRICITY BILL - BESCOM", category: "utilities", daysAgo: 7 },
        { type: "debit", amount: 12000, description: "SWIGGY ORDERS", category: "food", daysAgo: 4 },
        { type: "debit", amount: 35000, description: "HOME LOAN EMI", category: "emi", daysAgo: 15 },
      ];

      for (const tx of transactions) {
        const date = new Date(now);
        date.setDate(date.getDate() - tx.daysAgo);
        await admin.from("transactions").insert({
          account_id: accountId,
          user_id: user.id,
          type: tx.type,
          amount: tx.amount,
          description: tx.description,
          category: tx.category,
          created_at: date.toISOString(),
        });
      }
    }
  }

  return NextResponse.json({
    success: true,
    message: "Demo data seeded. Visit /dashboard to see AI suggestions.",
  });
}
