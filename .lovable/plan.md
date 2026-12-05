# Remove Cmar Webster's Dec 5 payments and recalculate balance

Rental **R-9133** (Cmar Webster). Two payments were recorded on Dec 5, and the same entry also marked two extensions as paid.

## Records to undo

| Record | Amount | What happens |
|---|---|---|
| Cash payment P-916620261210 | $260 | Delete |
| Cash payment P-916620261211 | $205 | Delete |
| Extension EXTPAY-6D66F4DB71EF (week due Nov 17) | $115 | Set back to unpaid (it was marked paid on Dec 5) |
| Extension EXTPAY-708023BA0372 (week due Dec 1) | $115 | Set back to unpaid (it was marked paid on Dec 5) |

Total removed from paid: **$465** in cash payments. The extension rows move back to "owed" so they are not counted as paid twice.

Note: these were entered at about 8:04 PM on Dec 4 your time (Dec 5 in the system clock). They are the only entries from that day.

## Steps

1. Delete the two payments with the admin delete action so each removal is recorded in the payment audit log with the reason "Removed at owner request – Dec 5 entries".
2. Set the two extensions back to unpaid (clear paid date and method).
3. Re-read the rental and confirm the new balance on the reservation card. Paid total goes from current down by $465, and the balance due rises by the same amount.
