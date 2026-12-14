import cors from "cors";
import express from "express";
import { createNewsletterRouter } from "./routes/newsletter.js";

export function createApp(options = {}) {
  const app = express();

  const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
  app.use(
    cors({
      origin: allowedOrigin.split(",").map((o) => o.trim()),
      methods: ["GET", "POST"],
    })
  );

  app.use(express.json({ limit: "16kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "thendral-organics-api" });
  });

  app.use("/api/newsletter", createNewsletterRouter(options));

  app.use((err, _req, res, _next) => {
    console.error("Unhandled server error:", err);
    res.status(500).json({
      ok: false,
      error: "Internal server error.",
    });
  });

  return app;
}
