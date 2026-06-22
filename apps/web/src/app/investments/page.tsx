import { Suspense } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { InvestmentsContent } from "@/components/banking/InvestmentsContent";

export default function InvestmentsPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Investments" }]} />
      <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
        <InvestmentsContent />
      </Suspense>
    </DashboardLayout>
  );
}
