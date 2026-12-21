import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus, Check, ExternalLink } from 'lucide-react';
import type { InvitationEventConfig } from '../config/eventConfig';
import { buildGoogleCalendarUrl } from '../utils/invitationLinks';

interface CalendarButtonProps {
  config: InvitationEventConfig;
}

export function CalendarButton({ config }: CalendarButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const [clicked, setClicked] = useState(false);

  const calendarUrl = buildGoogleCalendarUrl(config);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <motion.a
        href={calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        className="gold-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm px-7 py-3 text-sm font-semibold tracking-[0.04em] transition-all duration-200 whitespace-nowrap sm:text-[15px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {clicked ? (
            <motion.span
              key="check"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex items-center"
            >
              <Check className="h-4 w-4 text-[#3A1440]" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="cal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center"
            >
              <CalendarPlus className="h-4 w-4 text-[#3A1440]" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
        <span>{config.copy.calendarCta}</span>
        <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      </motion.a>

      <AnimatePresence>
        {clicked && (
          <motion.p
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md text-center text-xs leading-relaxed text-[#EADCF0] sm:text-[13px]"
          >
            {config.copy.calendarOpenedHint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
