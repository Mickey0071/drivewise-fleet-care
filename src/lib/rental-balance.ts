/** Shared possession-based rent math; bill placeholders are never receipts. */
export interface BalanceRental {
  id: string;
  startDate: string;
  endDate?: string | null | undefined;
  returnedAt?: string | null | undefined;
  reservationStatus?: string | null | undefined;
  billingPeriod?: string | null | undefined;
  weeklyRate?: number | null | undefined;
  rate?: number | null | undefined;
  paidDaysWindow?: number | null | undefined;
  priorBalance?: number | null | undefined;
  discountTotal?: number | null | undefined;
  currentPeriodEnd?: string | null | undefined;
}
export interface BalancePayment {
  rentalId: string;
  amount: number;
  status: string;
  kind?: string | null | undefined;
}
export function periodRate(r: BalanceRental) {
  const weekly = String(r.billingPeriod ?? "").toLowerCase() !== "daily";
  const rate = weekly ? Number(r.weeklyRate) || Number(r.rate) || 0 : Number(r.rate) || Number(r.weeklyRate) || 0;
  return { rate, weekly };
}
export function paidDaysWindow(r: BalanceRental): number {
  const w = Number(r.paidDaysWindow);
  return r.paidDaysWindow != null && Number.isFinite(w) && w >= 0 ? w : 2;
}
export function postedPeriods(r: BalanceRental, today = new Date().toISOString().slice(0, 10)) {
  const { rate, weekly } = periodRate(r);
  if (r.reservationStatus === "pending" || !r.startDate || rate <= 0) return { periods: 0, rate, weekly };
  const returned = r.reservationStatus === "returned" || r.reservationStatus === "completed" || !!r.returnedAt;
  const through = (returned ? r.returnedAt ?? r.endDate ?? today : today).slice(0, 10);
  const days = Math.round((Date.parse(through + "T00:00:00Z") - Date.parse(r.startDate.slice(0, 10) + "T00:00:00Z")) / 86400000);
  const periods = days < 0 ? 0 : weekly ? Math.floor(days / 7) + 1 : Math.max(0, days + 1 - paidDaysWindow(r));
  return { periods, rate, weekly };
}
export function paymentsReceived(rentalId: string, payments: readonly BalancePayment[]): number {
  return payments.filter(p => p.rentalId === rentalId && p.status === "paid" && p.kind !== "violation")
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);
}
export function rentBalance(r: BalanceRental, payments: readonly BalancePayment[], today?: string): number {
  if (r.reservationStatus === "pending") return 0;
  const { periods, rate } = postedPeriods(r, today);
  return periods * rate + Number(r.priorBalance || 0) - paymentsReceived(r.id, payments) - Number(r.discountTotal || 0);
}
export function nextRentDueDate(r: BalanceRental, payments: readonly BalancePayment[]): string {
  const start = r.startDate?.slice(0, 10) ?? "";
  const { rate, weekly } = periodRate(r);
  if (!start || rate <= 0) return r.currentPeriodEnd ?? start;
  const covered = Math.max(0, Math.floor(paymentsReceived(r.id, payments) / rate));
  const d = new Date(start + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + (weekly ? covered * 7 : paidDaysWindow(r) + covered));
  return d.toISOString().slice(0, 10);
}

/** Adapt database rows once, keeping server and browser inputs identical. */
export function balanceRentalFromRow(r: {
  id: string; start_date: string; end_date?: string | null; returned_at?: string | null;
  reservation_status?: string | null; billing_period?: string | null;
  weekly_rate?: number | null; rate?: number | null; paid_days_window?: number | null;
  prior_balance?: number | null; discount_total?: number | null;
}): BalanceRental {
  return { id: r.id, startDate: r.start_date, endDate: r.end_date, returnedAt: r.returned_at,
    reservationStatus: r.reservation_status, billingPeriod: r.billing_period, weeklyRate: r.weekly_rate,
    rate: r.rate, paidDaysWindow: r.paid_days_window, priorBalance: r.prior_balance, discountTotal: r.discount_total };
}