import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENT_CONFIG } from '../config/eventConfig';
import {
  buildGoogleCalendarUrl,
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
  formatGoogleCalendarUtc,
  shouldAutoOpenInvitation,
} from './invitationLinks';

test('formatGoogleCalendarUtc outputs compact RFC 5545 UTC timestamp', () => {
  const d = new Date('2026-12-31T14:30:00Z');
  assert.equal(formatGoogleCalendarUtc(d), '20261231T143000Z');
});

test('buildGoogleCalendarUrl encodes 8 PM IST (4h) event accurately', () => {
  const urlString = buildGoogleCalendarUrl(EVENT_CONFIG);
  const url = new URL(urlString);

  assert.equal(url.origin, 'https://calendar.google.com');
  assert.equal(url.pathname, '/calendar/render');
  assert.equal(url.searchParams.get('action'), 'TEMPLATE');
  assert.equal(url.searchParams.get('text'), 'Retirement Party – Bir Singh');
  // 20:00 IST (UTC+5:30) = 14:30 UTC; +4 hours = 18:30 UTC
  assert.equal(url.searchParams.get('dates'), '20261231T143000Z/20261231T183000Z');
  assert.equal(url.searchParams.get('ctz'), 'Asia/Kolkata');
  assert.equal(
    url.searchParams.get('location'),
    'Community Center, Sector 41 B, Chandigarh, India',
  );
  assert.equal(
    url.searchParams.get('details'),
    'Join Bir Singh for an evening of celebration, memories and new beginnings.',
  );
});

test('buildGoogleCalendarUrl throws cleanly for invalid timestamp', () => {
  assert.throws(() =>
    buildGoogleCalendarUrl({
      ...EVENT_CONFIG,
      startUtcIso: 'not-a-date',
    }),
  );
});

test('buildGoogleMapsSearchUrl creates a searchable Google Maps URL', () => {
  const urlString = buildGoogleMapsSearchUrl(EVENT_CONFIG.venue.searchQuery);
  const url = new URL(urlString);

  assert.equal(url.origin, 'https://www.google.com');
  assert.equal(url.pathname, '/maps/search/');
  assert.equal(url.searchParams.get('api'), '1');
  assert.equal(
    url.searchParams.get('query'),
    'Community Centre, Sector 41-B, Buterla, Chandigarh 160036, India',
  );
});

test('buildGoogleMapsEmbedUrl uses Maps Embed API v1 when key is provided', () => {
  const urlString = buildGoogleMapsEmbedUrl(
    EVENT_CONFIG.venue.searchQuery,
    'test-key-123',
  );
  const url = new URL(urlString);

  assert.equal(url.origin, 'https://www.google.com');
  assert.equal(url.pathname, '/maps/embed/v1/place');
  assert.equal(url.searchParams.get('key'), 'test-key-123');
  assert.equal(
    url.searchParams.get('q'),
    'Community Centre, Sector 41-B, Buterla, Chandigarh 160036, India',
  );
  assert.equal(url.searchParams.get('zoom'), '15');
});

test('buildGoogleMapsEmbedUrl falls back gracefully when key is missing', () => {
  const urlString = buildGoogleMapsEmbedUrl(EVENT_CONFIG.venue.searchQuery, '');
  const url = new URL(urlString);

  assert.equal(url.origin, 'https://maps.google.com');
  assert.equal(url.searchParams.get('output'), 'embed');
  assert.equal(
    url.searchParams.get('q'),
    'Community Centre, Sector 41-B, Buterla, Chandigarh 160036, India',
  );
});

test('shouldAutoOpenInvitation only returns true for autostart=1', () => {
  assert.equal(shouldAutoOpenInvitation('?autostart=1'), true);
  assert.equal(shouldAutoOpenInvitation('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutoOpenInvitation('?autostart=0'), false);
  assert.equal(shouldAutoOpenInvitation(''), false);
});
