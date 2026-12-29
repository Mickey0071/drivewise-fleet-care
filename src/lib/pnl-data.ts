import { vehicles, rentals, payments, expenses, maintenance, violations } from "@/lib/mock/data";
import { filterPnlRecords, isVehicleIncludedInPnl } from "@/lib/pnl-scope";
import { pnlRtoIncome, withoutRtoDuplicates } from "@/lib/rto-income";

// Rebuild on each render; never snapshot the hydrated store at import time.
export function getPnlData() {
  const scoped = filterPnlRecords(rentals, payments, expenses);
  const rtoIncome = pnlRtoIncome();
  return {
    ...scoped,
    // Rent-to-own payments are separate income; a copy saved on the reservation is dropped.
    payments: withoutRtoDuplicates(scoped.payments, scoped.rentals, rtoIncome),
    rtoIncome,
    vehicles: vehicles.filter(v => isVehicleIncludedInPnl(v.id)),
    maintenance: maintenance.filter(m => isVehicleIncludedInPnl(m.vehicleId)),
    violations: violations.filter(v => isVehicleIncludedInPnl(v.vehicleId)),
  };
}