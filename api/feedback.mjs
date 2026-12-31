import { createHmac } from "node:crypto";
import { isIP } from "node:net";

const categories = new Set(["lesson", "audio", "bug", "idea"]);
export function parseReport(body) {
  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body) ||
    Object.keys(body).sort().join() !== "category,lesson,message,website" ||
    body.website !== "" ||
    !categories.has(body.category) ||
    !Number.isInteger(body.lesson) ||
    body.lesson < 0 ||
    body.lesson > 25 ||
    typeof body.message !== "string" ||
    body.message.length > 1000
  )
    return;
  const message = body.message.normalize("NFKC").trim().replace(/\r\n?/g, "\n");
  if (
    message.length < 10 ||
    message.length > 1000 ||
    /[\p{Cf}\x00-\x09\x0b-\x1f\x7f<>]|https?:|www\.|(?:[\p{L}\d-]+\.)+(?:com|vn|net|io|org|me|app|xyz|info|co|ly)\b|[\w.+-]+@[\w.-]+\.\w+|(?:\+?\d[ .-]?){9,}|(.)\1{8}|(\b[\p{L}\d]{2,}\s+)\2{4}/iu.test(
      message,
    ) ||
    new Set(message.toLowerCase().match(/[\p{L}\p{N}]/gu)).size < 4
  )
    return;
  return {
    p_category: body.category,
    p_lesson: body.lesson,
    p_message: message,
  };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const end = (status) => res.status(status).end();
  if (req.method !== "POST") return end(405);
  const h = req.headers;
  if (
    !["https://nihongoniva.vercel.app","https://mochi-n5-study.vercel.app"].includes(h.origin) ||
    h["sec-fetch-site"] !== "same-origin"
  )
    return end(403);
  if (
    !/^application\/json(?:;\s*charset=utf-8)?$/i.test(h["content-type"] ?? "")
  )
    return end(415);
  if (Number(h["content-length"]) > 5000) return end(413);
  const input = req.body;
  if (Buffer.byteLength(JSON.stringify(input ?? null)) > 5000) return end(413);
  const report = parseReport(input);
  if (!report) return end(422);
  const url = process.env.MOCHI_COUNTS_URL?.trim();
  const key = process.env.MOCHI_COUNTS_PUBLISHABLE?.trim();
  const token = process.env.MOCHI_FEEDBACK_TOKEN?.trim();
  // Use only the edge-provided address. Neither IP nor learner profile is sent to storage.
  const ip = h["x-vercel-forwarded-for"] ?? h["x-real-ip"];
  if (
    !isIP(ip ?? "") ||
    !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url) ||
    !key?.startsWith("sb_publishable_") ||
    !/^[a-f0-9]{64}$/.test(token)
  )
    return end(503);
  const day = Math.floor(Date.now() / 86400000);
  const sender = createHmac("sha256", token)
    .update(day + "|" + ip)
    .digest("hex");
  try {
    const response = await fetch(url + "/rest/v1/rpc/submit_mochi_feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({ ...report, p_sender: sender, p_token: token }),
      signal: AbortSignal.timeout(5000),
      redirect: "error",
    });
    if (!response.ok) return end(503);
    const status = await response.json();
    if (status === "ok") return end(204);
    if (status === "limit") return end(429);
    if (status === "duplicate") return end(409);
    return end(503);
  } catch {
    return end(503);
  }
}
