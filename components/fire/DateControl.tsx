"use client";

import { inputValueToYmd, ymdToInputValue } from "@/lib/format";

interface DateControlProps {
  ocrnYmd: string;
  onChange: (ocrnYmd: string) => void;
}

export function DateControl({ ocrnYmd, onChange }: DateControlProps) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="ocrn-ymd" className="text-sm font-medium text-[var(--text-secondary)]">
        조회 일자
      </label>
      <input
        id="ocrn-ymd"
        type="date"
        value={ymdToInputValue(ocrnYmd)}
        onChange={(e) => {
          const value = e.target.value;
          if (!value) return;
          onChange(inputValueToYmd(value));
        }}
        className="rounded-md border border-[var(--border)] bg-[var(--surface-1)] px-3 py-1.5 text-sm text-[var(--text-primary)] outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
