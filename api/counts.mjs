// This proxy does not forward visitor headers, IP addresses, cookies or arbitrary fields.
const allowed = new Set(["optin", "d1", "d7", "start", "complete"]);
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const end = (code) => res.status(code).end();
  if (req.method !== "POST") return end(405);
  if (
    !["https://nihongoniva.vercel.app","https://mochi-n5-study.vercel.app"].includes(req.headers.origin) ||
    req.headers["sec-fetch-site"] !== "same-origin"
  )
    return end(403);
  if (
    req.headers["content-type"] !== "application/json" ||
    Number(req.headers["content-length"]) > 90
  )
    return end(400);
  const body = req.body;
  if (!body || Object.keys(body).length !== 1 || !Array.isArray(body.events))
    return end(400);
  const events = body.events;
  if (
    !events.length ||
    events.length > 3 ||
    new Set(events).size !== events.length ||
    !events.every((e) => allowed.has(e)) ||
    events.filter((e) => !["start", "complete"].includes(e)).length > 1
  )
    return end(400);
  const url = process.env.MOCHI_COUNTS_URL,
    key = process.env.MOCHI_COUNTS_PUBLISHABLE;
  if (
    !/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(url) ||
    !key?.startsWith("sb_publishable_")
  )
    return end(503);
  try {
    const result = await fetch(url + "/rest/v1/rpc/count_mochi", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key },
      body: JSON.stringify({ events }),
      signal: AbortSignal.timeout(3500),
      redirect: "error",
    });
    return end(result.ok ? 204 : 503);
  } catch {
    return end(503);
  }
}
