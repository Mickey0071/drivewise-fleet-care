import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { StatusBadge } from "@/components/app/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { drivers, rentals, payments, vehicleById, fmtDate, fmtMoney } from "@/lib/mock/data";
import type { Payment } from "@/lib/mock/data";
import { carImage } from "@/lib/mock/carImages";
import { Camera, IdCard, Truck, CheckCircle2, ClipboardCheck } from "lucide-react";
import { FileSignature } from "lucide-react";
import { toast } from "sonner";
import { ReportActions } from "@/components/app/ReportActions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { recordPayment, getInspectionsForRental, useStoreVersion, getOrCreateDuePaymentForRental } from "@/lib/mock/store";
import { StripeRentalCheckout } from "@/components/StripeEmbeddedCheckout";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { useAuth } from "@/hooks/use-auth";
import { CreditCard, Wallet } from "lucide-react";
import { RentalAgreement } from "@/components/app/RentalAgreement";

export const Route = createFileRoute("/driver-portal")({
  head: () => ({ meta: [{ title: "Renter Portal — Camauto Rentals" },
    { name: "description", content: "Review your Camauto rental, payments and current rent balance." },
    { property: "og:title", content: "Renter Portal — Camauto Rentals" },
    { property: "og:description", content: "Review your rental, payments and current rent balance." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: DriverPortalPage,
});

function DriverPortalPage() {
  useStoreVersion();
  const { user } = useAuth();
  // Drivers who actually have a rental
  const driversWithRental = drivers.filter(d => rentals.some(r => r.driverId === d.id));
  const [meId, setMeId] = useState<string | undefined>(driversWithRental[0]?.id ?? drivers[0]?.id);
  const me = drivers.find(d => d.id === meId) ?? null;
  const myRental = me ? rentals.find(r => r.driverId === me.id) : null;
  const v = myRental ? vehicleById(myRental.vehicleId) : null;
  const myPayments = me ? payments.filter(p => p.driverId === me.id).sort((a, b) => a.dueDate.localeCompare(b.dueDate)) : [];
  const next = myRental ? getOrCreateDuePaymentForRental(myRental.id) : null;
  const [paying, setPaying] = useState<Payment | null>(null);
  const [stripeOpen, setStripeOpen] = useState<null | { kind: "weekly" | "deposit"; amount: number }>(null);
  const [agreementOpen, setAgreementOpen] = useState(false);

  if (!me) {
    return (
      <div>
        <PageHeader title="Renter Portal" subtitle="No renters yet" />
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No renters in the system yet. Add a renter or share a rental link to get started.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PaymentTestModeBanner />
      <PageHeader
        title="Renter Portal"
        subtitle={`Hi, ${me.fullName.split(" ")[0]} 👋`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Select value={meId} onValueChange={(v) => setMeId(v)}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {(driversWithRental.length ? driversWithRental : drivers).map(d => (
                  <SelectItem key={d.id} value={d.id}>{d.fullName}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ReportActions csv={{
              filename: `${me.fullName.replace(/\s+/g, "_")}-history.csv`,
              headers: ["Payment ID", "Amount", "Due", "Paid", "Method", "Status", "Vehicle", "Plate"],
              rows: myPayments.map(p => [p.id, p.amount, p.dueDate, p.paidDate ?? "", p.method ?? "", p.status, v ? `${v.year} ${v.make} ${v.model}` : "", v?.plate ?? ""]),
            }} />
          </div>
        }
      />

      {!myRental || !v ? (
        <Card><CardContent className="py-12 text-center text-muted-foreground">No active rental on file.</CardContent></Card>
      ) : (
        <>
          <Card className="mb-6 overflow-hidden">
            <div className="relative aspect-[16/9] w-full bg-muted">
              <img src={carImage(v.model)} alt={v.model} className="h-full w-full object-cover" />
            </div>
            <CardContent className="space-y-3 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Your rental</div>
                  <div className="font-semibold">{v.year} {v.make} {v.model}</div>
                  <div className="text-xs text-muted-foreground">Plate {v.plate} · Started {fmtDate(myRental.startDate)}</div>
                </div>
                <StatusBadge status={myRental.endDate ? "current" : "active"} />
              </div>
              <HandoffStatusForDriver rentalId={myRental.id} returned={!!myRental.endDate} />
            </CardContent>
          </Card>

          {next && (
            <Card className="mb-6 border-primary/40 bg-primary/5">
              <CardContent className="p-4">
                <div className="text-xs uppercase text-muted-foreground">Next payment</div>
                <div className="mt-1 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold">{fmtMoney(next.amount)}</div>
                    <div className="text-xs text-muted-foreground">Due {fmtDate(next.dueDate)}</div>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="outline" onClick={() => setPaying(next)}>Mark paid (manual)</Button>
                    <Button onClick={() => setStripeOpen({ kind: "weekly", amount: Math.round(next.amount * 100) })}>
                      <CreditCard className="mr-1 h-4 w-4" /> Pay with card
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="mb-6">
            <CardHeader><CardTitle className="text-base">Start rental — pay 2-day advance</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <div className="text-sm">2 days × $65/day</div>
                <div className="text-xs text-muted-foreground">Required before vehicle handoff. Next payment due on day 3.</div>
              </div>
              <Button variant="secondary" onClick={() => setStripeOpen({ kind: "deposit", amount: 13000 })}>
                <Wallet className="mr-1 h-4 w-4" /> Pay $130 advance
              </Button>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader><CardTitle className="text-base">Payment history</CardTitle></CardHeader>
            <CardContent className="divide-y divide-border p-0">
              {myPayments.length === 0 && <div className="p-4 text-sm text-muted-foreground">No payments yet.</div>}
              {myPayments.map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 text-sm">
                  <div>
                    <div className="font-medium">{fmtMoney(p.amount)}</div>
                    <div className="text-xs text-muted-foreground">Due {fmtDate(p.dueDate)}{p.paidDate && ` · paid ${fmtDate(p.paidDate)} via ${p.method}`}</div>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader><CardTitle className="text-base">Rental agreement</CardTitle></CardHeader>
            <CardContent className="flex items-center justify-between p-4">
              <div className="text-sm">
                {myRental.signatureDataUrl ? (
                  <>
                    <div className="font-medium">Signed{myRental.signedAt ? ` on ${fmtDate(myRental.signedAt.slice(0, 10))}` : ""}</div>
                    <div className="text-xs text-muted-foreground">
                      {myRental.extensions?.length
                        ? `${myRental.extensions.length} extension${myRental.extensions.length === 1 ? "" : "s"} on file`
                        : "Original agreement"}
                    </div>
                  </>
                ) : (
                  <div className="text-muted-foreground">Not signed yet</div>
                )}
              </div>
              <Button variant="outline" onClick={() => setAgreementOpen(true)} disabled={!myRental.signatureDataUrl}>
                <FileSignature className="mr-1 h-4 w-4" /> View agreement
              </Button>
            </CardContent>
          </Card>
        </>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button variant="outline" className="h-auto justify-start gap-3 p-4" onClick={() => toast("Camera would open here")}>
          <Camera className="h-5 w-5 text-primary" />
          <div className="text-left">
            <div className="font-medium">Upload return photos</div>
            <div className="text-xs text-muted-foreground">For check-out inspection</div>
          </div>
        </Button>
        <Button variant="outline" className="h-auto justify-start gap-3 p-4" onClick={() => toast.success("Insurance card requested")}>
          <IdCard className="h-5 w-5 text-primary" />
          <div className="text-left">
            <div className="font-medium">Request insurance card</div>
            <div className="text-xs text-muted-foreground">Sent to your email</div>
          </div>
        </Button>
      </div>

      <PayDialog payment={paying} onClose={() => setPaying(null)} driverName={me.fullName} />

      {myRental && v && (
        <Dialog open={agreementOpen} onOpenChange={setAgreementOpen}>
          <DialogContent className="max-w-4xl p-0">
            <DialogHeader className="px-4 pt-4">
              <DialogTitle>Your rental agreement</DialogTitle>
            </DialogHeader>
            <div className="max-h-[80vh] overflow-y-auto bg-zinc-100 p-4">
              <RentalAgreement rental={myRental} driver={me} vehicle={v} />
            </div>
            <DialogFooter className="px-4 pb-4">
              <Button variant="outline" onClick={() => window.print()}>Print</Button>
              <Button variant="outline" onClick={() => setAgreementOpen(false)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Dialog open={!!stripeOpen} onOpenChange={(o) => { if (!o) setStripeOpen(null); }}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogHeader className="border-b p-4">
            <DialogTitle>{stripeOpen?.kind === "weekly" ? "Weekly rental — secure checkout" : "Pay 2-day advance"}</DialogTitle>
          </DialogHeader>
          {stripeOpen && myRental && (
            <div className="max-h-[80vh] overflow-y-auto p-4">
              <StripeRentalCheckout
                kind={stripeOpen.kind}
                amountInCents={stripeOpen.amount}
                rentalId={myRental.id}
                customerEmail={user?.email ?? me.email}
                customerName={me.fullName}
                userId={user?.id}
                returnUrl={`${window.location.origin}/driver-portal?checkout=success`}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function HandoffStatusForDriver({ rentalId, returned }: { rentalId: string; returned: boolean }) {
  const insps = getInspectionsForRental(rentalId);
  const checkout = insps.find(i => i.type === "check-out");
  if (returned) {
    return (
      <div className="flex items-center gap-2 rounded-md border bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground">
        <CheckCircle2 className="h-3.5 w-3.5" /> Vehicle returned — thanks!
      </div>
    );
  }
  if (checkout) {
    return (
      <div className="flex items-center gap-2 rounded-md border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs text-primary">
        <Truck className="h-3.5 w-3.5" /> Picked up {fmtDate(checkout.date)} at {checkout.mileage.toLocaleString()} mi
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-400">
      <ClipboardCheck className="h-3.5 w-3.5" /> Awaiting handoff — runner will deliver your vehicle
    </div>
  );
}

function PayDialog({ payment, onClose, driverName }: { payment: Payment | null; onClose: () => void; driverName: string }) {
  const [method, setMethod] = useState<NonNullable<Payment["method"]>>("card");
  async function confirm() {
    if (!payment) return;
    try { await recordPayment(payment.id, method); }
    catch (error) { toast.error("Could not confirm payment", { description: error instanceof Error ? error.message : "Check payment history" }); return; }
    toast.success("Payment sent", { description: `${driverName} · ${fmtMoney(payment.amount)} via ${method}` });
    onClose();
  }
  return (
    <Dialog open={!!payment} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent>
        <DialogHeader><DialogTitle>Pay your rental</DialogTitle></DialogHeader>
        {payment && (
          <div className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-3 text-sm">
              <div className="text-xs text-muted-foreground">Amount due</div>
              <div className="text-2xl font-bold">{fmtMoney(payment.amount)}</div>
              <div className="text-xs text-muted-foreground">Due {fmtDate(payment.dueDate)}</div>
            </div>
            <div>
              <Label>Method</Label>
              <Select value={method} onValueChange={(v) => setMethod(v as NonNullable<Payment["method"]>)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="Stripe">Stripe</SelectItem>
                  <SelectItem value="Zelle">Zelle</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={confirm}><CheckCircle2 className="mr-1 h-4 w-4" /> Pay {payment ? fmtMoney(payment.amount) : ""}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
