# Count rent-to-own payments as vehicle income

## What you'll see

Every rent-to-own payment counts as income for its car, in the month it was received.

For the 2015 Chrysler 200 (S63WED):

| Month | Vehicle reports show now | After |
|---|---|---|
| November 2026 | $0 | $1,950 |
| December 2026 (so far) | $0 | $675 |

- **Same figure everywhere:** the vehicle card, the car's own analytics and PDF, P&L, P&L Dashboard, Vehicle Analytics, Monthly Vehicle Report, Weekly Report, and the P&L sheet in monthly backups.
- **Clear label:** each payment is listed as "Rent-to-own" with the renter's name, date and method. The P&L month table gets its own Rent-to-own column.
- **Weekly Report:** these payments move into Collected, and the note saying they are kept separately goes away.
- **Company totals:** December goes up by $675. November goes up by $450 on screens that already counted the $1,500 down payment from the reservation.

## Rules

1. Income uses the date and full amount received, including any late fee.
2. A down payment saved on both the contract and the reservation counts once.
3. Income stays in past reports if a contract is later cancelled, because the money was received.
4. Contract balances, reservation balances, receipts and saved payments do not change.

## Please confirm: the cancelled Silverado contract

There is a cancelled Nov 9 contract in your own name on the Silverado (ZZB0769) with $1,725 cash recorded. It looks like a test, so this plan **leaves that one contract out of income** and keeps its record. If you really received that money, tell me before approving and I'll count it.

## How I'll check it

- Compare the Chrysler's November and December figures on each screen and printout with the saved payments.
- Confirm the $1,500 appears once, the 2007 Impala stays excluded, and cars without rent-to-own keep their current totals.
- Add tests for the date rule, the down payment counting once, late fees, and cancelled contracts.

## Not included

- Other customers' "money on file" payments are counted on some reports and not others. That is a separate, older difference and this plan leaves it alone.
- Rent-to-own records are admin-only and stay that way. A runner's view of the car will not include this income.

## Technical details

No schema, policy or data changes.

- New pure module `src/lib/rto-income.ts`: maps `rto_payments` joined to `rto_contracts` into income items (`id`, `vehicleId`, `driverId`, `renterName`, `date` = `paid_at`, `amount`, `method`). It skips the single test contract by immutable ID, as `pnl-scope.ts` does.
- Same module: `withoutRtoDuplicates(payments, rentals, items)` drops a reservation payment only when driver, vehicle, paid date and amount all match a contract payment, pairing one to one. Used only for reporting, never by `rental-balance`.
- `src/lib/mock/store.ts`: load both tables during hydration into a reporting-only array. A load error must surface instead of showing low income. Staff adding or deleting a payment in `RtoWorkspace.tsx` refreshes the store; online payments appear on the next load, since these tables are not in realtime.
- `src/lib/vehicle-financials.ts`: add the items to `incomeLineItems`. This covers fleet cards, vehicle details and its PDF, per-vehicle P&L, monthly report totals and weekly figures.
- Separate income sums to update: `pnl.tsx` (month buckets, card/cash totals, averages, YTD, payment details export, `VehicleProfitability`), `analytics_.pnl-dashboard.tsx` (totals, per vehicle, time buckets, prior year), `vehicle-analytics.ts`, renter lines in `monthly-vehicle-reports.tsx`, and the P&L dataset in `backups.server.ts`.
- `weekly-report-data.ts` and `weekly-report.tsx`: remove the `rentToOwn` note, since `collected` now includes it.
- All paths keep `isVehicleIncludedInPnl`.
- Tests in `src/test/rto-income.test.ts`. Record the income rule in project memory and the shared-module decision in `AGENTS.md`.
