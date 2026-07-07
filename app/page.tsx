"use client";

import { useState } from "react";
import { DateControl } from "@/components/fire/DateControl";
import { FireStationTable } from "@/components/fire/FireStationTable";
import { SidoBarChart } from "@/components/fire/SidoBarChart";
import { SidoTable } from "@/components/fire/SidoTable";
import { SummaryCards } from "@/components/fire/SummaryCards";
import { yesterdayYmd } from "@/lib/format";

export default function Home() {
  const [ocrnYmd, setOcrnYmd] = useState(yesterdayYmd());

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-[var(--text-primary)]">소방청 화재정보서비스</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            소방청 국가화재정보 OpenAPI 기반 화재 통계 대시보드
          </p>
        </div>
        <DateControl ocrnYmd={ocrnYmd} onChange={setOcrnYmd} />
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-[var(--text-secondary)]">전국 현황</h2>
        <SummaryCards ocrnYmd={ocrnYmd} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-[var(--text-secondary)]">시도별 현황</h2>
        <SidoBarChart ocrnYmd={ocrnYmd} />
        <SidoTable ocrnYmd={ocrnYmd} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-[var(--text-secondary)]">소방관서별 현황</h2>
        <FireStationTable ocrnYmd={ocrnYmd} />
      </section>
    </main>
  );
}
