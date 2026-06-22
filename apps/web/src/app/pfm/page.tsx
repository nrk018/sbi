import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PfmChat } from "@/components/ai/PfmChat";

export default function PfmPage() {
  return (
    <DashboardLayout>
      <Breadcrumb items={[{ label: "Personal Finance Manager" }]} />
      <PfmChat />
    </DashboardLayout>
  );
}
