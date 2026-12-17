import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { PageHeader } from "@/components/app/PageHeader";
import { StatusBadge } from "@/components/app/StatusBadge";
import { RenterName } from "@/components/app/RenterProfileProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { vehicleById, rentals, maintenance, violations, inspections, payments, expenses, driverById, fmtDate, fmtMoney, type Expense } from "@/lib/mock/data";
import { carImage } from "@/lib/mock/carImages";
import { rentalCanonicalOwed, rentalNextDueDate, isVehicleBookable, uploadVehiclePhoto, updateVehicleImage, updateVehicle, completeRepair, deleteMaintenance, deleteWorkOrder, updateWorkOrder, deleteExpense, useStoreVersion } from "@/lib/mock/store";
import { NewReservationDialog } from "@/components/app/NewReservationDialog";
import { ShareRentalDialog } from "@/components/app/ShareRentalDialog";
import { EditVehicleDialog } from "@/components/app/EditVehicleDialog";
import { VehicleGallery } from "@/components/app/VehicleGallery";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { computeAverageMonthlyExpense } from "@/lib/vehicle-analytics";
import { ArrowLeft, Link2, Camera, Pencil, Send, FileText, ClipboardList, Trash2, ChevronDown, Download, CheckCircle2, DollarSign, Printer } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { listCompletedTasksForVehicle } from "@/lib/runner-tasks-admin.functions";
import { taskTypeLabel } from "@/lib/task-types";
import { AlertTriangle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Badge } from "@/components/ui/badge";
import { InspectionDetailDialog } from "@/components/app/InspectionDetailDialog";
import { ResolveMaintenanceDialog } from "@/components/app/ResolveMaintenanceDialog";
import { MaintenanceSettingsDialog } from "@/components/app/MaintenanceSettingsDialog";
import { ServiceHistoryReportDialog } from "@/components/app/ServiceHistoryReportDialog";
import { CreateWorkOrderDialog } from "@/components/app/CreateWorkOrderDialog";
import { WorkOrderDialog } from "@/components/app/WorkOrderDialog";
import { CompletedRepairDetailDialog } from "@/components/app/CompletedRepairDetailDialog";
import { EditMaintenanceDialog } from "@/components/app/EditMaintenanceDialog";
import { VehicleScheduledMaintenance } from "@/components/app/VehicleScheduledMaintenance";
import { VehicleMileageHistory } from "@/components/app/VehicleMileageHistory";
import { ExpenseDialog } from "@/components/app/ExpenseDialog";
import { BlockVehicleTab } from "@/components/app/BlockVehicleTab";
import { RmHistoryTab } from "@/components/app/RmHistoryTab";
import { VehicleChecklistTrackers } from "@/components/app/VehicleChecklistTrackers";
import { VehiclePaperworkCard } from "@/components/app/VehiclePaperworkCard";

import { LogPastRepairDialog } from "@/components/app/LogPastRepairDialog";
import { AddOtherIncomeDialog } from "@/components/app/AddOtherIncomeDialog";
import { useOtherIncomeVersion, listOtherIncome, deleteOtherIncome } from "@/lib/other-income";
import type { Maintenance, WorkOrder, Rental } from "@/lib/mock/data";
import { workOrders } from "@/lib/mock/data";
import { lastServiceFor, computeVehicleAlerts, repairDisplayTitle, repairReportedIssue, repairSplitLabel } from "@/lib/maintenance-utils";
import { repairCost as effectiveRepairCost } from "@/lib/money-rules";
import { isVehicleIncludedInPnl } from "@/lib/pnl-scope";
import { getVehicleFinancials } from "@/lib/vehicle-financials";
import { exportRentalReportPdf } from "@/lib/rental-report.functions";
import { generateAgreementPdf } from "@/lib/agreement-pdf.functions";
import { downloadCSV } from "@/lib/exports";
import { renderRepairHistoryPdf, type RepairHistoryRow } from "@/lib/repair-history-pdf";
import { toast } from "sonner";
import { openOnePageAgreement } from "@/lib/agreement-download";
import { GroupedExpenseTable } from "@/components/app/GroupedExpenseTable";
import { groupExpenseItems } from "@/lib/grouped-expenses";
import { VehicleSpareKey } from "@/components/app/VehicleSpareKey";
import { renderVehicleDetailAnalyticsPdf } from "@/lib/vehicle-detail-analytics-pdf";

