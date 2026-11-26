import type { PortfolioCategory, PortfolioProject } from '../data/siteData';

export interface EnquiryFormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  projectDetails: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: PortfolioCategory
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateEnquiryForm(values: EnquiryFormValues): {
  isValid: boolean;
  errors: EnquiryFormErrors;
} {
  const errors: EnquiryFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailTrimmed = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailTrimmed || !emailPattern.test(emailTrimmed)) {
    errors.email = 'Enter a valid email address.';
  }

  const digits = normalizePhoneDigits(values.phone);
  if (digits.length < 9 || digits.length > 15) {
    errors.phone = 'Enter a valid phone or WhatsApp number.';
  }

  if (!values.service.trim()) {
    errors.service = 'Select the service you are interested in.';
  }

  if (!values.budget.trim()) {
    errors.budget = 'Select an estimated project scope or quote preference.';
  }

  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 12) {
    errors.projectDetails = 'Share a brief overview of your project goals (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatEnquiryMessage(context?: Partial<EnquiryFormValues>): string {
  const lines: string[] = [
    'Hello Infinity Software Solutions,',
    'I would like to discuss a project inquiry.',
  ];

  if (context?.name?.trim()) {
    lines.push(`Name: ${context.name.trim()}`);
  }
  if (context?.email?.trim()) {
    lines.push(`Email: ${context.email.trim()}`);
  }
  if (context?.phone?.trim()) {
    lines.push(`Phone / WhatsApp: ${context.phone.trim()}`);
  }
  if (context?.service?.trim()) {
    lines.push(`Service Interested In: ${context.service.trim()}`);
  }
  if (context?.budget?.trim()) {
    lines.push(`Project Budget / Scope: ${context.budget.trim()}`);
  }
  if (context?.projectDetails?.trim()) {
    lines.push(`Project Details: ${context.projectDetails.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  context?: Partial<EnquiryFormValues>
): string {
  const cleanNumber = normalizePhoneDigits(whatsappNumber);
  const message = encodeURIComponent(formatEnquiryMessage(context));
  return `https://wa.me/${cleanNumber}?text=${message}`;
}

export function buildMailtoUrl(
  recipientEmail: string,
  context?: Partial<EnquiryFormValues>
): string {
  const serviceLabel = context?.service?.trim() || 'New Project Inquiry';
  const subject = encodeURIComponent(`Project Inquiry: ${serviceLabel} — Infinity Software Solutions`);
  const body = encodeURIComponent(formatEnquiryMessage(context));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function generateEnquiryReference(now: Date = new Date()): string {
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = String(now.getTime()).slice(-4);
  return `ISS-${y}${m}${d}-${suffix}`;
}
