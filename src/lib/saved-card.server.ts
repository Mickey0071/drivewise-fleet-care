import type Stripe from "stripe";

/** Use the card's verified owner; never save or charge a mismatched pair. */
export async function resolveSavedCard(
  stripe: Pick<Stripe, "paymentMethods">,
  paymentMethodId: string,
  preferredCustomerId: string | null,
) {
  let paymentMethod = await stripe.paymentMethods.retrieve(paymentMethodId);
  const owner = paymentMethod.customer;
  let customerId = typeof owner === "string" ? owner : owner?.id ?? null;
  if (!customerId) {
    if (!preferredCustomerId) throw new Error("No customer available for this card");
    paymentMethod = await stripe.paymentMethods.attach(paymentMethodId, { customer: preferredCustomerId });
    const attachedOwner = paymentMethod.customer;
    customerId = typeof attachedOwner === "string" ? attachedOwner : attachedOwner?.id ?? null;
    if (customerId !== preferredCustomerId) throw new Error("Could not verify the saved card's customer");
  }
  return { customerId, paymentMethod };
}