import { Suspense } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { LoansContent } from "@/components/banking/LoansContent";

export default function LoansPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Loans" }]} />
      <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading...</div>}>
        <LoansContent />
      </Suspense>
    </DashboardLayout>
  );
}
