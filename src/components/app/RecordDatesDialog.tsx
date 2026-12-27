import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface DatesTarget {
  title: string;
  fields: { key: string; label: string; value: string | null }[];
  /** Resolves only after the saved record was read back. */
  save: (values: Record<string, string | null>) => Promise<void>;
}

/** Small form for dates the report needs but nobody has entered yet. Blank clears the date. */
export function RecordDatesDialog({ target, onClose }: { target: DatesTarget | null; onClose: () => void }) {
  return (
    <Dialog open={!!target} onOpenChange={o => { if (!o) onClose(); }}>
      <DialogContent className="sm:max-w-md">
        {target && <DatesForm target={target} onClose={onClose} />}
      </DialogContent>
    </Dialog>
  );
}

function DatesForm({ target, onClose }: { target: DatesTarget; onClose: () => void }) {
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(target.fields.map(f => [f.key, f.value ?? ""])));
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await target.save(Object.fromEntries(target.fields.map(f => [f.key, values[f.key] || null])));
      toast.success("Saved");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error("That didn't save. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <DialogHeader>
        <DialogTitle>{target.title}</DialogTitle>
        <DialogDescription>Leave a date blank if you don't know it.</DialogDescription>
      </DialogHeader>
      {target.fields.map(f => (
        <div key={f.key} className="space-y-1.5">
          <Label htmlFor={`date-${f.key}`}>{f.label}</Label>
          <Input id={`date-${f.key}`} type="date" value={values[f.key] ?? ""} onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))} />
        </div>
      ))}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
      </DialogFooter>
    </form>
  );
}
