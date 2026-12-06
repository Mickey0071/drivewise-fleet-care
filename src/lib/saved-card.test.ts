import { describe, expect, it, vi } from "vitest";
import type Stripe from "stripe";
import { resolveSavedCard } from "./saved-card.server";

function client(customer: string | { id: string } | null, attachError?: Error) {
  const retrieve = vi.fn().mockResolvedValue({ id: "pm_checkout", customer });
  const attach = attachError
    ? vi.fn().mockRejectedValue(attachError)
    : vi.fn().mockResolvedValue({ id: "pm_checkout", customer: "cus_old" });
  const stripe = { paymentMethods: { retrieve, attach } } as unknown as Pick<Stripe, "paymentMethods">;
  return { stripe, attach };
}

describe("saved card ownership", () => {
  it("keeps the checkout card with its actual customer rather than the older driver customer", async () => {
    const { stripe, attach } = client("cus_checkout");
    const result = await resolveSavedCard(stripe, "pm_checkout", "cus_old");
    expect(result.customerId).toBe("cus_checkout");
    expect(result.paymentMethod.id).toBe("pm_checkout");
    expect(attach).not.toHaveBeenCalled();
  });
  it("accepts an expanded customer without attaching the card again", async () => {
    const { stripe, attach } = client({ id: "cus_checkout" });
    expect((await resolveSavedCard(stripe, "pm_checkout", "cus_old")).customerId).toBe("cus_checkout");
    expect(attach).not.toHaveBeenCalled();
  });
  it("attaches an unowned card and verifies the returned customer", async () => {
    const { stripe, attach } = client(null);
    expect((await resolveSavedCard(stripe, "pm_checkout", "cus_old")).customerId).toBe("cus_old");
    expect(attach).toHaveBeenCalledWith("pm_checkout", { customer: "cus_old" });
  });
  it("does not return a pair when attachment fails", async () => {
    const { stripe } = client(null, new Error("attachment refused"));
    await expect(resolveSavedCard(stripe, "pm_checkout", "cus_old")).rejects.toThrow("attachment refused");
  });
  it("does not return a pair when the card cannot be retrieved", async () => {
    const { stripe } = client(null);
    vi.mocked(stripe.paymentMethods.retrieve).mockRejectedValueOnce(new Error("card unavailable"));
    await expect(resolveSavedCard(stripe, "pm_checkout", "cus_old")).rejects.toThrow("card unavailable");
  });
});