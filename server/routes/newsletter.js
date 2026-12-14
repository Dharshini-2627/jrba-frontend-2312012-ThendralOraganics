import { Router } from "express";
import rateLimit from "express-rate-limit";
import { Subscriber } from "../models/Subscriber.js";
import { sendNewsletterEmails } from "../services/emailService.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createNewsletterRouter({
  SubscriberModel = Subscriber,
  emailSender = sendNewsletterEmails,
  rateLimitMax = 5,
} = {}) {
  const router = Router();

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: rateLimitMax,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      ok: false,
      error: "Too many subscription attempts. Please wait a few minutes and try again.",
    },
  });

  router.post("/subscribe", limiter, async (req, res) => {
    try {
      const rawEmail = req.body?.email;
      const email = String(rawEmail || "").trim().toLowerCase();

      if (!email || !EMAIL_REGEX.test(email)) {
        return res.status(400).json({
          ok: false,
          error: "Please enter a valid email address.",
        });
      }

      const existing = await SubscriberModel.findOne({ email });
      if (existing) {
        return res.status(409).json({
          ok: false,
          code: "DUPLICATE_EMAIL",
          error: "This email is already subscribed to Thendral Organics Harvest Notes.",
        });
      }

      const subscriber = await SubscriberModel.create({
        email,
        subscribedAt: new Date(),
        source: "website-newsletter",
      });

      try {
        await emailSender({
          email: subscriber.email,
          subscribedAt: subscriber.subscribedAt,
        });
      } catch (emailErr) {
        // Roll back DB record so the user can retry if email delivery failed
        await SubscriberModel.deleteOne({ _id: subscriber._id }).catch(() => {});
        console.error("Newsletter email delivery failed:", emailErr);
        return res.status(502).json({
          ok: false,
          error: "Subscription could not be completed because email delivery failed. Please try again shortly.",
        });
      }

      return res.status(201).json({
        ok: true,
        message: "Thank you for subscribing! Please check your inbox for our welcome note.",
        subscriber: {
          email: subscriber.email,
          subscribedAt: subscriber.subscribedAt,
        },
      });
    } catch (err) {
      if (err?.code === 11000) {
        return res.status(409).json({
          ok: false,
          code: "DUPLICATE_EMAIL",
          error: "This email is already subscribed to Thendral Organics Harvest Notes.",
        });
      }
      console.error("Newsletter subscription error:", err);
      return res.status(500).json({
        ok: false,
        error: "Something went wrong while subscribing. Please try again later.",
      });
    }
  });

  return router;
}
