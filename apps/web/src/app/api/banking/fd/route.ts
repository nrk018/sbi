import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { amount, tenure_months, rate } = await request.json();

  const { data, error } = await supabase
    .from("fixed_deposits")
    .insert({
      user_id: user.id,
      amount,
      tenure_months,
      rate,
      status: "active",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAudit(user.id, "fd_application", { amount, tenure_months, rate });

  return NextResponse.json({ success: true, data });
}
