import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import type { InvitationEventConfig } from '../config/eventConfig';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
} from '../utils/invitationLinks';
import { GoldenDivider } from './FloralOrnaments';

interface VenueSectionProps {
  config: InvitationEventConfig;
}

export function VenueSection({ config }: VenueSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const embedUrl = buildGoogleMapsEmbedUrl(config.venue.searchQuery, mapsApiKey);
  const mapsSearchUrl = buildGoogleMapsSearchUrl(config.venue.searchQuery);

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="paper-texture relative overflow-x-clip px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-[family-name:var(--font-script)] text-3xl text-[#C99A35] sm:text-4xl">
            Location &amp; Directions
          </p>
          <h2
            id="venue-heading"
            className="mt-1 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#54205B]"
            style={{ textWrap: 'balance' }}
          >
            {config.copy.venueHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base italic text-[#5C4663] sm:text-lg">
            {config.copy.venueSubheading}
          </p>
          <GoldenDivider className="mx-auto mt-6 w-48" />
        </motion.div>

        {/* Balanced 2-column split: Venue info + Interactive Google Map */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Venue details column */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-md border border-[#C99A35]/45 bg-[#FFFDF8] p-8 shadow-[0_18px_45px_-28px_rgba(84,32,91,0.28)] sm:p-10 lg:col-span-5"
          >
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C99A35]/60 bg-[#EADCF0]/55 text-[#54205B]">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-6 font-serif text-3xl font-semibold text-[#54205B] sm:text-[34px] leading-tight">
                {config.venue.name}
              </h3>

              <address className="mt-4 not-italic text-lg leading-relaxed text-[#35233A]">
                <span className="block">{config.venue.addressLine1}</span>
                <span className="block text-[#5C4663]">{config.venue.country}</span>
              </address>

              <GoldenDivider className="my-7 w-36 justify-start" />

              <p className="text-sm leading-relaxed text-[#5C4663] sm:text-[15px]">
                Easily accessible in the heart of Chandigarh. Use the interactive map
                or open directions in Google Maps to plan your arrival smoothly.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#C99A35] bg-[#54205B] px-6 py-3 text-sm font-medium tracking-[0.04em] text-[#FFF9EF] shadow-[0_12px_26px_-12px_rgba(84,32,91,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#662a70] whitespace-nowrap sm:w-auto sm:text-[15px]"
              >
                <MapPin className="h-4 w-4 text-[#E2BE69]" aria-hidden="true" />
                <span>{config.copy.mapsCta}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Responsive Google Map embed column */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.16, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-md border border-[#C99A35]/55 bg-[#FFFDF8] p-2.5 shadow-[0_18px_45px_-28px_rgba(84,32,91,0.28)] sm:p-3 lg:col-span-7"
          >
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-sm bg-[#EADCF0]/35 sm:min-h-[390px]">
              <iframe
                title={`Map of ${config.venue.fullAddress}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[340px] w-full border-0 sm:min-h-[390px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
