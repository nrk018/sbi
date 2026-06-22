import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProactiveSuggestionsWidget } from "@/components/ai/ProactiveSuggestionsWidget";
import { AnalyzeOnMount } from "@/components/ai/AnalyzeOnMount";
import {
  RelationshipCarousel,
  PaymentsWidget,
  UpcomingPaymentsWidget,
  FeatureBanners,
  QuickLinksSidebar,
} from "@/components/dashboard/DashboardWidgets";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let greeting = "Hello, Let's get started!";
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("user_id", user.id)
      .single();
    if (profile?.full_name) {
      greeting = `Hello ${profile.full_name.split(" ")[0]}, Let's get started!`;
    }
  }

  return (
    <DashboardLayout>
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-6">
          <p className="text-gray-700 font-medium">{greeting}</p>

          <AnalyzeOnMount />
          <ProactiveSuggestionsWidget />

          <RelationshipCarousel />

          <div className="grid md:grid-cols-2 gap-4">
            <PaymentsWidget />
            <UpcomingPaymentsWidget />
          </div>

          <FeatureBanners />

          <div
            className="rounded-2xl p-8 text-white relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 100%)" }}
          >
            <h3 className="text-xl font-bold mb-2">Home Loans</h3>
            <p className="text-sm opacity-80 mb-4">
              From renting to flexing your own home. Quick Approvals | No Hidden Charges.
            </p>
            <a
              href="/loans?type=home"
              className="inline-block bg-[var(--sbi-purple)] px-6 py-2 rounded-full text-sm font-medium"
            >
              Apply Now
            </a>
          </div>
        </div>

        <QuickLinksSidebar />
      </div>
    </DashboardLayout>
  );
}
