import { drivers, driverById, expenses, maintenance, rentals, vehicles, workOrders, type Maintenance, type Rental, type Vehicle } from "@/lib/mock/data";
import { isVehicleBookable, rentalCanonicalOwed, rentalPastDueDays } from "@/lib/mock/store";
import { getFleetFinancials, getVehicleFinancials, type FinancialExpenseItem } from "@/lib/vehicle-financials";
import { countableExpenses } from "@/lib/money-rules";
import { computeScheduledItems, repairDisplayTitle } from "@/lib/maintenance-utils";
import { isRepairExpenseCategory } from "@/lib/service-history-expenses";
import { isVehicleIncludedInPnl } from "@/lib/pnl-scope";
import { rtoIncome } from "@/lib/rto-income";
import { findRtoForRental, rtoSchedule, rtoSummary } from "@/lib/rto";
import type { RtoRow } from "@/lib/rto-data";
import { supabase } from "@/integrations/supabase/client";
import {
  DUE_SOON_DAYS, daysFrom, deadlineIsNear, realDate, rentDueInWeek, shiftDays, sumRecorded, violationState, worstFirst,
  type ReportViolation, type Week,
} from "@/lib/weekly-report";

export interface VehicleDates { id: string; down_since: string | null; shop_est_return: string | null }

export async function loadVehicleDates(): Promise<VehicleDates[]> {
  const { data, error } = await supabase.from("vehicles").select("id, down_since, shop_est_return");
  if (error) throw error;
  return data;
}

const VIOLATION_FIELDS = "id, reference_number, type, status, workflow_stage, vehicle_id, driver_id, license_plate, amount, total_amount, date_issued, response_deadline, paid_at, resolved_at, transfer_confirmed_at, disputed_at, mailed_at, submitted_to_authority_at";
export async function loadOpenViolations(): Promise<ReportViolation[]> {
  const rows: ReportViolation[] = [];
  for (;;) {
    const { data, error } = await supabase.from("violations").select(VIOLATION_FIELDS).order("id").range(rows.length, rows.length + 999);
    if (error) throw error;
    if (!data.length) return rows.filter(v => violationState(v) !== "closed");
    rows.push(...data);
  }
}

export const vehicleName = (v: Vehicle | undefined) => v ? [v.year, v.make, v.model].filter(Boolean).join(" ") : null;
/** "UNKNOWN" is what the app stores when nobody typed a plate. */
export const plateOf = (v: { plate?: string | null } | undefined) => v?.plate && v.plate !== "UNKNOWN" ? v.plate : null;

const isOnRent = (r: Rental) => (r.reservationStatus ?? "active") === "active" && !r.returnedAt;
const isOpenTicket = (m: Maintenance) => !!m.status && m.status !== "complete" && !m.dateCompleted;

// Staff type their own category names, so also catch car-part names the shared rule misses.
const PART_NAMES = /\b(labour|oil|battery|paint|fuse|valve|mount|alternator|engine|transmission|diagnos\w*)\b/i;
const isRepairLine = (e: FinancialExpenseItem) =>
  e.source !== "manual" || isRepairExpenseCategory(e.category) || PART_NAMES.test(e.category);

function pnlRows(week: Week) {
  return getFleetFinancials({ from: week.start, to: week.end }).perVehicle
    .map(({ vehicle, financials: f }) => ({
      vehicle,
      income: sumRecorded(f.incomeLineItems.map(i => i.amount)),
      repairs: sumRecorded(f.expenseLineItems.filter(isRepairLine).map(e => e.amount)),
      other: sumRecorded(f.expenseLineItems.filter(e => !isRepairLine(e)).map(e => e.amount)),
      expenses: f.expenseLineItems.length ? f.totalExpenses : null,
      net: f.incomeLineItems.length || f.expenseLineItems.length ? f.netPnl : null,
    }))
    .filter(r => !r.vehicle.archived || r.net !== null)
    .sort((a, b) => worstFirst(a, b) || (a.vehicle.plate ?? "").localeCompare(b.vehicle.plate ?? ""));
}

