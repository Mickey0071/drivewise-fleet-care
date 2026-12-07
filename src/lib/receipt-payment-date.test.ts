import { describe, expect, it } from "vitest";
import { receiptPaymentDate } from "./receipt-payment-date";

describe("receipt payment received date", () => {
  it("saves the selected payment day rather than the receipt creation day", () => {
    expect(receiptPaymentDate(new Date(2026, 11, 5))).toBe("2026-12-05");
  });
  it("leaves unknown payment dates empty rather than inventing a date", () => {
    expect(receiptPaymentDate(undefined)).toBeNull();
  });
});