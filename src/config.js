// WhatsApp number that receives demo requests, injected at build time.
// Set VITE_WHATSAPP_NUMBER (country code + number, e.g. 919876543210); CI reads it from the
// repo's WHATSAPP_NUMBER Actions variable. Anything that isn't a digit is stripped.
const digits = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
// wa.me needs the country code; treat a bare 10-digit number as Indian (+91).
export const WHATSAPP_NUMBER = digits.length === 10 ? `91${digits}` : digits;

if (!WHATSAPP_NUMBER) {
  console.warn('VITE_WHATSAPP_NUMBER is not set: the demo form will open WhatsApp without a recipient.');
}
