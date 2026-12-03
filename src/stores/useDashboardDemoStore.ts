import { create } from "zustand";
import {
  initialDashboardOrders,
  initialDashboardProducts,
  type DashboardOrderStatus,
  type DashboardProduct,
} from "@/components/dashboard/dashboardDemoData";

type DashboardDemoStore = {
  products: DashboardProduct[];
  orders: typeof initialDashboardOrders;
  addProduct: (product: Omit<DashboardProduct, "id">) => void;
  updateProduct: (product: DashboardProduct) => void;
  setProductsStock: (productIds: string[], stock: number) => void;
  updateOrderStatus: (orderId: string, status: DashboardOrderStatus) => void;
};

export const useDashboardDemoStore = create<DashboardDemoStore>((set) => ({
  products: initialDashboardProducts,
  orders: initialDashboardOrders,
  addProduct: (product) =>
    set((state) => ({
      products: [{ ...product, id: "P-" + Date.now() }, ...state.products],
    })),
  updateProduct: (product) =>
    set((state) => ({
      products: state.products.map((current) =>
        current.id === product.id ? product : current,
      ),
    })),
  setProductsStock: (productIds, stock) =>
    set((state) => ({
      products: state.products.map((product) =>
        productIds.includes(product.id) ? { ...product, stock } : product,
      ),
    })),
  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, status } : order,
      ),
    })),
}));
