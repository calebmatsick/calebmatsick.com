import type { APIEvent } from "@solidjs/start/server";

const ALLOWED_TOPICS = new Set(["General", "Security", "Projects", "Other"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_SUBMIT_DELAY_MS = 1500;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

const json = (data: Record<string, unknown>, status = 200): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const getEnv = (event: APIEvent, key: string): string | undefined => {
  const cfEnv = (
    event.nativeEvent as {
      context?: { cloudflare?: { env?: Record<string, string | undefined> } };
    }
  )?.context?.cloudflare?.env;

  if (cfEnv && typeof cfEnv[key] === "string") {
    return cfEnv[key];
  }

  if (typeof process !== "undefined" && typeof process.env[key] === "string") {
    return process.env[key];
  }

  return undefined;
};

const escapeHtml = (value: string): string =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export async function POST(event: APIEvent): Promise<Response> {
  let body: ContactPayload;
  try {
    body = (await event.request.json()) as ContactPayload;
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  if (!body || typeof body !== "object") {
    return json({ error: "Invalid request body." }, 400);
  }

  // Honeypot field: silently succeed without emailing
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return json({ ok: true }, 200);
  }

  // Minimum fill-time check to filter instant bot submissions
  if (
    typeof body.startedAt === "number" &&
    Number.isFinite(body.startedAt) &&
    Date.now() - body.startedAt < MIN_SUBMIT_DELAY_MS
  ) {
    return json({ error: "Please take a moment before submitting." }, 400);
  }

  const name =
    typeof body.name === "string"
      ? body.name.replace(/[\r\n]+/g, " ").trim()
      : "";
  const email =
    typeof body.email === "string"
      ? body.email.replace(/[\r\n]+/g, "").trim()
      : "";
  const rawTopic = typeof body.topic === "string" ? body.topic.trim() : "";
  const topic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : "General";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 1 || name.length > 100) {
    return json(
      { error: "Please enter your name (100 characters or fewer)." },
      400
    );
  }

  if (email.length < 3 || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }

  if (message.length < 10 || message.length > 5000) {
    return json(
      { error: "Please write a message between 10 and 5,000 characters." },
      400
    );
  }

  const apiKey = getEnv(event, "RESEND_API_KEY");
  const toEmail = getEnv(event, "CONTACT_TO_EMAIL");
  const fromEmail =
    getEnv(event, "CONTACT_FROM_EMAIL") ||
    "Contact Form <contact@calebmatsick.com>";

  if (!apiKey || !toEmail) {
    console.warn(
      "[api/contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL environment variable."
    );
    return json(
      {
        error:
          "The contact form isn't configured yet. Please check back soon or connect via the Links page.",
      },
      503
    );
  }

  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1c2024; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #2d5a3d;">New Contact Form Message</h2>
      <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin: 4px 0 16px;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
      <div style="padding: 14px 16px; background: #f6f4f1; border-left: 3px solid #2d5a3d; border-radius: 6px; white-space: normal;">
        ${escapeHtml(message).replace(/\r?\n/g, "<br />")}
      </div>
    </div>
  `.trim();

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[calebmatsick.com] ${topic}: Message from ${name}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text().catch(() => "");
      console.error(
        `[api/contact] Resend API error (${resendResponse.status}): ${errorText}`
      );
      return json(
        {
          error:
            "Unable to send your message right now. Please try again shortly.",
        },
        502
      );
    }

    return json({ ok: true }, 200);
  } catch (err) {
    console.error("[api/contact] Network error sending via Resend:", err);
    return json(
      {
        error:
          "Unable to send your message right now. Please try again shortly.",
      },
      502
    );
  }
}
