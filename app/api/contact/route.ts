import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/site-content";

/** Resend requires Node (not Edge). */
export const runtime = "nodejs";

const MAX = { name: 200, email: 320, company: 200, phone: 40, message: 10000 };

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const o = body as Record<string, unknown>;
  const honeypot = typeof o.website === "string" ? o.website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof o.name === "string" ? o.name.trim() : "";
  const email = typeof o.email === "string" ? o.email.trim() : "";
  const company = typeof o.company === "string" ? o.company.trim() : "";
  const phone = typeof o.phone === "string" ? o.phone.trim() : "";
  const message = typeof o.message === "string" ? o.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (name.length > MAX.name || email.length > MAX.email || message.length > MAX.message) {
    return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
  }
  if (company.length > MAX.company || phone.length > MAX.phone) {
    return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return NextResponse.json(
      {
        error:
          "The contact form is not configured on this server yet. Please email us directly or try again later.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const to = siteConfig.email;

  const textLines = [
    `New message from the QuantScape website contact form.`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    phone ? `Phone: ${phone}` : null,
    ``,
    `Message:`,
    message,
  ].filter((line): line is string => line !== null);

  const htmlParts = [
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>`,
    company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : "",
    phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : "",
    `<p><strong>Message:</strong></p>`,
    `<p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
  ].filter(Boolean);

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `Website contact: ${name}`,
    text: textLines.join("\n"),
    html: `<!DOCTYPE html><html><body>${htmlParts.join("")}</body></html>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    const hint =
      error.message?.toLowerCase().includes("domain") ||
      error.message?.toLowerCase().includes("verify") ||
      error.name === "validation_error"
        ? "Check that your domain and sender address are verified in the Resend dashboard."
        : "Please try again in a moment or email us directly.";
    return NextResponse.json(
      { error: `Could not send message. ${hint}` },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
