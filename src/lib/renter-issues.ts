import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type RenterIssue = Tables<"renter_issues">;
export type RenterIssueInput = Omit<TablesInsert<"renter_issues">, "id" | "created_at" | "updated_at" | "created_by" | "closed_at">;

export const ISSUE_TYPES = {
  late_payment: "Late payment", breakdown: "Breakdown", accident: "Accident",
  damage: "Damage", toll_ticket: "Toll or ticket", complaint: "Complaint",
} as const;
export const PRIORITIES = { urgent: "Urgent", high: "High", normal: "Normal", low: "Low" } as const;
export const STATUSES = { open: "Open", in_progress: "In progress", waiting: "Waiting", closed: "Closed" } as const;

export const issueTypeLabel = (v: string) => ISSUE_TYPES[v as keyof typeof ISSUE_TYPES] ?? v;
export const priorityLabel = (v: string) => PRIORITIES[v as keyof typeof PRIORITIES] ?? v;
export const statusLabel = (v: string) => STATUSES[v as keyof typeof STATUSES] ?? v;

const RANK = Object.keys(PRIORITIES);
/** Most urgent first, then the issue that has been open longest. */
export function compareIssues(
  a: { priority: string; date_opened: string; created_at: string },
  b: { priority: string; date_opened: string; created_at: string },
): number {
  return RANK.indexOf(a.priority) - RANK.indexOf(b.priority)
    || a.date_opened.localeCompare(b.date_opened)
    || a.created_at.localeCompare(b.created_at);
}

export const renterIssuesKey = ["renter-issues"] as const;

export async function loadRenterIssues(): Promise<RenterIssue[]> {
  const rows: RenterIssue[] = [];
  for (;;) {
    const { data, error } = await supabase.from("renter_issues").select("*").order("id").range(rows.length, rows.length + 999);
    if (error) throw error;
    if (!data.length) return rows.sort(compareIssues);
    rows.push(...data);
  }
}

/** Saves and returns the stored row, so the screen only confirms what was really saved. */
export async function saveRenterIssue(input: RenterIssueInput, existing?: RenterIssue): Promise<RenterIssue> {
  const closed_at = input.status === "closed" ? (existing?.closed_at ?? new Date().toISOString()) : null;
  const row = { ...input, closed_at };
  const query = existing
    ? supabase.from("renter_issues").update(row).eq("id", existing.id)
    : supabase.from("renter_issues").insert(row);
  const { data, error } = await query.select().single();
  if (error) throw error;
  return data;
}
