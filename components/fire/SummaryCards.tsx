"use client";

import { FIRE_ENDPOINTS } from "@/lib/fire-api/endpoints";
import type { NationalCasualtyItem, NationalPropertyDamageItem } from "@/lib/fire-api/endpoints";
import { useFireData } from "@/lib/fire-api/use-fire-data";
import { formatNumber, formatThousandWon } from "@/lib/format";

interface SummaryCardsProps {
  ocrnYmd: string;
}

interface CardSpec {
  label: string;
  value: string;
  accent?: "critical";
}

function Card({ label, value, accent }: CardSpec) {
  return (
    <div className="rounded-lg border border-[var(--border)]/40 bg-[var(--surface-1)] p-4">
      <p className="text-sm text-[var(--text-secondary)]">{label}</p>
      <p
        className="mt-1 text-2xl font-semibold tabular-nums"
        style={{ color: accent === "critical" ? "var(--status-critical)" : "var(--text-primary)" }}
      >
        {value}
      </p>
    </div>
  );
}

export function SummaryCards({ ocrnYmd }: SummaryCardsProps) {
  const casualty = useFireData<NationalCasualtyItem>(FIRE_ENDPOINTS.nationalCasualty, ocrnYmd);
  const property = useFireData<NationalPropertyDamageItem>(FIRE_ENDPOINTS.nationalPropertyDamage, ocrnYmd);

  const loading = casualty.loading || property.loading;
  const error = casualty.error ?? property.error;
  const c = casualty.items[0];
  const p = property.items[0];

  if (loading) {
    return <div className="text-sm text-[var(--text-muted)]">전국 현황을 불러오는 중입니다...</div>;
  }
  if (error) {
    return <div className="text-sm text-[var(--status-critical)]">{error}</div>;
  }
  if (!c && !p) {
    return <div className="text-sm text-[var(--text-muted)]">해당 일자의 전국 데이터가 없습니다.</div>;
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <Card label="화재건수" value={`${formatNumber(c?.OCRN_MNB)}건`} />
      <Card label="사망자수" value={`${formatNumber(c?.VCTM_PERCNT)}명`} accent="critical" />
      <Card label="부상자수" value={`${formatNumber(c?.INJRDPR_PERCNT)}명`} />
      <Card label="재산피해금액" value={formatThousandWon(p?.PRPT_DMG_SBTT_AMT)} />
    </div>
  );
}
