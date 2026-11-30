import { useCallback, useMemo, useState } from "react";
import type { PageParams } from "@/types/pagination";

type Options = {
  initialPage?: number;
  initialSize?: number;
  sort?: string;
};

export default function usePagination({
  initialPage = 0,
  initialSize = 10,
  sort,
}: Options = {}) {
  const [page, setPage] = useState(initialPage);
  const [size, setSizeState] = useState(initialSize);

  const setSize = useCallback((next: number) => {
    setSizeState(next);
    setPage(0);
  }, []);

  const reset = useCallback(() => setPage(0), []);

  const params = useMemo<PageParams>(
    () => ({ page, size, sort }),
    [page, size, sort],
  );

  return { page, size, setPage, setSize, reset, params };
}