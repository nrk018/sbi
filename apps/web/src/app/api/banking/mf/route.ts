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

  const { scheme, amount } = await request.json();

  const { data, error } = await supabase
    .from("mutual_fund_orders")
    .insert({
      user_id: user.id,
      scheme,
      amount,
      status: "submitted",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAudit(user.id, "mf_order", { scheme, amount });

  return NextResponse.json({ success: true, data });
}
