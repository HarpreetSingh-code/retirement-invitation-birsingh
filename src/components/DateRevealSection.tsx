import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, Gift } from 'lucide-react';
import type { InvitationEventConfig } from '../config/eventConfig';
import { CalendarButton } from './CalendarButton';
import { FloralCornerSprig, GoldenDivider, WaxSealEmblem } from './FloralOrnaments';

interface DateRevealSectionProps {
  config: InvitationEventConfig;
}

export function DateRevealSection({ config }: DateRevealSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <section
      id="save-the-date"
      aria-labelledby="save-the-date-heading"
      className="relative overflow-x-clip bg-gradient-to-b from-[#FFF9EF] via-[#F7ECDC]/75 to-[#FFF9EF] px-6 py-24 sm:px-10 md:py-32"
    >
      {/* Decorative soft floral corners */}
      <FloralCornerSprig className="pointer-events-none absolute top-4 right-0 h-32 w-32 rotate-180 opacity-45 sm:h-44 sm:w-44" />
      <FloralCornerSprig className="pointer-events-none absolute bottom-4 left-0 h-32 w-32 opacity-45 sm:h-44 sm:w-44" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-[family-name:var(--font-script)] text-3xl text-[#C99A35] sm:text-4xl">
            Mark Your Calendar
          </p>
          <h2
            id="save-the-date-heading"
            className="mt-1 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold text-[#54205B]"
            style={{ textWrap: 'balance' }}
          >
            {config.copy.dateHeading}
          </h2>
          <p className="mt-3 text-base italic text-[#5C4663] sm:text-lg">
            {config.copy.dateSubheading}
          </p>
          <GoldenDivider className="mt-6 w-48 mx-auto" />
        </motion.div>

        {/* Interactive Reveal Card Container */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
          style={{ perspective: '1200px' }}
        >
          <AnimatePresence mode="wait">
            {!isRevealed ? (
              <motion.div
                key="closed-card"
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  rotateY: prefersReducedMotion ? 0 : -65,
                  scale: prefersReducedMotion ? 1 : 0.92,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-xl rounded-md border border-[#C99A35]/75 bg-gradient-to-br from-[#FFFDF7] via-[#FBF1DF] to-[#F3E5CE] p-2.5 shadow-[0_22px_50px_-20px_rgba(84,32,91,0.28)] sm:p-3.5"
              >
                <div className="relative flex flex-col items-center justify-center rounded-sm border border-[#C99A35]/45 px-6 py-12 sm:px-10 sm:py-16">
                  {/* Subtle crossed ribbon hairline behind wax seal */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#C99A35]/40 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C99A35]/35 to-transparent"
                  />

                  <div className="relative z-10 mb-6">
                    <WaxSealEmblem monogram={config.monogram} size="md" />
                  </div>

                  <div className="relative z-10 bg-[#FAF0DE]/90 px-4 py-1">
                    <h3 className="font-serif text-2xl font-medium text-[#54205B] sm:text-3xl">
                      {config.copy.dateCardHiddenTitle}
                    </h3>
                  </div>

                  <p className="relative z-10 mt-3 max-w-sm text-sm leading-relaxed text-[#5C4663] sm:text-base">
                    Open this keepsake card to reveal the date and evening time of our celebration.
                  </p>

                  <motion.button
                    type="button"
                    onClick={() => setIsRevealed(true)}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className="relative z-10 mt-8 inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-sm border border-[#C99A35] bg-[#54205B] px-8 py-3 text-sm font-medium tracking-[0.06em] text-[#FFF9EF] shadow-[0_12px_28px_-10px_rgba(84,32,91,0.55)] transition-colors hover:bg-[#662a70] whitespace-nowrap sm:text-[15px]"
                  >
                    <Gift className="h-4 w-4 text-[#E2BE69]" aria-hidden="true" />
                    <span>{config.copy.dateCardRevealCta}</span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="revealed-card"
                initial={{
                  opacity: 0,
                  scale: prefersReducedMotion ? 1 : 0.88,
                  rotateY: prefersReducedMotion ? 0 : 48,
                }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="royal-card-surface relative mx-auto max-w-2xl rounded-md border border-[#D9AE4D] p-3 shadow-[0_26px_60px_-20px_rgba(58,20,64,0.55)] sm:p-4"
              >
                <div className="relative rounded-sm border border-[#E2BE69]/55 px-6 py-10 text-[#FFF9EF] sm:px-10 sm:py-12">
                  {/* Small corner gold L-accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-[#E2BE69]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-[#E2BE69]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#E2BE69]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 h-5 w-5 border-r border-b border-[#E2BE69]"
                  />

                  <p className="font-[family-name:var(--font-script)] text-3xl text-[#E2BE69] sm:text-4xl">
                    We&apos;d Love to See You
                  </p>

                  <GoldenDivider tone="light" className="mx-auto mt-3 w-48" />

                  {/* Date & Time rows separated by hairline gold divider */}
                  <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 sm:divide-x sm:divide-[#E2BE69]/30">
                    <motion.div
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.16, duration: 0.5 }}
                      className="flex flex-col items-center px-2"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2BE69]/55 bg-[#FFF9EF]/10 text-[#E2BE69]">
                        <Calendar className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="mt-4 text-xs font-medium tracking-[0.22em] text-[#EADCF0]">
                        DATE
                      </span>
                      <p className="mt-1.5 font-serif text-xl font-semibold text-[#FFF9EF] tabular-nums sm:text-2xl">
                        {config.dateDisplay}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.28, duration: 0.5 }}
                      className="flex flex-col items-center px-2"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2BE69]/55 bg-[#FFF9EF]/10 text-[#E2BE69]">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="mt-4 text-xs font-medium tracking-[0.22em] text-[#EADCF0]">
                        TIME
                      </span>
                      <p className="mt-1.5 font-serif text-xl font-semibold text-[#FFF9EF] tabular-nums sm:text-2xl">
                        {config.timeDisplay}
                      </p>
                      <p className="mt-0.5 text-xs text-[#EADCF0]/85">
                        {config.timezoneLabel} · Dinner &amp; Celebrations
                      </p>
                    </motion.div>
                  </div>

                  {/* Google Calendar Action — rendered only after reveal */}
                  <motion.div
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.55 }}
                    className="mt-10 border-t border-[#E2BE69]/25 pt-8"
                  >
                    <CalendarButton config={config} />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
