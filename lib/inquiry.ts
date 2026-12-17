export const INQUIRY_TYPES = [
  "website",
  "internal-tool",
  "scan",
  "other",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export function isInquiryType(value: string): value is InquiryType {
  return (INQUIRY_TYPES as readonly string[]).includes(value);
}