function downRows(down: Vehicle[], dates: VehicleDates[], today: string) {
  return down.map(vehicle => {
    const tickets = maintenance.filter(m => m.vehicleId === vehicle.id && isOpenTicket(m));
    const saved = dates.find(d => d.id === vehicle.id);
    const ticketDate = tickets.map(t => t.createdAt?.slice(0, 10)).filter((d): d is string => !!d).sort()[0] ?? null;
    const since = saved?.down_since ?? ticketDate;
    const costFrom = [since, ticketDate].filter((d): d is string => !!d).sort()[0];
    const reasons = [...new Set(tickets.map(repairDisplayTitle))];
    const reason = [vehicle.status === "impound" ? "Impounded" : null, ...reasons].filter(Boolean).join("; ") || vehicle.notes?.trim() || null;
    const spent = costFrom
      ? sumRecorded(getVehicleFinancials(vehicle.id, { from: costFrom, to: today }).expenseLineItems.filter(isRepairLine).map(e => e.amount))
      : null;
    return {
      vehicle, reason, since, fromTicket: !saved?.down_since && !!ticketDate,
      daysDown: since ? Math.max(0, daysFrom(since, today)) : null,
      cost: spent, ready: saved?.shop_est_return ?? null,
      saved: { down_since: saved?.down_since ?? null, shop_est_return: saved?.shop_est_return ?? null },
    };
  }).sort((a, b) => (b.daysDown ?? -1) - (a.daysDown ?? -1));
}

const cents = (n: number) => Math.round(n * 100) / 100;

/** Unpaid rent on one reservation. Rent-to-own follows its own payment schedule. */
function rentOwed(r: Rental, contracts: RtoRow[], today: string) {
  const contract = findRtoForRental(r, contracts);
  if (!contract) return { amount: Math.max(0, cents(rentalCanonicalOwed(r))), daysLate: rentalPastDueDays(r) };
  const s = rtoSummary(contract.terms, contract.payments, today);
  const dueSoFar = rtoSchedule(contract.terms).filter(p => p.due <= today).reduce((sum, p) => sum + p.amount, 0);
  return { amount: Math.max(0, cents(Math.min(s.balance, dueSoFar - s.principalPaid))), daysLate: s.daysLate };
}

function dateRows(fleet: Vehicle[], onRent: Rental[], today: string) {
  const limit = shiftDays(today, DUE_SOON_DAYS);
  const rows: { key: string; what: string; who: string; due: string }[] = [];
  const add = (key: string, what: string, who: string, due: string | null | undefined, includeOverdue = true) => {
    const d = due?.slice(0, 10);
    if (d && d <= limit && (includeOverdue || d >= today)) rows.push({ key, what, who, due: d });
  };
  for (const v of fleet) {
    const who = [vehicleName(v), plateOf(v)].filter(Boolean).join(" · ");
    add(`${v.id}-reg`, "Registration", who, v.registrationExpiry);
    add(`${v.id}-ins`, "Insurance", who, v.insuranceExpiry);
    add(`${v.id}-tag`, "Plate tags", who, v.tagExpiry);
    for (const s of computeScheduledItems(v)) add(s.key, s.label, who, s.dueDate);
    for (const w of workOrders) if (w.vehicleId === v.id && w.status !== "completed") add(w.id, `Work order: ${w.serviceType}`, who, w.scheduledDate, false);
  }
  const renters = drivers.filter(d => onRent.some(r => r.driverId === d.id));
  for (const d of renters) add(`${d.id}-dl`, "Driver's license", d.fullName, realDate(d.licenseExpiry));

  const plates = (missing: (v: Vehicle) => boolean) => fleet.filter(missing).map(v => plateOf(v) ?? vehicleName(v) ?? v.id);
  const missing = [
    { what: "Registration", who: plates(v => !v.registrationExpiry) },
    { what: "Insurance", who: plates(v => !v.insuranceExpiry) },
    { what: "Plate tags", who: plates(v => !v.tagExpiry) },
    { what: "Inspection", who: plates(v => !v.maintenanceSettings?.inspectionExpiry) },
    { what: "Last oil change", who: plates(v => { const o = v.maintenanceSettings?.oilChange; return !o || (o.lastMileage == null && !o.lastDate); }) },
    { what: "Driver's license", who: renters.filter(d => !realDate(d.licenseExpiry)).map(d => d.fullName) },
  ].filter(m => m.who.length);
  return { rows: rows.sort((a, b) => a.due.localeCompare(b.due)), missing };
}

