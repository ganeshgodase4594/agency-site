import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "hello@8corelabs.com";
const FROM_EMAIL =
  process.env.FROM_EMAIL || "8Core Labs Contact <onboarding@resend.dev>";

type ContactBody = {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
};

function validate(body: ContactBody): string | null {
  if (!body.name || typeof body.name !== "string" || body.name.trim().length < 2)
    return "Name is required (at least 2 characters).";
  if (!body.email || typeof body.email !== "string") return "Email is required.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(body.email)) return "Please provide a valid email.";
  if (!body.projectType || typeof body.projectType !== "string")
    return "Project type is required.";
  if (!body.message || typeof body.message !== "string" || body.message.trim().length < 10)
    return "Message is required (at least 10 characters).";
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactBody;
    const error = validate(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    if (!resend) {
      console.warn("RESEND_API_KEY is not set. Add it to .env to enable contact form emails.");
      return NextResponse.json(
        { error: "Contact form is not configured. Please try again later or email us directly." },
        { status: 503 }
      );
    }

    const { name, email, projectType, message } = body;
    const subject = `[8Core Labs] New project: ${projectType} from ${name}`;
    const html = `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name!.trim())}</p>
      <p><strong>Email:</strong> ${escapeHtml(email!.trim())}</p>
      <p><strong>Project type:</strong> ${escapeHtml(projectType!.trim())}</p>
      <p><strong>Message:</strong></p>
      <pre style="white-space: pre-wrap; font-family: inherit;">${escapeHtml(message!.trim())}</pre>
      <p><em>Sent from 8Core Labs website contact form.</em></p>
    `;

    const { data, error: sendError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [CONTACT_EMAIL],
      replyTo: email!.trim(),
      subject,
      html,
    });

    if (sendError) {
      console.error("Resend error:", sendError);
      return NextResponse.json(
        { error: "Failed to send message. Please try again or email us directly." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
