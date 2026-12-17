// Confirmed reporting correction. Match the immutable record ID, not a year,
// label or plate that staff may later edit. Source records remain untouched.
export function isVehicleIncludedInPnl(vehicleId: string | null | undefined): boolean {
  return vehicleId !== "V-105";
}

export function filterPnlRecords<
  R extends { id: string; vehicleId: string },
  P extends { rentalId: string },
  E extends { vehicleId?: string | null },
>(rentals: readonly R[], payments: readonly P[], expenses: readonly E[]) {
  const excludedRentalIds = new Set(rentals.filter(r => !isVehicleIncludedInPnl(r.vehicleId)).map(r => r.id));
  return {
    rentals: rentals.filter(r => isVehicleIncludedInPnl(r.vehicleId)),
    payments: payments.filter(p => !excludedRentalIds.has(p.rentalId)),
    expenses: expenses.filter(e => isVehicleIncludedInPnl(e.vehicleId)),
  };
}