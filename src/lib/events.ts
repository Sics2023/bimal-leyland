// Tiny event bridge so any button anywhere can open the enquiry dialog or the AI assistant without prop-drilling.
export const ENQUIRY_EVENT = "bl:open-enquiry";
export const ASSISTANT_EVENT = "bl:open-assistant";

export type EnquiryKind =
  | "Book a test drive"
  | "Get a quote"
  | "Book a service"
  | "Pick-up & drop service"
  | "Finance enquiry"
  | "General enquiry"
  | "Exchange / used vehicle"
  | "Insurance enquiry"
  | "Genuine parts enquiry";

export function openEnquiry(detail: { kind?: EnquiryKind; vehicle?: string } = {}) {
  if (typeof window !== "undefined")
    window.dispatchEvent(new CustomEvent(ENQUIRY_EVENT, { detail }));
}
export function openAssistant(prompt?: string) {
  if (typeof window !== "undefined")
    window.dispatchEvent(new CustomEvent(ASSISTANT_EVENT, { detail: { prompt } }));
}
