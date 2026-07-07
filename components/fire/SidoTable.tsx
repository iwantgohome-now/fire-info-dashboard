"use client";

import { FIRE_ENDPOINTS } from "@/lib/fire-api/endpoints";
import type { SidoCasualtyItem, SidoFireSummaryItem, SidoPropertyDamageItem } from "@/lib/fire-api/endpoints";
import { useFireData } from "@/lib/fire-api/use-fire-data";
import { formatNumber, formatThousandWon } from "@/lib/format";

interface SidoTableProps {
  ocrnYmd: string;
}

interface MergedRow {
  sidoNm: string;
  fireRcpt?: number;
  fireProg?: number;
  deaths?: number;
  injured?: number;
  propertyDamage?: number;
}

export function SidoTable({ ocrnYmd }: SidoTableProps) {
  const summary = useFireData<SidoFireSummaryItem>(FIRE_ENDPOINTS.sidoFireSummary, ocrnYmd);
  const casualty = useFireData<SidoCasualtyItem>(FIRE_ENDPOINTS.sidoCasualty, ocrnYmd);
  const property = useFireData<SidoPropertyDamageItem>(FIRE_ENDPOINTS.sidoPropertyDamage, ocrnYmd);

  const loading = summary.loading || casualty.loading || property.loading;
  const error = summary.error ?? casualty.error ?? property.error;

  if (loading) {
    return <div className="text-sm text-[var(--text-muted)]">시도별 상세 현황을 불러오는 중입니다...</div>;
  }
  if (error) {
    return <div className="text-sm text-[var(--status-critical)]">{error}</div>;
  }

  const rows = new Map<string, MergedRow>();
  for (const s of summary.items) {
    const sidoNm = s.SIDO_NM ?? "미상";
    rows.set(sidoNm, { sidoNm, fireRcpt: s.FIRE_RCPT_MNB, fireProg: s.FIRE_PROG_MNB });
  }
  for (const c of casualty.items) {
    const sidoNm = c.SIDO_NM ?? "미상";
    const row = rows.get(sidoNm) ?? { sidoNm };
    row.deaths = c.VCTM_PERCNT;
    row.injured = c.INJRDPR_PERCNT;
    rows.set(sidoNm, row);
  }
  for (const p of property.items) {
    const sidoNm = p.SIDO_NM ?? "미상";
    const row = rows.get(sidoNm) ?? { sidoNm };
    row.propertyDamage = p.PRPT_DMG_SBTT_AMT;
    rows.set(sidoNm, row);
  }

  const sortedRows = [...rows.values()].sort((a, b) => (b.fireRcpt ?? 0) - (a.fireRcpt ?? 0));

  if (sortedRows.length === 0) {
    return <div className="text-sm text-[var(--text-muted)]">해당 일자의 시도별 데이터가 없습니다.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border)]/40 bg-[var(--surface-1)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[var(--border)]/40 text-left text-[var(--text-secondary)]">
            <th className="px-4 py-2 font-medium">시도명</th>
            <th className="px-4 py-2 font-medium">화재접수건수</th>
            <th className="px-4 py-2 font-medium">화재진행건수</th>
            <th className="px-4 py-2 font-medium">사망자수</th>
            <th className="px-4 py-2 font-medium">부상자수</th>
            <th className="px-4 py-2 font-medium">재산피해금액</th>
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <tr key={row.sidoNm} className="border-b border-[var(--border)]/20 last:border-0 tabular-nums">
              <td className="px-4 py-2 text-[var(--text-primary)]">{row.sidoNm}</td>
              <td className="px-4 py-2">{formatNumber(row.fireRcpt)}</td>
              <td className="px-4 py-2">{formatNumber(row.fireProg)}</td>
              <td className="px-4 py-2">{formatNumber(row.deaths)}</td>
              <td className="px-4 py-2">{formatNumber(row.injured)}</td>
              <td className="px-4 py-2">{formatThousandWon(row.propertyDamage)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
