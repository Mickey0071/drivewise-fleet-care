import { createFileRoute, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { StatusBadge } from "@/components/app/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { vehicles, fmtMoney } from "@/lib/mock/data";
import { maintenance as maintenanceList } from "@/lib/mock/data";
import { fmtDate, rentals, driverById } from "@/lib/mock/data";
import { lastServiceFor } from "@/lib/maintenance-utils";
import { getVehicleFinancials } from "@/lib/vehicle-financials";
import { isVehicleIncludedInPnl } from "@/lib/pnl-scope";
import { computeVehicleAlerts, isScheduleConfigured } from "@/lib/maintenance-utils";
import { carImage } from "@/lib/mock/carImages";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addVehicle, isVehicleBookable, awaitingPostReturnInspection, updateVehicleImage, uploadVehiclePhoto, useStoreVersion, openRepairsForVehicle, activeVehicles, archivedVehicles, archiveVehicle, unarchiveVehicle } from "@/lib/mock/store";
import { toast } from "sonner";
import { NewReservationDialog } from "@/components/app/NewReservationDialog";
import { ExpenseDialog } from "@/components/app/ExpenseDialog";
import { SendRmTaskDialog } from "@/components/app/SendRmTaskDialog";
import { ShareRentalDialog } from "@/components/app/ShareRentalDialog";
import { EditVehicleDialog } from "@/components/app/EditVehicleDialog";
import { PaperworkStep } from "@/components/app/PaperworkStep";
import { EMPTY_PAPERWORK, validatePaperwork, saveOnboardingRecord, type PaperworkForm, type DraftPaperworkTask } from "@/lib/vehicle-paperwork";
import { VehiclePhotosDialog } from "@/components/app/VehiclePhotosDialog";
import { VehicleRepairPanelDialog } from "@/components/app/VehicleRepairPanelDialog";
import { SendVehicleToMechanicDialog } from "@/components/app/SendVehicleToMechanicDialog";
import { Share2, Camera, Pencil, Images, Plus, Wrench, Archive, RotateCcw, Search, ChartColumn } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";
import { VehicleSpareKey } from "@/components/app/VehicleSpareKey";

