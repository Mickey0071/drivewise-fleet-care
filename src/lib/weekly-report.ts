/** Pure rules for the Weekly Report. No store or browser imports, so they stay testable. */
import { postedPeriods, type BalanceRental } from "@/lib/rental-balance";

export interface Week { start: string; end: string }

/** Days ahead that count as "due soon" for service, documents and violation deadlines. */
export const DUE_SOON_DAYS = 14;

export function shiftDays(date: string, n: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function daysFrom(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}
/** The business's calendar day, whatever timezone the browser is in. */
export function businessToday(now = new Date()): string {
  return now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}
/** Monday-to-Sunday week that contains the date. */
export function weekOf(date: string): Week {
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay(); // 0 = Sunday
  const start = shiftDays(date, -((weekday + 6) % 7));
  return { start, end: shiftDays(start, 6) };
}
export function lastCompletedWeek(today: string): Week {
  return weekOf(shiftDays(weekOf(today).start, -1));
}

/** Rent charged from the start of a rental through a past day; null when a return date is missing. */
function chargedThrough(r: BalanceRental, through: string): number | null {
  const returned = r.reservationStatus === "returned" || r.reservationStatus === "completed" || !!r.returnedAt;
  const back = returned ? (r.returnedAt ?? r.endDate) : null;
  if (returned && !back) return null;
  // The car was still out on that day, even though it has been returned since.
  const asOf = back && back.slice(0, 10) > through
    ? { ...r, returnedAt: undefined, reservationStatus: "active" }
    : r;
  const { periods, rate } = postedPeriods(asOf, through);
  return periods * rate;
}

/** Rent that came due inside the week, from the shared balance rules. */
export function rentDueInWeek(r: BalanceRental, week: Week): number | null {
  const end = chargedThrough(r, week.end);
  const before = chargedThrough(r, shiftDays(week.start, -1));
  return end === null || before === null ? null : end - before;
}

/** Add up what was recorded; null (shown as "Not recorded") when nothing was. */
export function sumRecorded(values: readonly (number | null | undefined)[]): number | null {
  const known = values.filter((v): v is number => typeof v === "number" && Number.isFinite(v));
  return known.length ? known.reduce((s, v) => s + v, 0) : null;
}

/** Worst result first; vehicles with nothing recorded go last. */
export function worstFirst(a: { net: number | null }, b: { net: number | null }): number {
  if (a.net === null) return b.net === null ? 0 : 1;
  if (b.net === null) return -1;
  return a.net - b.net;
}

// Dates the app fills in when nobody typed a licence expiry.
const PLACEHOLDER_DATES = new Set(["1970-01-01", "2030-01-01", "2099-12-31"]);
export function realDate(date: string | null | undefined): string | null {
  const d = date?.slice(0, 10);
  return d && !PLACEHOLDER_DATES.has(d) ? d : null;
}

export interface ReportViolation {
  id: string; reference_number: string | null; type: string; status: string;
  workflow_stage: string | null; vehicle_id: string | null; driver_id: string | null;
  license_plate: string | null; amount: number | null; total_amount: number | null;
  date_issued: string; response_deadline: string | null; paid_at: string | null;
  resolved_at: string | null; transfer_confirmed_at: string | null;
  disputed_at: string | null; mailed_at: string | null; submitted_to_authority_at: string | null;
}
const CLOSED = new Set(["paid", "resolved", "dismissed", "waived", "cancelled", "canceled", "closed", "refunded"]);

export function violationState(v: ReportViolation): "closed" | "disputed" | "open" {
  if (v.workflow_stage === "completed" || v.paid_at || v.resolved_at || v.transfer_confirmed_at || CLOSED.has(v.status)) return "closed";
  if (v.workflow_stage === "disputed") return "disputed";
  if (v.workflow_stage) return "open";
  return v.disputed_at || v.mailed_at || v.submitted_to_authority_at || ["disputed", "submitted_to_authority"].includes(v.status)
    ? "disputed" : "open";
}
export function deadlineIsNear(v: ReportViolation, today: string): boolean {
  return !!v.response_deadline && v.response_deadline <= shiftDays(today, DUE_SOON_DAYS);
}
