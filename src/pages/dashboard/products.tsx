import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { ProductsManagement } from "@/components/dashboard/ProductsManagement";

export default function ProductsPage() {
  return (
    <DashboardLayout title="Products">
      <ProductsManagement />
    </DashboardLayout>
  );
}
