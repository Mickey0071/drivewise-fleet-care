import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Printer } from "lucide-react";
import { PageHeader } from "@/components/app/PageHeader";
import { RenterName } from "@/components/app/RenterProfileProvider";
import { RecordDatesDialog, type DatesTarget } from "@/components/app/RecordDatesDialog";
import { NotRecorded, orNotRecorded, PrintHeading, ReportSection, ReportTable, usdOrMissing } from "@/components/app/ReportTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { driverById, fmtDate, vehicleById } from "@/lib/mock/data";
import { useStoreVersion } from "@/lib/mock/store";
import { useOtherIncomeVersion } from "@/lib/other-income";
import { loadRtoContracts } from "@/lib/rto-data";
import { compareIssues, issueTypeLabel, loadRenterIssues, priorityLabel, renterIssuesKey, statusLabel } from "@/lib/renter-issues";
import { businessToday, DUE_SOON_DAYS, lastCompletedWeek, shiftDays, violationState, weekOf, type ReportViolation } from "@/lib/weekly-report";
import { buildWeeklyReport, loadOpenViolations, loadVehicleDates, plateOf, vehicleName, violationAmount } from "@/lib/weekly-report-data";

export const Route = createFileRoute("/weekly-report")({
  validateSearch: (search: Record<string, unknown>): { week?: string } => {
    const week = search["week"];
    return typeof week === "string" && /^\d{4}-\d{2}-\d{2}$/.test(week) && !Number.isNaN(Date.parse(week)) ? { week } : {};
  },
  head: () => ({
    meta: [
      { title: "Weekly Report — Camauto Rentals" },
      { name: "description", content: "Weekly fleet, rent, repairs, profit and renter issues for Camauto Rentals." },
      { property: "og:title", content: "Weekly Report — Camauto Rentals" },
      { property: "og:description", content: "Weekly fleet, rent, repairs, profit and renter issues for Camauto Rentals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: WeeklyReportPage,
});

function WeeklyReportPage() {
  const { role } = useAuth();
  return role === "admin" ? <WeeklyReport /> : null;
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function Figure({ label, children, note }: { label: string; children: React.ReactNode; note?: string }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-xl font-semibold tabular-nums">{children}</dd>
      {note && <dd className="text-xs text-muted-foreground">{note}</dd>}
    </div>
  );
}

function WeeklyReport() {
  const storeVersion = useStoreVersion();
  const incomeVersion = useOtherIncomeVersion();
  const qc = useQueryClient();
  const navigate = Route.useNavigate();
  const search = Route.useSearch();
  const today = businessToday();
  const thisWeek = weekOf(today);
  const defaultWeek = lastCompletedWeek(today);
  const picked = search.week ? weekOf(search.week) : defaultWeek;
  const week = picked.start > thisWeek.start ? thisWeek : picked;
  const setWeek = (date: string) => navigate({ to: ".", search: { week: weekOf(date).start }, replace: true });

  const dates = useQuery({ queryKey: ["weekly-report", "vehicle-dates"], queryFn: loadVehicleDates });
  const violations = useQuery({ queryKey: ["weekly-report", "violations"], queryFn: loadOpenViolations });
  const contracts = useQuery({ queryKey: ["weekly-report", "rent-to-own"], queryFn: () => loadRtoContracts(supabase) });
  const issues = useQuery({ queryKey: renterIssuesKey, queryFn: loadRenterIssues });
  const loads = [dates, violations, contracts, issues];

  const [editing, setEditing] = useState<DatesTarget | null>(null);
  const [openVehicle, setOpenVehicle] = useState<string | null>(null);

  const report = useMemo(
    () => dates.data && violations.data && contracts.data
      ? buildWeeklyReport(week, today, { dates: dates.data, violations: violations.data, contracts: contracts.data }) : null,
    // The app's shared records change in place; the two versions say when.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [week.start, today, dates.data, violations.data, contracts.data, storeVersion, incomeVersion],
  );
  const openIssues = useMemo(() => (issues.data ?? []).filter(i => i.status !== "closed").sort(compareIssues), [issues.data]);

  const weekLabel = `Monday ${fmtDate(week.start)} to Sunday ${fmtDate(week.end)}`;
  const ready = !!report && !!issues.data;

  const editDeadline = (v: ReportViolation) => setEditing({
    title: `Response deadline · ${v.reference_number ?? v.id}`,
    fields: [{ key: "response_deadline", label: "Response deadline", value: v.response_deadline }],
    save: async values => {
      const { error } = await supabase.from("violations").update({ response_deadline: values["response_deadline"] ?? null }).eq("id", v.id).select("id").single();
      if (error) throw error;
      await qc.invalidateQueries({ queryKey: ["weekly-report", "violations"] });
    },
  });

  const violationColumns = [
    { label: "Notice", cell: (v: ReportViolation) => v.reference_number ?? v.id },
    { label: "Vehicle", cell: (v: ReportViolation) => orNotRecorded(plateOf({ plate: v.license_plate }) ?? plateOf(vehicleById(v.vehicle_id ?? "")) ?? vehicleName(vehicleById(v.vehicle_id ?? ""))) },
    { label: "Renter", cell: (v: ReportViolation) => orNotRecorded(v.driver_id ? driverById(v.driver_id)?.fullName : null) },
    { label: "Issued", cell: (v: ReportViolation) => fmtDate(v.date_issued) },
    { label: "Amount", align: "right" as const, cell: (v: ReportViolation) => usdOrMissing(violationAmount(v)) },
    { label: "Stage", cell: (v: ReportViolation) => violationState(v) === "disputed" ? "Disputed" : "Not disputed yet" },
    { label: "Deadline", cell: (v: ReportViolation) => v.response_deadline ? <>{fmtDate(v.response_deadline)}{v.response_deadline < today && <strong> — passed</strong>}</> : <NotRecorded /> },
    { label: "Set deadline", screenOnly: true, cell: (v: ReportViolation) => <Button size="sm" variant="outline" onClick={() => editDeadline(v)}>{v.response_deadline ? "Change deadline" : "Set deadline"}</Button> },
  ];

  return (
    <div className="bw-report mx-auto max-w-6xl space-y-6">
      <div className="no-print">
        <PageHeader
          title="Weekly Report" subtitle={weekLabel}
          action={<Button onClick={() => window.print()} disabled={!ready}><Printer className="h-4 w-4" />Print</Button>}
        />
        <div className="flex flex-wrap items-end gap-2">
          <Button variant="outline" size="icon" aria-label="Previous week" onClick={() => setWeek(shiftDays(week.start, -7))}><ChevronLeft className="h-4 w-4" /></Button>
          <div className="space-y-1">
            <Label htmlFor="week">Week of</Label>
            <Input id="week" type="date" className="w-44" max={today} value={week.start} onChange={e => { if (e.target.value) setWeek(e.target.value); }} />
          </div>
          <Button variant="outline" size="icon" aria-label="Next week" disabled={week.start >= thisWeek.start} onClick={() => setWeek(shiftDays(week.start, 7))}><ChevronRight className="h-4 w-4" /></Button>
          {week.start !== defaultWeek.start && <Button variant="ghost" onClick={() => setWeek(defaultWeek.start)}>Last completed week</Button>}
        </div>
      </div>

      <PrintHeading title="Weekly Report" detail={`${weekLabel} · Printed ${fmtDate(today)}`} />

      <p className="text-sm text-muted-foreground">
        Rent due, collected, expenses and profit are for this week{week.start === thisWeek.start ? ", which isn't finished yet" : ""}.
        Fleet status, balances, violations, dates and issues are as of today, {fmtDate(today)}, because past status isn't saved.
      </p>

      {loads.some(q => q.isError) ? (
        <div role="alert" className="space-y-3 border-t border-border pt-5">
          <p>The report didn't load completely, so no totals are shown.</p>
          <Button onClick={() => loads.filter(q => q.isError).forEach(q => void q.refetch())}>Try again</Button>
        </div>
      ) : !report || !issues.data ? <p role="status" className="py-10 text-center text-muted-foreground">Loading report…</p> : (
        <>
          <ReportSection title="1. Summary">
            <dl className="report-figures grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:grid-cols-5">
              <Figure label="Total vehicles">{report.fleet.total}</Figure>
              <Figure label="Rented">{report.fleet.rented}</Figure>
              <Figure label="Available">{report.fleet.available}</Figure>
              <Figure label="Down" note={report.fleet.notReady ? `Plus ${report.fleet.notReady} waiting for inspection` : undefined}>{report.fleet.down}</Figure>
            </dl>
            <dl className="report-figures mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
              <Figure label="Rent due this week">{usdOrMissing(report.money.due)}</Figure>
              <Figure label="Collected this week">{usdOrMissing(report.money.collected)}</Figure>
              <Figure label="Outstanding today" note="Unpaid rent, cars on rent now">{usdOrMissing(report.money.outstanding)}</Figure>
              <Figure label="Expenses this week">{usdOrMissing(report.money.expenses)}</Figure>
              <Figure label={(report.money.net ?? 0) < 0 ? "Loss this week" : "Profit this week"}>{usdOrMissing(report.money.net)}</Figure>
            </dl>
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              {report.notes.rentToOwn !== null && <li>Rent-to-own payments of {usdOrMissing(report.notes.rentToOwn)} came in this week. They are kept separately and are not in the totals above.</li>}
              {report.notes.companyCosts !== null && <li>Costs with no vehicle, {usdOrMissing(report.notes.companyCosts)}, are not in the totals above.</li>}
              {report.notes.excluded.map(v => <li key={v.id}>{vehicleName(v)} {v.plate} is left out of money totals, as it is in your other profit reports.</li>)}
            </ul>
          </ReportSection>

          <ReportSection title={`2. Vehicles down (${report.down.length})`}>
            <ReportTable
              label="Vehicles down" rows={report.down} rowKey={r => r.vehicle.id} empty="No vehicles are down."
              columns={[
                { label: "Plate", cell: r => orNotRecorded(plateOf(r.vehicle)) },
                { label: "Vehicle", cell: r => <Link to="/fleet/$vehicleId" params={{ vehicleId: r.vehicle.id }} className="hover:underline">{vehicleName(r.vehicle)}</Link> },
                { label: "Reason", cell: r => orNotRecorded(r.reason) },
                { label: "Went down", cell: r => r.since ? <>{fmtDate(r.since)}{r.fromTicket && " (ticket opened)"}</> : <NotRecorded /> },
                { label: "Days down", align: "right", cell: r => orNotRecorded(r.daysDown) },
                { label: "Repair cost so far", align: "right", cell: r => usdOrMissing(r.cost) },
                { label: "Expected ready", cell: r => orNotRecorded(r.ready && fmtDate(r.ready)) },
                { label: "Set dates", screenOnly: true, cell: r => (
                  <Button size="sm" variant="outline" onClick={() => setEditing({
                    title: `${vehicleName(r.vehicle)} · ${plateOf(r.vehicle) ?? "no plate recorded"}`,
                    fields: [
                      { key: "down_since", label: "Date it went down", value: r.saved.down_since },
                      { key: "shop_est_return", label: "Expected ready date", value: r.saved.shop_est_return },
                    ],
                    save: async values => {
                      const { error } = await supabase.from("vehicles")
                        .update({ down_since: values["down_since"] ?? null, shop_est_return: values["shop_est_return"] ?? null })
                        .eq("id", r.vehicle.id).select("id").single();
                      if (error) throw error;
                      await qc.invalidateQueries({ queryKey: ["weekly-report", "vehicle-dates"] });
                    },
                  })}>Set dates</Button>
                ) },
              ]}
            />
            {report.onRentNeedingRepair.length > 0 && (
              <p className="mt-3 text-sm text-muted-foreground">
                On rent with a repair still open, so counted as rented: {report.onRentNeedingRepair.map(v => `${vehicleName(v)} ${plateOf(v) ?? ""}`.trim()).join(", ")}.
              </p>
            )}
          </ReportSection>

          <ReportSection title="3. Profit and loss by vehicle" note="Worst first.">
            <ReportTable
              label="Profit and loss by vehicle" rows={report.pnl} rowKey={r => r.vehicle.id} empty="Nothing was recorded this week."
              columns={[
                { label: "Plate", cell: r => orNotRecorded(plateOf(r.vehicle)) },
                { label: "Vehicle", cell: r => <Link to="/fleet/$vehicleId" params={{ vehicleId: r.vehicle.id }} className="hover:underline">{vehicleName(r.vehicle)}</Link> },
                { label: "Income", align: "right", cell: r => usdOrMissing(r.income) },
                { label: "Repairs and parts", align: "right", cell: r => usdOrMissing(r.repairs) },
                { label: "Other costs", align: "right", cell: r => usdOrMissing(r.other) },
                { label: "Net", align: "right", cell: r => <strong>{usdOrMissing(r.net)}</strong> },
              ]}
            />
          </ReportSection>

          <ReportSection title={`4. Late renters (${report.late.length})`}>
            <ReportTable
              label="Late renters" rows={report.late} rowKey={r => r.rental.id} empty="Nobody is late on rent."
              columns={[
                { label: "Renter", cell: r => r.driver ? <RenterName driverId={r.driver.id} name={r.driver.fullName} className="hover:underline" /> : <NotRecorded /> },
                { label: "Vehicle", cell: r => orNotRecorded([vehicleName(r.vehicle), plateOf(r.vehicle)].filter(Boolean).join(" · ")) },
                { label: "Amount", align: "right", cell: r => usdOrMissing(r.amount) },
                { label: "Days late", align: "right", cell: r => r.daysLate },
              ]}
            />
          </ReportSection>

          <ReportSection title={`5. Violations open or near deadline (${report.violations.count})`}>
            <h3 className="mb-1 font-medium">Needs action: not disputed yet, or deadline within {DUE_SOON_DAYS} days</h3>
            <ReportTable label="Violations that need action" rows={report.violations.action} rowKey={v => v.id} empty="None." columns={violationColumns} />
            <h3 className="mb-1 mt-5 font-medium">Disputed, waiting for a result</h3>
            <ReportTable
              label="Disputed violations by vehicle" rows={report.violations.waiting} rowKey={g => g.vehicleId || "none"} empty="None."
              columns={[
                { label: "Vehicle", cell: g => orNotRecorded([vehicleName(vehicleById(g.vehicleId)), plateOf(vehicleById(g.vehicleId))].filter(Boolean).join(" · ")) },
                { label: "Count", align: "right", cell: g => g.items.length },
                { label: "Total", align: "right", cell: g => usdOrMissing(g.total) },
                { label: "Oldest", cell: g => orNotRecorded(g.oldest && fmtDate(g.oldest)) },
                { label: "Next deadline", cell: g => orNotRecorded(g.nextDeadline && fmtDate(g.nextDeadline)) },
                { label: "Notices", screenOnly: true, cell: g => (
                  <Button size="sm" variant="outline" aria-expanded={openVehicle === g.vehicleId} onClick={() => setOpenVehicle(openVehicle === g.vehicleId ? null : g.vehicleId)}>
                    {openVehicle === g.vehicleId ? "Hide notices" : "Show notices"}
                  </Button>
                ) },
              ]}
            />
            {report.violations.waiting.filter(g => g.vehicleId === openVehicle).map(g => (
              <div key={g.vehicleId} className="no-print mt-4 rounded-md border border-border p-3">
                <h4 className="mb-1 font-medium">{plural(g.items.length, "notice")} for {plateOf(vehicleById(g.vehicleId)) ?? "vehicle not recorded"}</h4>
                <ReportTable label="Disputed notices" rows={g.items} rowKey={v => v.id} empty="None." columns={violationColumns} />
              </div>
            ))}
          </ReportSection>

          <ReportSection title={`6. Service and documents due in the next ${DUE_SOON_DAYS} days`} note="Overdue dates stay on the list. Services tracked by mileage are on the Maintenance page.">
            <ReportTable
              label="Service and documents due" rows={report.dates.rows} rowKey={r => r.key} empty="No recorded dates are due."
              columns={[
                { label: "Due", cell: r => <>{fmtDate(r.due)}{r.due < today && <strong> — overdue</strong>}</> },
                { label: "What", cell: r => r.what },
                { label: "Vehicle or renter", cell: r => r.who },
              ]}
            />
            {report.dates.missing.length > 0 && (
              <div className="mt-5">
                <h3 className="mb-1 font-medium">Not recorded, so not checked</h3>
                <dl className="space-y-1 text-sm">
                  {report.dates.missing.map(m => (
                    <div key={m.what} className="grid gap-x-3 sm:grid-cols-[11rem_minmax(0,1fr)]">
                      <dt className="font-medium">{m.what} ({m.who.length})</dt>
                      <dd className="text-muted-foreground">{m.who.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </ReportSection>

          <ReportSection
            title={`7. Open renter issues (${openIssues.length})`}
            action={<Button asChild size="sm" variant="outline"><Link to="/renter-issues">Open Renter Issues</Link></Button>}
          >
            <ReportTable
              label="Open renter issues" rows={openIssues} rowKey={i => i.id} empty="No open issues."
              columns={[
                { label: "Priority", cell: i => <><strong>{priorityLabel(i.priority)}</strong>{i.needs_owner && <strong className="block">Needs owner</strong>}</> },
                { label: "Renter", cell: i => orNotRecorded(i.driver_id ? driverById(i.driver_id)?.fullName : null) },
                { label: "Vehicle", cell: i => orNotRecorded(i.vehicle_id ? [vehicleName(vehicleById(i.vehicle_id)), plateOf(vehicleById(i.vehicle_id))].filter(Boolean).join(" · ") : null) },
                { label: "Issue", cell: i => <><strong>{issueTypeLabel(i.issue_type)}</strong>: {i.description}</> },
                { label: "Opened", cell: i => fmtDate(i.date_opened) },
                { label: "Next step", cell: i => orNotRecorded(i.next_step) },
                { label: "Due", cell: i => i.due_date ? <>{fmtDate(i.due_date)}{i.due_date < today && <strong> — overdue</strong>}</> : <NotRecorded /> },
                { label: "Status", cell: i => statusLabel(i.status) },
              ]}
            />
          </ReportSection>
        </>
      )}
      <RecordDatesDialog target={editing} onClose={() => setEditing(null)} />
    </div>
  );
}