export const Route = createFileRoute("/fleet")({
  head: () => ({ meta: [
    { title: "Fleet — Camauto Rentals" },
    { name: "description", content: "Manage Camauto vehicles, spare keys, availability, and service history." },
    { property: "og:title", content: "Fleet — Camauto Rentals" },
    { property: "og:description", content: "Manage Camauto vehicles, spare keys, availability, and service history." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  validateSearch: (
    search: Record<string, unknown>,
  ): {
    status?: "available" | "rented" | "inspection" | "maintenance" | "impound";
    view?: "archived";
  } => ({
    status: (search.status as "available" | "rented" | "inspection" | "maintenance" | "impound" | undefined) ?? undefined,
    view: (search.view as "archived" | undefined) ?? undefined,
  }),
  component: FleetPage,
});

function FleetPage() {
  useStoreVersion();
  const [open, setOpen] = useState(false);
  const [reserveVehicleId, setReserveVehicleId] = useState<string | null>(null);
  const [shareVehicleId, setShareVehicleId] = useState<string | null>(null);
  const [editVehicleId, setEditVehicleId] = useState<string | null>(null);
  const [photosVehicleId, setPhotosVehicleId] = useState<string | null>(null);
  const [expenseVehicleId, setExpenseVehicleId] = useState<string | null>(null);
  const [rmVehicleId, setRmVehicleId] = useState<string | null>(null);
  const [archiveVehicleId, setArchiveVehicleId] = useState<string | null>(null);
  const [repairPanelVehicleId, setRepairPanelVehicleId] = useState<string | null>(null);
  const [mechanicVehicleId, setMechanicVehicleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { status, view } = Route.useSearch();
  const navigate = Route.useNavigate();
  const goto = useNavigate();

  if (pathname !== "/fleet") return <Outlet />;

  const showArchived = view === "archived";
  const activeFleet = activeVehicles();
  const archived = archivedVehicles();
  const statusFiltered = showArchived
    ? archived
    : status === "available"
      ? activeFleet.filter(v => isVehicleBookable(v.id))
      : status
        ? activeFleet.filter(v => v.status === status)
        : activeFleet;
  const q = searchQuery.trim().toLowerCase();
  const filtered = q
    ? statusFiltered.filter(v =>
        `${v.id} ${v.make} ${v.model} ${v.plate} ${v.year} ${v.vin} ${v.notes ?? ""}`.toLowerCase().includes(q)
      )
    : statusFiltered;
  return (
    <div>
      <PageHeader
        title="Fleet Manager"
        subtitle={showArchived ? `${archived.length} sold / archived vehicle${archived.length === 1 ? "" : "s"}` : status ? `${filtered.length} ${status} vehicle${filtered.length === 1 ? "" : "s"}` : `${activeFleet.length} vehicles in service`}
        action={<Button onClick={() => setOpen(true)}>+ Add Vehicle</Button>}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <Button size="sm" variant={showArchived ? "outline" : "default"} onClick={() => navigate({ search: {} })}>
          Active fleet
        </Button>
        <Button size="sm" variant={showArchived ? "default" : "outline"} onClick={() => navigate({ search: { view: "archived" } })}>
          <Archive className="mr-1 h-4 w-4" /> Sold / Archived ({archived.length})
        </Button>
      </div>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search cars by name, plate, VIN, or ID…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>
      {status && (
        <div className="mb-4 flex items-center justify-between rounded-md border border-border bg-muted/40 px-3 py-2 text-sm">
          <span>Filtered by status: <span className="font-medium capitalize">{status}</span></span>
          <Button size="sm" variant="ghost" onClick={() => navigate({ search: { status: undefined } })}>Clear</Button>
        </div>
      )}
      {showArchived ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.length === 0 && (
            <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
              {q ? "No archived vehicles match your search." : "No sold or archived vehicles yet."}
            </p>
          )}
          {filtered.map(v => (
            <ArchivedVehicleCard
              key={v.id}
              vehicleId={v.id}
              onOpen={() => goto({ to: "/fleet/$vehicleId", params: { vehicleId: v.id } })}
            />
          ))}
        </div>
      ) : (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted-foreground">
            {q ? "No vehicles match your search." : "No vehicles in this view."}
          </p>
        )}
        {filtered.map(v => {
          const openIssueCount = maintenanceList.filter(m => m.vehicleId === v.id && !m.dateCompleted).length;
          const openRepairs = openRepairsForVehicle(v.id);
          const blockingRepairs = openRepairs.filter(r => r.isRentalBlocking);
          const nonBlockingRepairs = openRepairs.filter(r => !r.isRentalBlocking);
          // Proactive notes: notes logged on repairs that were NOT taken off rental —
          // "keep an eye on this before it fails" reminders.
          const proactiveNotes = nonBlockingRepairs
            .filter(r => !!r.notes?.trim())
            .map(r => ({
              id: r.id,
              title: r.issueDescription || r.serviceType || "Note",
              note: (r.notes ?? "").trim().split("\n").filter(Boolean).pop() ?? "",
            }));
          const lastSvc = lastServiceFor(maintenanceList, v.id);
          const alerts = computeVehicleAlerts(v);
          const scheduleConfigured = isScheduleConfigured(v);
          const onRent = rentals.find(
            r => r.vehicleId === v.id && (r.reservationStatus ?? "active") === "active" && !r.returnedAt,
          );
          const openEnded = !!onRent && !onRent.endDate;
          // Unified financial engine — identical numbers on every screen.
          const fin = getVehicleFinancials(v.id);
          const revenue = fin.totalIncome;
          const expenseTotal = fin.totalExpenses;
          const byCat = fin.expenseBySource;
          const netProfit = fin.netPnl;
          const roiPct = fin.roi;
          return (
          <Card
            key={v.id}
            role="button"
            tabIndex={0}
            onClick={() => goto({ to: "/fleet/$vehicleId", params: { vehicleId: v.id } })}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                goto({ to: "/fleet/$vehicleId", params: { vehicleId: v.id } });
              }
            }}
            className="cursor-pointer overflow-hidden transition-all hover:border-primary hover:shadow-md"
          >
            <div className="block">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl bg-muted">
                <img
                  key={v.imageUrl ?? `default-${v.id}`}
                  src={v.imageUrl ?? carImage(v.model)}
                  alt={`${v.year} ${v.make} ${v.model}`}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="h-full w-full object-cover"
                />
                <div className="absolute right-2 top-2">
                  <StatusBadge status={v.status} />
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">{v.id} · Tag #{v.plate}</div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 font-semibold">
                      <span>{v.year} {v.make} {v.model}</span>
                      {awaitingPostReturnInspection(v.id) && (
                        <Badge variant="outline" className="border-destructive/60 bg-destructive/10 text-destructive">
                          <AlertTriangle className="mr-1 h-3 w-3" /> Needs inspection
                        </Badge>
                      )}
                      {blockingRepairs.length > 0 && (
                        <Badge variant="destructive">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          🔴 In Repair: {blockingRepairs[0].issueDescription || blockingRepairs[0].serviceType}
                          {blockingRepairs.length > 1 ? ` (+${blockingRepairs.length - 1})` : ""}
                        </Badge>
                      )}
                      {nonBlockingRepairs.length > 0 && (
                        <Badge variant="outline" className="border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          ⚠️ Open repair: {nonBlockingRepairs[0].issueDescription || nonBlockingRepairs[0].serviceType}
                          {nonBlockingRepairs.length > 1 ? ` (+${nonBlockingRepairs.length - 1})` : ""}
                        </Badge>
                      )}
                      {v.hasOpenIssues && blockingRepairs.length === 0 && (
                        <Badge variant="destructive">
                          <AlertTriangle className="mr-1 h-3 w-3" />
                          Unavailable · Open maintenance issue
                        </Badge>
                      )}
                      {onRent && (
                        openEnded ? (
                          <Badge variant="destructive">
                            <AlertTriangle className="mr-1 h-3 w-3" />
                            On rent · No return date set
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                            On rent · until {fmtDate(onRent.endDate)}
                          </Badge>
                        )
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{v.mileage.toLocaleString()} mi</span>
                  <span className="font-medium">{fmtMoney(v.weeklyRate)}/wk</span>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">Risk tier {v.riskTier}</div>
                <div className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
                  {lastSvc ? (
                    <>
                      <div>Last service: {lastSvc.serviceType} · {lastSvc.vendor || "—"} · {fmtDate(lastSvc.dateCompleted)} · {fmtMoney(lastSvc.cost)} · {lastSvc.dateCompleted ? "Completed" : "Open"}</div>
                      <div>Next due: {fmtDate(lastSvc.nextServiceDue)}</div>
                    </>
                  ) : (
                    <div>No service logged yet</div>
                  )}
                </div>
                {alerts.length > 0 && (
                  <div className="mt-2 space-y-1 border-t border-destructive/30 pt-2">
                    {alerts.map(a => (
                      <div key={a.key} className="text-xs font-medium text-destructive">
                        🔴 {a.label}: <span className="font-normal">{a.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
                {proactiveNotes.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setRepairPanelVehicleId(v.id);
                    }}
                    className="mt-2 block w-full space-y-1 rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1.5 text-left hover:bg-amber-500/20"
                  >
                    {proactiveNotes.map(n => (
                      <div key={n.id} className="text-xs font-medium text-amber-700 dark:text-amber-300">
                        📝 Watch — {n.title}: <span className="font-normal">{n.note}</span>
                      </div>
                    ))}
                  </button>
                )}
                {!scheduleConfigured && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goto({ to: "/fleet/$vehicleId", params: { vehicleId: v.id }, search: { maint: 1 } });
                    }}
                    className="mt-2 block w-full rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1.5 text-left text-xs font-medium text-amber-700 hover:bg-amber-500/20 dark:text-amber-300"
                  >
                    🟡 Scheduled maintenance not fully configured — click to set up
                  </button>
                )}
                {isVehicleIncludedInPnl(v.id) ? (<>
                <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-2 text-xs">
                  <div><div className="text-muted-foreground">Revenue</div><div className="font-semibold">{fmtMoney(revenue)}</div></div>
                  <div><div className="text-muted-foreground">Expenses</div><div className="font-semibold">{fmtMoney(expenseTotal)}</div></div>
                  <div><div className="text-muted-foreground">Net Profit</div><div className={`font-semibold ${netProfit < 0 ? "text-destructive" : ""}`}>{fmtMoney(netProfit)}</div></div>
                  <div><div className="text-muted-foreground">ROI</div><div className="font-semibold">{roiPct == null ? "—" : `${roiPct.toFixed(0)}%`}</div></div>
                </div>
                {expenseTotal > 0 && (
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    Repairs {fmtMoney(byCat.repair + byCat.maintenance)} · Other {fmtMoney(byCat.manual)}
                  </div>
                )}
                </>) : <p className="mt-2 text-xs text-muted-foreground">Excluded from financial analytics / P&amp;L</p>}
                <div className="mt-3"><VehicleSpareKey vehicle={v} /></div>
              </CardContent>
            </div>
            <div className="flex flex-wrap gap-2 border-t border-border bg-muted/30 p-2" onClick={(e) => e.stopPropagation()}>
              <VehiclePhotoButton vehicleId={v.id} hasPhoto={!!v.imageUrl} />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setExpenseVehicleId(v.id)}
                title="Add an expense for this vehicle"
              >
                <Plus className="mr-1 h-4 w-4" /> Add Expense
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRmVehicleId(v.id)}
                title="Send routine maintenance list to a runner"
              >
                <Wrench className="mr-1 h-4 w-4" /> Send RM
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPhotosVehicleId(v.id)}
                title="Manage & share photos"
              >
                <Images className="mr-1 h-4 w-4" /> Share photos
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => goto({ to: "/fleet/$vehicleId", params: { vehicleId: v.id }, search: { tab: "repairs" } })}
              >
                Profile
              </Button>
              <Button size="sm" variant="outline" className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/20"
                onClick={() => goto({ to: "/fleet/$vehicleId", params: { vehicleId: v.id }, search: { tab: "analytics" } })}>
                <ChartColumn className="mr-1 h-4 w-4" /> Analytics
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => { e.stopPropagation(); setRepairPanelVehicleId(v.id); }}
                title="View & manage repairs"
              >
                <Wrench className="mr-1 h-4 w-4" /> Repairs{openRepairs.length > 0 ? ` (${openRepairs.length})` : ""}
              </Button>
              {(v.status === "available" || v.status === "inspection") && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => { e.stopPropagation(); setMechanicVehicleId(v.id); }}
                  title="Send this vehicle for a Basic Mechanic Inspection"
                >
                  <Wrench className="mr-1 h-4 w-4" /> Send to Mechanic
                </Button>
              )}
              {isVehicleBookable(v.id) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShareVehicleId(v.id)}
                  title="Share rental link"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditVehicleId(v.id)}
                title="Edit vehicle"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setArchiveVehicleId(v.id)}
                title="Mark as sold / archive"
              >
                <Archive className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                className="flex-1"
                disabled={!isVehicleBookable(v.id)}
                onClick={() => setReserveVehicleId(v.id)}
              >
                Reserve
              </Button>
            </div>
          </Card>
          );
        })}
      </div>
      )}
      <AddVehicleDialog open={open} onClose={() => setOpen(false)} />
      <NewReservationDialog
        open={!!reserveVehicleId}
        onOpenChange={(o) => { if (!o) setReserveVehicleId(null); }}
        initialVehicleId={reserveVehicleId ?? undefined}
      />
      <ShareRentalDialog
        open={!!shareVehicleId}
        onOpenChange={(o) => { if (!o) setShareVehicleId(null); }}
        vehicle={shareVehicleId ? vehicles.find(v => v.id === shareVehicleId) ?? null : null}
      />
      <VehicleRepairPanelDialog
        vehicleId={repairPanelVehicleId}
        open={!!repairPanelVehicleId}
        onOpenChange={(o) => { if (!o) setRepairPanelVehicleId(null); }}
      />
      <EditVehicleDialog
        open={!!editVehicleId}
        onOpenChange={(o) => { if (!o) setEditVehicleId(null); }}
        vehicle={editVehicleId ? vehicles.find(v => v.id === editVehicleId) ?? null : null}
        onDeleted={() => setEditVehicleId(null)}
      />
      <VehiclePhotosDialog
        open={!!photosVehicleId}
        onOpenChange={(o) => { if (!o) setPhotosVehicleId(null); }}
        vehicle={photosVehicleId ? vehicles.find(v => v.id === photosVehicleId) ?? null : null}
      />
      <ExpenseDialog
        open={!!expenseVehicleId}
        onOpenChange={(o) => { if (!o) setExpenseVehicleId(null); }}
        defaultVehicleId={expenseVehicleId ?? undefined}
      />
      <SendRmTaskDialog
        open={!!rmVehicleId}
        onOpenChange={(o) => { if (!o) setRmVehicleId(null); }}
        vehicle={rmVehicleId ? vehicles.find(v => v.id === rmVehicleId) ?? null : null}
      />
      <ArchiveVehicleDialog
        vehicleId={archiveVehicleId}
        onClose={() => setArchiveVehicleId(null)}
      />
      {mechanicVehicleId && (() => {
        const v = vehicles.find(x => x.id === mechanicVehicleId);
        if (!v) return null;
        return (
          <SendVehicleToMechanicDialog
            open
            onOpenChange={(o) => { if (!o) setMechanicVehicleId(null); }}
            vehicleId={v.id}
            vehicleLabel={`${v.year} ${v.make} ${v.model}`}
            plate={v.plate}
            mileage={v.mileage}
            contextLabel={`Fleet · ${v.status}`}
          />
        );
      })()}
    </div>
  );
}

