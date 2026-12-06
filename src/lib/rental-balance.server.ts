import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { balanceRentalFromRow, nextRentDueDate, rentBalance } from "./rental-balance";

/** Read saved money, never trust a bill row's status/amount as the rent balance. */
export async function readRentalBalance(rentalId: string) {
  const { data: rental, error } = await supabaseAdmin.from("rentals")
    .select("id,start_date,end_date,returned_at,reservation_status,billing_period,weekly_rate,rate,paid_days_window,prior_balance,discount_total")
    .eq("id", rentalId).single();
  if (error) throw new Error(error.message);
  const rows: Array<{ rentalId: string; amount: number; status: string; kind: string | null }> = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error: paymentError } = await supabaseAdmin.from("payments")
      .select("id,rental_id,amount,status,kind").eq("rental_id", rentalId).order("id").range(offset, offset + 999);
    if (paymentError) throw new Error(paymentError.message);
    for (const p of data ?? []) rows.push({ rentalId: p.rental_id, amount: Number(p.amount), status: p.status, kind: p.kind });
    if (!data || data.length < 1000) break;
  }
  const input = balanceRentalFromRow(rental);
  return { balance: rentBalance(input, rows), nextDueDate: nextRentDueDate(input, rows), payments: rows };
}