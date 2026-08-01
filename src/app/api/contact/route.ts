import { NextResponse } from "next/server";
import { Resend } from "resend";
import { SITE_URL } from "@/lib/site";
import {
  buildContactEmailBody,
  isHoneypotTriggered,
  validateContactPayload,
} from "@/lib/contact-validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;
const RESEND_TIMEOUT_MS = 10_000;
const RESUBMIT_WINDOW_MS = 15_000;

// Best-effort, per-instance duplicate-submission guard. Resets on cold
// start/restart and isn't shared across serverless instances — it is not a
// substitute for real abuse protection, just a cheap deterrent that needs no
// database.
const lastSubmissionByKey = new Map<string, number>();

function jsonError(status: number, body: Record<string, unknown>) {
  return NextResponse.json({ ok: false, ...body }, { status });
}

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    console.error("contact route: missing required environment configuration");
    return jsonError(500, { error: "server_misconfigured" });
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return jsonError(413, { error: "payload_too_large" });
  }

  const rawBody = await request.text();
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return jsonError(413, { error: "payload_too_large" });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonError(400, { error: "invalid_json" });
  }

  if (isHoneypotTriggered(parsedBody)) {
    return jsonError(400, { error: "validation_error", fieldErrors: {} });
  }

  const validation = validateContactPayload(parsedBody);
  if (!validation.ok) {
    return jsonError(400, {
      error: "validation_error",
      fieldErrors: validation.fieldErrors,
    });
  }

  const clientKey = getClientKey(request);
  const now = Date.now();
  const lastSubmission = lastSubmissionByKey.get(clientKey);
  if (lastSubmission && now - lastSubmission < RESUBMIT_WINDOW_MS) {
    return jsonError(429, { error: "rate_limited" });
  }
  lastSubmissionByKey.set(clientKey, now);

  const resend = new Resend(apiKey);
  const submittedAt = new Date().toISOString();
  const text = buildContactEmailBody(validation.data, {
    submittedAt,
    site: SITE_URL,
  });

  try {
    const result = await Promise.race([
      resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: validation.data.email,
        subject: `Website enquiry — ${validation.data.name}`,
        text,
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("resend_timeout")), RESEND_TIMEOUT_MS),
      ),
    ]);

    if (result.error || !result.data?.id) {
      console.error("contact route: delivery provider declined the message");
      return jsonError(502, { error: "delivery_failed" });
    }

    return NextResponse.json({ ok: true });
  } catch {
    console.error("contact route: delivery provider request failed or timed out");
    return jsonError(502, { error: "delivery_failed" });
  }
}
