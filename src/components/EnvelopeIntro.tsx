import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import type { InvitationEventConfig } from '../config/eventConfig';
import { FloralCornerSprig, GoldenDivider, WaxSealEmblem } from './FloralOrnaments';

interface EnvelopeIntroProps {
  config: InvitationEventConfig;
  onOpened: () => void;
}

export function EnvelopeIntro({ config, onOpened }: EnvelopeIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'idle' | 'opening' | 'exiting'>('idle');

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');

    if (prefersReducedMotion) {
      window.setTimeout(() => {
        onOpened();
      }, 220);
      return;
    }

    // Sequence: seal lifts -> flap opens -> inner card rises -> whole envelope slides away
    window.setTimeout(() => {
      setPhase('exiting');
    }, 980);

    window.setTimeout(() => {
      onOpened();
    }, 1580);
  };

  const isOpening = phase === 'opening' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Invitation envelope from ${config.honoreeName}`}
      initial={{ opacity: 0 }}
      animate={{
        opacity: isExiting ? 0 : 1,
        y: isExiting && !prefersReducedMotion ? -48 : 0,
      }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
      transition={{ duration: isExiting ? 0.6 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="paper-texture fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 py-8"
    >
      {/* Delicate gold outer stationery frame on desktop/tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#C99A35]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 sm:inset-9 border border-[#54205B]/12"
      />

      {/* Botanical corner decorations */}
      <FloralCornerSprig className="pointer-events-none absolute -top-2 -left-2 h-36 w-36 -scale-y-100 opacity-65 sm:h-48 sm:w-48" />
      <FloralCornerSprig className="pointer-events-none absolute -top-2 -right-2 h-36 w-36 -scale-x-100 -scale-y-100 opacity-65 sm:h-48 sm:w-48" />
      <img
        src={config.assets.footerFloralUrl}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="floral-top-fade pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full max-w-none opacity-45 mix-blend-multiply select-none sm:opacity-55"
      />

      {/* Center stage heading text above envelope */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening && !prefersReducedMotion ? -14 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mb-6 text-center sm:mb-8"
      >
        <p className="font-[family-name:var(--font-script)] text-3xl text-[#C99A35] sm:text-5xl leading-tight">
          {config.copy.envelopeKicker}
        </p>
        <h1 className="mt-1 font-serif text-xl font-medium tracking-wide text-[#54205B] sm:text-2xl">
          {config.copy.envelopeTitle}
        </h1>
      </motion.div>

      {/* Interactive floating envelope */}
      <div
        className={`relative z-10 w-full max-w-[490px] ${
          phase === 'idle' ? 'envelope-float' : ''
        }`}
        style={{ perspective: '1400px' }}
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase !== 'idle'}
          aria-label="Open invitation card from Bir Singh"
          className="group relative block w-full cursor-pointer rounded-md bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#C99A35] disabled:cursor-default"
        >
          {/* Envelope body container with classic 1.48:1 physical card ratio */}
          <div className="relative aspect-[1.48/1] w-full">
            {/* Soft contact shadow beneath envelope */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-3 -bottom-5 h-10 rounded-[100%] bg-[#35233A]/18 blur-xl transition-opacity duration-500 group-hover:opacity-90"
            />

            {/* Envelope inner back panel (deep purple velvet liner) */}
            <div
              className="absolute inset-0 overflow-hidden rounded-md border border-[#C99A35]/65"
              style={{
                background:
                  'linear-gradient(160deg, #4A1C51 0%, #3A1440 55%, #5A2461 100%)',
              }}
            >
              {/* Subtle inner gold foil lattice lines */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-sm border border-[#E2BE69]/35"
              />
            </div>

            {/* Inner invitation card that rises gracefully when flap opens */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                y: isOpening && !prefersReducedMotion ? '-46%' : '4%',
                scale: isOpening && !prefersReducedMotion ? 1.02 : 0.96,
              }}
              transition={{
                delay: isOpening ? 0.34 : 0,
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-[6%] top-[6%] bottom-[8%] flex flex-col items-center justify-center rounded-sm border border-[#C99A35] bg-[#FFFDF8] px-4 py-3 text-center shadow-[0_12px_30px_rgba(32,12,38,0.28)]"
            >
              <div className="flex h-full w-full flex-col items-center justify-center border border-[#C99A35]/40 px-3 py-2">
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#9E741F] sm:text-xs">
                  RETIREMENT CELEBRATION
                </p>
                <p className="mt-1 font-[family-name:var(--font-script)] text-3xl text-[#54205B] sm:text-4xl">
                  {config.honoreeName}
                </p>
                <GoldenDivider className="mt-1 w-28" />
                <p className="mt-1 text-xs italic text-[#5C4663] sm:text-sm">
                  A special evening awaits
                </p>
              </div>
            </motion.div>

            {/* Envelope front pocket folds (cream cotton paper) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-md"
            >
              {/* Left & right side triangular flaps */}
              <svg
                viewBox="0 0 100 68"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient id="envLeftFold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FDF6E8" />
                    <stop offset="100%" stopColor="#EFE3CC" />
                  </linearGradient>
                  <linearGradient id="envRightFold" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FDF6E8" />
                    <stop offset="100%" stopColor="#ECE0C7" />
                  </linearGradient>
                  <linearGradient id="envBottomFold" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#F8EDD7" />
                    <stop offset="100%" stopColor="#FFF9EF" />
                  </linearGradient>
                </defs>
                <polygon points="0,0 52,36 0,68" fill="url(#envLeftFold)" />
                <polygon points="100,0 48,36 100,68" fill="url(#envRightFold)" />
                <polygon
                  points="0,68 50,30 100,68"
                  fill="url(#envBottomFold)"
                  stroke="#C99A35"
                  strokeWidth="0.45"
                  strokeOpacity="0.65"
                />
                {/* Ornate hairline gold seams */}
                <line
                  x1="0"
                  y1="0"
                  x2="50"
                  y2="34"
                  stroke="#C99A35"
                  strokeWidth="0.32"
                  strokeOpacity="0.5"
                />
                <line
                  x1="100"
                  y1="0"
                  x2="50"
                  y2="34"
                  stroke="#C99A35"
                  strokeWidth="0.32"
                  strokeOpacity="0.5"
                />
              </svg>
              {/* Subtle outer border frame on pocket */}
              <div className="absolute inset-0 rounded-md border border-[#C99A35]/70" />
            </div>

            {/* Animated 3D top triangular flap */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                rotateX: isOpening && !prefersReducedMotion ? -175 : 0,
              }}
              transition={{
                delay: isOpening ? 0.08 : 0,
                duration: 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: isOpening ? 2 : 20,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[59%]"
            >
              {/* Front face of top flap */}
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_6px_12px_rgba(53,35,58,0.18)]"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <defs>
                  <linearGradient id="envTopFlap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFBF2" />
                    <stop offset="100%" stopColor="#F2E5CC" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 100,0 50,39"
                  fill="url(#envTopFlap)"
                  stroke="#C99A35"
                  strokeWidth="0.5"
                  strokeOpacity="0.78"
                />
                <polygon
                  points="5,2 95,2 50,35.5"
                  fill="none"
                  stroke="#54205B"
                  strokeWidth="0.28"
                  strokeOpacity="0.32"
                />
              </svg>

              {/* Back face (purple silk lining revealed when flap flips up) */}
              <svg
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateX(180deg)',
                }}
              >
                <polygon
                  points="0,0 100,0 50,39"
                  fill="#4C1E53"
                  stroke="#C99A35"
                  strokeWidth="0.5"
                />
              </svg>
            </motion.div>

            {/* Center Wax Seal Emblem */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: isOpening ? 0 : 1,
                scale: isOpening && !prefersReducedMotion ? 0.72 : 1,
              }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-[54%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-105"
            >
              <WaxSealEmblem monogram={config.monogram} size="lg" />
            </motion.div>
          </div>
        </button>
      </div>

      {/* Explicit Click to Open button below the envelope for clarity & mobile reach */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 10 : 0 }}
        transition={{ delay: 0.15, duration: 0.55 }}
        className="relative z-10 mt-9 text-center sm:mt-11"
      >
        <button
          type="button"
          onClick={handleOpen}
          disabled={phase !== 'idle'}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-sm border border-[#C99A35] bg-[#54205B] px-7 py-2.5 text-sm font-medium tracking-[0.08em] text-[#FFF9EF] shadow-[0_10px_24px_-10px_rgba(84,32,91,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#65286e] hover:shadow-[0_14px_28px_-10px_rgba(84,32,91,0.65)] active:translate-y-0 whitespace-nowrap"
        >
          <MailOpen className="h-4 w-4 text-[#E2BE69]" aria-hidden="true" />
          <span>{config.copy.envelopeCta}</span>
        </button>
      </motion.div>
    </motion.div>
  );
}
