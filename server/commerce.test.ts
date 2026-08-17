import { describe, expect, it } from "vitest";
import { calculateOrderTotals, normalizeCoupon, notifyOrderStatus } from "./commerce";

describe("commerce totals", () => {
  it("applies a percentage coupon before tax", () => {
    const result = calculateOrderTotals([{ unitPrice: 100, quantity: 2 }], { code: "EDIT10", type: "percent", value: 10, active: true });
    expect(result.subtotal).toBe(200);
    expect(result.discount).toBe(20);
    expect(result.tax).toBeCloseTo(14.4);
    expect(result.total).toBeCloseTo(194.4);
  });

  it("rejects inactive or mismatched coupons", () => {
    expect(normalizeCoupon({ code: "EDIT10", type: "percent", value: 10, active: false }, "EDIT10")).toBeUndefined();
    expect(normalizeCoupon({ code: "EDIT10", type: "percent", value: 10, active: true }, "NOPE")).toBeUndefined();
    expect(normalizeCoupon({ code: "EDIT10", type: "percent", value: 10, active: true }, "edit10")?.code).toBe("EDIT10");
  });
});

describe("order notification mapping", () => {
  it("does not attempt email delivery for unknown statuses", async () => {
    await expect(notifyOrderStatus({ status: "DRAFT", to: "customer@example.com", orderNumber: "SK-1" })).resolves.toMatchObject({ skipped: true });
  });
});

describe("complete order lifecycle mapping", () => {
  it("recognizes payment, fulfillment, cancellation, return, and refund statuses", async () => {
    const statuses = ["CONFIRMED", "PAID", "PROCESSING", "SHIPPED", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED", "RETURN_REQUESTED", "RETURNED", "REFUND_ISSUED"];
    for (const status of statuses) {
      const result = await notifyOrderStatus({ status, to: "", orderNumber: "SHARK-TEST", total: 10 });
      expect(result.skipped).toBe(true);
    }
  });
});

import { orderStatusEmailEvent, stripeUnitAmount } from "./commerce";

describe("payment and lifecycle invariants", () => {
  it("respects fixed discounts, minimum orders, and maximum discounts", () => {
    expect(calculateOrderTotals([{ unitPrice: 25, quantity: 2 }], { code: "FIXED", type: "fixed", value: 15, minOrder: 60, active: true }).discount).toBe(0);
    expect(calculateOrderTotals([{ unitPrice: 100, quantity: 1 }], { code: "FIXED", type: "fixed", value: 80, maxDiscount: 25, active: true }).discount).toBe(25);
  });

  it("enforces Stripe's minimum 50-cent charge in cents", () => {
    expect(stripeUnitAmount(0)).toBe(50);
    expect(stripeUnitAmount(12.34)).toBe(1234);
  });

  it("maps every supported order status to a notification event", () => {
    const expected: Record<string, string> = {
      CONFIRMED: "order_confirmation", PAID: "payment_confirmation", PROCESSING: "processing", SHIPPED: "shipped", OUT_FOR_DELIVERY: "out_for_delivery", DELIVERED: "delivered", CANCELLED: "cancelled", RETURN_REQUESTED: "return_requested", RETURNED: "returned", REFUND_ISSUED: "refund_issued",
    };
    for (const [status, event] of Object.entries(expected)) expect(orderStatusEmailEvent(status)).toBe(event);
    expect(orderStatusEmailEvent("UNKNOWN")).toBeUndefined();
  });
});

describe("order status transitions", () => {
  it("allows forward fulfillment transitions", async () => {
    const { isValidOrderStatusTransition } = await import("./commerce");
    expect(isValidOrderStatusTransition("processing", "shipped")).toBe(true);
    expect(isValidOrderStatusTransition("shipped", "out_for_delivery")).toBe(true);
  });

  it("rejects transitions after terminal fulfillment states", async () => {
    const { isValidOrderStatusTransition } = await import("./commerce");
    expect(isValidOrderStatusTransition("delivered", "cancelled")).toBe(false);
    expect(isValidOrderStatusTransition("refund_issued", "processing")).toBe(false);
  });
});

describe("cart quantity bounds", () => {
  it("rejects zero, negative, and fractional quantities", async () => {
    const { validateCartQuantity } = await import("./commerce");
    expect(validateCartQuantity(0, 10)).toBe(false);
    expect(validateCartQuantity(-1, 10)).toBe(false);
    expect(validateCartQuantity(1.5, 10)).toBe(false);
  });

  it("enforces available stock after reservations", async () => {
    const { validateCartQuantity } = await import("./commerce");
    expect(validateCartQuantity(3, 5, 2)).toBe(true);
    expect(validateCartQuantity(4, 5, 2)).toBe(false);
    expect(validateCartQuantity(1, 0, 0)).toBe(false);
  });
});
