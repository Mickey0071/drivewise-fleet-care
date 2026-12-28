# Make filled-in registration and tags count

## What is wrong

The car is the 2015 Acura RDX. It is the only car in the fleet still marked as missing registration or tags.

- **Registration:** the date is saved (Dec 28, 2028), but the car is still marked "No registration". Saving a date never clears that mark.
- **Tags:** nothing is saved. The plate still says UNKNOWN, with no plate state or tag expiration. After a car is added, there is no place in the app to enter the plate state or tag expiration.
- **The "No" on the vehicle page:** the onboarding record shows the answers from the day the car was added (Nov 12). It never updates, so it looks like a current answer.

One more thing would stop this car next: it has no completed pre-rental checklist, and Edit Vehicle requires one before Available.

## What will change

1. **Title & Registration section on the vehicle page**
   - Add an **Update paperwork** button.
   - It asks: registration on file (Yes/No) and expiration; tags on the vehicle (Yes/No), plate number, plate state and tag expiration.
   - Whatever is already saved is filled in for you.
   - Saving clears the "missing" marks that are now complete.
2. **Edit Vehicle**
   - Add plate state and tag expiration beside the plate and registration date.
   - You can fill in the paperwork and choose Available in the same save.
3. **Maintenance settings**
   - Saving a current registration date there also clears "No registration".
4. **Clearer Yes and No**
   - Show the current registration and tag answers at the top of the section.
   - Label the old record "Answers when the car was added".
5. **Clearer message when a car can't be made Available**
   - List everything still missing at once, including the checklist, and say where to fix each item.

## Rules

- Registration counts as filled in when its expiration date is today or later.
- Tags count as filled in when there is a real plate number (not UNKNOWN), a plate state, and a tag expiration of today or later.
- An expired date does not clear a mark.
- "Mark resolved" stays as it is.
- A missing title stays a warning only.
- The pre-rental checklist stays required.

## For the Acura after this is built

Open **Update paperwork**, enter the real plate, state and tag expiration, and save. The registration date is already there, so both marks clear together. I will not enter a plate or tag date for you, and no other car's saved record changes.

## Technical details

- Add a pure helper to `src/lib/vehicle-paperwork.ts` that takes registration expiry, plate, tag state, tag expiry and today's New York date, and returns which flags can be cleared. It never sets a flag to missing; only an explicit "No" does.
- Use the helper in `VehiclePaperworkCard`, `EditVehicleDialog` and `MaintenanceSettingsDialog`. Each sends the fields and `registrationMissing` / `tagsMissing` in one `updateVehicle` call, so the existing `vehicles_paperwork_gate` trigger sees the final values.
- `EditVehicleDialog` currently checks the old flags before saving; change it to check the values being saved.
- Keep `vehicle_onboarding` rows as history. No schema change: `tag_state`, `tag_expiry` and both flags already exist on `vehicles`.
- Tests: one per rule above (current, expired, UNKNOWN plate, incomplete tags).
- Check all three save paths in the running app with vehicle saves intercepted, so no real record changes.

## Optional ideas

- Add "Inspection Pending" to the Status list in Edit Vehicle. It is not in the list today, so the box looks blank for these cars.
