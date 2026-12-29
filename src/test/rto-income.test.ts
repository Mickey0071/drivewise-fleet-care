import { afterEach, describe, expect, it, vi } from "vitest";

const contract = { id: "c1", vehicle_id: "V-107", driver_id: "D-1", customer_name: "Cheyenne  Ridley" };
const down = { id: "p0", contract_id: "c1", amount: 1500, paid_at: "2026-11-09", method: "cash" };
const weekly = (id: string, paid_at: string, amount = 225) => ({ id, contract_id: "c1", amount, paid_at, method: "card" });

vi.mock("@/lib/mock/data", () => ({
  vehicles: [{ id: "V-107" }],
  rentals: [{ id: "R-1", vehicleId: "V-107", driverId: "D-1", startDate: "2026-11-09" }],
  payments: [{ id: "copy", rentalId: "R-1", driverId: "D-1", amount: 1500, status: "paid", kind: "credit", paidDate: "2026-11-09" }],
  expenses: [], maintenance: [], violations: [], driverById: () => undefined, vehicleById: () => undefined,
}));
vi.mock("@/lib/mock/store", () => ({ activeVehicles: () => [{ id: "V-107" }] }));
vi.mock("@/lib/other-income", () => ({ listOtherIncome: () => [] }));

import { rtoIncome, rtoIncomeFromRows, withoutRtoDuplicates } from "../lib/rto-income";
import { getVehicleFinancials } from "../lib/vehicle-financials";
import { getPnlData } from "../lib/pnl-data";
import { computeVehicleAnalytics } from "../lib/vehicle-analytics";

afterEach(() => { rtoIncome.length = 0; });

describe("rent-to-own income", () => {
  it("counts each payment in the month it was received", () => {
    rtoIncome.push(...rtoIncomeFromRows([contract], [down, weekly("p1", "2026-11-17"), weekly("p2", "2026-11-25"),
      weekly("p3", "2026-12-02"), weekly("p4", "2026-12-09"), weekly("p5", "2026-12-16")]));
    expect(getVehicleFinancials("V-107", { from: "2026-11-01", to: "2026-11-30" }).totalIncome).toBe(1950);
    expect(getVehicleFinancials("V-107", { from: "2026-12-01", to: "2026-12-31" }).totalIncome).toBe(675);
  });
  it("counts a down payment saved on the contract and the reservation once", () => {
    rtoIncome.push(...rtoIncomeFromRows([contract], [down]));
    const data = getPnlData();
    expect([...data.payments, ...data.rtoIncome].reduce((s, p) => s + p.amount, 0)).toBe(1500);
    expect(computeVehicleAnalytics("lifetime")[0]?.rev).toBe(1500);
  });
  it("removes only one matching reservation payment, and none that differ", () => {
    const rentals = [{ id: "R-1", vehicleId: "V-107", driverId: "D-1" }];
    const pay = (id: string, amount: number, paidDate: string) => ({ id, rentalId: "R-1", amount, status: "paid", paidDate });
    const kept = withoutRtoDuplicates(
      [pay("a", 1500, "2026-11-09"), pay("b", 1500, "2026-11-09"), pay("c", 1500, "2026-11-10"), pay("d", 100, "2026-11-09")],
      rentals, rtoIncomeFromRows([contract], [down]));
    expect(kept.map(p => p.id)).toEqual(["b", "c", "d"]);
  });
  it("counts the full amount received, late fee included", () => {
    expect(rtoIncomeFromRows([contract], [{ ...weekly("p1", "2026-12-02", 275), late_fee: 50 } as never])[0]?.amount).toBe(275);
  });
  it("keeps income from a cancelled contract but not the owner's test contract", () => {
    const test = { ...contract, id: "5f2722a8-bed8-4e4a-a032-95409948739e" };
    const items = rtoIncomeFromRows([{ ...contract, status: "cancelled" } as never, test], [down, { ...down, id: "t", contract_id: test.id }]);
    expect(items.map(i => i.id)).toEqual(["rto_p0"]);
  });
});
