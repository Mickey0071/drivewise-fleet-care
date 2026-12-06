# Match customer and staff balances without splitting payments

## Confirmed issue
Staff reservations subtract all rent money received from the rental's possession-based charges. The customer portal instead adds unpaid payment rows, while Payment Tracker and other due-date displays still treat those rows as outstanding bills. A whole cash receipt reduces the staff balance but leaves those older bill rows unchanged. The portal does not currently fetch all fields needed for the staff calculation.

This is broader than changing one payment-recording function. Marking the old rows paid would count the same money twice; splitting receipts again would undo the clean payment history you requested.

## Proposed changes
1. Keep every cash or card receipt intact for exactly the amount received. Do not split, merge, delete, or reclassify historical receipts.
2. Reuse one balance calculation for Reservations, the customer portal, Payment Tracker, renter due dates, and vehicle due dates. Preserve the existing possession-based charges, prior balances, discounts, daily covered-days window, and separate violation balances.
3. Show one remaining rent balance and its due date, rather than treating old scheduled or extension placeholders as additional money owed. Preserve historical rows as history, not new payments received.
4. Use the remaining balance when offering Record or Send Pay Link, and recheck it before creating a bill-specific payment link. A covered bill must not prompt another payment. Keep voluntary custom payments possible without labeling them overdue bills.
5. Re-read saved receipts after payment and refresh the affected views so customer and staff balances agree.

## Verification
- Test full payment, partial payment, prepayment, unpaid placeholders, paid extensions, discounts, prior balances, daily rentals, returned rentals, and violation separation with concrete amounts.
- Verify a test reservation through the staff payment entry, saved-row read-back, customer portal, and Payment Tracker. Confirm one intact receipt and matching balances; no real customer charge or customer record changes during testing.
- Check existing affected reservations read-only to ensure old split-payment cleanup totals remain unchanged.

## Technical approach
- Extract the existing canonical engine into a browser-safe pure module and retain store wrappers so current consumers remain compatible.
- Adapt database rows in the portal server function to the same inputs, fetching returned_at, prior_balance, discount_total, paid_days_window, and payment kind as needed.
- Derive actionable rent dues separately from receipt history; do not mark unpaid placeholder rows paid merely to hide them.
- Preserve current access checks, immutable base amounts, extension revenue attribution, RTO accounting, and Stripe gateway usage. No financial data migration is proposed.

## Already addressed in this review
- Saved cards now use the card's verified Stripe customer before saving or charging; failed verification does not overwrite the existing card.
- A saved agreement closes and refreshes before opening its optional PDF; preview failure cannot report creation failure.
- Automated regression tests pass; no real cards were charged or customer agreements created for testing.