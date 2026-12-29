export interface BookingWhatsAppData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  country?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  preferredRoom: string;
  specialRequest?: string;
}

const DEFAULT_WHATSAPP_NUMBER = '212671838008';

function sanitizePhoneDigits(value: string | undefined): string {
  return (value ?? '').replace(/\D/g, '');
}

const envWhatsAppNumber = sanitizePhoneDigits(import.meta.env.VITE_WHATSAPP_NUMBER);

/**
 * Centralized official WhatsApp number (digits only, URL-compatible).
 * Reads from VITE_WHATSAPP_NUMBER and falls back to the official Dar Randigaba number.
 */
export const OFFICIAL_WHATSAPP_NUMBER = envWhatsAppNumber || DEFAULT_WHATSAPP_NUMBER;

/**
 * Human-readable display format for the official WhatsApp number.
 */
export const OFFICIAL_WHATSAPP_DISPLAY = '+212 6 71 83 80 08';

function orNotProvided(value: string | undefined | null): string {
  const trimmed = (value ?? '').trim();
  return trimmed.length > 0 ? trimmed : 'Not provided';
}

/**
 * Formats the booking request into the official Dar Randigaba WhatsApp message template.
 */
export function formatBookingWhatsAppMessage(data: BookingWhatsAppData): string {
  const guestLabel = data.guests === 1 ? '1 Guest' : `${data.guests} Guests`;

  return [
    '*NEW BOOKING REQUEST*',
    '*DAR RANDIGABA*',
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '*PERSONAL INFORMATION*',
    '',
    `First Name: ${data.firstName.trim()}`,
    `Last Name: ${data.lastName.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone: ${orNotProvided(data.phone)}`,
    `Country: ${orNotProvided(data.country)}`,
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '*RESERVATION DETAILS*',
    '',
    `Check-in: ${data.checkIn.trim()}`,
    `Check-out: ${data.checkOut.trim()}`,
    `Number of Guests: ${guestLabel}`,
    `Preferred Room: ${orNotProvided(data.preferredRoom)}`,
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    '*SPECIAL REQUESTS*',
    '',
    orNotProvided(data.specialRequest),
    '',
    '━━━━━━━━━━━━━━━━━━',
    '',
    'Booking request submitted via the official Dar Randigaba website.'
  ].join('\n');
}

/**
 * Builds an official WhatsApp Click-to-Chat URL using encodeURIComponent().
 */
export function buildWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}`;
  const trimmedMessage = (message ?? '').trim();
  if (!trimmedMessage) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(trimmedMessage)}`;
}

/**
 * Opens a WhatsApp URL in a new tab using a browser-safe anchor trigger
 * without calling window.open directly.
 */
export function openWhatsAppUrl(url: string): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

/**
 * Returns today's local date in YYYY-MM-DD format for date comparisons.
 */
export function getLocalTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates that a YYYY-MM-DD string represents a real calendar date.
 */
export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}
