"use client";

import { useMemo, useState } from "react";
import { FIRE_ENDPOINTS } from "@/lib/fire-api/endpoints";
import type { StationFireSummaryItem } from "@/lib/fire-api/endpoints";
import { useFireData } from "@/lib/fire-api/use-fire-data";
import { formatNumber } from "@/lib/format";

interface FireStationTableProps {
  ocrnYmd: string;
}

const PAGE_SIZE = 10;

export function FireStationTable({ ocrnYmd }: FireStationTableProps) {
  const { items, loading, error } = useFireData<StationFireSummaryItem>(
    FIRE_ENDPOINTS.stationFireSummary,
    ocrnYmd,
    { numOfRows: 1000 },
  );
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim();
    if (!q) return items;
    return items.filter(
      (item) => item.FRST_CETR_NM.includes(q) || item.SIDO_HQ_FRST_CETR_NM.includes(q),
    );
  }, [items, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  if (loading) {
    return <div className="text-sm text-[var(--text-muted)]">소방관서별 현황을 불러오는 중입니다...</div>;
  }
  if (error) {
    return <div className="text-sm text-[var(--status-critical)]">{error}</div>;
  }

  return (
    <div className="rounded-lg border border-[var(--border)]/40 bg-[var(--surface-1)]">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)]/40 p-4">
        <h3 className="text-sm font-medium text-[var(--text-secondary)]">소방관서별 화재발생현황</h3>
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="소방서명 또는 본부명 검색"
          className="rounded-md border border-[var(--border)] bg-transparent px-3 py-1.5 text-sm text-[var(--text-primary)] outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {items.length === 0 ? (
        <div className="p-4 text-sm text-[var(--text-muted)]">해당 일자의 소방관서별 데이터가 없습니다.</div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--border)]/40 text-left text-[var(--text-secondary)]">
                  <th className="px-4 py-2 font-medium">본부명</th>
                  <th className="px-4 py-2 font-medium">소방서명</th>
                  <th className="px-4 py-2 font-medium">화재접수건수</th>
                  <th className="px-4 py-2 font-medium">화재진행건수</th>
                  <th className="px-4 py-2 font-medium">오보처리건수</th>
                  <th className="px-4 py-2 font-medium">자체진화건수</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((item, idx) => (
                  <tr
                    key={`${item.FRST_CETR_NM}-${idx}`}
                    className="border-b border-[var(--border)]/20 last:border-0 tabular-nums"
                  >
                    <td className="px-4 py-2 text-[var(--text-primary)]">{item.SIDO_HQ_FRST_CETR_NM}</td>
                    <td className="px-4 py-2 text-[var(--text-primary)]">{item.FRST_CETR_NM}</td>
                    <td className="px-4 py-2">{formatNumber(item.FIRE_RCPT_MNB)}</td>
                    <td className="px-4 py-2">{formatNumber(item.FIRE_PROG_MNB)}</td>
                    <td className="px-4 py-2">{formatNumber(item.FLSRP_PRCS_MNB)}</td>
                    <td className="px-4 py-2">{formatNumber(item.SLF_EXTSH_MNB)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 p-4 text-sm text-[var(--text-secondary)]">
            <span>
              총 {filtered.length}건 중 {(currentPage - 1) * PAGE_SIZE + 1}-
              {Math.min(currentPage * PAGE_SIZE, filtered.length)}건
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className="rounded-md border border-[var(--border)] px-2 py-1 disabled:opacity-40"
              >
                이전
              </button>
              <span className="tabular-nums">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="rounded-md border border-[var(--border)] px-2 py-1 disabled:opacity-40"
              >
                다음
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
