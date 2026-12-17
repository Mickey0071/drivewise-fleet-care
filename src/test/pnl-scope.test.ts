import { describe, expect, it, vi } from "vitest";
import { filterPnlRecords, isVehicleIncludedInPnl } from "../lib/pnl-scope";

vi.mock("@/lib/mock/data", () => ({
  vehicles: [{ id: "V-105", year: 2007, make: "Chevrolet", model: "Impala" }, { id: "V-126", year: 2014, make: "Chevrolet", model: "Impala" }],
  rentals: [{ id: "excluded-rental", vehicleId: "V-105", startDate: "2026-11-01", endDate: "2026-11-07" }, { id: "kept-rental", vehicleId: "V-126", startDate: "2026-11-01", endDate: "2026-11-07" }],
  payments: [{ id: "excluded-payment", rentalId: "excluded-rental", amount: 9999, status: "paid", paidDate: "2026-11-01" }, { id: "kept-payment", rentalId: "kept-rental", amount: 400, status: "paid", paidDate: "2026-11-01" }],
  expenses: [{ id: "excluded-expense", vehicleId: "V-105", amount: 999, category: "other", date: "2026-11-01" }, { id: "kept-expense", vehicleId: "V-126", amount: 50, category: "other", date: "2026-11-01" }],
  maintenance: [], violations: [], driverById: () => undefined,
  vehicleById: () => ({ year: 2014, make: "Chevrolet", model: "Impala" }),
}));
vi.mock("@/lib/mock/store", () => ({ activeVehicles: () => [{ id: "V-105" }, { id: "V-126" }] }));
vi.mock("@/lib/other-income", () => ({ listOtherIncome: (id: string) => id === "V-105" ? [{ id: "oi_error", amount: 20000, date: "2026-11-01" }] : [] }));

import { getPnlData } from "../lib/pnl-data";
import { getFleetFinancials, getVehicleFinancials } from "../lib/vehicle-financials";
import { computeVehicleAnalytics, computeAverageMonthlyExpense } from "../lib/vehicle-analytics";

describe("confirmed 2007 Impala P&L exclusion", () => {
  it("excludes only V-105, not the 2014 Impala or company expenses", () => {
    expect(isVehicleIncludedInPnl("V-105")).toBe(false);
    expect(isVehicleIncludedInPnl("V-126")).toBe(true);
    expect(isVehicleIncludedInPnl(undefined)).toBe(true);
  });
  it("removes rental-linked receipts and direct expenses without mutating source data", () => {
    const rentals = [{ id: "r1", vehicleId: "V-105" }, { id: "r2", vehicleId: "V-126" }];
    const payments = [{ rentalId: "r1", amount: 999 }, { rentalId: "r2", amount: 400 }];
    const expenses = [{ vehicleId: "V-105", amount: 900 }, { amount: 25 }];
    const scoped = filterPnlRecords(rentals, payments, expenses);
    expect(scoped.payments).toEqual([payments[1]]);
    expect(scoped.expenses).toEqual([expenses[1]]);
    expect(payments).toHaveLength(2);
    expect(rentals).toHaveLength(2);
  });
  it("keeps report summaries and export detail free of excluded entries", () => {
    const data = getPnlData();
    expect(data.vehicles.map(v => v.id)).toEqual(["V-126"]);
    expect(data.payments.reduce((n, p) => n + p.amount, 0)).toBe(400);
    expect(data.expenses.reduce((n, e) => n + e.amount, 0)).toBe(50);
  });
  it("excludes rental and manual other income from fleet P&L while retaining record history", () => {
    const fleet = getFleetFinancials();
    expect(fleet.perVehicle.map(v => v.vehicle.id)).toEqual(["V-126"]);
    expect(fleet.totalIncome).toBe(400);
    expect(fleet.totalExpenses).toBe(50);
    expect(fleet.netPnl).toBe(350);
    expect(getVehicleFinancials("V-105").totalIncome).toBe(29999);
  });
  it("excludes the Impala from performance and average-expense analytics", () => {
    expect(computeVehicleAnalytics("lifetime").map(v => v.id)).toEqual(["V-126"]);
    expect(computeAverageMonthlyExpense().rows.map(v => v.id)).toEqual(["V-126"]);
  });
});