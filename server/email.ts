import { Resend } from "resend";
import { ENV } from "./_core/env";

export type OrderEmailEvent =
  | "order_confirmation"
  | "payment_confirmation"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "return_requested"
  | "returned"
  | "refund_issued";

export type OrderEmailPayload = {
  to: string;
  customerName?: string | null;
  orderNumber: string;
  total?: number;
  trackingNumber?: string | null;
  event: OrderEmailEvent;
};

const subjects: Record<OrderEmailEvent, string> = {
  order_confirmation: "Your Shark Store order is confirmed",
  payment_confirmation: "Payment received for your Shark Store order",
  processing: "Your Shark Store order is being prepared",
  shipped: "Your Shark Store order is on its way",
  out_for_delivery: "Your Shark Store order is out for delivery",
  delivered: "Your Shark Store order has arrived",
  cancelled: "Your Shark Store order has been cancelled",
  return_requested: "Your Shark Store return request is received",
  returned: "Your Shark Store return is complete",
  refund_issued: "Your Shark Store refund has been issued",
};

const copy: Record<OrderEmailEvent, string> = {
  order_confirmation: "Thank you for choosing Shark Store. We have received your order and will keep you updated at every step.",
  payment_confirmation: "Your payment has been securely received. Your order is now confirmed.",
  processing: "Our team is carefully preparing your pieces for dispatch.",
  shipped: "Your order has left our studio and is making its way to you.",
  out_for_delivery: "Your order is with the courier and should arrive shortly.",
  delivered: "We hope your new pieces become part of your everyday rituals.",
  cancelled: "Your order has been cancelled. If a payment was captured, the refund will follow your payment provider's timeline.",
  return_requested: "We have received your return request and will review it shortly.",
  returned: "Your returned items have been received and your return is now complete.",
  refund_issued: "Your refund has been initiated. Please allow your payment provider a few business days to reflect it.",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char] ?? char);
}

export async function sendOrderEmail(payload: OrderEmailPayload) {
  if (!ENV.resendApiKey || !payload.to) {
    console.warn("[Email] Skipping notification: Resend is not configured or recipient is missing");
    return { sent: false, skipped: true };
  }
  const resend = new Resend(ENV.resendApiKey);
  const name = escapeHtml(payload.customerName?.trim() || "there");
  const orderNumber = escapeHtml(payload.orderNumber);
  const tracking = payload.trackingNumber ? `<p style=\"margin:16px 0;color:#595653\">Tracking number: <strong>${escapeHtml(payload.trackingNumber)}</strong></p>` : "";
  const total = typeof payload.total === "number" ? `<p style=\"margin:16px 0;color:#595653\">Order total: <strong>$${payload.total.toFixed(2)}</strong></p>` : "";
  try {
    const result = await resend.emails.send({
      from: ENV.resendFromEmail,
      to: payload.to,
      subject: subjects[payload.event],
      html: `<div style=\"background:#f8f6f2;padding:40px 20px;font-family:Arial,sans-serif;color:#1d2825\"><div style=\"max-width:560px;margin:0 auto;background:#fff;padding:40px\"><div style=\"font-family:Georgia,serif;font-size:28px;letter-spacing:-1px\">SHARK<span style=\"color:#9b6b48\">.</span></div><p style=\"margin-top:36px;font-size:18px\">Hello ${name},</p><p style=\"font-size:15px;line-height:1.7;color:#595653\">${copy[payload.event]}</p><p style=\"margin:24px 0 8px;color:#888;text-transform:uppercase;letter-spacing:2px;font-size:10px\">Order ${orderNumber}</p>${total}${tracking}<div style=\"margin-top:32px;padding-top:20px;border-top:1px solid #ece8e1;color:#888;font-size:12px\">With intention,<br/>The Shark Store team</div></div></div>`,
    });
    if (result.error) throw new Error(result.error.message);
    return { sent: true, id: result.data?.id };
  } catch (error) {
    console.error("[Email] Resend delivery failed", { event: payload.event, orderNumber: payload.orderNumber, error });
    return { sent: false, skipped: false };
  }
}
