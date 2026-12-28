import { describe, expect, it, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
import { paperworkReadyFlags, validatePaperwork, EMPTY_PAPERWORK } from "@/lib/vehicle-paperwork";
const today = "2026-12-28";
describe("filled-in paperwork", () => {
  it("clears registration for today or a future date", () => {
    expect(paperworkReadyFlags({ registrationExpiry: today }, today)).toEqual({ registrationMissing: false });
    expect(paperworkReadyFlags({ registrationExpiry: "2028-12-28" }, today)).toEqual({ registrationMissing: false });
  });
  it("clears tags only with plate, state and current expiry", () => {
    expect(paperworkReadyFlags({ plate: " ABC123 ", tagState: "NJ", tagExpiry: today }, today)).toEqual({ tagsMissing: false });
  });
  it("does not clear expired or invalid dates", () => {
    for (const date of ["2026-12-27", "2026-02-30", "", "bad date"]) {
      expect(paperworkReadyFlags({ registrationExpiry: date, plate: "ABC", tagState: "NJ", tagExpiry: date }, today)).toEqual({});
    }
  });
  it("does not clear UNKNOWN or incomplete tags", () => {
    for (const fields of [{ plate: "unknown", tagState: "NJ", tagExpiry: today }, { plate: "", tagState: "NJ", tagExpiry: today }, { plate: "ABC", tagState: "", tagExpiry: today }, { plate: "ABC", tagState: "NJ" }]) expect(paperworkReadyFlags(fields, today)).toEqual({});
  });
  it("never creates missing marks or changes title, status or checklist", () => {
    expect(paperworkReadyFlags({}, today)).toEqual({});
    expect(Object.keys(paperworkReadyFlags({ registrationExpiry: today, plate: "ABC", tagState: "NJ", tagExpiry: today }, today))).toEqual(["registrationMissing", "tagsMissing"]);
  });
  it("keeps explicit No onboarding answers valid and rejects incomplete Yes", () => {
    const form = { ...EMPTY_PAPERWORK, titled: false, registrationOnFile: false, tagsOnVehicle: false, insuranceCard: true, notes: "Paperwork pending" };
    expect(validatePaperwork(form)).toBeNull();
    expect(validatePaperwork({ ...form, tagsOnVehicle: true, plate: "UNKNOWN", tagState: "NJ", tagExpiry: "2090-01-01" })).toBeTruthy();
  });
});
