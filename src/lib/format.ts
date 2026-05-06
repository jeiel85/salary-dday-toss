export function formatKRW(amount: number): string {
  if (!Number.isFinite(amount)) {
    return "0원";
  }

  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0
  }).format(Math.max(0, Math.floor(amount)));
}
