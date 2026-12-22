// Phone numbers that must never appear on a receipt (preview, print, PDF or emailed copy).
// The renter record keeps its number; only receipt output hides it.
const HIDDEN_RECEIPT_PHONES = new Set(["8562835946"]);

export function isHiddenReceiptPhone(phone: string | null | undefined): boolean {
  const digits = (phone ?? "").replace(/\D/g, "");
  if (!digits) return false;
  return HIDDEN_RECEIPT_PHONES.has(digits.length > 10 ? digits.slice(-10) : digits);
}

/** The phone to show on a receipt: empty when the number is hidden from receipts. */
export function receiptPhone(phone: string | null | undefined): string {
  return isHiddenReceiptPhone(phone) ? "" : (phone ?? "");
}
