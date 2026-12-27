import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Flag, Plus, Printer } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/app/PageHeader";
import { RenterIssueDialog } from "@/components/app/RenterIssueDialog";
import { RenterName } from "@/components/app/RenterProfileProvider";
import { NotRecorded, orNotRecorded, PrintHeading, ReportTable } from "@/components/app/ReportTable";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { driverById, fmtDate, vehicleById } from "@/lib/mock/data";
import { useStoreVersion } from "@/lib/mock/store";
import { issueTypeLabel, loadRenterIssues, priorityLabel, renterIssuesKey, saveRenterIssue, statusLabel, type RenterIssue } from "@/lib/renter-issues";
import { businessToday } from "@/lib/weekly-report";
import { plateOf, vehicleName } from "@/lib/weekly-report-data";

const SHOW = { open: "Open", closed: "Closed", all: "All" } as const;
type Show = keyof typeof SHOW;

export const Route = createFileRoute("/renter-issues")({
  validateSearch: (search: Record<string, unknown>): { show?: Show; owner?: boolean } => {
    const show = search["show"];
    return { ...(show === "closed" || show === "all" ? { show } : {}), ...(search["owner"] === true ? { owner: true } : {}) };
  },
  head: () => ({
    meta: [
      { title: "Renter Issues — Camauto Rentals" },
      { name: "description", content: "Track late payments, breakdowns, damage, tickets and complaints by renter and vehicle." },
      { property: "og:title", content: "Renter Issues — Camauto Rentals" },
      { property: "og:description", content: "Track late payments, breakdowns, damage, tickets and complaints by renter and vehicle." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RenterIssuesPage,
});

function RenterIssuesPage() {
  const { role } = useAuth();
  return role === "admin" ? <RenterIssues /> : null;
}

const vehicleText = (i: RenterIssue) => {
  const v = i.vehicle_id ? vehicleById(i.vehicle_id) : undefined;
  return v ? [vehicleName(v), plateOf(v)].filter(Boolean).join(" · ") : null;
};

function RenterIssues() {
  useStoreVersion();
  const qc = useQueryClient();
  const navigate = Route.useNavigate();
  const { show = "open", owner = false } = Route.useSearch();
  const today = businessToday();
  const { data: issues, isError, refetch } = useQuery({ queryKey: renterIssuesKey, queryFn: loadRenterIssues });
  const [form, setForm] = useState<{ open: boolean; issue: RenterIssue | null }>({ open: false, issue: null });

  const rows = useMemo(() => (issues ?? []).filter(i =>
    (show === "all" || (i.status === "closed") === (show === "closed")) && (!owner || i.needs_owner)), [issues, show, owner]);
  const owners = useMemo(() => [...new Set((issues ?? []).map(i => i.owner).filter((o): o is string => !!o))].sort(), [issues]);
  const open = (issues ?? []).filter(i => i.status !== "closed");
  const needOwner = open.filter(i => i.needs_owner).length;

  const setStatus = useMutation({
    mutationFn: ({ issue, status }: { issue: RenterIssue; status: string }) => saveRenterIssue({
      driver_id: issue.driver_id, vehicle_id: issue.vehicle_id, issue_type: issue.issue_type, description: issue.description, status,
    }, issue),
    onSuccess: async saved => {
      await qc.invalidateQueries({ queryKey: renterIssuesKey });
      toast.success(saved.status === "closed" ? "Issue closed" : "Issue reopened");
    },
    onError: err => { console.error(err); toast.error("That didn't save. Please try again."); },
  });

  const due = (i: RenterIssue) => i.due_date
    ? <>{fmtDate(i.due_date)}{i.status !== "closed" && i.due_date < today && <strong> — overdue</strong>}</> : <NotRecorded />;

  return (
    <div className="bw-report mx-auto max-w-5xl space-y-5">
      <div className="no-print space-y-4">
        <PageHeader
          title="Renter Issues"
          subtitle={issues ? `${open.length} open${needOwner ? `, ${needOwner} need${needOwner === 1 ? "s" : ""} the owner` : ""}` : undefined}
          action={
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => window.print()} disabled={!issues}><Printer className="h-4 w-4" />Print</Button>
              <Button onClick={() => setForm({ open: true, issue: null })}><Plus className="h-4 w-4" />Add issue</Button>
            </div>
          }
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Show issues" className="inline-flex rounded-md border border-border p-0.5">
            {(Object.keys(SHOW) as Show[]).map(s => (
              <Button key={s} size="sm" variant={show === s ? "default" : "ghost"} aria-pressed={show === s}
                onClick={() => navigate({ to: ".", search: prev => ({ ...prev, show: s === "open" ? undefined : s }), replace: true })}>{SHOW[s]}</Button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Switch id="needs-owner" checked={owner} onCheckedChange={on => navigate({ to: ".", search: prev => ({ ...prev, owner: on ? true : undefined }), replace: true })} />
            <Label htmlFor="needs-owner">Needs owner only</Label>
          </div>
        </div>
      </div>

      <PrintHeading title="Renter Issues" detail={`${show === "all" ? "Open and closed" : SHOW[show]} issues${owner ? " that need the owner" : ""}, urgent and oldest first · Printed ${fmtDate(today)}`} />

      {isError ? (
        <div role="alert" className="space-y-3 py-6">
          <p>The issues didn't load.</p>
          <Button onClick={() => void refetch()}>Try again</Button>
        </div>
      ) : !issues ? <p role="status" className="py-10 text-center text-muted-foreground">Loading issues…</p> : rows.length === 0 ? (
        <p className="border-t border-border py-10 text-center text-muted-foreground">
          {issues.length === 0 ? "No issues yet. Add the first one when a renter needs follow-up." : "No issues match this view."}
        </p>
      ) : (
        <>
          <ul className="no-print divide-y divide-border border-y border-border">
            {rows.map(i => {
              const driver = i.driver_id ? driverById(i.driver_id) : undefined;
              const closed = i.status === "closed";
              return (
                <li key={i.id} className="py-4">
                  <article aria-label={`${issueTypeLabel(i.issue_type)} · ${driver?.fullName ?? "renter not recorded"}`} className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium",
                        i.priority === "urgent" ? "bg-destructive text-destructive-foreground" : i.priority === "high" ? "bg-warning text-warning-foreground" : "bg-muted text-muted-foreground")}>
                        {priorityLabel(i.priority)}
                      </span>
                      {i.needs_owner && <span className="inline-flex items-center gap-1 rounded-full border border-foreground px-2.5 py-0.5 text-xs font-medium"><Flag className="h-3 w-3" />Needs owner</span>}
                      <span className="font-semibold">{issueTypeLabel(i.issue_type)}</span>
                      <span className="text-muted-foreground">{statusLabel(i.status)}</span>
                    </div>
                    <div>
                      {driver ? <RenterName driverId={driver.id} name={driver.fullName} className="font-medium hover:underline" /> : <NotRecorded />}
                      <span className="text-muted-foreground"> · </span>
                      {i.vehicle_id && vehicleText(i)
                        ? <Link to="/fleet/$vehicleId" params={{ vehicleId: i.vehicle_id }} className="hover:underline">{vehicleText(i)}</Link>
                        : <span>Vehicle: <NotRecorded /></span>}
                    </div>
                    <p className="whitespace-pre-wrap break-words">{i.description}</p>
                    <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                      {([["Next step", orNotRecorded(i.next_step)], ["Due", due(i)], ["Owner", orNotRecorded(i.owner)], ["Opened", fmtDate(i.date_opened)], ["Notes", orNotRecorded(i.notes)]] as const).map(([label, value]) => (
                        <div key={label} className="flex gap-2"><dt className="w-20 shrink-0 text-muted-foreground">{label}</dt><dd className="min-w-0 whitespace-pre-wrap break-words">{value}</dd></div>
                      ))}
                    </dl>
                    <div className="flex gap-2 pt-1">
                      <Button size="sm" variant="outline" onClick={() => setForm({ open: true, issue: i })}>Update</Button>
                      <Button size="sm" variant="outline" disabled={setStatus.isPending} onClick={() => setStatus.mutate({ issue: i, status: closed ? "open" : "closed" })}>{closed ? "Reopen" : "Close issue"}</Button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          <div className="print-only hidden">
            <ReportTable
              label="Renter issues" rows={rows} rowKey={i => i.id} empty=""
              columns={[
                { label: "Priority", cell: i => <><strong>{priorityLabel(i.priority)}</strong>{i.needs_owner && <strong className="block">Needs owner</strong>}</> },
                { label: "Renter and vehicle", cell: i => <><strong>{orNotRecorded(i.driver_id ? driverById(i.driver_id)?.fullName : null)}</strong><span className="block">{orNotRecorded(vehicleText(i))}</span></> },
                { label: "Issue", cell: i => <><strong>{issueTypeLabel(i.issue_type)}</strong><span className="block whitespace-pre-wrap">{i.description}</span></> },
                { label: "Next step", cell: i => orNotRecorded(i.next_step) },
                { label: "Owner", cell: i => orNotRecorded(i.owner) },
                { label: "Opened", cell: i => fmtDate(i.date_opened) },
                { label: "Due", cell: due },
                { label: "Status", cell: i => statusLabel(i.status) },
                { label: "Notes", cell: i => <span className="whitespace-pre-wrap">{orNotRecorded(i.notes)}</span> },
              ]}
            />
          </div>
        </>
      )}
      <RenterIssueDialog open={form.open} issue={form.issue} owners={owners} onClose={() => setForm(f => ({ ...f, open: false }))} />
    </div>
  );
}
