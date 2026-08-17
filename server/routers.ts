import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { getDb, getOrdersForUser, getAdminOrderQueue, getLowStockVariants } from "./db";
import { coupons, orders, products, orderStatusHistory, orderItems, cartItems, wishlistItems, productVariants, reviews } from "../drizzle/schema";
import { and, desc, eq, like, sql } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { calculateOrderTotals, createCheckoutSession, notifyOrderStatus, verifyCheckoutSession, isValidOrderStatusTransition, validateCartQuantity } from "./commerce";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  catalog: router({
    list: publicProcedure.input(z.object({ query: z.string().optional(), category: z.string().optional(), size: z.string().optional(), color: z.string().optional(), minPrice: z.number().nonnegative().optional(), maxPrice: z.number().nonnegative().optional() }).optional()).query(async ({ input }) => {
      const db = await getDb();
      if (!db) return [];
      const filters = [eq(products.active, true)];
      if (input?.category && input.category !== "All") filters.push(eq(products.category, input.category));
      if (input?.query) filters.push(like(products.name, `%${input.query}%`));
      if (input?.size) filters.push(sql`${products.id} IN (SELECT productId FROM product_variants WHERE size = ${input.size})`);
      if (input?.color) filters.push(sql`${products.id} IN (SELECT productId FROM product_variants WHERE color = ${input.color})`);
      if (input?.minPrice !== undefined) filters.push(sql`${products.price} >= ${input.minPrice}`);
      if (input?.maxPrice !== undefined) filters.push(sql`${products.price} <= ${input.maxPrice}`);
      const rows = await db.select().from(products).where(and(...filters)).orderBy(desc(products.createdAt));
      const variants = rows.length ? await db.select().from(productVariants).where(sql`${productVariants.productId} IN (${sql.join(rows.map((row) => sql`${row.id}`), sql`, `)})`) : [];
      return rows.map((row) => ({ ...row, variants: variants.filter((variant) => variant.productId === row.id) }));
    }),
    getBySlug: publicProcedure.input(z.object({ slug: z.string() })).query(async ({ input }) => {
      const db = await getDb(); if (!db) return null;
      const rows = await db.select().from(products).where(eq(products.slug, input.slug)).limit(1); const product = rows[0]; if (!product) return null; const variants = await db.select().from(productVariants).where(eq(productVariants.productId, product.id)); return { ...product, variants };
    }),
  }),
  account: router({
    orders: protectedProcedure.query(({ ctx }) => getOrdersForUser(ctx.user.id)),
  }),
  reviews: router({
    list: publicProcedure.input(z.object({ productId: z.number() })).query(async ({ input }) => { const db = await getDb(); if (!db) return []; return db.select().from(reviews).where(and(eq(reviews.productId, input.productId), eq(reviews.approved, true))).orderBy(desc(reviews.createdAt)); }),
    submit: protectedProcedure.input(z.object({ productId: z.number(), orderId: z.number(), rating: z.number().int().min(1).max(5), body: z.string().min(10).max(2000) })).mutation(async ({ ctx, input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); const owned = await db.select().from(orders).where(and(eq(orders.id, input.orderId), eq(orders.userId, ctx.user.id), eq(orders.status, "delivered"))).limit(1); if (!owned[0]) throw new Error("Reviews are available after delivery"); const prior = await db.select().from(reviews).where(and(eq(reviews.userId, ctx.user.id), eq(reviews.productId, input.productId), eq(reviews.orderId, input.orderId))).limit(1); if (prior[0]) throw new Error("You already reviewed this purchase"); await db.insert(reviews).values({ productId: input.productId, userId: ctx.user.id, orderId: input.orderId, rating: input.rating, body: input.body, approved: false }); return { submitted: true as const }; }),
  }),
  cart: router({
    list: protectedProcedure.query(async ({ ctx }) => { const db = await getDb(); if (!db) return []; return db.select({ id: cartItems.id, productId: cartItems.productId, variantId: cartItems.variantId, quantity: cartItems.quantity, product: products, variant: productVariants }).from(cartItems).innerJoin(products, eq(products.id, cartItems.productId)).innerJoin(productVariants, eq(productVariants.id, cartItems.variantId)).where(eq(cartItems.userId, ctx.user.id)); }),
    add: protectedProcedure.input(z.object({ productId: z.number(), variantId: z.number(), quantity: z.number().int().min(1).max(20) })).mutation(async ({ ctx, input }) => {
      const db = await getDb(); if (!db) throw new Error("Database unavailable");
      const variants = await db.select().from(productVariants).where(eq(productVariants.id, input.variantId)).limit(1); const variant = variants[0];
      if (!variant || !validateCartQuantity(input.quantity, variant.stock, variant.reserved)) throw new Error("Not enough stock available");
      const existing = await db.select().from(cartItems).where(and(eq(cartItems.userId, ctx.user.id), eq(cartItems.variantId, input.variantId))).limit(1);
      if (existing[0]) await db.update(cartItems).set({ quantity: existing[0].quantity + input.quantity }).where(eq(cartItems.id, existing[0].id));
      else await db.insert(cartItems).values({ userId: ctx.user.id, productId: input.productId, variantId: input.variantId, quantity: input.quantity });
      return { success: true as const };
    }),
    updateQuantity: protectedProcedure.input(z.object({ id: z.number(), quantity: z.number().int().min(1).max(20) })).mutation(async ({ ctx, input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); const rows = await db.select().from(cartItems).where(and(eq(cartItems.id, input.id), eq(cartItems.userId, ctx.user.id))).limit(1); if (!rows[0]) throw new Error("Cart item not found"); const variants = await db.select().from(productVariants).where(eq(productVariants.id, rows[0].variantId)).limit(1); if (!variants[0] || !validateCartQuantity(input.quantity, variants[0].stock, variants[0].reserved)) throw new Error("Not enough stock available"); await db.update(cartItems).set({ quantity: input.quantity }).where(eq(cartItems.id, input.id)); return { success: true as const }; }),
    remove: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.delete(cartItems).where(and(eq(cartItems.id, input.id), eq(cartItems.userId, ctx.user.id))); return { success: true as const }; }),
  }),
  wishlist: router({
    list: protectedProcedure.query(async ({ ctx }) => { const db = await getDb(); if (!db) return []; return db.select({ id: wishlistItems.id, productId: wishlistItems.productId, product: products }).from(wishlistItems).innerJoin(products, eq(products.id, wishlistItems.productId)).where(eq(wishlistItems.userId, ctx.user.id)); }),
    toggle: protectedProcedure.input(z.object({ productId: z.number() })).mutation(async ({ ctx, input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); const rows = await db.select().from(wishlistItems).where(and(eq(wishlistItems.userId, ctx.user.id), eq(wishlistItems.productId, input.productId))).limit(1); if (rows[0]) await db.delete(wishlistItems).where(eq(wishlistItems.id, rows[0].id)); else await db.insert(wishlistItems).values({ userId: ctx.user.id, productId: input.productId }); return { saved: !rows[0] } as const; }),
  }),
  checkout: router({
    createDraftOrder: protectedProcedure.input(z.object({ items: z.array(z.object({ productId: z.number(), variantId: z.number(), productName: z.string(), size: z.string(), color: z.string(), quantity: z.number().int().min(1), unitPrice: z.number().nonnegative() })), address: z.object({ fullName: z.string().min(1), phone: z.string().min(1), line1: z.string().min(1), line2: z.string().optional(), city: z.string().min(1), state: z.string().min(1), postalCode: z.string().min(1), country: z.string().default("US") }), coupon: z.object({ code: z.string(), type: z.enum(["percent", "fixed"]), value: z.number(), active: z.boolean() }).optional() })).mutation(async ({ ctx, input }) => {
      const db = await getDb(); if (!db) throw new Error("Database unavailable"); if (!ctx.user.email) throw new Error("A customer email is required");
      const totals = calculateOrderTotals(input.items.map(item => ({ unitPrice: item.unitPrice, quantity: item.quantity })), input.coupon);
      const orderNumber = `SK-${Date.now().toString(36).toUpperCase()}`;
      const inserted = await db.insert(orders).values({ orderNumber, userId: ctx.user.id, email: ctx.user.email, customerName: ctx.user.name, addressSnapshot: JSON.stringify(input.address), subtotal: totals.subtotal.toFixed(2), discount: totals.discount.toFixed(2), tax: totals.tax.toFixed(2), shipping: totals.shipping.toFixed(2), total: totals.total.toFixed(2), couponCode: input.coupon?.code ?? null }).$returningId();
      const orderId = inserted[0]?.id; if (!orderId) throw new Error("Could not create order");
      return { orderId, orderNumber, totals };
    }),
    validateCoupon: protectedProcedure.input(z.object({ code: z.string(), subtotal: z.number() })).query(async ({ input }) => {
      const db = await getDb(); if (!db) return { valid: false as const, message: "Database unavailable" };
      const rows = await db.select().from(coupons).where(and(eq(coupons.code, input.code.trim().toUpperCase()), eq(coupons.active, true))).limit(1);
      const coupon = rows[0];
      if (!coupon) return { valid: false as const, message: "That code is not available." };
      const minOrder = Number(coupon.minOrder ?? 0);
      if (input.subtotal < minOrder) return { valid: false as const, message: `Spend $${minOrder.toFixed(2)} to use this code.` };
      return { valid: true as const, code: coupon.code, discountType: coupon.type, value: Number(coupon.value) };
    }),
    createSession: protectedProcedure.input(z.object({ orderId: z.string(), total: z.number() })).mutation(async ({ ctx, input }) => {
      if (!ctx.user.email) throw new Error("A customer email is required for checkout");
      const origin = ctx.req.headers.origin ?? "http://localhost:3000";
      return createCheckoutSession({ userId: ctx.user.id, email: ctx.user.email, name: ctx.user.name, orderId: input.orderId, total: input.total, origin });
    }),
    myOrders: protectedProcedure.query(async ({ ctx }) => { const db = await getDb(); if (!db) return []; return db.select().from(orders).where(eq(orders.userId, ctx.user.id)).orderBy(desc(orders.createdAt)); }),
    verifySession: protectedProcedure.input(z.object({ sessionId: z.string().min(10), orderNumber: z.string().min(1) })).query(async ({ ctx, input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); const order = await db.select().from(orders).where(and(eq(orders.orderNumber, input.orderNumber), eq(orders.userId, ctx.user.id))).limit(1); if (!order[0]) throw new Error("Order not found"); const session = await verifyCheckoutSession(input.sessionId); const verified = session.payment_status === "paid" && session.metadata?.order_id === input.orderNumber && session.client_reference_id === String(ctx.user.id); return { verified, orderNumber: order[0].orderNumber, paymentStatus: order[0].paymentStatus, total: order[0].total }; }),
  }),
  admin: router({
    salesReport: adminProcedure.query(async () => { const db = await getDb(); if (!db) return []; return db.select({ month: sql<string>`DATE_FORMAT(${orders.createdAt}, '%Y-%m')`, sales: sql<number>`COALESCE(SUM(${orders.total}), 0)`, orders: sql<number>`COUNT(*)` }).from(orders).where(eq(orders.paymentStatus, "paid")).groupBy(sql`DATE_FORMAT(${orders.createdAt}, '%Y-%m')`).orderBy(sql`DATE_FORMAT(${orders.createdAt}, '%Y-%m')`); }),
    metrics: adminProcedure.query(async () => {
      const db = await getDb(); if (!db) return { totalOrders: 0, totalSales: 0, pendingOrders: 0, totalProducts: 0 };
      const [orderCount, sales, pending, productCount] = await Promise.all([
        db.select({ count: sql<number>`count(*)` }).from(orders),
        db.select({ total: sql<number>`coalesce(sum(${orders.total}), 0)` }).from(orders).where(eq(orders.paymentStatus, "paid")),
        db.select({ count: sql<number>`count(*)` }).from(orders).where(eq(orders.status, "pending")),
        db.select({ count: sql<number>`count(*)` }).from(products),
      ]);
      return { totalOrders: Number(orderCount[0]?.count ?? 0), totalSales: Number(sales[0]?.total ?? 0), pendingOrders: Number(pending[0]?.count ?? 0), totalProducts: Number(productCount[0]?.count ?? 0) };
    }),
    products: adminProcedure.query(async () => { const db = await getDb(); if (!db) return []; return db.select().from(products).orderBy(desc(products.createdAt)); }),
    createProduct: adminProcedure.input(z.object({ slug: z.string().min(2), name: z.string().min(2), description: z.string().default(""), category: z.string().min(2), brand: z.string().optional(), price: z.number().nonnegative(), compareAtPrice: z.number().nonnegative().optional(), images: z.array(z.string()).default([]), featured: z.boolean().default(false), bestSeller: z.boolean().default(false) })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(products).values({ slug: input.slug, name: input.name, description: input.description, category: input.category, brand: input.brand ?? null, price: input.price.toFixed(2), compareAtPrice: input.compareAtPrice?.toFixed(2) ?? null, images: JSON.stringify(input.images), featured: input.featured, bestSeller: input.bestSeller, active: true }); return { success: true as const }; }),
    updateProduct: adminProcedure.input(z.object({ id: z.number(), name: z.string().min(2).optional(), description: z.string().optional(), category: z.string().min(2).optional(), price: z.number().nonnegative().optional(), active: z.boolean().optional(), featured: z.boolean().optional(), bestSeller: z.boolean().optional() })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); const { id, price, ...rest } = input; await db.update(products).set({ ...rest, ...(price === undefined ? {} : { price: price.toFixed(2) }) }).where(eq(products.id, id)); return { success: true as const }; }),
    archiveProduct: adminProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.update(products).set({ active: false }).where(eq(products.id, input.id)); return { success: true as const }; }),
    createVariant: adminProcedure.input(z.object({ productId: z.number(), sku: z.string().min(2), size: z.string().min(1), color: z.string().min(1), stock: z.number().int().min(0) })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.insert(productVariants).values({ ...input, reserved: 0, sold: 0 }); return { success: true as const }; }),
    updateVariantStock: adminProcedure.input(z.object({ id: z.number(), stock: z.number().int().min(0) })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.update(productVariants).set({ stock: input.stock }).where(eq(productVariants.id, input.id)); return { success: true as const }; }),
    updateVariant: adminProcedure.input(z.object({ id: z.number(), sku: z.string().min(2), size: z.string().min(1), color: z.string().min(1), stock: z.number().int().min(0) })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); await db.update(productVariants).set({ sku: input.sku, size: input.size, color: input.color, stock: Math.max(input.stock, 0) }).where(eq(productVariants.id, input.id)); return { success: true as const }; }),
    deleteVariant: adminProcedure.input(z.object({ id: z.number() })).mutation(async ({ input }) => { const db = await getDb(); if (!db) throw new Error("Database unavailable"); const carts = await db.select({ id: cartItems.id }).from(cartItems).where(eq(cartItems.variantId, input.id)).limit(1); const items = await db.select({ id: orderItems.id }).from(orderItems).where(eq(orderItems.variantId, input.id)).limit(1); if (carts[0] || items[0]) throw new TRPCError({ code: "CONFLICT", message: "Variant is referenced by an active cart or order and cannot be deleted." }); await db.delete(productVariants).where(eq(productVariants.id, input.id)); return { success: true as const }; }),
    orders: adminProcedure.query(() => getAdminOrderQueue()),
    lowStock: adminProcedure.input(z.object({ threshold: z.number().int().min(0).max(100).default(5) })).query(({ input }) => getLowStockVariants(input.threshold)),
    updateOrderStatus: adminProcedure.input(z.object({ orderId: z.number(), status: z.enum(["pending", "confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered", "cancelled", "return_requested", "returned", "refund_issued"]) })).mutation(async ({ input }) => {
      const db = await getDb(); if (!db) throw new Error("Database unavailable");
      const rows = await db.select().from(orders).where(eq(orders.id, input.orderId)).limit(1); const order = rows[0];
      if (!order) throw new Error("Order not found");
      if (!isValidOrderStatusTransition(order.status, input.status)) throw new TRPCError({ code: "BAD_REQUEST", message: `Cannot transition ${order.status} to ${input.status}` });
      await db.update(orders).set({ status: input.status }).where(eq(orders.id, input.orderId));
      await db.insert(orderStatusHistory).values({ orderId: input.orderId, status: input.status, note: "Updated by admin" });
      await notifyOrderStatus({ status: input.status.toUpperCase(), to: order.email, customerName: order.customerName, orderNumber: order.orderNumber, total: Number(order.total) });
      return { success: true as const };
    }),
  }),
});

export type AppRouter = typeof appRouter;
