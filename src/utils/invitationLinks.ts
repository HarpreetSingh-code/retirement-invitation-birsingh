import type { InvitationEventConfig } from '../config/eventConfig';

/**
 * Format a UTC Date into Google Calendar's basic ISO format: YYYYMMDDTHHMMSSZ
 */
export function formatGoogleCalendarUtc(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return [
    date.getUTCFullYear(),
    pad(date.getUTCMonth() + 1),
    pad(date.getUTCDate()),
    'T',
    pad(date.getUTCHours()),
    pad(date.getUTCMinutes()),
    pad(date.getUTCSeconds()),
    'Z',
  ].join('');
}

/**
 * Build a properly encoded Google Calendar event creation URL with pre-filled details.
 * Uses UTC start/end timestamps plus Asia/Kolkata timezone hint so the event always lands
 * on Thursday, 31 December 2026 at 08:00 PM IST for 4 hours regardless of viewer locale.
 */
export function buildGoogleCalendarUrl(config: InvitationEventConfig): string {
  const start = new Date(config.startUtcIso);
  if (Number.isNaN(start.getTime())) {
    throw new Error(`Invalid event start timestamp: ${config.startUtcIso}`);
  }
  const end = new Date(start.getTime() + config.durationHours * 60 * 60 * 1000);
  const datesParam = `${formatGoogleCalendarUtc(start)}/${formatGoogleCalendarUtc(end)}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: config.eventTitle,
    dates: datesParam,
    ctz: config.timezoneIana,
    location: config.venue.fullAddress,
    details: config.calendarDescription,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Build a search-based Google Maps URL so the venue remains discoverable even without coordinates.
 */
export function buildGoogleMapsSearchUrl(searchQuery: string): string {
  const params = new URLSearchParams({
    api: '1',
    query: searchQuery,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/**
 * Build the responsive iframe embed URL for the venue.
 * Prefers the official Google Maps Embed API v1 endpoint when a Maps API key is configured,
 * and falls back to the standard search embed URL if no key is injected.
 */
export function buildGoogleMapsEmbedUrl(
  searchQuery: string,
  apiKey?: string | null,
): string {
  const trimmedKey = apiKey?.trim();
  if (trimmedKey) {
    const params = new URLSearchParams({
      key: trimmedKey,
      q: searchQuery,
      zoom: '15',
    });
    return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  }

  const fallbackParams = new URLSearchParams({
    q: searchQuery,
    t: '',
    z: '15',
    ie: 'UTF8',
    iwloc: '',
    output: 'embed',
  });
  return `https://maps.google.com/maps?${fallbackParams.toString()}`;
}

/**
 * Allows automated verification or direct deep links to skip the initial envelope overlay
 * via `?autostart=1` without altering the default first-load experience.
 */
export function shouldAutoOpenInvitation(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
