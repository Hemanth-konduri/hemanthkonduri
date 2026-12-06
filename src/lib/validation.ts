const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (
    !trimmed ||
    trimmed.length > 254 ||
    /[\r\n]/.test(trimmed) ||
    !EMAIL_REGEX.test(trimmed)
  ) {
    return null;
  }
  return trimmed.toLowerCase();
}

export function normalizeText(raw: unknown, maxLength: number): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > maxLength) return null;
  return trimmed;
}

export const DPDP_REQUEST_MAP = {
  access: { label: "Access My Data", section: "Section 11" },
  update: { label: "Correct / Update Data", section: "Section 12" },
  delete: { label: "Erase / Delete Data", section: "Section 12" },
  withdraw: { label: "Withdraw Consent", section: "Section 6" },
  grievance: { label: "Grievance Redressal", section: "Section 13" },
} as const;

export type DpdpRequestType = keyof typeof DPDP_REQUEST_MAP;
