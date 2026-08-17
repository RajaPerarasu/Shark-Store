import { beforeEach, describe, expect, it, vi } from "vitest";

const { sendOrderEmail } = vi.hoisted(() => ({ sendOrderEmail: vi.fn() }));
vi.mock("./email", () => ({ sendOrderEmail }));

import { notifyOrderStatus } from "./commerce";

describe("order notification dispatch", () => {
  beforeEach(() => sendOrderEmail.mockReset());

  it("dispatches the mapped lifecycle event and returns the provider result", async () => {
    sendOrderEmail.mockResolvedValue({ sent: true, id: "email_test_123" });
    const result = await notifyOrderStatus({ status: "SHIPPED", to: "customer@example.com", customerName: "Customer", orderNumber: "SK-1001" });
    expect(sendOrderEmail).toHaveBeenCalledWith(expect.objectContaining({ event: "shipped", to: "customer@example.com", orderNumber: "SK-1001" }));
    expect(result).toEqual({ sent: true, id: "email_test_123" });
  });
});
