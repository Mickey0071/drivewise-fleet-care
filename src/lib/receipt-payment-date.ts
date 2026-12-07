import { format } from "date-fns";

/** Keep the staff-selected calendar day, independent of UTC or creation time. */
export function receiptPaymentDate(date: Date | undefined): string | null {
  return date ? format(date, "yyyy-MM-dd") : null;
}