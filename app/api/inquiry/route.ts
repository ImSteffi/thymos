import { NextResponse } from "next/server";

import { INQUIRY_TYPES, isInquiryType } from "@/lib/inquiry";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const NAME_MAX = 200;
const MESSAGE_MAX = 10000;
const PROJECT_LABELS: Record<(typeof INQUIRY_TYPES)[number], string> = {
  website: "Website",
  "internal-tool": "Internal tool",
  scan: "3D scan",
  other: "Other",
};

type InquiryBody = {
  name?: string;
  email?: string;
  project?: string;
  phone?: string;
  message?: string;
};

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "service_unavailable" }, { status: 503 });
  }

  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const project = String(body.project || "").trim();
  const phone = String(body.phone || "").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length > NAME_MAX) {
    return NextResponse.json({ error: "invalid_name" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }
  // Project type is optional: the /new contact form sends only name, email and message.
  if (project && !isInquiryType(project)) {
    return NextResponse.json({ error: "invalid_project" }, { status: 400 });
  }
  if (!message || message.length > MESSAGE_MAX) {
    return NextResponse.json({ error: "invalid_message" }, { status: 400 });
  }
  const projectLabel = isInquiryType(project) ? PROJECT_LABELS[project] : null;

  const to = process.env.INQUIRY_TO_EMAIL || "hello@thymos.ee";
  const from = process.env.INQUIRY_FROM_EMAIL || "Thymos <onboarding@resend.dev>";

  const text = [
    `Company: ${name}`,
    `Email: ${email}`,
    projectLabel ? `Project: ${projectLabel}` : null,
    phone ? `Phone: ${phone}` : null,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const resendRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: projectLabel ? `Project inquiry — ${projectLabel}` : "Project inquiry",
      text,
    }),
  });

  if (!resendRes.ok) {
    const detail = await resendRes.text();
    console.error("Resend error:", detail);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
