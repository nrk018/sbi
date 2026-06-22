import { UtilityBar } from "./UtilityBar";
import { MainNav } from "./MainNav";
import { createClient } from "@/lib/supabase/server";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export async function DashboardLayout({ children }: DashboardLayoutProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let initials = "NR";
  let name = "My Profile";

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("user_id", user.id)
      .single();

    if (profile?.full_name) {
      name = profile.full_name;
      const parts = profile.full_name.split(" ");
      initials = parts
        .map((p: string) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    } else if (user.email) {
      initials = user.email.slice(0, 2).toUpperCase();
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--sbi-bg)" }}>
      <UtilityBar />
      <MainNav userInitials={initials} userName={name} />
      <main className="sbi-container py-4">{children}</main>
    </div>
  );
}
