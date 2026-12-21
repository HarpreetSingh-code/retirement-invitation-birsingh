export interface VenueInfo {
  name: string;
  addressLine1: string;
  country: string;
  fullAddress: string;
  searchQuery: string;
}

export interface InvitationEventConfig {
  honoreeName: string;
  monogram: string;
  eventTitle: string;
  dateDisplay: string;
  timeDisplay: string;
  timezoneLabel: string;
  timezoneIana: string;
  /** Local ISO start timestamp without offset (IST = Asia/Kolkata, UTC+05:30). */
  startUtcIso: string;
  /** Duration in hours. */
  durationHours: number;
  calendarDescription: string;
  venue: VenueInfo;
  assets: {
    portraitUrl: string;
    portraitAlt: string;
    footerFloralUrl: string;
  };
  copy: {
    envelopeKicker: string;
    envelopeTitle: string;
    envelopeCta: string;
    heroKicker: string;
    heroHeading: string;
    heroDescription: string;
    heroAdditional: string;
    scrollIndicator: string;
    dateHeading: string;
    dateSubheading: string;
    dateCardHiddenTitle: string;
    dateCardRevealCta: string;
    calendarCta: string;
    calendarOpenedHint: string;
    venueHeading: string;
    venueSubheading: string;
    mapsCta: string;
    footerLead: string;
    footerSublead: string;
    footerRegardsLabel: string;
    footerClosingNote: string;
  };
}

export const EVENT_CONFIG: InvitationEventConfig = {
  honoreeName: 'Bir Singh',
  monogram: 'BS',
  eventTitle: 'Retirement Party – Bir Singh',
  dateDisplay: 'Thursday, 31 December 2026',
  timeDisplay: '08:00 PM',
  timezoneLabel: 'IST',
  timezoneIana: 'Asia/Kolkata',
  // 31 December 2026, 20:00 IST (UTC+05:30) = 2026-12-31T14:30:00Z
  startUtcIso: '2026-12-31T14:30:00Z',
  durationHours: 4,
  calendarDescription:
    'Join Bir Singh for an evening of celebration, memories and new beginnings.',
  venue: {
    name: 'Community Center',
    addressLine1: 'Sector 41 B, Chandigarh',
    country: 'India',
    fullAddress: 'Community Center, Sector 41 B, Chandigarh, India',
    searchQuery: 'Community Centre, Sector 41-B, Buterla, Chandigarh 160036, India',
  },
  assets: {
    portraitUrl: '/assets/aistudio/bir_singh_portrait_1797866058415_9d53d70c.jpg',
    portraitAlt: 'Portrait of Bir Singh wearing glasses and a light blue checkered shirt',
    footerFloralUrl: '/src/assets/images/footer_floral_border_1797866059683.jpg',
  },
  copy: {
    envelopeKicker: 'A Special Invitation',
    envelopeTitle: 'Invitation Card from Bir Singh',
    envelopeCta: 'Click to Open',
    heroKicker: 'CELEBRATING A NEW CHAPTER',
    heroHeading: 'Invitation for Retirement Party',
    heroDescription:
      "After years of dedication, commitment and memorable experiences, it's time to celebrate a beautiful new beginning.",
    heroAdditional: 'Join me as I celebrate this special milestone of my life.',
    scrollIndicator: 'SCROLL TO EXPLORE',
    dateHeading: 'Save the Date',
    dateSubheading: 'A special evening awaits...',
    dateCardHiddenTitle: 'Something Special Awaits',
    dateCardRevealCta: 'Click to Reveal',
    calendarCta: 'Add Event to Google Calendar',
    calendarOpenedHint:
      'Google Calendar has opened in a new tab — please review and click Save there to add this celebration to your calendar.',
    venueHeading: 'Where We Celebrate',
    venueSubheading: 'Your presence will make the evening even more special.',
    mapsCta: 'View Location on Google Maps',
    footerLead: "Let's come together to celebrate this new phase of my life!",
    footerSublead: 'Looking forward to celebrating with you.',
    footerRegardsLabel: 'With Warm Regards',
    footerClosingNote: 'Thank you for being a part of my journey.',
  },
};
