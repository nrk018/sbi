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

  const { loan_type, amount, tenure_months, metadata } = await request.json();

  const { data, error } = await supabase
    .from("loan_applications")
    .insert({
      user_id: user.id,
      loan_type,
      amount,
      status: "submitted",
      metadata: { ...metadata, tenure_months },
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAudit(user.id, "loan_application", { loan_type, amount });

  return NextResponse.json({ success: true, data });
}
