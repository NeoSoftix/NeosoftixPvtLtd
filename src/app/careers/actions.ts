"use server";

import { sendContactEmail } from "@/lib/mailer";
import { experienceOptions, maxResumeBytes, positionTitle, resumeErrorMessage, resumeExtension } from "./application";

function normalizeIndianPhone(input: string) {
  const compact = input.replace(/[\s()-]/g, "");
  const match = /^(?:\+?91|0)?(\d{10})$/.exec(compact);
  return match ? `+91 ${match[1]}` : null;
}

export async function submitApplication(form: FormData) {
  const name = String(form.get("fullName") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const phoneInput = String(form.get("phone") ?? "");
  const phone = phoneInput.length <= 20 ? normalizeIndianPhone(phoneInput) : null;
  const position = form.get("position");
  const experience = String(form.get("experience") ?? "");
  const resume = form.get("resume");

  if (
    !name || name.length > 100 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    position !== positionTitle || (experience && !experienceOptions.includes(experience))
  ) {
    return { error: "Please check your name, email, position, and experience." };
  }

  if (!phone) {
    return { error: "Please enter a valid 10-digit Indian phone number. A leading 0 or +91 is optional." };
  }

  if (!(resume instanceof File) || !resume.size || resume.size > maxResumeBytes) {
    return { error: resumeErrorMessage };
  }

  const extension = resumeExtension(resume);
  const content = Buffer.from(await resume.arrayBuffer());
  const signature = content.subarray(0, 8).toString("hex");
  const validSignature =
    (extension === "pdf" && signature.startsWith("255044462d")) ||
    (extension === "doc" && signature === "d0cf11e0a1b11ae1") ||
    (extension === "docx" && signature.startsWith("504b0304"));

  if (!validSignature) return { error: resumeErrorMessage };

  try {
    await sendContactEmail({
      to: "neosoftix@gmail.com",
      subject: `Careers Application: ${positionTitle}`,
      replyTo: email,
      fields: { "Full Name": name, Email: email, Phone: phone, Position: position, Experience: experience },
      attachment: { filename: `resume.${extension}`, content },
    });
    return { success: true };
  } catch (error) {
    const smtpError = error as { code?: string; responseCode?: number; command?: string };
    console.error("Careers email delivery failed", {
      configured: Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD),
      code: smtpError?.code,
      responseCode: smtpError?.responseCode,
      command: smtpError?.command,
    });
    return { error: "We couldn't send your application. Please try again later." };
  }
}
