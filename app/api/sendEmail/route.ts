import { Resend } from "resend";
import { NextResponse } from "next/server";
import no from "../../../messages/no.json";
import en from "../../../messages/en.json";

export const dynamic = "force-dynamic"; // ✅ prevent Next.js from pre-evaluating this route at build

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const from = "Villo Utvikling <contact@villoutvikling.com>";
// The public business address (shown on the site, used as reply-to)
const ownerEmail = no.business.email;
// Where new requests are delivered: the private inbox, if set
const inboxEmail = process.env.FORWARD_TO_EMAIL || ownerEmail;

// Visitor input goes into an HTML email, so it must be escaped
const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const isText = (value: unknown, maxLength: number): value is string =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.length <= maxLength;

// Optional fields may be missing or empty
const isOptionalText = (value: unknown, maxLength: number) =>
  value === undefined ||
  (typeof value === "string" && value.length <= maxLength);

const oneLine = (text: string) => text.trim().replace(/\s+/g, " ");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// "bedrift.no" -> "https://bedrift.no". Only for things that look like an address.
const websiteLink = (website: string) => {
  if (!/^(https?:\/\/)?[^\s/]+\.[^\s]+$/i.test(website)) return null;
  return /^https?:\/\//i.test(website) ? website : `https://${website}`;
};

const emailLayout = (content: string) => `
  <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 24px; color: #333; background-color: #f9f9f9;">
    <div style="max-width: 600px; margin: auto; background: white; padding: 24px; border-radius: 8px; box-shadow: 0 5px 15px rgba(0,0,0,0.05);">
      ${content}
    </div>
  </div>
`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, business, email, phone, website, message, fax } = body;
    const packageId = body.package ?? "";

    // Honeypot: only bots fill in the hidden "fax" field. Pretend it worked.
    if (typeof fax === "string" && fax.trim() !== "") {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const packageNames = Object.fromEntries(
      no.packages.items.map((item) => [item.id, item.name])
    );

    if (
      !isText(name, 200) ||
      !isText(business, 200) ||
      !isText(email, 320) ||
      !emailPattern.test(email.trim()) ||
      !isOptionalText(phone, 40) ||
      !isOptionalText(website, 300) ||
      !(packageId === "" || Object.hasOwn(packageNames, packageId)) ||
      !isText(message, 5000)
    ) {
      return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
    }

    if (!resend) {
      console.error("Missing RESEND_API_KEY in environment.");
      return NextResponse.json(
        { error: "Email service not configured." },
        { status: 503 }
      );
    }

    const lang = body.lang === "en" ? "en" : "no";
    const replyText = (lang === "en" ? en : no).contactForm.autoReply;
    const packageName = packageId ? packageNames[packageId] : "Not sure yet";
    const phoneText = phone?.trim() || "-";
    const websiteText = website?.trim() || "-";
    const link = website?.trim() ? websiteLink(website.trim()) : null;

    // Every field, in the order of the form
    const fields: [string, string][] = [
      ["Name", oneLine(name)],
      ["Business", oneLine(business)],
      ["Email", email.trim()],
      ["Phone", phoneText],
      ["Website", websiteText],
      ["Package", packageName],
      ["Language", lang === "en" ? "English (.com)" : "Norwegian (.no)"],
    ];

    const fieldRows = fields
      .map(([label, value]) => {
        let html = escapeHtml(value);
        if (label === "Email") {
          html = `<a href="mailto:${html}" style="color: #4a90e2;">${html}</a>`;
        }
        if (label === "Website" && link) {
          html = `<a href="${escapeHtml(link)}" style="color: #4a90e2;">${html}</a>`;
        }
        return `<p style="margin: 12px 0;"><strong>${label}:</strong> ${html}</p>`;
      })
      .join("");

    // Resend returns { error } instead of throwing when sending fails
    const { data, error } = await resend.emails.send({
      from,
      to: inboxEmail,
      subject: `Website check: ${oneLine(business)} (${oneLine(name)})`,
      replyTo: email.trim(),
      text: `${fields.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nMessage:\n${message.trim()}`,
      html: emailLayout(`
        <h2 style="margin-top: 0; font-size: 20px; color: #111;">📥 New website check request</h2>
        ${fieldRows}
        <p style="margin: 16px 0;"><strong>Message:</strong></p>
        <div style="white-space: pre-wrap; padding: 12px; border-left: 3px solid #eee; background-color: #fdfdfd; border-radius: 4px;">${escapeHtml(message.trim())}</div>
      `),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 502 }
      );
    }

    // Confirmation to the customer. It doesn't repeat their message, so the
    // form can't be used to send other text to someone else's inbox.
    // If it fails, the request still went through, so the visitor sees success.
    const greeting = replyText.greeting.replace("{name}", oneLine(name));
    const reply = await resend.emails.send({
      from,
      to: email.trim(),
      subject: replyText.subject,
      replyTo: ownerEmail,
      text: [
        greeting,
        ...replyText.paragraphs,
        `${replyText.signOff}\n${replyText.signature}`,
        replyText.notice,
      ].join("\n\n"),
      html: emailLayout(`
        <p style="margin: 0 0 16px;">${escapeHtml(greeting)}</p>
        ${replyText.paragraphs
          .map((paragraph) => `<p style="margin: 0 0 16px;">${escapeHtml(paragraph)}</p>`)
          .join("")}
        <p style="margin: 24px 0 0;">${escapeHtml(replyText.signOff)}<br><strong>${escapeHtml(replyText.signature)}</strong></p>
        <hr style="margin: 32px 0 16px; border: none; border-top: 1px solid #eee;" />
        <p style="font-size: 12px; color: #888; text-align: center;">${escapeHtml(replyText.notice)}</p>
      `),
    });
    if (reply.error) console.error("Resend auto-reply error:", reply.error);

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
