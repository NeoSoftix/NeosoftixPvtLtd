"use server";

import { sendContactEmail } from "@/lib/mailer";
import { experienceOptions, maxResumeBytes, positionTitle, resumeErrorMessage, resumeExtension } from "./application";

export async function submitApplication(form: FormData) {
  const name = String(form.get("fullName") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim();
  const position = form.get("position");
  const experience = String(form.get("experience") ?? "");
  const resume = form.get("resume");

  if (
    !name || name.length > 100 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^[\d ()-]{10,20}$/.test(phone) || phone.replace(/\D/g, "").length !== 10 ||
    position !== positionTitle || (experience && !experienceOptions.includes(experience))
  ) {
    return { error: "Please check your name, email, 10-digit phone number, and selected position." };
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
      fields: { "Full Name": name, Email: email, Phone: `+91 ${phone}`, Position: position, Experience: experience },
      attachment: { filename: `resume.${extension}`, content },
    });
    return { success: true };
  } catch {
    return { error: "We couldn't send your application. Please try again later." };
  }
}
