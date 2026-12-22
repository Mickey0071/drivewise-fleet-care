import { describe, expect, it } from "vitest";
import { receiptPhone } from "./receipt-phone";

describe("receiptPhone", () => {
  it("hides 856-283-5946 in every format", () => {
    for (const p of ["856-283-5946", "8562835946", "(856) 283-5946", "+1 856 283 5946", "1-856-283-5946"]) {
      expect(receiptPhone(p)).toBe("");
    }
  });
  it("keeps other numbers as entered", () => {
    expect(receiptPhone("(866) 625-5550")).toBe("(866) 625-5550");
    expect(receiptPhone(null)).toBe("");
  });
});
