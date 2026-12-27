import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, ChevronsUpDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { drivers, vehicleById } from "@/lib/mock/data";
import { activeVehicles, getActiveRentalForDriver } from "@/lib/mock/store";
import { formatVehiclePickerLabel } from "@/lib/vehicle-labels";
import { businessToday } from "@/lib/weekly-report";
import { ISSUE_TYPES, PRIORITIES, STATUSES, renterIssuesKey, saveRenterIssue, type RenterIssue, type RenterIssueInput } from "@/lib/renter-issues";

interface Option { value: string; label: string }

function SearchPicker({ id, value, options, placeholder, onChange }: { id: string; value: string; options: Option[]; placeholder: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const label = options.find(o => o.value === value)?.label;
  return (
    <Popover open={open} onOpenChange={setOpen} modal>
      <PopoverTrigger asChild>
        <Button id={id} type="button" variant="outline" role="combobox" aria-expanded={open} className="w-full justify-between font-normal">
          <span className={cn("truncate", !label && "text-muted-foreground")}>{label ?? placeholder}</span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
        <Command>
          <CommandInput placeholder="Search…" />
          <CommandList>
            <CommandEmpty>No match.</CommandEmpty>
            <CommandGroup>
              {options.map(o => (
                <CommandItem key={o.value} value={`${o.label} ${o.value}`} onSelect={() => { onChange(o.value); setOpen(false); }}>
                  <Check className={cn("h-4 w-4", o.value === value ? "opacity-100" : "opacity-0")} />{o.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function Choice({ id, value, options, onChange }: { id: string; value: string; options: Record<string, string>; onChange: (v: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id}><SelectValue placeholder="Choose" /></SelectTrigger>
      <SelectContent>{Object.entries(options).map(([v, label]) => <SelectItem key={v} value={v}>{label}</SelectItem>)}</SelectContent>
    </Select>
  );
}

const NO_VEHICLE = "none";

/** Add or update one issue. `issue` is null for a new one. */
export function RenterIssueDialog({ open, issue, owners, onClose }: { open: boolean; issue: RenterIssue | null; owners: string[]; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        {open && <IssueForm key={issue?.id ?? "new"} issue={issue} owners={owners} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function IssueForm({ issue, owners, onClose }: { issue: RenterIssue | null; owners: string[]; onClose: () => void }) {
  const qc = useQueryClient();
  const [f, setF] = useState({
    driver_id: issue?.driver_id ?? "", vehicle_id: issue?.vehicle_id ?? "", issue_type: issue?.issue_type ?? "",
    description: issue?.description ?? "", priority: issue?.priority ?? "normal", owner: issue?.owner ?? "",
    needs_owner: issue?.needs_owner ?? false, date_opened: issue?.date_opened ?? businessToday(),
    next_step: issue?.next_step ?? "", due_date: issue?.due_date ?? "", status: issue?.status ?? "open", notes: issue?.notes ?? "",
  });
  const [error, setError] = useState("");
  const set = (patch: Partial<typeof f>) => setF(prev => ({ ...prev, ...patch }));

  const renterOptions = useMemo(() => drivers.map(d => ({ value: d.id, label: d.fullName })).sort((a, b) => a.label.localeCompare(b.label)), []);
  const vehicleOptions = useMemo(() => {
    const list = activeVehicles();
    const saved = issue?.vehicle_id ? vehicleById(issue.vehicle_id) : undefined;
    if (saved && !list.some(v => v.id === saved.id)) list.push(saved);
    return [{ value: NO_VEHICLE, label: "No vehicle" }, ...list.map(v => ({ value: v.id, label: formatVehiclePickerLabel(v) }))];
  }, [issue]);

  const save = useMutation({
    mutationFn: (input: RenterIssueInput) => saveRenterIssue(input, issue ?? undefined),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: renterIssuesKey });
      toast.success(issue ? "Issue updated" : "Issue added");
      onClose();
    },
    onError: err => { console.error(err); setError("That didn't save. Your entries are still here, so please try again."); },
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const missing = [!f.driver_id && "a renter", !f.issue_type && "a type", !f.description.trim() && "a description", !f.date_opened && "the date opened"].filter(Boolean);
    if (missing.length) { setError(`Add ${missing.join(", ")}.`); return; }
    setError("");
    save.mutate({
      driver_id: f.driver_id, vehicle_id: f.vehicle_id || null, issue_type: f.issue_type, description: f.description.trim(),
      priority: f.priority, owner: f.owner.trim() || null, needs_owner: f.needs_owner, date_opened: f.date_opened,
      next_step: f.next_step.trim() || null, due_date: f.due_date || null, status: f.status, notes: f.notes.trim() || null,
    });
  }

  return (
    <form onSubmit={submit} className="min-w-0 space-y-4">
      <DialogHeader>
        <DialogTitle>{issue ? "Update issue" : "Add issue"}</DialogTitle>
        <DialogDescription>Picking a renter fills in the car they have now.</DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5"><Label htmlFor="issue-renter">Renter</Label>
          <SearchPicker id="issue-renter" value={f.driver_id} options={renterOptions} placeholder="Choose a renter"
            onChange={driver_id => { const now = getActiveRentalForDriver(driver_id); set({ driver_id, ...(now ? { vehicle_id: now.vehicleId } : {}) }); }} /></div>
        <div className="min-w-0 space-y-1.5"><Label htmlFor="issue-vehicle">Vehicle</Label>
          <SearchPicker id="issue-vehicle" value={f.vehicle_id} options={vehicleOptions} placeholder="Choose a vehicle"
            onChange={v => set({ vehicle_id: v === NO_VEHICLE ? "" : v })} /></div>
        <div className="space-y-1.5"><Label htmlFor="issue-type">Type</Label>
          <Choice id="issue-type" value={f.issue_type} options={ISSUE_TYPES} onChange={issue_type => set({ issue_type })} /></div>
        <div className="space-y-1.5"><Label htmlFor="issue-priority">Priority</Label>
          <Choice id="issue-priority" value={f.priority} options={PRIORITIES} onChange={priority => set({ priority })} /></div>
      </div>
      <div className="space-y-1.5"><Label htmlFor="issue-description">Description</Label>
        <Textarea id="issue-description" rows={3} maxLength={2000} value={f.description} onChange={e => set({ description: e.target.value })} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5"><Label htmlFor="issue-owner">Owner (who is handling it)</Label>
          <Input id="issue-owner" list="issue-owners" maxLength={100} value={f.owner} onChange={e => set({ owner: e.target.value })} />
          <datalist id="issue-owners">{owners.map(o => <option key={o} value={o} />)}</datalist></div>
        <div className="space-y-1.5"><Label htmlFor="issue-status">Status</Label>
          <Choice id="issue-status" value={f.status} options={STATUSES} onChange={status => set({ status })} /></div>
        <div className="space-y-1.5"><Label htmlFor="issue-opened">Date opened</Label>
          <Input id="issue-opened" type="date" value={f.date_opened} onChange={e => set({ date_opened: e.target.value })} /></div>
        <div className="space-y-1.5"><Label htmlFor="issue-due">Due date</Label>
          <Input id="issue-due" type="date" value={f.due_date} onChange={e => set({ due_date: e.target.value })} /></div>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="issue-needs-owner" checked={f.needs_owner} onCheckedChange={needs_owner => set({ needs_owner })} />
        <Label htmlFor="issue-needs-owner">Needs the business owner</Label>
      </div>
      <div className="space-y-1.5"><Label htmlFor="issue-next">Next step</Label>
        <Input id="issue-next" maxLength={500} value={f.next_step} onChange={e => set({ next_step: e.target.value })} /></div>
      <div className="space-y-1.5"><Label htmlFor="issue-notes">Notes</Label>
        <Textarea id="issue-notes" rows={3} maxLength={4000} value={f.notes} onChange={e => set({ notes: e.target.value })} /></div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <DialogFooter className="gap-2">
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving…" : issue ? "Save changes" : "Add issue"}</Button>
      </DialogFooter>
    </form>
  );
}
