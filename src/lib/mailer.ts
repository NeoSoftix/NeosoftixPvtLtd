import "server-only";
import nodemailer from "nodemailer";

const RECEIVER_EMAIL = process.env.CONTACT_RECEIVER_EMAIL || "neosoftix@gmail.com";

function getTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

type ContactEmail = {
  subject: string;
  fields: Record<string, string>;
  replyTo?: string;
  to?: string;
  attachment?: { filename: string; content: Buffer };
};

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function sendContactEmail({ subject, fields, replyTo, to = RECEIVER_EMAIL, attachment }: ContactEmail) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    throw new Error(
      "Email is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD in your environment."
    );
  }

  const rows = Object.entries(fields)
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;font-weight:bold;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 12px;">${escapeHtml(
          value
        ).replace(/\n/g, "<br/>")}</td></tr>`
    )
    .join("");

  const transporter = getTransporter();

  await transporter.sendMail({
    from: `"NeoSoftix Website" <${process.env.GMAIL_USER}>`,
    to,
    replyTo: replyTo || undefined,
    subject,
    attachments: attachment ? [attachment] : undefined,
    html: `<table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">${rows}</table>`,
  });
}
