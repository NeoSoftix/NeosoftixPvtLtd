export const positionTitle = "QA Tester";
export const experienceOptions = ["Fresher", "Less than 1 year", "1–2 years", "2–4 years", "4+ years"];
export const maxResumeBytes = 5 * 1024 * 1024;
export const resumeErrorMessage = "Choose a PDF, DOC, or DOCX file up to 5 MB.";

export function resumeExtension(file: File) {
  return file.name.match(/\.(pdf|docx?)$/i)?.[1].toLowerCase();
}
