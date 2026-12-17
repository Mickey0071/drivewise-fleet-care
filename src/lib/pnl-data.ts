import { vehicles, rentals, payments, expenses, maintenance, violations } from "@/lib/mock/data";
import { filterPnlRecords, isVehicleIncludedInPnl } from "@/lib/pnl-scope";

// Rebuild on each render; never snapshot the hydrated store at import time.
export function getPnlData() {
  return {
    ...filterPnlRecords(rentals, payments, expenses),
    vehicles: vehicles.filter(v => isVehicleIncludedInPnl(v.id)),
    maintenance: maintenance.filter(m => isVehicleIncludedInPnl(m.vehicleId)),
    violations: violations.filter(v => isVehicleIncludedInPnl(v.vehicleId)),
  };
}