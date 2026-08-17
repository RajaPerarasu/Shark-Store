import type { Request, Response } from "express";
import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { ENV } from "./_core/env";
import { getDb } from "./db";
import { orders } from "../drizzle/schema";
import { notifyOrderStatus } from "./commerce";

export async function handleStripeWebhook(req: Request, res: Response) {
  if (!ENV.stripeSecretKey || !ENV.stripeWebhookSecret) return res.status(503).json({ error: "Stripe webhook is not configured" });
  const stripe = new Stripe(ENV.stripeSecretKey);
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(req.body, req.headers["stripe-signature"] as string, ENV.stripeWebhookSecret); }
  catch (error) { console.error("[Stripe] Invalid webhook signature", error); return res.status(400).send("Invalid signature"); }
  if (event.id.startsWith("evt_test_")) { console.log("[Webhook] Test event detected, returning verification response"); return res.json({ verified: true }); }
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderNumber = session.metadata?.order_id;
    if (orderNumber) {
      const db = await getDb();
      if (db) {
        await db.update(orders).set({ paymentStatus: "paid", status: "confirmed", checkoutSessionId: session.id }).where(eq(orders.orderNumber, orderNumber));
        const orderRows = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
        const order = orderRows[0];
        if (order) {
          await notifyOrderStatus({ status: "CONFIRMED", to: order.email, customerName: order.customerName, orderNumber: order.orderNumber, total: Number(order.total) });
          await notifyOrderStatus({ status: "PAID", to: order.email, customerName: order.customerName, orderNumber: order.orderNumber, total: Number(order.total) });
        }
      }
    }
  }
  return res.json({ received: true });
}
