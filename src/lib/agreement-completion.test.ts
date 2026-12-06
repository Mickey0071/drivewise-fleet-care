import { describe, expect, it, vi } from "vitest";
import { completeSavedAgreement } from "./agreement-completion";

describe("saved agreement completion", () => {
  for (const failure of ["pop-up blocked", "PDF load failed", "PDF normalization failed"]) {
    it(`closes and refreshes once despite ${failure}`, async () => {
      const order: string[] = [];
      const close = vi.fn(() => { order.push("close"); });
      const refresh = vi.fn(() => { order.push("refresh"); });
      const error = new Error(failure);
      const previewFailed = vi.fn();
      await expect(completeSavedAgreement({ close, refresh, previewFailed,
        preview: async () => { order.push("preview"); throw error; },
      })).resolves.toBeUndefined();
      expect(order).toEqual(["close", "refresh", "preview"]);
      expect(close).toHaveBeenCalledTimes(1);
      expect(refresh).toHaveBeenCalledTimes(1);
      expect(previewFailed).toHaveBeenCalledWith(error);
    });
  }
  it("opens a successful preview without reporting failure", async () => {
    const previewFailed = vi.fn();
    const preview = vi.fn().mockResolvedValue(undefined);
    await completeSavedAgreement({ close: vi.fn(), refresh: vi.fn(), preview, previewFailed });
    expect(preview).toHaveBeenCalledTimes(1);
    expect(previewFailed).not.toHaveBeenCalled();
  });
});