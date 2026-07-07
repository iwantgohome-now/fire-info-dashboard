"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FIRE_ENDPOINTS } from "@/lib/fire-api/endpoints";
import type { SidoFireSummaryItem } from "@/lib/fire-api/endpoints";
import { useFireData } from "@/lib/fire-api/use-fire-data";
import { formatNumber } from "@/lib/format";

interface SidoBarChartProps {
  ocrnYmd: string;
}

export function SidoBarChart({ ocrnYmd }: SidoBarChartProps) {
  const { items, loading, error } = useFireData<SidoFireSummaryItem>(FIRE_ENDPOINTS.sidoFireSummary, ocrnYmd);

  if (loading) {
    return <div className="text-sm text-[var(--text-muted)]">시도별 발생현황을 불러오는 중입니다...</div>;
  }
  if (error) {
    return <div className="text-sm text-[var(--status-critical)]">{error}</div>;
  }
  if (items.length === 0) {
    return <div className="text-sm text-[var(--text-muted)]">해당 일자의 시도별 데이터가 없습니다.</div>;
  }

  const sorted = items
    .map((item) => ({ ...item, SIDO_NM: item.SIDO_NM ?? "미상" }))
    .sort((a, b) => b.FIRE_RCPT_MNB - a.FIRE_RCPT_MNB);

  return (
    <div className="rounded-lg border border-[var(--border)]/40 bg-[var(--surface-1)] p-4">
      <h3 className="mb-3 text-sm font-medium text-[var(--text-secondary)]">시도별 화재접수건수</h3>
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={sorted} margin={{ top: 4, right: 8, left: 0, bottom: 4 }}>
          <CartesianGrid stroke="var(--gridline)" vertical={false} />
          <XAxis
            dataKey="SIDO_NM"
            tick={{ fill: "var(--text-muted)", fontSize: 12 }}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
            interval={0}
            angle={-30}
            textAnchor="end"
            height={70}
          />
          <YAxis
            tick={{ fill: "var(--text-muted)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip
            cursor={{ fill: "var(--gridline)" }}
            contentStyle={{
              background: "var(--surface-1)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
              color: "var(--text-primary)",
            }}
            formatter={(value) => [`${formatNumber(Number(value))}건`, "화재접수건수"]}
          />
          <Bar dataKey="FIRE_RCPT_MNB" fill="var(--series-1)" radius={[4, 4, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
