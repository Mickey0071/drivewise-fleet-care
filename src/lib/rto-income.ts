import { isVehicleIncludedInPnl } from "@/lib/pnl-scope";

/** One rent-to-own payment as report income. Reporting only: never used for balances. */
export interface RtoIncomeItem {
  id: string;
  vehicleId: string;
  driverId: string;
  renterName: string;
  /** Day the money was received (YYYY-MM-DD). */
  date: string;
  /** Full amount received, late fee included. */
  amount: number;
  method: string;
}

interface ContractRow { id: string; vehicle_id: string | null; driver_id: string | null; customer_name: string | null }
interface PaymentRow { id: string; contract_id: string; amount: number | string; paid_at: string; method: string | null }

// The owner's own cancelled test contract on the Silverado. Matched by record ID;
// a real contract that is cancelled later keeps the income it already received.
const TEST_CONTRACT_ID = "5f2722a8-bed8-4e4a-a032-95409948739e";

export function rtoIncomeFromRows(contracts: readonly ContractRow[], payments: readonly PaymentRow[]): RtoIncomeItem[] {
  const byId = new Map(contracts.filter(c => c.id !== TEST_CONTRACT_ID).map(c => [c.id, c]));
  return payments.flatMap(p => {
    const c = byId.get(p.contract_id);
    if (!c) return [];
    return [{
      id: `rto_${p.id}`,
      vehicleId: c.vehicle_id ?? "",
      driverId: c.driver_id ?? "",
      renterName: (c.customer_name ?? "").replace(/\s+/g, " ").trim() || "Unknown",
      date: p.paid_at.slice(0, 10),
      amount: Number(p.amount || 0),
      method: p.method || "paid",
    }];
  });
}

/**
 * Drop reservation payments that repeat a rent-to-own payment (a down payment
 * saved in both places). Renter, car, day and amount must all match, and each
 * contract payment cancels at most one reservation payment.
 */
export function withoutRtoDuplicates<
  P extends { rentalId: string; amount: number; status: string; paidDate?: string | null | undefined; kind?: string | null | undefined },
  R extends { id: string; vehicleId: string; driverId: string },
>(payments: readonly P[], rentals: readonly R[], items: readonly RtoIncomeItem[]): P[] {
  if (!items.length) return [...payments];
  const rentalById = new Map(rentals.map(r => [r.id, r]));
  const key = (vehicleId: string, driverId: string, date: string, amount: number) =>
    `${vehicleId}|${driverId}|${date}|${Math.round(amount * 100)}`;
  const left = new Map<string, number>();
  for (const i of items) {
    if (!i.vehicleId || !i.driverId) continue;
    const k = key(i.vehicleId, i.driverId, i.date, i.amount);
    left.set(k, (left.get(k) ?? 0) + 1);
  }
  return payments.filter(p => {
    const r = rentalById.get(p.rentalId);
    if (!r || !p.paidDate || p.status !== "paid" || p.kind === "violation") return true;
    const k = key(r.vehicleId, r.driverId, p.paidDate.slice(0, 10), Number(p.amount || 0));
    const n = left.get(k) ?? 0;
    if (!n) return true;
    left.set(k, n - 1);
    return false;
  });
}

/** Filled by the store when cloud data loads. */
export const rtoIncome: RtoIncomeItem[] = [];

export function pnlRtoIncome(): RtoIncomeItem[] {
  return rtoIncome.filter(i => isVehicleIncludedInPnl(i.vehicleId));
}
