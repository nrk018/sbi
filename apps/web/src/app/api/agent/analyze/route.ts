import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateSuggestionsForUser } from "@/lib/agent/banking-agent";

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await generateSuggestionsForUser(user.id);
  return NextResponse.json(result);
}
