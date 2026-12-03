import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Pagination } from "@/types/pagination";

interface PaginationStore {
  pagination: Pagination;
  isHydrated: boolean;
  setPagination: (pagination: Partial<Pagination>) => void;
  resetPagination: () => void;
  setHydrated: (state: boolean) => void;
}

export const usePaginationStore = create<PaginationStore>()(
  persist(
    (set) => ({
      pagination: { page: 1, limit: 10 },
      isHydrated: false,
      setPagination: (pagination) =>
        set((state) => ({
          pagination: { ...state.pagination, ...pagination },
        })),
      resetPagination: () => set({ pagination: { page: 1, limit: 10 } }),
      setHydrated: (state) => set({ isHydrated: state }),
    }),
    {
      name: "pagination-storage",
      partialize: (state) => ({ pagination: state.pagination }),
      onRehydrateStorage: () => (state) => {
        if (state) state.setHydrated(true);
      },
    },
  ),
);
