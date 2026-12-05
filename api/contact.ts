// Vercel serverless function. Secrets come from environment variables only.
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

const contactLimiter =
  redisUrl && redisToken
    ? new Ratelimit({
        redis: new Redis({ url: redisUrl, token: redisToken }),
        limiter: Ratelimit.slidingWindow(5, "15 m"),
        prefix: "portfolio:contact",
        timeout: 15000,
      })
    : null;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 8 * 1024;

const json = (
  body: object,
  status: number,
  extraHeaders: Record<string, string> = {},
) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });

const clean = (value: unknown): string | null => {
  if (typeof value !== "string") return null;

  return [...value]
    .filter((character) => {
      const code = character.charCodeAt(0);
      return code > 31 || code === 9 || code === 10 || code === 13;
    })
    .join("")
    .trim();
};

const esc = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character] as string);

async function readJson(request: Request): Promise<unknown> {
  const declaredLength = request.headers.get("content-length");

  if (declaredLength !== null) {
    const length = Number(declaredLength);
    if (!Number.isSafeInteger(length) || length < 0 || length > MAX_BODY_BYTES) {
      throw new Error("BODY_TOO_LARGE");
    }
  }

  if (!request.body) throw new Error("INVALID_BODY");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error("BODY_TOO_LARGE");
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;

  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  return JSON.parse(text) as unknown;
}

export async function POST(request: Request): Promise<Response> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!key || !to) {
    return json({ error: "Contact service is not configured yet." }, 503);
  }

  if (!contactLimiter) {
    return json({ error: "Contact service is temporarily unavailable." }, 503);
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json({ error: "Content-Type must be application/json." }, 415);
  }

  let body: unknown;

  try {
    body = await readJson(request);
  } catch (error) {
    if (error instanceof Error && error.message === "BODY_TOO_LARGE") {
      return json({ error: "The submitted message is too large." }, 413);
    }

    return json({ error: "Invalid request." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "Invalid request." }, 400);
  }

  const fields = body as Record<string, unknown>;
  const website = clean(fields.website);

  // Honeypot: silently accept automated submissions without sending email.
  if (website === null) {
    return json({ error: "Please check the form fields." }, 400);
  }
  if (website.length > 0) {
    return json({ ok: true }, 200);
  }

  const name = clean(fields.name);
  const email = clean(fields.email);
  const subject = clean(fields.subject);
  const message = clean(fields.message);

  if (
    name === null || name.length < 2 || name.length > 100 ||
    email === null || email.length > 254 || !emailRe.test(email) ||
    subject === null || subject.length < 3 || subject.length > 150 ||
    message === null || message.length < 10 || message.length > 4000
  ) {
    return json({ error: "Please check the form fields." }, 400);
  }

  // Vercel supplies and overwrites this header with the client IP.
  const forwardedIp = request.headers.get("x-forwarded-for");
  const clientIp = forwardedIp?.split(",")[0]?.trim() ?? "";

  if (!clientIp || isIP(clientIp) === 0) {
    return json({ error: "The contact service is temporarily unavailable." }, 503);
  }

  const identifier = createHash("sha256").update(clientIp).digest("hex");

  try {
    const rateLimit = await contactLimiter.limit(identifier);

    // A timeout is not permission to proceed: fail closed.
    if (rateLimit.reason === "timeout") {
      return json({ error: "The contact service is temporarily unavailable." }, 503);
    }

    if (!rateLimit.success) {
      const retryAfter = Math.max(1, Math.ceil((rateLimit.reset - Date.now()) / 1000));
      return json(
        { error: "Too many messages. Please try again later." },
        429,
        { "Retry-After": String(retryAfter) },
      );
    }
  } catch {
    // Redis errors must never disable the rate limit.
    return json({ error: "The contact service is temporarily unavailable." }, 503);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio: ${subject.replace(/[\r\n]+/g, " ")}`,
        html: `<p><strong>${esc(name)}</strong> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });

    if (!response.ok) {
      // Avoid exposing provider response details to visitors.
      return json(
        { error: "The email provider could not accept the message. Please try again later." },
        502,
      );
    }

    return json({ ok: true }, 200);
  } catch {
    return json(
      { error: "The email service is temporarily unavailable. Please try again later." },
      502,
    );
  }
}
