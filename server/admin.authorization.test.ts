import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const context = (role: "user" | "admin"): TrpcContext => ({
  user: { id: 7, openId: "test-user", email: "customer@example.com", name: "Customer", loginMethod: "manus", role, createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
  req: { protocol: "https", headers: {} } as TrpcContext["req"],
  res: {} as TrpcContext["res"],
});

const unauthenticatedContext = (): TrpcContext => ({
  user: null,
  req: { protocol: "https", headers: {} } as TrpcContext["req"],
  res: {} as TrpcContext["res"],
});

describe("admin authorization", () => {
  it("rejects customer access before reading admin data", async () => {
    const caller = appRouter.createCaller(context("user"));
    await expect(caller.admin.metrics()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("rejects customer access to product and order mutations", async () => {
    const caller = appRouter.createCaller(context("user"));
    await expect(caller.admin.updateProduct({ id: 1, name: "Blocked" })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.admin.updateOrderStatus({ orderId: 1, status: "processing" })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("allows an admin request to pass authorization before database access", async () => {
    const caller = appRouter.createCaller(context("admin"));
    await expect(caller.admin.metrics()).resolves.toMatchObject({ totalOrders: expect.any(Number), totalProducts: expect.any(Number) });
  });

  it("rejects unauthenticated access to customer-only commerce procedures", async () => {
    const caller = appRouter.createCaller(unauthenticatedContext());
    await expect(caller.account.orders()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(caller.cart.list()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(caller.wishlist.list()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(caller.reviews.submit({ productId: 1, orderId: 1, rating: 5, body: "A verified purchase review." })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    await expect(caller.checkout.createDraftOrder({ items: [], address: { fullName: "Customer", phone: "555", line1: "1 Main", city: "New York", state: "NY", postalCode: "10001", country: "US" } })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });
});
