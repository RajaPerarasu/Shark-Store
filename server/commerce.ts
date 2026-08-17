import Stripe from "stripe";
import { ENV } from "./_core/env";
import { sendOrderEmail, type OrderEmailEvent } from "./email";

export type CartLine = { unitPrice: number; quantity: number };

export function validateCartQuantity(quantity: number, stock: number, reserved = 0) {
  const available = Math.max(0, stock - reserved);
  return Number.isInteger(quantity) && quantity > 0 && quantity <= available;
}
export type Coupon = { code: string; type: "percent" | "fixed"; value: number; minOrder?: number; maxDiscount?: number; active: boolean };

export function calculateOrderTotals(lines: CartLine[], coupon?: Coupon, shipping = 0, taxRate = 0.08) {
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  let discount = 0;
  if (coupon?.active && subtotal >= (coupon.minOrder ?? 0)) {
    discount = coupon.type === "percent" ? subtotal * (coupon.value / 100) : coupon.value;
    if (coupon.maxDiscount !== undefined) discount = Math.min(discount, coupon.maxDiscount);
    discount = Math.min(discount, subtotal);
  }
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * taxRate;
  return { subtotal, discount, tax, shipping, total: taxable + tax + shipping };
}

export function normalizeCoupon(input: Coupon | undefined, enteredCode: string, now = new Date()) {
  if (!input || !input.active || input.code.toLowerCase() !== enteredCode.trim().toLowerCase()) return undefined;
  return input;
}

export function stripeUnitAmount(total: number) { return Math.max(50, Math.round(total * 100)); }

export function orderStatusEmailEvent(status: string) { return statusEvents[status]; }

export function isValidOrderStatusTransition(current: string, next: string) {
  if (current === next) return true;
  if (current === "cancelled" || current === "returned" || current === "refund_issued" || current === "delivered") return false;
  return true;
}

export async function createCheckoutSession(args: { userId: number; email: string; name?: string | null; orderId: string; total: number; origin: string }) {
  if (!ENV.stripeSecretKey) throw new Error("Stripe is not configured");
  const stripe = new Stripe(ENV.stripeSecretKey);
  return stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: args.email,
    client_reference_id: String(args.userId),
    line_items: [{ price_data: { currency: "usd", product_data: { name: `Shark Store order ${args.orderId}` }, unit_amount: stripeUnitAmount(args.total) }, quantity: 1 }],
    metadata: { user_id: String(args.userId), order_id: args.orderId, customer_email: args.email, customer_name: args.name ?? "" },
    allow_promotion_codes: true,
    success_url: `${args.origin}/order-confirmation?order=${encodeURIComponent(args.orderId)}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${args.origin}/checkout?cancelled=1&order=${encodeURIComponent(args.orderId)}`,
  });
}

const statusEvents: Record<string, OrderEmailEvent | undefined> = {
  CONFIRMED: "order_confirmation", PAID: "payment_confirmation", PROCESSING: "processing", SHIPPED: "shipped", OUT_FOR_DELIVERY: "out_for_delivery", DELIVERED: "delivered", CANCELLED: "cancelled", RETURN_REQUESTED: "return_requested", RETURNED: "returned", REFUND_ISSUED: "refund_issued",
};

export async function notifyOrderStatus(args: { status: string; to: string; customerName?: string | null; orderNumber: string; total?: number; trackingNumber?: string | null }) {
  const event = statusEvents[args.status];
  if (!event) return { sent: false, skipped: true };
  return sendOrderEmail({ ...args, event });
}

export async function verifyCheckoutSession(sessionId: string) {
  if (!ENV.stripeSecretKey) throw new Error("Stripe is not configured");
  const stripe = new Stripe(ENV.stripeSecretKey);
  return stripe.checkout.sessions.retrieve(sessionId);
}