function violationGroups(open: ReportViolation[], today: string) {
  const action = open.filter(v => violationState(v) === "open" || deadlineIsNear(v, today))
    .sort((a, b) => (a.response_deadline ?? "9999").localeCompare(b.response_deadline ?? "9999") || a.date_issued.localeCompare(b.date_issued));
  const urgent = new Set(action.map(v => v.id));
  const waiting = new Map<string, ReportViolation[]>();
  for (const v of open) {
    if (urgent.has(v.id)) continue;
    const key = v.vehicle_id ?? "";
    waiting.set(key, [...(waiting.get(key) ?? []), v]);
  }
  return {
    count: open.length, action,
    waiting: [...waiting].map(([vehicleId, items]) => ({
      vehicleId, items: items.sort((a, b) => a.date_issued.localeCompare(b.date_issued)),
      total: sumRecorded(items.map(violationAmount)),
      oldest: items.map(v => v.date_issued).sort()[0] ?? null,
      nextDeadline: items.map(v => v.response_deadline).filter((d): d is string => !!d).sort()[0] ?? null,
    })).sort((a, b) => b.items.length - a.items.length),
  };
}
export const violationAmount = (v: ReportViolation) => v.total_amount ?? v.amount;

export function buildWeeklyReport(week: Week, today: string, extra: { dates: VehicleDates[]; violations: ReportViolation[]; contracts: RtoRow[] }) {
  const fleet = vehicles.filter(v => !v.archived);
  const onRent = rentals.filter(isOnRent);
  const rentedIds = new Set(onRent.map(r => r.vehicleId));
  const needsRepair = (v: Vehicle) => v.status === "maintenance" || v.status === "impound" || !!v.hasOpenIssues
    || maintenance.some(m => m.vehicleId === v.id && isOpenTicket(m) && m.isRentalBlocking);
  const rented = fleet.filter(v => rentedIds.has(v.id));
  const down = fleet.filter(v => !rentedIds.has(v.id) && needsRepair(v));
  const available = fleet.filter(v => !rentedIds.has(v.id) && !needsRepair(v) && isVehicleBookable(v.id));
  const notReady = fleet.length - rented.length - down.length - available.length;

  // --- money for the selected week ---
  const pnl = pnlRows(week);
  const due = rentals
    .filter(r => isVehicleIncludedInPnl(r.vehicleId) && ["active", "returned", "completed"].includes(r.reservationStatus ?? "active"))
    .map(r => {
      const contract = findRtoForRental(r, extra.contracts);
      if (!contract) return rentDueInWeek(r, week);
      return rtoSchedule(contract.terms).filter(p => p.due >= week.start && p.due <= week.end).reduce((s, p) => s + p.amount, 0);
    });
  const inWeek = (d: string) => d.slice(0, 10) >= week.start && d.slice(0, 10) <= week.end;
  const known = new Set(vehicles.map(v => v.id));
  const collected = sumRecorded(pnl.map(r => r.income));
  const spent = sumRecorded(pnl.map(r => r.expenses));

  // --- balances owed today ---
  const owed = onRent.map(rental => ({
    rental, driver: driverById(rental.driverId), vehicle: vehicles.find(v => v.id === rental.vehicleId),
    ...rentOwed(rental, extra.contracts, today),
  }));

  return {
    fleet: { total: fleet.length, rented: rented.length, available: available.length, down: down.length, notReady },
    money: {
      due: sumRecorded(due), collected, outstanding: sumRecorded(owed.filter(o => isVehicleIncludedInPnl(o.rental.vehicleId)).map(o => o.amount)),
      expenses: spent, net: collected === null && spent === null ? null : (collected ?? 0) - (spent ?? 0),
    },
    notes: {
      // Company costs, and rent-to-own payments with no car on the contract, sit outside vehicle financials.
      companyCosts: sumRecorded(countableExpenses(expenses.filter(e => inWeek(e.date) && (!e.vehicleId || !known.has(e.vehicleId))), maintenance).map(e => e.amount)),
      rentToOwnNoCar: sumRecorded(rtoIncome.filter(i => inWeek(i.date) && !known.has(i.vehicleId)).map(i => i.amount)),
      excluded: fleet.filter(v => !isVehicleIncludedInPnl(v.id)),
    },
    down: downRows(down, extra.dates, today),
    onRentNeedingRepair: rented.filter(needsRepair),
    pnl,
    late: owed.filter(o => o.daysLate > 0 && o.amount > 0).sort((a, b) => b.daysLate - a.daysLate || b.amount - a.amount),
    violations: violationGroups(extra.violations, today),
    dates: dateRows(fleet, onRent, today),
  };
}
