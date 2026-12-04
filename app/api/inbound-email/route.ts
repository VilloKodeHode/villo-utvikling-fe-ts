import { Resend } from "resend";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Email sent to the business address (e.g. post@villoutvikling.no) is
// received by Resend, which calls this webhook. We forward it to the
// private inbox in FORWARD_TO_EMAIL.
// Setup: Resend dashboard > Domains > enable receiving + add the MX record,
// then Webhooks > add <site>/api/inbound-email with the email.received event.

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(req: Request) {
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET;
  const forwardTo = process.env.FORWARD_TO_EMAIL;
  if (!resend || !webhookSecret || !forwardTo) {
    console.error("Inbound email: missing RESEND_API_KEY, RESEND_WEBHOOK_SECRET or FORWARD_TO_EMAIL.");
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const id = req.headers.get("svix-id");
  const timestamp = req.headers.get("svix-timestamp");
  const signature = req.headers.get("svix-signature");
  if (!id || !timestamp || !signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  // Check that the request really comes from Resend.
  // This needs the raw body, not re-serialized JSON.
  const payload = await req.text();
  let event;
  try {
    event = resend.webhooks.verify({
      payload,
      headers: { id, timestamp, signature },
      webhookSecret,
    });
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Other event types are not used here
  if (event.type !== "email.received") {
    return NextResponse.json({ ignored: true }, { status: 200 });
  }

  // A non-2xx answer makes Resend retry the webhook later
  const fail = (step: string, error: unknown) => {
    console.error(`Inbound email ${step} error:`, error);
    return NextResponse.json({ error: "Forward failed" }, { status: 502 });
  };

  const emailId = event.data.email_id;
  const received = await resend.emails.receiving.get(emailId);
  if (received.error) return fail("get", received.error);
  const email = received.data;

  // Inline images are already in the HTML, so only real attachments are added
  let attachments: { filename?: string; path: string }[] = [];
  if (email.attachments.length > 0) {
    const list = await resend.emails.receiving.attachments.list({ emailId });
    if (list.error) return fail("attachments", list.error);
    attachments = list.data.data
      .filter((file) => file.content_disposition !== "inline")
      .map((file) => ({ filename: file.filename, path: file.download_url }));
  }

  // We forward it ourselves instead of with emails.receiving.forward(),
  // so that "Reply" in the inbox goes to the sender and not back to us.
  const sender = `Fra: ${email.from}`;
  const { error } = await resend.emails.send(
    {
      // Must be on a domain verified for sending in Resend
      from: "Villo Utvikling <post@villoutvikling.no>",
      to: forwardTo,
      replyTo: email.reply_to?.length ? email.reply_to : email.from,
      subject: email.subject || "(uten emne)",
      text: `${sender}\n\n${email.text ?? ""}`,
      html: `<p style="font-size: 12px; color: #666;">${escapeHtml(sender)}</p>${
        email.html ?? `<pre style="white-space: pre-wrap;">${escapeHtml(email.text ?? "")}</pre>`
      }`,
      attachments: attachments.length > 0 ? attachments : undefined,
    },
    // Resend may call the webhook more than once for the same email
    { idempotencyKey: `forward-${emailId}` }
  );
  if (error) return fail("send", error);

  return NextResponse.json({ success: true }, { status: 200 });
}

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
