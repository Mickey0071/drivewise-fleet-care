import { describe, expect, it } from "vitest";
import { balanceRentalFromRow, nextRentDueDate, postedPeriods, rentBalance, paymentsReceived, type BalanceRental, type BalancePayment } from "@/lib/rental-balance";

const rental: BalanceRental = { id: "R-test", startDate: "2026-12-01", weeklyRate: 115, reservationStatus: "active" };
const receipt = (amount: number, extra: Partial<BalancePayment> = {}): BalancePayment => ({ rentalId: rental.id, amount, status: "paid", ...extra });
const today = "2026-12-08";
describe("one clean rent balance across every screen", () => {
  it("a full $230 receipt clears two $115 weeks despite old unpaid bills", () => {
    const rows = [receipt(230), receipt(115, { status: "late" }), receipt(115, { status: "missed" })];
    expect(rentBalance(rental, rows, today)).toBe(0);
    expect(paymentsReceived(rental.id, rows)).toBe(230);
    expect(rows.filter(p => p.status === "paid")).toHaveLength(1);
  });
  it("a whole $170 partial payment leaves $60, not two $115 bills", () => {
    expect(rentBalance(rental, [receipt(170), receipt(115, { status: "late" })], today)).toBe(60);
  });
  it("prepayment remains credit and advances the next due date", () => {
    expect(rentBalance(rental, [receipt(320)], today)).toBe(-90);
    expect(nextRentDueDate(rental, [receipt(320)])).toBe("2026-12-15");
  });
  it("extension time is counted once and paid extension money reduces rent", () => {
    expect(rentBalance(rental, [receipt(115), receipt(115)], today)).toBe(0);
  });
  it("discounts reduce balance without becoming cash receipts", () => {
    const rows = [receipt(170)];
    expect(rentBalance({ ...rental, discountTotal: 60 }, rows, today)).toBe(0);
    expect(paymentsReceived(rental.id, rows)).toBe(170);
  });
  it("prior balance carries forward without altering the rate", () => {
    expect(rentBalance({ ...rental, priorBalance: 50 }, [receipt(230)], today)).toBe(50);
  });
  it("daily rentals preserve two covered days", () => {
    const daily = { ...rental, billingPeriod: "daily", rate: 65 };
    expect(postedPeriods(daily, "2026-12-02").periods).toBe(0);
    expect(rentBalance(daily, [receipt(65)], "2026-12-04")).toBe(65);
  });
  it("returned rentals stop charging at the saved return date", () => {
    expect(rentBalance({ ...rental, reservationStatus: "returned", returnedAt: "2026-12-07" }, [receipt(115)], today)).toBe(0);
  });
  it("violation payments never reduce rent due", () => {
    expect(rentBalance(rental, [receipt(230, { kind: "violation" })], today)).toBe(230);
  });
  it("pending reservations do not accrue possession charges", () => {
    expect(rentBalance({ ...rental, reservationStatus: "pending" }, [receipt(115)], today)).toBe(0);
  });
  it("server row adapters produce the same balance and due date as staff inputs", () => {
    const row = balanceRentalFromRow({ id: rental.id, start_date: rental.startDate, weekly_rate: 115,
      reservation_status: "active", prior_balance: 50, discount_total: 20 });
    const staff = { ...rental, priorBalance: 50, discountTotal: 20 };
    expect(rentBalance(row, [receipt(170)], today)).toBe(90);
    expect(rentBalance(row, [receipt(170)], today)).toBe(rentBalance(staff, [receipt(170)], today));
    expect(nextRentDueDate(row, [receipt(170)])).toBe(nextRentDueDate(staff, [receipt(170)]));
  });
});