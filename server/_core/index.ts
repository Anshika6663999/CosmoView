import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.post("/api/consultations", async (req, res) => {
    const { name, contact, service, focus, format, message, consent, website } = req.body ?? {};
    if (typeof website === "string" && website.trim()) return res.status(202).json({ accepted: true });
    const services: Record<string, string> = {
      tarot: "Tarot reading",
      numerology: "Numerology report",
      forecast: "Daily or monthly report",
      focused: "Focused life-area report",
      live: "Live reading or telephone consultation",
      healing: "Healing or meditation session",
    };
    const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
    const safeName = clean(name, 80);
    const safeContact = clean(contact, 160);
    const safeFocus = clean(focus, 120);
    const safeFormat = clean(format, 80);
    const safeMessage = clean(message, 1000);
    if (!safeName || !safeContact || !Object.hasOwn(services, service) || consent !== "yes") {
      return res.status(400).json({ error: "Please check the required fields and try again." });
    }
    const apiUrl = process.env.MANUS_API_URL;
    const apiKey = process.env.MANUS_API_KEY;
    if (!apiUrl || !apiKey) return res.status(503).json({ error: "Consultation requests are temporarily unavailable." });
    const content = [
      `Name: ${safeName}`,
      `Contact: ${safeContact}`,
      `Service: ${services[service]}`,
      safeFocus ? `Area of focus: ${safeFocus}` : "",
      safeFormat ? `Preferred format: ${safeFormat}` : "",
      safeMessage ? `Message: ${safeMessage}` : "",
    ].filter(Boolean).join("\n");
    try {
      const upstream = await fetch(`${apiUrl.replace(/\/$/, "")}/webdevtoken.v1.WebDevService/SendNotification`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "connect-protocol-version": "1",
        },
        body: JSON.stringify({ title: "New Cosmoview consultation request", content }),
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) return res.status(502).json({ error: "We could not deliver your request. Please try again shortly." });
      return res.status(202).json({ accepted: true });
    } catch {
      return res.status(502).json({ error: "We could not deliver your request. Please try again shortly." });
    }
  });
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
