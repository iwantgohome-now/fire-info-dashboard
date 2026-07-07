export function formatNumber(value: number | undefined): string {
  if (value === undefined || Number.isNaN(value)) return "-";
  return value.toLocaleString("ko-KR");
}

export function formatThousandWon(value: number | undefined): string {
  if (value === undefined || Number.isNaN(value)) return "-";
  return `${value.toLocaleString("ko-KR")}천원`;
}

/** Date(yesterday) -> "YYYYMMDD" */
export function yesterdayYmd(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateToYmd(d);
}

export function dateToYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}

/** "YYYYMMDD" -> "YYYY-MM-DD" (for <input type="date">) */
export function ymdToInputValue(ymd: string): string {
  if (ymd.length !== 8) return "";
  return `${ymd.slice(0, 4)}-${ymd.slice(4, 6)}-${ymd.slice(6, 8)}`;
}

/** "YYYY-MM-DD" -> "YYYYMMDD" */
export function inputValueToYmd(value: string): string {
  return value.replaceAll("-", "");
}