export const Route = createFileRoute("/fleet/$vehicleId")({
  head: ({ params }) => ({ meta: [
    { title: `Vehicle ${params.vehicleId} — Camauto Rentals` },
    { name: "description", content: "Camauto vehicle details, spare key status, rental history, and maintenance." },
    { property: "og:title", content: `Vehicle ${params.vehicleId} — Camauto Rentals` },
    { property: "og:description", content: "Camauto vehicle details, spare key status, rental history, and maintenance." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: VehicleDetail,
  validateSearch: (
    search: Record<string, unknown>,
  ): { tab?: string; maint?: number } => ({
    tab: typeof search.tab === "string" ? search.tab : undefined,
    maint: search.maint === "1" || search.maint === 1 ? 1 : undefined,
  }),
});

function VehicleDetail() {
  useStoreVersion();
  useOtherIncomeVersion();
  const { vehicleId } = Route.useParams();
  const { tab, maint } = Route.useSearch();
  const v = vehicleById(vehicleId);
  const { role } = useAuth();
  const [reserveOpen, setReserveOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [createWoOpen, setCreateWoOpen] = useState(false);
  const [logRepairOpen, setLogRepairOpen] = useState(false);
  const [addIncomeOpen, setAddIncomeOpen] = useState(false);
  const [activeWo, setActiveWo] = useState<WorkOrder | null>(null);
  const [inspectionDetailId, setInspectionDetailId] = useState<string | null>(null);
  const [resolveRecord, setResolveRecord] = useState<Maintenance | null>(null);
  const [completedRepair, setCompletedRepair] = useState<Maintenance | null>(null);
  const [editRecord, setEditRecord] = useState<Maintenance | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [expenseOpen, setExpenseOpen] = useState(false);
  const [analyticsBusy, setAnalyticsBusy] = useState(false);
  const [expandedRenter, setExpandedRenter] = useState<string | null>(null);
  const exportPdf = useServerFn(exportRentalReportPdf);
  const genAgreementPdf = useServerFn(generateAgreementPdf);
  const [agreementLoadingId, setAgreementLoadingId] = useState<string | null>(null);
  const [editExpense, setEditExpense] = useState<Expense | null>(null);
  // Live last-inspection data (reflects approved runner inspections from the backend).
  const [liveInsp, setLiveInsp] = useState<{ at: string | null; mileage: number | null; status: string | null } | null>(null);
  useEffect(() => {
    let active = true;
    supabase
      .from("vehicles")
      .select("last_inspection_at, last_inspection_mileage, status")
      .eq("id", vehicleId)
      .maybeSingle()
      .then(({ data }) => {
        if (!active || !data) return;
        setLiveInsp({
          at: (data as any).last_inspection_at ?? null,
          mileage: (data as any).last_inspection_mileage ?? null,
          status: (data as any).status ?? null,
        });
      });
    return () => { active = false; };
  }, [vehicleId]);
  useEffect(() => {
    if (maint === 1) setSettingsOpen(true);
  }, [maint]);
  if (!v) return <div className="text-muted-foreground">Vehicle not found.</div>;

  const vRentals = rentals.filter(r => r.vehicleId === v.id);
  const vMx = maintenance.filter(m => m.vehicleId === v.id);
  const openIssues = vMx.filter(m => !m.dateCompleted);
  const lastSvc = lastServiceFor(maintenance, v.id);
  const SCHEDULED_KEYWORDS = ["oil", "battery", "alternator", "inspection"];
  const completedRepairs = vMx
    .filter(m => m.status === "complete")
    .filter(m => {
      const label = `${m.serviceType ?? ""} ${m.issueDescription ?? ""}`.toLowerCase();
      return !SCHEDULED_KEYWORDS.some(k => label.includes(k));
    })
    .sort((a, b) =>
      (b.completionDate ?? b.dateCompleted ?? "").localeCompare(a.completionDate ?? a.dateCompleted ?? ""),
    );
  const vViol = violations.filter(x => x.vehicleId === v.id);
  const vInsp = inspections.filter(i => i.vehicleId === v.id);
  const rentalIds = new Set(vRentals.map(r => r.id));
  const vPayments = payments.filter(p => rentalIds.has(p.rentalId));

  // UNIFIED FINANCIAL ENGINE — the only source of money figures on this page.
  // The Analytics summary cards, the Expenses tab total, the fleet card, and
  // the P&L report all read from getVehicleFinancials so they always agree.
  const fin = getVehicleFinancials(v.id);
  const incomeTotal = fin.totalIncome;
  const expenseTotal = fin.totalExpenses;
  const netTotal = fin.netPnl;
  const roiPct = fin.roi;
  const averageExpenses = computeAverageMonthlyExpense();
  const vehicleAverage = averageExpenses.rows.find(row => row.id === v.id);
  async function exportAnalytics(print: boolean) {
    if (!v || !isVehicleIncludedInPnl(v.id)) return;
    const printWindow = print ? window.open("", "_blank") : null;
    if (print && !printWindow) { toast.error("Allow pop-ups to print analytics."); return; }
    setAnalyticsBusy(true);
    try {
      const blob = await renderVehicleDetailAnalyticsPdf(v, fin, { mine: vehicleAverage, fleetAvgPerVehicle: averageExpenses.fleetAvgPerVehicle });
      const url = URL.createObjectURL(blob);
      if (printWindow) {
        printWindow.addEventListener("load", () => setTimeout(() => printWindow.print(), 400), { once: true });
        printWindow.location.href = url;
      } else {
        const link = document.createElement("a"); link.href = url;
        link.download = `Camauto-${v.plate}-Analytics.pdf`; link.click();
      }
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (error) {
      printWindow?.close();
      toast.error("Could not generate analytics report", { description: error instanceof Error ? error.message : "Try again" });
    } finally { setAnalyticsBusy(false); }
  }
  const totalSpentOnVehicle = fin.totalExpenses;
  // Expense line items (all sources) drive both the Analytics breakdown and the
  // Expenses tab list. Category roll-up for the pills.
  const expenseItems = fin.expenseLineItems;
  const completedRepairIds = new Set(completedRepairs.map(m => m.id));
  const otherExpenses = expenseItems.filter(e => !completedRepairIds.has(e.id));
  const vehExpenseByCat = expenseItems.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount; return acc;
  }, {});
  const activeRental = vRentals.find(r => !r.endDate && ((r.reservationStatus ?? "active") === "active" || r.reservationStatus === "pending")) ?? vRentals[0];
  const bookable = isVehicleBookable(v.id);
  const activeDriver = activeRental ? driverById(activeRental.driverId) : null;
  const isCurrentlyRented = v.status === "rented" && !!activeRental && !activeRental.endDate;
  const nextDue = activeRental ? (() => {
    const amount = Math.max(0, rentalCanonicalOwed(activeRental));
    return amount > 0 ? { amount, dueDate: rentalNextDueDate(activeRental) } : null;
  })() : null;
  const alerts = computeVehicleAlerts(v);
  // Single source of truth for maintenance history: the maintenance ledger.
  // Work orders are mirrored into maintenance rows (sourceWorkOrderId), so we
  // derive Open vs Completed from one list — no duplicate sections.
  const woById = (id?: string) => (id ? workOrders.find(w => w.id === id) : undefined);
  const openMaint = vMx
    .filter(m => m.status !== "complete" && !m.dateCompleted)
    .sort((a, b) => (a.nextServiceDue ?? "").localeCompare(b.nextServiceDue ?? ""));
  const completedMaint = vMx
    .filter(m => m.status === "complete" || !!m.dateCompleted)
    .sort((a, b) =>
      (b.completionDate ?? b.dateCompleted ?? "").localeCompare(a.completionDate ?? a.dateCompleted ?? ""),
    );
  const todayStr = new Date().toISOString().slice(0, 10);
  async function downloadReport(rentalId: string) {
    try {
      const res = await exportPdf({ data: { rentalId } });
      const bytes = Uint8Array.from(atob(res.base64), c => c.charCodeAt(0));
      const blob = new Blob([bytes], { type: res.mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("Report downloaded");
    } catch (e: any) {
      toast.error("Download failed", { description: e?.message ?? "Could not generate report" });
    }
  }
  async function downloadAgreement(rental: Rental) {
    if (rental.agreementPdfUrl) {
      try { await openOnePageAgreement(rental.agreementPdfUrl); }
      catch (error) { toast.error(error instanceof Error ? error.message : "Could not open agreement"); }
      return;
    }
    setAgreementLoadingId(rental.id);
    try {
      const res = await genAgreementPdf({ data: { rentalId: rental.id } });
      if (res?.url) {
        await openOnePageAgreement(res.url);
        toast.success("Agreement PDF generated");
      } else {
        toast.error("Could not generate agreement", { description: res?.error ?? "Unknown error" });
      }
    } catch (e: any) {
      toast.error("Could not generate agreement", { description: e?.message ?? "Unknown error" });
    } finally {
      setAgreementLoadingId(null);
    }
  }
  function openStatusLabel(m: Maintenance): string {
    const wo = woById(m.sourceWorkOrderId);
    const due = wo?.scheduledDate ?? m.nextServiceDue;
    if (due && due < todayStr) return "Overdue";
    if (wo?.status === "in_progress") return "In Progress";
    return "Pending";
  }
  function markComplete(m: Maintenance) {
    if (!window.confirm("Mark this work as completed? This logs it to history and creates an expense record.")) return;
    const wo = woById(m.sourceWorkOrderId);
    if (wo) {
      updateWorkOrder(wo.id, {
        status: "completed",
        completedDate: wo.completedDate ?? todayStr,
        actualCost: wo.actualCost ?? wo.estimatedCost ?? 0,
      });
    } else {
      completeRepair(m.id);
    }
    toast.success("Marked complete", { description: "Moved to Completed history." });
  }
  function removeMaint(m: Maintenance) {
    if (!window.confirm("Delete this maintenance record? This cannot be undone.")) return;
    const wo = woById(m.sourceWorkOrderId);
    if (wo) deleteWorkOrder(wo.id); else deleteMaintenance(m.id);
    toast.success("Deleted");
  }
  function editMaint(m: Maintenance) {
    const wo = woById(m.sourceWorkOrderId);
    if (wo) setActiveWo(wo); else setEditRecord(m);
  }

  const uniqueRenters = Array.from(new Map(vRentals.map(r => [r.driverId, driverById(r.driverId)])).entries())
    .map(([driverId, driver]) => {
      const rs = vRentals.filter(r => r.driverId === driverId);
      const totalPaid = vPayments.filter(p => p.driverId === driverId && p.status === "paid").reduce((s, p) => s + p.amount, 0);
      return { driverId, driver, count: rs.length, firstStart: rs.map(r => r.startDate).sort()[0], totalPaid };
    });

  const lastInsp = [...vInsp].sort((a, b) =>
    ((b.submittedAt ?? b.date ?? "") as string).localeCompare((a.submittedAt ?? a.date ?? "") as string),
  )[0];

  return (
    <div>
      <Button variant="outline" size="sm" asChild className="mb-3">
        <Link to="/fleet"><ArrowLeft className="mr-1 h-4 w-4" />Back to Fleet</Link>
      </Button>
      <div className="relative mb-4 overflow-hidden rounded-xl border border-border bg-muted">
        <img
          key={v.imageUrl ?? `default-${v.id}`}
          src={v.imageUrl ?? carImage(v.model)}
          alt={`${v.year} ${v.make} ${v.model}`}
          width={800}
          height={512}
          className="aspect-[21/9] w-full object-cover"
        />
        <div className="absolute right-2 top-2 flex gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploading(true);
              try {
                const url = await uploadVehiclePhoto(v.id, file);
                await updateVehicleImage(v.id, url);
                toast.success("Photo updated");
              } catch (err: any) {
                toast.error("Upload failed", { description: err?.message ?? "Try again" });
              } finally {
                setUploading(false);
                if (fileRef.current) fileRef.current.value = "";
              }
            }}
          />
          <Button size="sm" variant="secondary" onClick={() => fileRef.current?.click()} disabled={uploading}>
            <Camera className="mr-1 h-4 w-4" />{uploading ? "Uploading…" : v.imageUrl ? "Change photo" : "Add photo"}
          </Button>
          {v.imageUrl && (
            <Button
              size="sm"
              variant="ghost"
              disabled={uploading}
              onClick={async () => {
                try {
                  await updateVehicleImage(v.id, null);
                  toast.success("Photo removed");
                } catch (err: any) {
                  toast.error("Photo was not removed from cloud", { description: err?.message ?? "Try again" });
                }
              }}
            >
              Remove
            </Button>
          )}
        </div>
      </div>
      <PageHeader
        title={`${v.year} ${v.make} ${v.model}`}
        subtitle={`${v.id} · Plate ${v.plate} · VIN ${v.vin}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={v.status} />
            {v.hasOpenIssues && (
              <Badge variant="outline" className="border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                <AlertTriangle className="mr-1 h-3 w-3" /> Open issue
              </Badge>
            )}
            {bookable && (
              <Button size="sm" variant="outline" onClick={() => setShareOpen(true)}>
                Share rental link
              </Button>
            )}
            <Button size="sm" variant="outline" onClick={() => setEditOpen(true)}>
              <Pencil className="mr-1 h-4 w-4" />Edit
            </Button>
            <Button size="sm" variant="outline" onClick={() => setSettingsOpen(true)}>
              Maintenance settings
            </Button>
            <Button size="sm" variant="outline" onClick={() => setReportOpen(true)}>
              <FileText className="mr-1 h-4 w-4" />Generate Service History Report
            </Button>
            <Button size="sm" variant="outline" onClick={() => setCreateWoOpen(true)}>
              <ClipboardList className="mr-1 h-4 w-4" />Create Maintenance Schedule
            </Button>
            <Button
              size="sm"
              disabled={!bookable}
              onClick={() => setReserveOpen(true)}
            >
              Reserve
            </Button>
          </div>
        }
      />

      {(liveInsp?.at || lastInsp) && (
        <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-1 rounded-lg border border-border bg-muted/30 px-4 py-2 text-sm">
          <span className="flex items-center gap-1 text-muted-foreground">
            <ClipboardList className="h-4 w-4" /> Last inspection
          </span>
          <span><span className="text-muted-foreground">Date:</span> {fmtDate(liveInsp?.at ?? lastInsp?.date)}</span>
          <span><span className="text-muted-foreground">Mileage:</span> {(liveInsp?.mileage ?? lastInsp?.mileage ?? v.mileage)?.toLocaleString()} mi</span>
          <span className="flex items-center gap-1"><span className="text-muted-foreground">Status:</span> <StatusBadge status={liveInsp?.status ?? v.status} /></span>
        </div>
      )}

      {openIssues.length > 0 && (
        <Card className="mb-4 border-destructive/40 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              Open Issues ({openIssues.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {openIssues.map(m => (
              <div key={m.id} className="flex flex-wrap items-start justify-between gap-2 rounded-md border border-border bg-card px-3 py-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium">{repairDisplayTitle(m)}</span>
                    {repairSplitLabel(m) && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">🔗 {repairSplitLabel(m)}</span>
                    )}
                  </div>
                  {(m.diagnosisTitle ?? "").trim() && repairReportedIssue(m) && repairReportedIssue(m) !== repairDisplayTitle(m) && (
                    <div className="mt-0.5 text-xs text-muted-foreground">Reported: {repairReportedIssue(m)}</div>
                  )}
                  {m.notes && <div className="mt-0.5 whitespace-pre-line text-xs text-muted-foreground">{m.notes}</div>}
                  <div className="mt-0.5 text-xs text-muted-foreground">Opened {fmtDate(m.createdAt?.slice(0, 10))}</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {m.sourceInspectionId && (
                    <Button size="sm" variant="outline" onClick={() => setInspectionDetailId(m.sourceInspectionId!)}>
                      View inspection
                    </Button>
                  )}
                  <Button size="sm" onClick={() => setResolveRecord(m)}>
                    Mark Resolved
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {alerts.length > 0 && (
        <Card className="mb-4 border-destructive/40 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              Maintenance Alerts ({alerts.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5">
            {alerts.map(a => (
              <div key={a.key} className="flex items-center gap-2 text-sm">
                <span aria-hidden>🔴</span>
                <span className="font-medium">{a.label}:</span>
                <span className="text-muted-foreground">{a.detail}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {isCurrentlyRented && activeDriver && (
        <Card className="mb-4 border-primary/40 bg-primary/5">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Currently rented to</div>
              <div className="mt-1 text-lg font-semibold">
                <RenterName driverId={activeDriver.id} name={activeDriver.fullName} className="cursor-pointer text-left text-lg font-semibold text-foreground underline-offset-2 hover:underline" />
              </div>
              <div className="text-xs text-muted-foreground">
                Since {fmtDate(activeRental.startDate)} · {fmtMoney(activeRental.weeklyRate)}/wk · Deposit {fmtMoney(activeRental.depositPaid)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-wide text-muted-foreground">Next payment</div>
              {nextDue ? (
                <>
                  <div className="mt-1 font-semibold">{fmtMoney(nextDue.amount)}</div>
                  <div className="text-xs text-muted-foreground">due {fmtDate(nextDue.dueDate)}</div>
                </>
              ) : <div className="mt-1 text-sm text-muted-foreground">All paid</div>}
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue={tab ?? "overview"} className="mt-2">
        <TabsList className="flex h-auto flex-wrap">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="block">Block Vehicle</TabsTrigger>
          <TabsTrigger value="analytics">Analytics / P&amp;L</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="repairs">Repair History</TabsTrigger>
          <TabsTrigger value="rm">RM History</TabsTrigger>
          <TabsTrigger value="checklist">Checklist &amp; Trackers</TabsTrigger>
          <TabsTrigger value="renters">Renter History ({uniqueRenters.length})</TabsTrigger>
          <TabsTrigger value="other">Violations &amp; Inspections</TabsTrigger>
          <TabsTrigger value="tasks">Completed Tasks</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Vehicle description</CardTitle></CardHeader>
            <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
              <Field label="Make / Model" value={`${v.make} ${v.model}`} />
              <Field label="Year" value={String(v.year)} />
              <div className="sm:col-span-2"><Field label="VIN" value={v.vin} /></div>
              <Field label="Plate" value={v.plate} />
              <Field label="Mileage" value={`${v.mileage.toLocaleString()} mi`} />
              <Field label="Risk tier" value={v.riskTier} />
              <Field label="Daily rate" value={fmtMoney(v.dailyRate)} />
              <Field label="Weekly rate" value={fmtMoney(v.weeklyRate)} />
              <div className="sm:col-span-2"><VehicleSpareKey vehicle={v} /></div>
            </CardContent>
          </Card>
          <VehicleGallery vehicleId={v.id} coverUrl={v.imageUrl} />
          <VehicleMileageHistory vehicleId={v.id} />
        </TabsContent>

        <TabsContent value="block" className="mt-4">
          <BlockVehicleTab vehicle={v} />
        </TabsContent>

        <TabsContent value="analytics" className="mt-4 space-y-4">
          {!isVehicleIncludedInPnl(v.id) ? (
            <p className="text-sm text-muted-foreground">This vehicle is excluded from financial analytics and P&amp;L reports. Its rental, payment and repair records are retained.</p>
          ) : (<>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{v.make} {v.model} · {v.plate} Analytics</h2>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" disabled={analyticsBusy} onClick={() => void exportAnalytics(true)}><Printer className="mr-1 h-4 w-4" /> Print Analytics</Button>
              <Button size="sm" variant="outline" disabled={analyticsBusy} onClick={() => void exportAnalytics(false)}><Download className="mr-1 h-4 w-4" /> Download PDF</Button>
            </div>
          </div>
          {(() => { const a = averageExpenses; const mine = vehicleAverage; return (
            <Card><CardContent className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
              <div><div className="text-muted-foreground">Average expense per month</div>
                <div className="text-2xl font-semibold">{fmtMoney(mine?.avg ?? 0)}</div>
                <div className="text-xs text-muted-foreground">{mine ? `${fmtMoney(mine.total)} over ${mine.months.toFixed(1)} months` : "No expenses yet"}</div></div>
              <div className="text-right"><div className="text-muted-foreground">Fleet average</div>
                <div className="text-lg font-medium">{fmtMoney(a.fleetAvgPerVehicle)}</div></div>
            </CardContent></Card>); })()}
          <div className="grid gap-3 sm:grid-cols-4">
            <Stat label="Income (paid)" value={fmtMoney(incomeTotal)} />
            <Stat label="Expenses" value={fmtMoney(expenseTotal)} />
            <Stat label="Net P&L" value={fmtMoney(netTotal)} />
            <Stat label="ROI" value={roiPct == null ? "—" : `${roiPct.toFixed(0)}%`} />
          </div>
          <div className="flex justify-end">
            <Button size="sm" onClick={() => setAddIncomeOpen(true)}>
              <DollarSign className="mr-1 h-4 w-4" /> Add Income
            </Button>
          </div>
          <Section title="Income (payments collected)">
            {fin.incomeLineItems.length === 0 ? <Empty/> : fin.incomeLineItems.map(p => (
              <Row key={p.id}
                title={fmtMoney(p.amount)}
                sub={`${p.renterName} · ${fmtDate(p.date)}`}
                right={
                  p.id.startsWith("oi_") ? (
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                        {p.method ?? "Other"}
                      </span>
                      <button
                        className="text-xs text-muted-foreground hover:text-destructive"
                        onClick={() => {
                          if (confirm("Remove this income entry?")) deleteOtherIncome(p.id);
                        }}
                      >Delete</button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">{p.method ?? "paid"}</span>
                  )
                } />
            ))}
          </Section>
          <Section title={`Expense breakdown (${groupExpenseItems(expenseItems).length})`}>
            <GroupedExpenseTable items={expenseItems} />
          </Section>
          <Button variant="outline" asChild className="w-full sm:w-auto"><Link to="/pnl">Open full P&amp;L report →</Link></Button>
                  </>)}
        </TabsContent>

        <TabsContent value="maintenance" className="mt-4 space-y-4">
          <VehicleScheduledMaintenance vehicle={v} />
          <div className="grid gap-3 sm:grid-cols-2">
            <Stat label="Last service" value={lastSvc ? `${lastSvc.serviceType}` : "—"} />
            <Stat label="Next service due" value={lastSvc ? fmtDate(lastSvc.nextServiceDue) : "—"} />
          </div>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Maintenance History</CardTitle>
              <Button size="sm" variant="outline" onClick={() => setCreateWoOpen(true)}>
                <ClipboardList className="mr-1 h-4 w-4" />New work order
              </Button>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="open">
                <TabsList>
                  <TabsTrigger value="open">Open ({openMaint.length})</TabsTrigger>
                  <TabsTrigger value="completed">Completed ({completedMaint.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="open" className="mt-3">
                  {openMaint.length === 0 ? <Empty/> : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Service</TableHead>
                          <TableHead>Scheduled</TableHead>
                          <TableHead className="text-right">Est. Cost</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {openMaint.map(m => {
                          const wo = woById(m.sourceWorkOrderId);
                          const scheduled = wo?.scheduledDate ?? m.nextServiceDue;
                          const est = wo?.estimatedCost ?? m.cost ?? 0;
                          return (
                            <TableRow key={m.id}>
                              <TableCell className="font-medium">{repairDisplayTitle(m)}</TableCell>
                              <TableCell>{fmtDate(scheduled)}</TableCell>
                              <TableCell className="text-right">{fmtMoney(est)}</TableCell>
                              <TableCell><StatusBadge status={openStatusLabel(m)} /></TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end gap-1.5">
                                  <Button size="sm" onClick={() => markComplete(m)}>Mark Complete</Button>
                                  <Button size="sm" variant="outline" onClick={() => editMaint(m)}>Edit</Button>
                                  <Button size="sm" variant="ghost" onClick={() => removeMaint(m)}>Delete</Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="completed" className="mt-3">
                  {completedMaint.length === 0 ? <Empty/> : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Service</TableHead>
                          <TableHead>Completed</TableHead>
                          <TableHead className="text-right">Mileage</TableHead>
                          <TableHead className="text-right">Cost</TableHead>
                          <TableHead>Done By</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {completedMaint.map(m => (
                          <TableRow key={m.id}>
                            <TableCell className="font-medium">{repairDisplayTitle(m)}</TableCell>
                            <TableCell>{fmtDate(m.completionDate?.slice(0, 10) ?? m.dateCompleted)}</TableCell>
                            <TableCell className="text-right">{(m.mileageAtService ?? 0).toLocaleString()} mi</TableCell>
                            <TableCell className="text-right">{fmtMoney(effectiveRepairCost(m))}</TableCell>
                            <TableCell>{m.completedBy || m.vendor || "—"}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          <Button variant="outline" asChild className="w-full sm:w-auto"><Link to="/repairs">Open maintenance log →</Link></Button>
        </TabsContent>

        <TabsContent value="expenses" className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs text-muted-foreground">Total spent on this vehicle</div>
              <div className="text-2xl font-bold">{fmtMoney(totalSpentOnVehicle)}</div>
            </div>
             <Button size="sm" onClick={() => { setEditExpense(null); setExpenseOpen(true); }}>Add expense</Button>
          </div>
          {Object.keys(vehExpenseByCat).length > 0 && (
            <div className="flex flex-wrap gap-2">
              {Object.entries(vehExpenseByCat).sort((a, b) => b[1] - a[1]).map(([cat, amt]) => (
                <span key={cat} className="rounded-full bg-muted px-2.5 py-1 text-xs">
                  {cat}: <span className="font-semibold">{fmtMoney(amt)}</span>
                </span>
              ))}
            </div>
          )}
          <Section title={`Expenses (${groupExpenseItems(expenseItems).length})`}>
            <GroupedExpenseTable items={expenseItems} actions={(row) => {
              // Only single manually-added operational expenses are editable
              // here; repairs live in the Maintenance module.
              const only = row.items.length === 1 ? row.items[0] : undefined;
              const manual = only && only.source === "manual" ? expenses.find(e => e.id === only.id) : undefined;
              if (!manual) return <span className="text-[11px] text-muted-foreground capitalize">{row.source}</span>;
              return (
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8"
                    onClick={() => { setEditExpense(manual); setExpenseOpen(true); }} title="Edit expense">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"
                    onClick={() => { if (window.confirm("Delete this expense?")) deleteExpense(manual.id); }} title="Delete expense">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              );
            }} />
          </Section>
        </TabsContent>

        <TabsContent value="repairs" className="mt-4 space-y-4">
          <div className="flex flex-wrap justify-end gap-2">
            <Button size="sm" onClick={() => setLogRepairOpen(true)}>
              + Log past repair
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Rows come from fin.expenseLineItems — the same authoritative
                // list getVehicleFinancials used to produce the totals. Do NOT
                // re-derive from raw completedRepairs / otherExpenses here;
                // that path skips the auto-post dedupe and can outrun the total.
                // Intentionally raw/ungrouped (one line per Parts/Labor record)
                // for accounting; on-screen and PDF views use the grouped format.
                const rows = fin.expenseLineItems.map(item => {
                  const isRepair = item.source === "repair" || item.source === "maintenance";
                  return [
                    item.date,
                    isRepair ? "Repair" : "Expense",
                    item.category,
                    item.vendor ?? "",
                    item.description,
                    item.category === "Parts" ? item.amount : "",
                    item.category === "Labor" ? item.amount : "",
                    item.amount,
                  ];
                });
                downloadCSV(
                  `repair-history-${v.plate}-${new Date().toISOString().slice(0, 10)}.csv`,
                  ["Date", "Type", "Category", "Vendor/Mechanic", "Description", "Parts", "Labor", "Amount"],
                  rows,
                );
              }}
            >
              <Download className="mr-1 h-4 w-4" />Download CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={async () => {
                // Rows come from fin.expenseLineItems — the same authoritative
                // list getVehicleFinancials used to produce the totals shown in
                // the PDF header. Never re-derive from the raw maintenance /
                // expenses arrays here.
                // Grouped for display: one row per repair with Parts/Labor columns.
                // CSV stays raw/ungrouped for the accountant.
                const rows: RepairHistoryRow[] = groupExpenseItems(fin.expenseLineItems).map(g => ({
                  date: g.date,
                  kind: g.isRepair ? "Repair" : "Expense",
                  category: g.isRepair ? (g.source === "maintenance" ? "Maintenance" : "Repair") : g.category,
                  vendor: g.vendor ?? "",
                  description: g.name,
                  parts: g.parts,
                  labor: g.labor,
                  amount: g.total,
                }));
                try {
                  const blob = await renderRepairHistoryPdf(
                    { year: v.year, make: v.make, model: v.model, plate: v.plate, vin: v.vin },
                    rows,
                    { repairs: fin.repairs, expenses: fin.expenses, grand: fin.grand },
                  );
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `repair-history-${v.plate}-${new Date().toISOString().slice(0, 10)}.pdf`;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                } catch (e) {
                  console.error(e);
                  toast.error("Could not generate PDF");
                }
              }}
            >
              <Download className="mr-1 h-4 w-4" />Download PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const url = `${window.location.origin}/fleet/${v.id}?tab=repairs`;
                navigator.clipboard.writeText(url).then(
                  () => toast.success("Repair History link copied", { description: url }),
                  () => toast.error("Could not copy link"),
                );
              }}
            >
              <Link2 className="mr-1 h-4 w-4" />Copy deep link
            </Button>
          </div>
          <Section title={`Repair history (${completedRepairs.length})`}>
            {completedRepairs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No repair history.</p>
            ) : (
              <div className="space-y-1">
                {completedRepairs.map(m => {
                  const issue = repairDisplayTitle(m);
                  const mechanic = m.completedBy || m.vendor || "—";
                  const parts = m.partsCost ?? m.selectedSolution?.partsCost ?? 0;
                  const labor = m.laborCost ?? m.selectedSolution?.laborCost ?? 0;
                  const total = effectiveRepairCost(m);
                  return (
                    <div key={m.id} className="rounded-md border border-border bg-card px-3 py-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{issue}</div>
                          <div className="text-[11px] text-muted-foreground">
                            {fmtDate(m.completionDate ?? m.dateCompleted)} · {mechanic}
                            {repairSplitLabel(m) && (
                              <span className="ml-1 text-muted-foreground/80">🔗 {repairSplitLabel(m)}</span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="text-right leading-tight">
                            <span className="block text-sm font-medium">{fmtMoney(total)}</span>
                            {(parts > 0 || labor > 0) && (
                              <span className="text-[10px] text-muted-foreground">
                                {parts > 0 ? `P ${fmtMoney(parts)}` : ""}
                                {parts > 0 && labor > 0 ? " · " : ""}
                                {labor > 0 ? `L ${fmtMoney(labor)}` : ""}
                              </span>
                            )}
                          </div>
                          <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={() => setCompletedRepair(m)}>View</Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Section>
          <Section title={`Expenses (${otherExpenses.length})`}>
            {otherExpenses.length === 0 ? (
              <p className="text-sm text-muted-foreground">No other expenses recorded for this vehicle.</p>
            ) : (
              ([
                ["Parts", otherExpenses.filter(e => (e.category || "").toLowerCase() === "parts")],
                ["Labor", otherExpenses.filter(e => (e.category || "").toLowerCase() === "labor")],
                ["Other Expenses", otherExpenses.filter(e => !["parts", "labor"].includes((e.category || "").toLowerCase()))],
              ] as const).filter(([, list]) => list.length > 0).map(([label, list]) => (
                <div key={label} className="space-y-2">
                  <h4 className="pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label} ({list.length})</h4>
                  {list.map(e => (
                    <Row
                      key={`${e.source}-${e.id}`}
                      title={e.description || e.category}
                      sub={`${fmtDate(e.date)} · ${e.category}${e.vendor ? ` · ${e.vendor}` : ""}`}
                      right={
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{fmtMoney(e.amount)}</span>
                          <span className="text-[11px] text-muted-foreground capitalize">{e.source}</span>
                        </div>
                      }
                    />
                  ))}
                </div>
              ))
            )}
          </Section>
        </TabsContent>

        <TabsContent value="renters" className="mt-4 space-y-4">
          <Section title={`Renters of this vehicle (${uniqueRenters.length})`}>
            {uniqueRenters.length === 0 ? <Empty/> : uniqueRenters.map(u => {
              const isOpen = expandedRenter === u.driverId;
              const rs = vRentals.filter(r => r.driverId === u.driverId).sort((a, b) => b.startDate.localeCompare(a.startDate));
              return (
                <div key={u.driverId} className="rounded-md border border-border bg-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedRenter(isOpen ? null : u.driverId)}
                    className="flex w-full items-center justify-between px-3 py-2 text-left"
                  >
                    <div>
                    <div className="text-sm font-medium">
                      {u.driver ? (
                        <RenterName driverId={u.driver.id} name={u.driver.fullName} />
                      ) : (
                        u.driverId
                      )}
                    </div>
                      <div className="text-xs text-muted-foreground">{u.count} rental{u.count === 1 ? "" : "s"} · first started {fmtDate(u.firstStart)} · {fmtMoney(u.totalPaid)} paid</div>
                    </div>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border px-3 py-3">
                      {rs.length === 0 ? <Empty/> : (
                        <div className="space-y-2">
                          {rs.map(r => (
                            <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2">
                              <div className="min-w-0">
                                <div className="text-sm font-medium">{r.id}</div>
                                <div className="text-xs text-muted-foreground">{fmtDate(r.startDate)} → {r.endDate ? fmtDate(r.endDate) : "open"} · {fmtMoney(r.weeklyRate)}/wk</div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <StatusBadge status={r.paymentStatus} />
                                <Button variant="outline" size="sm" onClick={() => downloadAgreement(r)} disabled={agreementLoadingId === r.id}>
                                  <FileText className="mr-1 h-3.5 w-3.5" />{agreementLoadingId === r.id ? "…" : "Agreement"}
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => downloadReport(r.id)}>
                                  <Download className="mr-1 h-3.5 w-3.5" />Report
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </Section>
        </TabsContent>

        <TabsContent value="rm" className="mt-4">
          <RmHistoryTab vehicleId={v.id} />
        </TabsContent>

        <TabsContent value="checklist" className="mt-4">
          <div className="grid gap-4">
            <VehiclePaperworkCard vehicle={v} />
            <VehicleChecklistTrackers vehicleId={v.id} plate={v.plate} />
          </div>
        </TabsContent>

        <TabsContent value="other" className="mt-4 grid gap-4 lg:grid-cols-2">
          <Section title="Violations">
            {vViol.length === 0 ? <Empty/> : vViol.map(x => (
              <Row key={x.id} title={x.type.toUpperCase()} sub={fmtDate(x.dateIssued)} right={<><span className="mr-2 font-medium">{fmtMoney(x.amount)}</span><StatusBadge status={x.status} /></>} />
            ))}
          </Section>
          <Section title="Inspections">
            {vInsp.length === 0 ? <Empty/> : vInsp.map(i => (
              <Row key={i.id} title={i.type} sub={`${fmtDate(i.date)} · ${i.mileage.toLocaleString()} mi`} right={<StatusBadge status={i.damageNoted ? "missed" : "paid"} />} />
            ))}
          </Section>
        </TabsContent>
        <TabsContent value="notes" className="mt-4">
          <VehicleNotesTab vehicleId={v.id} notes={v.notes} />
        </TabsContent>

        <TabsContent value="tasks" className="mt-4">
          <CompletedTasksTab vehicleId={v.id} />
        </TabsContent>
      </Tabs>
      <NewReservationDialog
        open={reserveOpen}
        onOpenChange={setReserveOpen}
        initialVehicleId={v.id}
      />
      <ShareRentalDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        vehicle={v}
      />
      <EditVehicleDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        vehicle={v}
      />
      <InspectionDetailDialog
        inspectionId={inspectionDetailId}
        open={!!inspectionDetailId}
        onOpenChange={(o) => { if (!o) setInspectionDetailId(null); }}
      />
      <ResolveMaintenanceDialog
        open={!!resolveRecord}
        onOpenChange={(o) => { if (!o) setResolveRecord(null); }}
        record={resolveRecord}
      />
      <CompletedRepairDetailDialog
        open={!!completedRepair}
        onOpenChange={(o) => { if (!o) setCompletedRepair(null); }}
        record={completedRepair}
      />
      <EditMaintenanceDialog
        open={!!editRecord}
        onOpenChange={(o) => { if (!o) setEditRecord(null); }}
        record={editRecord}
      />
      <MaintenanceSettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        vehicle={v}
      />
      <ServiceHistoryReportDialog
        open={reportOpen}
        onOpenChange={setReportOpen}
        vehicle={v}
      />
      <ExpenseDialog
        open={expenseOpen}
        onOpenChange={(o) => { setExpenseOpen(o); if (!o) setEditExpense(null); }}
        expense={editExpense}
        defaultVehicleId={v.id}
      />
      <CreateWorkOrderDialog
        open={createWoOpen}
        onOpenChange={setCreateWoOpen}
        vehicle={v}
      />
      <LogPastRepairDialog
        open={logRepairOpen}
        onOpenChange={setLogRepairOpen}
        vehicleId={v.id}
      />
      <AddOtherIncomeDialog
        open={addIncomeOpen}
        onOpenChange={setAddIncomeOpen}
        vehicleId={v.id}
        vehicleLabel={`${v.year} ${v.make} ${v.model}`}
      />
      {activeWo && (
        <WorkOrderDialog
          open={!!activeWo}
          onOpenChange={(o) => { if (!o) setActiveWo(null); }}
          workOrder={activeWo}
          vehicle={v}
        />
      )}
      <div className="mt-6 flex justify-start">
        <Button variant="outline" asChild>
          <Link to="/fleet"><ArrowLeft className="mr-1 h-4 w-4" />Back to Fleet</Link>
        </Button>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between gap-3 border-b border-border/50 pb-1"><span className="text-muted-foreground shrink-0">{label}</span><span className="font-medium text-right break-all">{value}</span></div>;
}
function Stat({ label, value }: { label: string; value: string }) {
  return <Card><CardContent className="p-4"><div className="text-xs uppercase text-muted-foreground">{label}</div><div className="mt-1 text-xl font-bold">{value}</div></CardContent></Card>;
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card><CardHeader className="pb-2"><CardTitle className="text-sm">{title}</CardTitle></CardHeader><CardContent className="space-y-1">{children}</CardContent></Card>;
}

function CompletedTasksTab({ vehicleId }: { vehicleId: string }) {
  const fetchTasks = useServerFn(listCompletedTasksForVehicle);
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["vehicle-completed-tasks", vehicleId],
    queryFn: () => fetchTasks({ data: { vehicleId } }),
  });

  if (isLoading) {
    return <div className="py-12 text-center text-muted-foreground">Loading tasks…</div>;
  }
  if (tasks.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-12 text-center text-muted-foreground">
          <ClipboardList className="h-8 w-8" />
          <div>No completed tasks for this vehicle yet.</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Completed Tasks ({tasks.length})</CardTitle></CardHeader>
      <CardContent>
        <ol className="relative space-y-5 border-l border-border pl-6">
          {tasks.map((t) => {
            const when = t.completedAt ?? t.submittedAt;
            return (
              <li key={t.id} className="relative">
                <span className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{t.title}</span>
                  <Badge variant="outline">{taskTypeLabel(t.type)}</Badge>
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  {when ? new Date(when).toLocaleString("en-US") : "—"}
                  {t.runnerName ? ` · by ${t.runnerName}` : ""}
                  {t.location ? ` · ${t.location}` : ""}
                </div>
                {t.runnerNotes && (
                  <div className="mt-1 whitespace-pre-wrap text-sm">{t.runnerNotes}</div>
                )}
                {t.photoCount > 0 && (
                  <div className="mt-1 text-xs text-muted-foreground">{t.photoCount} photo{t.photoCount === 1 ? "" : "s"}</div>
                )}
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}

function VehicleNotesTab({ vehicleId, notes }: { vehicleId: string; notes?: string }) {
  const [value, setValue] = useState(notes ?? "");
  useEffect(() => { setValue(notes ?? ""); }, [vehicleId, notes]);
  const dirty = value !== (notes ?? "");
  function save() {
    updateVehicle(vehicleId, { notes: value.trim() || undefined })
      .then(() => toast.success("Notes saved"))
      .catch((e: any) => toast.error("Could not save notes", { description: e?.message }));
  }
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-base">Vehicle notes</CardTitle>
        <Button size="sm" disabled={!dirty} onClick={save}>Save</Button>
      </CardHeader>
      <CardContent>
        <Textarea
          className="min-h-[160px]"
          placeholder="Add notes about this vehicle (condition, quirks, history, reminders)…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </CardContent>
    </Card>
  );
}
function Row({ title, sub, note, right }: { title: string; sub: string; note?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-1.5">
      <div className="min-w-0">
        <div className="text-sm font-medium leading-tight">{title}</div>
        {note ? <div className="text-xs text-foreground/80 whitespace-pre-wrap break-words leading-tight">{note}</div> : null}
        <div className="text-[11px] text-muted-foreground leading-tight">{sub}</div>
      </div>
      <div className="flex items-center">{right}</div>
    </div>
  );
}
function Empty() { return <p className="text-sm text-muted-foreground">No records yet.</p>; }
