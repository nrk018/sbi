import { Suspense } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { DepositsContent } from "@/components/banking/DepositsContent";

export default function DepositsPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Deposits" }]} />
      <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
        <DepositsContent />
      </Suspense>
    </DashboardLayout>
  );
}
