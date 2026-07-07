"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  OnChangeFn,
  SortingState,
  Updater,
} from "@tanstack/react-table";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

export interface UseServerTableOptions {
  defaultPage?: number;
  defaultLimit?: number;
  defaultSortBy?: string;
  defaultSortOrder?: "asc" | "desc";
  searchDebounceMs?: number;
}

export interface ServerTableQuery {
  page: number;
  limit: number;
  search: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
}

/**
 * Simple debounce hook.
 */
function useDebounce<T>(value: T, delay: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}

export function useServerTable({
  defaultPage = 1,
  defaultLimit = 10,
  defaultSortBy = "id",
  defaultSortOrder = "asc",
  searchDebounceMs = 500,
}: UseServerTableOptions = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  /**
   * URL is the source of truth.
   */
  const page = Number(searchParams.get("page") ?? defaultPage);
  const limit = Number(searchParams.get("limit") ?? defaultLimit);

  const sortBy = searchParams.get("sortBy") ?? defaultSortBy;

  const sortOrder =
    (searchParams.get("sortOrder") as "asc" | "desc") ??
    defaultSortOrder;

  const urlSearch = searchParams.get("search") ?? "";

  /**
   * Only local state.
   */
  const [search, setSearch] = useState(urlSearch);

  /**
   * Keep input in sync with browser back/forward.
   */
  useEffect(() => {
    if (urlSearch !== search) {
      setSearch(urlSearch);
    }
  }, [urlSearch]);

  const debouncedSearch = useDebounce(
    search,
    searchDebounceMs
  );

  /**
   * Helper for updating URL.
   */
  const replaceParams = useCallback(
    (updates: Record<string, string | number>) => {
      const params = new URLSearchParams(
        searchParams.toString()
      );

      Object.entries(updates).forEach(([key, value]) => {
        params.set(key, String(value));
      });

      const next = params.toString();

      if (next === searchParams.toString()) return;

      router.replace(`${pathname}?${next}`, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  /**
   * Debounced search updates URL.
   */
  useEffect(() => {
    if (debouncedSearch === urlSearch) return;

    replaceParams({
      search: debouncedSearch,
      page: 1,
    });
  }, [debouncedSearch, urlSearch, replaceParams]);

  /**
   * Sorting state for TanStack Table.
   */
  const sorting: SortingState = useMemo(
    () => [
      {
        id: sortBy,
        desc: sortOrder === "desc",
      },
    ],
    [sortBy, sortOrder]
  );

  /**
   * Table callbacks.
   */
  const onPageChange = useCallback(
    (page: number) => {
      replaceParams({ page });
    },
    [replaceParams]
  );

  const onSortingChange: OnChangeFn<SortingState> =
    useCallback(
      (updater: Updater<SortingState>) => {
        const next =
          typeof updater === "function"
            ? updater(sorting)
            : updater;

        if (!next.length) return;

        replaceParams({
          sortBy: next[0].id,
          sortOrder: next[0].desc ? "desc" : "asc",
          page: 1,
        });
      },
      [replaceParams, sorting]
    );

  const query: ServerTableQuery = {
    page,
    limit,
    search: debouncedSearch,
    sortBy,
    sortOrder,
  };

  return {
    query,

    tableProps: {
      search,
      sorting,
      onSearchChange: setSearch,
      onSortingChange,
      onPageChange,
    },
  };
}