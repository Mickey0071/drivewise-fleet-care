import { describe, expect, it } from "vitest";
import { DEFAULT_RESERVATION_DEPOSIT, DEFAULT_RESERVATION_DEPOSIT_TEXT, reservationDepositAmount } from "@/lib/reservation-deposit";
describe("no automatic reservation deposit", () => {
  it("defaults new reservations and reset forms to no deposit", () => {
    expect(DEFAULT_RESERVATION_DEPOSIT).toBe(0);
    expect(reservationDepositAmount(DEFAULT_RESERVATION_DEPOSIT_TEXT)).toBe(0);
  });
  it("clears an entered deposit when the field is erased", () => {
    expect(reservationDepositAmount("300")).toBe(300);
    expect(reservationDepositAmount("")).toBe(0);
    expect(reservationDepositAmount("  ")).toBe(0);
  });
  it("preserves amounts entered intentionally without inventing deposits", () => {
    expect(reservationDepositAmount("25.50")).toBe(25.5);
    expect(reservationDepositAmount("0")).toBe(0);
    expect(reservationDepositAmount("-300")).toBe(0);
    expect(reservationDepositAmount("bad")).toBe(0);
  });
});
