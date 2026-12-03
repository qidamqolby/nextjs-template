import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import type { Filter } from "@/types/filter";
import type { Pagination } from "@/types/pagination";
import { useFilterStore } from "@/stores/useFilter";
import { usePaginationStore } from "@/stores/usePagination";

function filterSignature(filter: Filter) {
  return JSON.stringify(
    Object.entries(filter)
      .filter(([key]) => key !== "currentPath")
      .sort(([a], [b]) => a.localeCompare(b)),
  );
}

export function usePageFilter(
  initialPagination: Pagination,
  initialFilter: Filter,
) {
  const router = useRouter();
  const { filter, setFilter, resetFilter } = useFilterStore();
  const { pagination, setPagination, resetPagination } = usePaginationStore();
  const previousFilter = useRef<string | null>(null);

  useEffect(() => {
    if (!router.isReady) return;
    const currentPath = router.asPath.split("?")[0];
    if (useFilterStore.getState().filter.currentPath !== currentPath) {
      resetFilter();
      resetPagination();
      setFilter({ ...initialFilter, currentPath });
      setPagination(initialPagination);
      previousFilter.current = filterSignature(initialFilter);
    }
  }, [
    router.isReady,
    router.asPath,
    initialFilter,
    initialPagination,
    resetFilter,
    resetPagination,
    setFilter,
    setPagination,
  ]);

  useEffect(() => {
    if (!router.isReady || filter.currentPath !== router.asPath.split("?")[0]) {
      return;
    }
    const signature = filterSignature(filter);
    if (
      previousFilter.current !== null &&
      previousFilter.current !== signature
    ) {
      setPagination({ page: initialPagination.page });
    }
    previousFilter.current = signature;
  }, [
    filter,
    router.isReady,
    router.asPath,
    initialPagination.page,
    setPagination,
  ]);

  return { filter, pagination, setFilter, setPagination };
}
