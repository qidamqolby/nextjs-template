import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Filter } from "@/types/filter";

interface FilterStore {
  filter: Filter;
  isHydrated: boolean;
  setFilter: (filter: Partial<Filter>) => void;
  resetFilter: () => void;
  setHydrated: (state: boolean) => void;
}

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      filter: {},
      isHydrated: false,
      setFilter: (filter) =>
        set((state) => ({
          filter: { ...state.filter, ...filter },
        })),
      resetFilter: () => set({ filter: {} }),
      setHydrated: (state) => set({ isHydrated: state }),
    }),
    {
      name: "filter-storage",
      partialize: (state) => ({ filter: state.filter }),
      onRehydrateStorage: () => (state) => {
        if (state) state.setHydrated(true);
      },
    },
  ),
);
