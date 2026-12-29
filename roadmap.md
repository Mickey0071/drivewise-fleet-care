# Roadmap

- [x] Exclude 2007 Impala XPSD74 (V-105) from financial analytics and P&L display/export paths; six live pages, Excel/CSV/PDF/print verified, 16 tests pass, records and balances retained.

- [x] Restrict only the selected vehicle-photo listing rule; anonymous listing returns no files and existing public photo links still work.
- [x] Add a saved payment-received date to receipt entry and printing; saved/reopened test receipt verified, five tests pass, balances unchanged.

- [x] Unify Reservations, customer portal, Payment Tracker and due-date balances without splitting receipts; 11 balance tests pass, build OK, previously cleaned receipt totals confirmed unchanged. Staff screen check with a live test reservation still needs a staff-enabled test account.
- [x] Fix verified saved-card customer mismatch, including previously mismatched pairs at charge time; ownership regression tests pass, no real cards charged.
- [x] Separate saved-agreement success from optional PDF preview failure; completion regression tests pass, no customer agreements created.

- [x] Enforce one-page signed rental agreements for older uploaded PDFs and all current agreement/packet printing paths; original two-page saved reservation verified as one page with identical text/signature, browser printing one page, real violation packet two pages (cover + signed agreement), fifteen tests pass; original stored evidence unchanged.
- [x] Violation printing confirmed by user: cover letter on its own single page and signed rental agreement on its own single page; keep the verified layout unchanged.

- [x] Update rent-to-own restock/refund wording in the shared agreement, signing acknowledgement and admin form; saved contract prints exactly two pages with updated clause and both signatures on page one; eight payment tests pass, saved contracts and payment rules unchanged.

- [x] Fit rent-to-own signatures and all agreement terms on page one, current payment checklist on page two using shared admin/customer printing; saved signed contract printed as exactly two Letter pages, signature verified on page one, eight balance tests pass.

- [x] Add reversible Remove from top list per vehicle, saved for the current user in this browser; real-car removal, refresh persistence, and restore verified without deleting repairs or changing availability; twelve tests pass.

- [x] Hide completed mechanic diagnoses from the top off-road queue, retaining repair records, vehicle availability, and all-off-road statistics; six queue tests and four close-out tests pass, signed-in saved-data check shows three awaiting diagnosis out of four off-road vehicles.

- [x] Separate generated repair-log PDF into Repairs and Expenses, with wide service descriptions, Parts/Labor/Total price columns, subtotals, shared branding, and repeated headings on additional pages; real signed-in vehicle download verified ($3,051 repairs + $545 expenses = $3,596), ten existing accounting tests pass.

- [x] Fix only 22 selected broad-access security findings: 57 policies restricted to verified staff roles, all selected findings absent on rescan, administrator/anonymous reads verified across 22 tables; 12 unselected findings unchanged.

- [x] Place existing repair-related expenses in generated Repair History and repair totals without creating tickets or duplicating costs; six tests pass and existing $1,250 expense verified in PDF.

- [x] Include directly entered vehicle expenses in service report preview, print, and PDF without repair workflow; five rule tests pass and existing $1,250 direct expense verified in preview and PDF.

- [x] Per-car Analytics button and branded printable report matching that vehicle’s Analytics tab; saved-car PDF/download/print and mobile controls verified.

- [x] Ridley rent-to-own: linked On Rent reservation appears once in blue with $3,150 payoff after $1,500 down; contract/payment printing verified against saved payments; eight rule tests pass.

- [x] Rent-to-own: no-signup signature link, blue Reservations section beside Pending and active On Rent entries, live payment checklist printing. Actual unsigned customer link and saved $1,500 payment checked without sending/signing; nine rule tests pass.

- [x] Repair close-out: permanent close button, preserve unpaid balances and ticket costs, wait for save/read-back, and check existing expenses/history. Four rule tests pass; real $950 confirmation checked on desktop/mobile without closing the customer's ticket.

- [x] Agreement signing: reuse approved recent renter documents, retain new signature/payment, and verify eligibility rules (15 tests; real agreement page checked without submitting).

- [x] Standardize every fleet-vehicle selector to uppercase `MAKE MODEL · YEAR · PLATE`, sorted by type then year.
- [x] Add secure agency waitlist intake endpoint with validation, deduplication, vetting, messaging, and retry protection.
- [x] Extend waitlist records for tier, source, campaign, intake answers, normalized phone, and message timestamps.
- [x] Update public and manual waitlist sources.
- [x] Add admin tier/source filters, compact vetting answers, promotion action, ordering, and monthly statistics.
- [ ] Store the agency-provided `WAITLIST_INTAKE_KEY` securely (waiting on agency).
- [x] Verify endpoint security, admin workflow, vehicle selectors, and build; live messaging awaits the agency key.
- [x] Exclude EZPass, toll, and violation records from repair history and vehicle/company expense totals.
- [x] Separate vehicle Expenses list into Parts, Labor, and Other sections.
- [x] Violation agreements: signature date equals rental start date.
- [ ] Accidents tab: claim checklist (7 items from spreadsheet) linked to reservation/vehicle — database ready, page in progress.
- [x] Analytics: Average Expense tab (per vehicle per month) + tile on each vehicle.
- [x] Receipts tab: reservation-based and manual receipts, NJ 6.625% sales tax, printable.

- [x] Weekly Report and Renter Issues admin pages: week picker, seven sections, issue add/update/close and letter-size black-and-white printing; seven rule tests pass and the week of Dec 14 checked against saved payments and expenses.

- [x] Fix registration/tag readiness across paperwork, vehicle editing and maintenance saves; all three browser paths and phone editor checked with writes intercepted, six new rules tests and all 96 tests pass; real vehicle records unchanged. Checked add-vehicle validation, manual resolution/tasks, checklist gate, status/return/inspection writers, saved paperwork guard, availability sync and date reports; historical onboarding retained.

- [x] Remove automatic $300 from new reservations and shared booking links; both live forms, reset behavior and clearing an amount verified, three new tests and all 99 tests pass. Checked saved defaults, public checkout totals, imports, waitlist conversion, agreements, reports and receipts; no automatic $300 remains in creation flows, recorded payments and historical examples untouched.
- [ ] Existing $300 deposits on two active reservations: waiting for owner confirmation before changing saved amounts.

- [x] Count rent-to-own payments as vehicle income in every report, export and backup P&L sheet; Chrysler 200 shows $1,950 for November and $675 for December, down payment counted once.
