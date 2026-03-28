import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.ts";

const app = new Hono();

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

app.use("*", logger(console.log));
app.use("/*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization", "apikey", "x-client-info"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
}));

// ── Health ─────────────────────────────────────────────────────────────────
app.get("/make-server-d16f6aa2/health", (c) => c.json({ status: "ok" }));

// ── Public: fetch all site content ────────────────────────────────────────
app.get("/make-server-d16f6aa2/content", async (c) => {
  try {
    const items = await kv.getByPrefix("fm_content:");
    const content: Record<string, unknown> = {};
    for (const item of items) {
      const key = item.key.replace("fm_content:", "");
      try {
        content[key] = JSON.parse(item.value);
      } catch {
        content[key] = item.value;
      }
    }
    return c.json({ content });
  } catch (e) {
    console.log("Fetch content error:", e);
    return c.json({ error: String(e) }, 500);
  }
});

// ── Public: get site logo ──────────────────────────────────────────────────
app.get("/make-server-d16f6aa2/logo", async (c) => {
  try {
    const item = await kv.get("fm_logo");
    return c.json({ logoUrl: item?.value ?? null });
  } catch (e) {
    console.log("Get logo error:", e);
    return c.json({ logoUrl: null });
  }
});

Deno.serve(app.fetch);