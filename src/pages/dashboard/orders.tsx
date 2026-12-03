import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { OrdersManagement } from "@/components/dashboard/OrdersManagement";

export default function OrdersPage() {
  return (
    <DashboardLayout title="Orders">
      <OrdersManagement />
    </DashboardLayout>
  );
}
