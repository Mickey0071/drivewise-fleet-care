/** Rental security deposits are optional; never add one automatically. */
export const DEFAULT_RESERVATION_DEPOSIT = 0;
export const DEFAULT_RESERVATION_DEPOSIT_TEXT = "";

/** Clearing an optional deposit must also clear the saved amount. */
export function reservationDepositAmount(text: string): number {
  const amount = Number(text);
  return Number.isFinite(amount) && amount >= 0 ? amount : 0;
}
