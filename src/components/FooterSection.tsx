import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { InvitationEventConfig } from '../config/eventConfig';
import { GoldenDivider } from './FloralOrnaments';

interface FooterSectionProps {
  config: InvitationEventConfig;
}

export function FooterSection({ config }: FooterSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [floralFailed, setFloralFailed] = useState(false);

  return (
    <footer
      aria-label="Closing regards"
      className="relative overflow-hidden border-t border-[#C99A35]/30 bg-[#FFF9EF] px-6 pt-28 pb-40 text-center sm:px-10 sm:pt-32 sm:pb-52 lg:pb-60"
    >
      {/* Subtle double-hairline stationery inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#C99A35]/35 sm:inset-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-[#54205B]/10 sm:inset-9"
      />

      {/* Seamless watercolor lavender & gold floral border blended onto ivory */}
      {!floralFailed && (
        <img
          src={config.assets.footerFloralUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setFloralFailed(true)}
          className="floral-top-fade pointer-events-none absolute inset-x-0 bottom-0 max-h-[92%] w-full max-w-none object-cover object-bottom opacity-90 mix-blend-multiply select-none"
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        <p
          className="font-serif text-[clamp(1.5rem,2.8vw,2.2rem)] leading-snug font-medium text-[#54205B]"
          style={{ textWrap: 'balance' }}
        >
          {config.copy.footerLead}
        </p>

        <p className="mt-4 text-base italic text-[#5C4663] sm:text-lg">
          {config.copy.footerSublead}
        </p>

        <GoldenDivider className="mx-auto my-8 w-52" />

        <p className="text-sm font-medium tracking-[0.2em] text-[#9E741F] sm:text-[15px]">
          {config.copy.footerRegardsLabel}
        </p>

        <p className="mt-3 font-[family-name:var(--font-script)] text-5xl leading-tight text-[#54205B] sm:text-6xl">
          {config.honoreeName}
        </p>

        <p className="mt-6 text-sm italic text-[#5C4663] sm:text-base">
          {config.copy.footerClosingNote}
        </p>
      </motion.div>
    </footer>
  );
}
