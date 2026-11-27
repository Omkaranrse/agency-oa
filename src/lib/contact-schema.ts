export const PROJECT_TYPES = [
  "Websites & Digital Experiences",
  "Custom Software & Applications",
  "AI & Business Automation",
  "Product Design & MVP Development",
] as const;

export const BUDGET_RANGES = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000+",
  "To be determined",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediate (2–4 weeks)",
  "1–2 months",
  "3–6 months",
  "Flexible / Exploratory",
] as const;

export interface ContactPayload {
  name: string;
  email: string;
  businessName: string;
  country: string;
  projectType: string;
  budgetRange: string;
  expectedTimeline: string;
  projectDescription: string;
  website?: string; // honeypot
  formLoadedAt?: number;
}

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(
  data: Partial<ContactPayload>
): { valid: true; normalized: ContactPayload } | { valid: false; errors: ContactFieldErrors } {
  const errors: ContactFieldErrors = {};

  const name = (data.name ?? "").trim();
  const email = (data.email ?? "").trim();
  const businessName = (data.businessName ?? "").trim();
  const country = (data.country ?? "").trim();
  const projectType = (data.projectType ?? "").trim();
  const budgetRange = (data.budgetRange ?? "").trim();
  const expectedTimeline = (data.expectedTimeline ?? "").trim();
  const projectDescription = (data.projectDescription ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your full name (2–100 characters).";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid work or personal email address.";
  }

  if (businessName.length < 2 || businessName.length > 120) {
    errors.businessName = "Please enter your business or organization name.";
  }

  if (country.length < 2 || country.length > 80) {
    errors.country = "Please enter your country.";
  }

  if (!PROJECT_TYPES.includes(projectType as (typeof PROJECT_TYPES)[number])) {
    errors.projectType = "Please select a project type.";
  }

  if (!BUDGET_RANGES.includes(budgetRange as (typeof BUDGET_RANGES)[number])) {
    errors.budgetRange = "Please select an estimated budget range.";
  }

  if (!TIMELINE_OPTIONS.includes(expectedTimeline as (typeof TIMELINE_OPTIONS)[number])) {
    errors.expectedTimeline = "Please select an expected timeline.";
  }

  if (projectDescription.length < 25 || projectDescription.length > 3000) {
    errors.projectDescription =
      "Please describe your project goals and scope (25–3000 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    normalized: {
      name,
      email,
      businessName,
      country,
      projectType,
      budgetRange,
      expectedTimeline,
      projectDescription,
      website: data.website ?? "",
      formLoadedAt: data.formLoadedAt,
    },
  };
}
