"use client";

import { useEffect, useState } from "react";
import type { FireEndpointName } from "./endpoints";

interface UseFireDataResult<T> {
  items: T[];
  totalCount: number;
  loading: boolean;
  error: string | null;
}

export function useFireData<T>(
  endpoint: FireEndpointName,
  ocrnYmd: string,
  options?: { pageNo?: number; numOfRows?: number },
): UseFireDataResult<T> {
  const [items, setItems] = useState<T[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pageNo = options?.pageNo ?? 1;
  const numOfRows = options?.numOfRows ?? 100;

  useEffect(() => {
    if (!ocrnYmd) return;
    let cancelled = false;

    async function run() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          ocrn_ymd: ocrnYmd,
          pageNo: String(pageNo),
          numOfRows: String(numOfRows),
        });
        const res = await fetch(`/api/fire/${endpoint}?${params.toString()}`);
        const body = await res.json();
        if (!res.ok) {
          throw new Error(body.error ?? "데이터를 불러오지 못했습니다.");
        }
        if (!cancelled) {
          setItems(body.items ?? []);
          setTotalCount(body.totalCount ?? 0);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.");
          setItems([]);
          setTotalCount(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [endpoint, ocrnYmd, pageNo, numOfRows]);

  return { items, totalCount, loading, error };
}
