import { describe, expect, it } from "vitest";
import {
  deadlineIsNear, lastCompletedWeek, realDate, rentDueInWeek, sumRecorded, violationState, weekOf, worstFirst, type ReportViolation,
} from "@/lib/weekly-report";
import { compareIssues } from "@/lib/renter-issues";

const week = { start: "2026-12-14", end: "2026-12-20" };
const violation = (patch: Partial<ReportViolation>): ReportViolation => ({
  id: "1", reference_number: null, type: "toll", status: "pending", workflow_stage: null, vehicle_id: null, driver_id: null,
  license_plate: null, amount: 5, total_amount: 5, date_issued: "2026-10-01", response_deadline: null, paid_at: null,
  resolved_at: null, transfer_confirmed_at: null, disputed_at: null, mailed_at: null, submitted_to_authority_at: null, ...patch,
});

describe("weekly report", () => {
  it("runs Monday to Sunday and defaults to the last completed week", () => {
    expect(weekOf("2026-12-20")).toEqual(week);
    expect(weekOf("2026-12-14")).toEqual(week);
    expect(lastCompletedWeek("2026-12-26")).toEqual(week);
    // Sunday itself is not over yet; Monday is.
    expect(lastCompletedWeek("2026-12-27")).toEqual(week);
    expect(lastCompletedWeek("2026-12-28").start).toBe("2026-12-21");
  });
  it("counts only rent that came due inside the week", () => {
    const weekly = { id: "R", startDate: "2026-12-07", billingPeriod: "weekly", weeklyRate: 400, reservationStatus: "active" };
    expect(rentDueInWeek(weekly, week)).toBe(400);
    // Seven days at $65, after the two days covered up front.
    expect(rentDueInWeek({ ...weekly, billingPeriod: "daily", rate: 65 }, week)).toBe(455);
    expect(rentDueInWeek({ ...weekly, reservationStatus: "pending" }, week)).toBe(0);
  });
  it("still counts rent for a car that was out that week and returned later", () => {
    const r = { id: "R", startDate: "2026-12-07", billingPeriod: "weekly", weeklyRate: 400, reservationStatus: "returned" };
    expect(rentDueInWeek({ ...r, returnedAt: "2026-12-24" }, week)).toBe(400);
    expect(rentDueInWeek({ ...r, returnedAt: "2026-12-10" }, week)).toBe(0);
    expect(rentDueInWeek(r, week)).toBeNull();
  });
  it("reports missing data as missing, never as zero", () => {
    expect(sumRecorded([])).toBeNull();
    expect(sumRecorded([null, undefined])).toBeNull();
    expect(sumRecorded([null, 20])).toBe(20);
    expect(realDate("2030-01-01")).toBeNull();
    expect(realDate("2029-09-13")).toBe("2029-09-13");
  });
  it("sorts the worst vehicle first and unrecorded ones last", () => {
    expect([{ net: 50 }, { net: null }, { net: -900 }].sort(worstFirst)).toEqual([{ net: -900 }, { net: 50 }, { net: null }]);
  });
  it("separates open, disputed and closed violations, and flags near deadlines", () => {
    expect(violationState(violation({}))).toBe("open");
    expect(violationState(violation({ workflow_stage: "disputed" }))).toBe("disputed");
    expect(violationState(violation({ workflow_stage: "disputed", paid_at: "2026-12-01" }))).toBe("closed");
    expect(deadlineIsNear(violation({ response_deadline: "2027-01-09" }), "2026-12-26")).toBe(true);
    expect(deadlineIsNear(violation({ response_deadline: "2027-01-10" }), "2026-12-26")).toBe(false);
    expect(deadlineIsNear(violation({}), "2026-12-26")).toBe(false);
  });
});

it("lists renter issues urgent first, then oldest", () => {
  const issue = (priority: string, date_opened: string) => ({ priority, date_opened, created_at: date_opened });
  const sorted = [issue("normal", "2026-12-01"), issue("urgent", "2026-12-20"), issue("urgent", "2026-12-10"), issue("high", "2026-11-01")].sort(compareIssues);
  expect(sorted.map(i => `${i.priority} ${i.date_opened}`)).toEqual([
    "urgent 2026-12-10", "urgent 2026-12-20", "high 2026-11-01", "normal 2026-12-01",
  ]);
});
