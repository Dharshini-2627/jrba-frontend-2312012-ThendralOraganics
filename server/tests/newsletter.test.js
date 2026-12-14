import assert from "node:assert/strict";
import http from "node:http";
import { describe, it } from "node:test";
import { createApp } from "../app.js";
import {
  buildAdminNotificationHtml,
  buildCustomerWelcomeHtml,
} from "../services/emailService.js";

function createInMemorySubscriberModel() {
  const store = [];
  let seq = 1;
  return {
    store,
    async findOne({ email }) {
      return store.find((s) => s.email === email) || null;
    },
    async create({ email, subscribedAt, source }) {
      if (store.some((s) => s.email === email)) {
        const err = new Error("Duplicate");
        err.code = 11000;
        throw err;
      }
      const doc = { _id: String(seq++), email, subscribedAt, source };
      store.push(doc);
      return doc;
    },
    async deleteOne({ _id }) {
      const idx = store.findIndex((s) => s._id === _id);
      if (idx !== -1) store.splice(idx, 1);
    },
  };
}

async function withServer(options, fn) {
  const app = createApp(options);
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

describe("Newsletter Subscription API", () => {
  it("subscribes a new email, stores it, and triggers admin & welcome emails", async () => {
    const model = createInMemorySubscriberModel();
    const sent = [];

    await withServer(
      {
        SubscriberModel: model,
        emailSender: async (payload) => {
          sent.push(payload);
        },
      },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "Customer@Example.com" }),
        });
        const data = await res.json();

        assert.equal(res.status, 201);
        assert.equal(data.ok, true);
        assert.equal(model.store.length, 1);
        assert.equal(model.store[0].email, "customer@example.com");
        assert.equal(sent.length, 1);
        assert.equal(sent[0].email, "customer@example.com");
      }
    );
  });

  it("rejects invalid email addresses with 400", async () => {
    const model = createInMemorySubscriberModel();
    await withServer(
      { SubscriberModel: model, emailSender: async () => {} },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "not-an-email" }),
        });
        const data = await res.json();
        assert.equal(res.status, 400);
        assert.equal(data.ok, false);
        assert.equal(model.store.length, 0);
      }
    );
  });

  it("prevents duplicate email subscriptions with 409", async () => {
    const model = createInMemorySubscriberModel();
    await withServer(
      { SubscriberModel: model, emailSender: async () => {} },
      async (baseUrl) => {
        const first = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "repeat@example.com" }),
        });
        assert.equal(first.status, 201);

        const second = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "REPEAT@example.com" }),
        });
        const data = await second.json();
        assert.equal(second.status, 409);
        assert.equal(data.code, "DUPLICATE_EMAIL");
        assert.equal(model.store.length, 1);
      }
    );
  });

  it("rolls back database record if email delivery fails", async () => {
    const model = createInMemorySubscriberModel();
    await withServer(
      {
        SubscriberModel: model,
        emailSender: async () => {
          throw new Error("Resend API error");
        },
      },
      async (baseUrl) => {
        const res = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "retry@example.com" }),
        });
        const data = await res.json();
        assert.equal(res.status, 502);
        assert.equal(data.ok, false);
        assert.equal(model.store.length, 0);
      }
    );
  });

  it("enforces rate limiting to prevent spam", async () => {
    const model = createInMemorySubscriberModel();
    await withServer(
      { SubscriberModel: model, emailSender: async () => {}, rateLimitMax: 2 },
      async (baseUrl) => {
        await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "a@example.com" }),
        });
        await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "b@example.com" }),
        });
        const third = await fetch(`${baseUrl}/api/newsletter/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "c@example.com" }),
        });
        assert.equal(third.status, 429);
      }
    );
  });

  it("renders branded admin and customer welcome HTML templates", () => {
    const adminHtml = buildAdminNotificationHtml({
      email: "buyer@example.com",
      subscribedAt: "2026-12-11T05:20:00.000Z",
    });
    assert.ok(adminHtml.includes("Thendral Organics"));
    assert.ok(adminHtml.includes("buyer@example.com"));

    const welcomeHtml = buildCustomerWelcomeHtml();
    assert.ok(welcomeHtml.includes("Fresh millet harvests"));
    assert.ok(welcomeHtml.includes("Wood-pressed oil batches"));
    assert.ok(welcomeHtml.includes("Traditional South Indian recipes"));
  });
});