function VehiclePhotoButton({ vehicleId, hasPhoto }: { vehicleId: string; hasPhoto: boolean }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  return (
    <>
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
            const url = await uploadVehiclePhoto(vehicleId, file);
            await updateVehicleImage(vehicleId, url);
            toast.success("Photo updated");
          } catch (err: any) {
            toast.error("Upload failed", { description: err?.message ?? "Try again" });
          } finally {
            setUploading(false);
            if (fileRef.current) fileRef.current.value = "";
          }
        }}
      />
      <Button
        variant="outline"
        size="sm"
        disabled={uploading}
        onClick={() => fileRef.current?.click()}
        title={hasPhoto ? "Change photo" : "Add photo"}
      >
        <Camera className="mr-1 h-4 w-4" />
        {uploading ? "Uploading…" : hasPhoto ? "Change photo" : "Add photo"}
      </Button>
    </>
  );
}

function AddVehicleDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [vin, setVin] = useState("");
  const [plate, setPlate] = useState("");
  const [mileage, setMileage] = useState<string>("");
  const [dailyRate, setDailyRate] = useState<string>("");
  const [weeklyRate, setWeeklyRate] = useState<string>("");
  const [riskTier, setRiskTier] = useState<"A" | "B" | "C">("A");
  const [color, setColor] = useState("");
  const [transmission, setTransmission] = useState<"Automatic" | "Manual" | "CVT" | "Other">("Automatic");
  const [fuelType, setFuelType] = useState<"Gas" | "Hybrid" | "Diesel" | "Electric">("Gas");
  const [seats, setSeats] = useState<string>("5");
  const [fuelLevelPickup, setFuelLevelPickup] = useState<"Full" | "3/4" | "1/2" | "1/4" | "Empty">("Full");
  const [ezPassTag, setEzPassTag] = useState("");
  const [registrationExpiry, setRegistrationExpiry] = useState("");
  const [insuranceExpiry, setInsuranceExpiry] = useState("");
  const [notes, setNotes] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [paperwork, setPaperwork] = useState<PaperworkForm>({ ...EMPTY_PAPERWORK });
  const [paperTasks, setPaperTasks] = useState<DraftPaperworkTask[]>([]);

  function nextStep() {
    const err = validatePaperwork(paperwork);
    if (err) { toast.error(err); return; }
    if (paperwork.tagsOnVehicle && paperwork.plate) setPlate(paperwork.plate);
    if (paperwork.registrationOnFile) setRegistrationExpiry(paperwork.registrationExpiry);
    setStep(2);
  }

  function reset() {
    setStep(1); setPaperwork({ ...EMPTY_PAPERWORK }); setPaperTasks([]);
    setMake(""); setModel(""); setYear(new Date().getFullYear()); setVin(""); setPlate("");
    setMileage(""); setDailyRate(""); setWeeklyRate(""); setRiskTier("A");
    setColor(""); setTransmission("Automatic"); setFuelType("Gas"); setSeats("5");
    setFuelLevelPickup("Full"); setEzPassTag(""); setRegistrationExpiry(""); setInsuranceExpiry("");
    setNotes("");
    setPhotoFile(null);
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(null);
    setSaving(false);
  }
  function pickPhoto(file: File | null) {
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    if (!file) { setPhotoFile(null); setPhotoPreview(null); return; }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  }
  async function save() {
    if (!make || !model || !plate) { toast.error("Make, model, and plate are required"); return; }
    const perr = validatePaperwork(paperwork);
    if (perr) { toast.error(perr); setStep(1); return; }
    setSaving(true);
    const registrationMissing = paperwork.registrationOnFile === false;
    const tagsMissing = paperwork.tagsOnVehicle === false;
    const v = addVehicle({
      status: registrationMissing || tagsMissing ? "inspection" : "available",
      titleMissing: paperwork.titled === false,
      registrationMissing,
      tagsMissing,
      tagState: paperwork.tagsOnVehicle ? paperwork.tagState : undefined,
      tagExpiry: paperwork.tagsOnVehicle ? paperwork.tagExpiry || undefined : undefined,
      make, model, year, vin, plate,
      mileage: Number(mileage) || 0,
      dailyRate: Number(dailyRate) || 0,
      weeklyRate: Number(weeklyRate) || 0,
      riskTier,
      color: color || undefined,
      transmission,
      fuelType,
      seats: Number(seats) || undefined,
      fuelLevelPickup,
      ezPassTag: ezPassTag || undefined,
      registrationExpiry: registrationExpiry || undefined,
      insuranceExpiry: insuranceExpiry || undefined,
      notes: notes || undefined,
    });
    try {
      await (v as { cloudReady?: Promise<unknown> }).cloudReady;
      try {
        await saveOnboardingRecord(v.id, paperwork, paperTasks);
      } catch (e: any) {
        toast.error("Title & Registration record was not saved", { description: e?.message });
      }
      if (photoFile) {
        const url = await uploadVehiclePhoto(v.id, photoFile);
        await updateVehicleImage(v.id, url);
      }
      toast.success("Vehicle added", { description: `${v.year} ${v.make} ${v.model} (${v.id})` });
      reset(); onClose();
    } catch (e: any) {
      toast.error("Vehicle was not saved to cloud", { description: e?.message ?? "Try again" });
    } finally {
      setSaving(false);
    }
  }
  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) { reset(); onClose(); } }}>
      <DialogContent className="!bottom-2 !top-2 flex h-auto max-h-none max-w-xl !translate-y-0 flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="shrink-0 border-b px-3 py-1.5">
          <DialogTitle className="text-sm">Add vehicle · Step {step} of 2 — {step === 1 ? "Title & Registration" : "Vehicle details & overall inspection"}</DialogTitle>
        </DialogHeader>
        {step === 1 ? (
          <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
            <PaperworkStep form={paperwork} setForm={setPaperwork} tasks={paperTasks} setTasks={setPaperTasks} />
          </div>
        ) : (
        <div className="grid min-h-0 flex-1 gap-1.5 overflow-y-auto px-3 py-2 text-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label>Profile photo</Label>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-10 w-16 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">No photo</div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Input type="file" accept="image/*" onChange={(e) => pickPhoto(e.target.files?.[0] ?? null)} />
                {photoFile && (
                  <Button type="button" size="sm" variant="ghost" className="mt-1 h-7" onClick={() => pickPhoto(null)}>Remove</Button>
                )}
              </div>
            </div>
          </div>
          <div><Label>Make *</Label><Input value={make} onChange={e => setMake(e.target.value)} placeholder="Toyota" /></div>
          <div><Label>Model *</Label><Input value={model} onChange={e => setModel(e.target.value)} placeholder="Camry" /></div>
          <div><Label>Year</Label><Input type="number" value={year} onChange={e => setYear(Number(e.target.value))} /></div>
          <div><Label>Color</Label><Input value={color} onChange={e => setColor(e.target.value)} placeholder="Silver" /></div>
          <div><Label>Plate *</Label><Input value={plate} onChange={e => setPlate(e.target.value)} /></div>
          <div className="sm:col-span-2"><Label>VIN</Label><Input value={vin} onChange={e => setVin(e.target.value)} /></div>
          <div><Label>Mileage</Label><Input type="number" inputMode="numeric" value={mileage} onChange={e => setMileage(e.target.value)} /></div>
          <div><Label>Seats</Label><Input type="number" inputMode="numeric" value={seats} onChange={e => setSeats(e.target.value)} /></div>
          <div>
            <Label>Transmission</Label>
            <Select value={transmission} onValueChange={(v) => setTransmission(v as typeof transmission)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Automatic">Automatic</SelectItem>
                <SelectItem value="Manual">Manual</SelectItem>
                <SelectItem value="CVT">CVT</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Fuel type</Label>
            <Select value={fuelType} onValueChange={(v) => setFuelType(v as typeof fuelType)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Gas">Gas</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
                <SelectItem value="Diesel">Diesel</SelectItem>
                <SelectItem value="Electric">Electric</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Fuel level at pickup</Label>
            <Select value={fuelLevelPickup} onValueChange={(v) => setFuelLevelPickup(v as typeof fuelLevelPickup)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Full">Full</SelectItem>
                <SelectItem value="3/4">3/4</SelectItem>
                <SelectItem value="1/2">1/2</SelectItem>
                <SelectItem value="1/4">1/4</SelectItem>
                <SelectItem value="Empty">Empty</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div><Label>EZ-Pass tag #</Label><Input value={ezPassTag} onChange={e => setEzPassTag(e.target.value)} /></div>
          <div><Label>Registration expiry</Label><Input type="date" value={registrationExpiry} onChange={e => setRegistrationExpiry(e.target.value)} /></div>
          <div><Label>Insurance expiry</Label><Input type="date" value={insuranceExpiry} onChange={e => setInsuranceExpiry(e.target.value)} /></div>
          <div>
            <Label>Risk tier</Label>
            <Select value={riskTier} onValueChange={(v) => setRiskTier(v as "A" | "B" | "C")}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="A">A</SelectItem>
                <SelectItem value="B">B</SelectItem>
                <SelectItem value="C">C</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div><Label>Daily rate ($)</Label><Input type="number" inputMode="decimal" value={dailyRate} onChange={e => setDailyRate(e.target.value)} /></div>
          <div><Label>Weekly rate ($)</Label><Input type="number" inputMode="decimal" value={weeklyRate} onChange={e => setWeeklyRate(e.target.value)} /></div>
          <div className="sm:col-span-2">
            <Label>Notes / known issues</Label>
            <Input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional" />
          </div>
        </div>
        )}
        <DialogFooter className="shrink-0 flex-col-reverse gap-2 border-t bg-background px-3 py-2 sm:flex-row">
          <Button variant="outline" onClick={() => { reset(); onClose(); }}>Cancel</Button>
          {step === 2 && <Button variant="outline" onClick={() => setStep(1)}>Back</Button>}
          {step === 1
            ? <Button onClick={nextStep}>Next</Button>
            : <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Add vehicle"}</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Compact card for a sold / archived vehicle: preserved lifetime stats + restore. */
function ArchivedVehicleCard({ vehicleId, onOpen }: { vehicleId: string; onOpen: () => void }) {
  const v = vehicles.find(x => x.id === vehicleId);
  if (!v) return null;
  const fin = getVehicleFinancials(v.id);
  const vehicleRentals = rentals.filter(r => r.vehicleId === v.id);
  const driverNames = Array.from(
    new Set(
      vehicleRentals
        .map(r => driverById(r.driverId)?.fullName)
        .filter((n): n is string => !!n),
    ),
  );
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl bg-muted">
        <img
          src={v.imageUrl ?? carImage(v.model)}
          alt={`${v.year} ${v.make} ${v.model}`}
          loading="lazy"
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute right-2 top-2">
          <Badge variant="secondary"><Archive className="mr-1 h-3 w-3" /> Sold / archived</Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground">{v.id} · Tag #{v.plate}</div>
        <div className="mt-0.5 font-semibold">{v.year} {v.make} {v.model}</div>
        <div className="mt-1 text-xs text-muted-foreground">
          {v.soldDate ? `Sold ${fmtDate(v.soldDate)}` : "Archived"}
          {v.salePrice != null ? ` · ${fmtMoney(v.salePrice)}` : ""}
        </div>
        {v.archiveNotes && (
          <div className="mt-1 text-xs text-muted-foreground">{v.archiveNotes}</div>
        )}
        {isVehicleIncludedInPnl(v.id) ? <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-2 text-xs">
          <div><div className="text-muted-foreground">Lifetime income</div><div className="font-semibold">{fmtMoney(fin.totalIncome)}</div></div>
          <div><div className="text-muted-foreground">Lifetime expenses</div><div className="font-semibold">{fmtMoney(fin.totalExpenses)}</div></div>
          <div><div className="text-muted-foreground">Net</div><div className={`font-semibold ${fin.netPnl < 0 ? "text-destructive" : ""}`}>{fmtMoney(fin.netPnl)}</div></div>
          <div><div className="text-muted-foreground">Rentals</div><div className="font-semibold">{vehicleRentals.length}</div></div>
        </div>
        : <p className="mt-3 text-xs text-muted-foreground">Excluded from financial analytics / P&amp;L</p>}
        {driverNames.length > 0 && (
          <div className="mt-2 text-[11px] text-muted-foreground">
            Past drivers: {driverNames.slice(0, 5).join(", ")}{driverNames.length > 5 ? ` +${driverNames.length - 5}` : ""}
          </div>
        )}
      </CardContent>
      <div className="flex gap-2 border-t border-border bg-muted/30 p-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={onOpen}>Profile</Button>
        <Button
          size="sm"
          className="flex-1"
          onClick={async () => {
            try {
              await unarchiveVehicle(v.id);
              toast.success("Restored to fleet");
            } catch (e: any) {
              toast.error(e?.message ?? "Failed to restore");
            }
          }}
        >
          <RotateCcw className="mr-1 h-4 w-4" /> Restore
        </Button>
      </div>
    </Card>
  );
}

/** Dialog to mark a vehicle as sold: sale date, optional price, notes. */
function ArchiveVehicleDialog({ vehicleId, onClose }: { vehicleId: string | null; onClose: () => void }) {
  const v = vehicleId ? vehicles.find(x => x.id === vehicleId) : null;
  const [soldDate, setSoldDate] = useState(new Date().toISOString().slice(0, 10));
  const [salePrice, setSalePrice] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    if (!vehicleId) return;
    setSaving(true);
    try {
      await archiveVehicle(vehicleId, {
        soldDate,
        salePrice: salePrice ? parseFloat(salePrice) : undefined,
        notes: notes.trim() || undefined,
      });
      toast.success("Vehicle archived — history kept, removed from active analytics");
      setSalePrice(""); setNotes("");
      onClose();
    } catch (e: any) {
      toast.error(e?.message ?? "Failed to archive");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={!!vehicleId} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Mark as sold / archive</DialogTitle>
        </DialogHeader>
        {v && (
          <p className="text-sm text-muted-foreground">
            {v.year} {v.make} {v.model} · Tag #{v.plate}. Its income, expenses and driver history stay counted in overall totals, but it's removed from the active fleet and its per-fleet analytics (days rented, averages, utilization).
          </p>
        )}
        <div className="space-y-3">
          <div>
            <Label className="mb-1.5 block text-xs">Sale / archive date</Label>
            <Input type="date" value={soldDate} onChange={e => setSoldDate(e.target.value)} />
          </div>
          <div>
            <Label className="mb-1.5 block text-xs">Sale price ($) — optional</Label>
            <Input type="number" min="0" step="0.01" placeholder="0.00" value={salePrice} onChange={e => setSalePrice(e.target.value)} />
          </div>
          <div>
            <Label className="mb-1.5 block text-xs">Notes — optional</Label>
            <Textarea rows={2} placeholder="Buyer, reason, etc." value={notes} onChange={e => setNotes(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={save} disabled={saving}>{saving ? "Archiving…" : "Archive vehicle"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
