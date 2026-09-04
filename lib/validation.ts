export type ContactFormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
  timeline: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData) {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (!data.name.trim()) errors.name = "Name is required.";
  else if (data.name.length > 120) errors.name = "Name is too long.";

  if (!data.email.trim()) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(data.email) || data.email.length > 254) {
    errors.email = "Enter a valid email address.";
  }

  if (data.phone && data.phone.length > 40) errors.phone = "Phone number is too long.";
  if (data.company && data.company.length > 160) errors.company = "Company name is too long.";

  if (!data.projectType.trim()) errors.projectType = "Select a project type.";

  if (!data.description.trim()) errors.description = "Tell us a little about the project.";
  else if (data.description.length > 4000) errors.description = "Please keep this under 4000 characters.";

  if (!data.timeline.trim()) errors.timeline = "Select an expected timeline.";

  return errors;
}

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim().slice(0, 4000);
}

export function formatContactMessage(data: ContactFormData): string {
  const lines = [
    "New project inquiry — 360.Invo",
    "",
    `Name: ${sanitizeText(data.name)}`,
  ];
  if (data.company.trim()) lines.push(`Company: ${sanitizeText(data.company)}`);
  lines.push(`Email: ${sanitizeText(data.email)}`);
  if (data.phone.trim()) lines.push(`Phone: ${sanitizeText(data.phone)}`);
  lines.push(`Project Type: ${sanitizeText(data.projectType)}`);
  lines.push(`Timeline: ${sanitizeText(data.timeline)}`);
  lines.push("", "Project Description:", sanitizeText(data.description));
  return lines.join("\n");
}
