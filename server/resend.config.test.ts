import { describe, expect, it } from "vitest";

describe("Resend configuration", () => {
  it("authenticates against the Resend domains endpoint without exposing the key", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    expect(apiKey, "RESEND_API_KEY must be configured").toBeTruthy();
    expect(fromEmail, "RESEND_FROM_EMAIL must be configured").toBeTruthy();

    const response = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    expect(response.status, "Resend rejected the configured API key").toBe(200);
    expect(fromEmail).toMatch(/@/);
  }, 15_000);
});
