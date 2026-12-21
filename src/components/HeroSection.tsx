import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { InvitationEventConfig } from '../config/eventConfig';
import { FloralCornerSprig, GoldenDivider } from './FloralOrnaments';

interface HeroSectionProps {
  config: InvitationEventConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax depth on Bir Singh's portrait and botanical framing
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 68]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -28]);

  const handleScrollDown = () => {
    const target = document.getElementById('save-the-date');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Retirement party invitation"
      className="paper-texture relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip px-6 pt-12 pb-8 sm:px-10 md:px-14 lg:px-16"
    >
      {/* Subtle double-hairline stationery border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#C99A35]/30 sm:inset-7"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-[#54205B]/10 sm:inset-9"
      />

      {/* Top-left delicate botanical sprig */}
      <FloralCornerSprig className="pointer-events-none absolute top-0 left-0 h-28 w-28 -scale-y-100 opacity-30 sm:h-44 sm:w-44 sm:opacity-55 lg:h-52 lg:w-52" />

      {/* Soft watercolor lavender & gold floral border blended gently in background */}
      <img
        src={config.assets.footerFloralUrl}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="floral-top-fade pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full max-w-none opacity-[0.14] mix-blend-multiply select-none sm:opacity-[0.18]"
      />

      {/* Main split hero content */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12 lg:py-8">
        {/* Left column: Invitation text hierarchy */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C99A35]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.22em] text-[#9E741F] sm:text-[13px]">
              {config.copy.heroKicker}
            </p>
            <span className="h-px w-8 bg-[#C99A35] lg:hidden" aria-hidden="true" />
          </div>

          <h1
            className="mt-5 font-serif text-[clamp(2.4rem,4.7vw,4.35rem)] leading-[1.1] font-semibold tracking-[-0.015em] text-[#54205B]"
            style={{ textWrap: 'balance' }}
          >
            {config.copy.heroHeading}
          </h1>

          <p className="mt-4 font-[family-name:var(--font-script)] text-4xl leading-none text-[#C99A35] sm:text-5xl">
            {config.honoreeName}
          </p>

          <GoldenDivider className="mt-6 w-52 lg:justify-start" />

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#35233A] sm:text-lg">
            {config.copy.heroDescription}
          </p>

          <p className="mt-4 max-w-md text-base italic leading-relaxed text-[#5C4663] sm:text-[17px]">
            {config.copy.heroAdditional}
          </p>
        </motion.div>

        {/* Right column: Blended portrait of Bir Singh with golden floral accents */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-[380px] items-center justify-center sm:max-w-[440px] lg:col-span-6 lg:max-w-[500px]"
        >
          {/* Soft warm radial aura behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(234,220,240,0.58) 0%, rgba(201,154,53,0.12) 50%, transparent 72%)',
            }}
          />

          {/* Botanical gold & lavender framing flourishes */}
          <FloralCornerSprig className="pointer-events-none absolute -top-5 -right-3 z-20 h-28 w-28 rotate-180 opacity-65 sm:-top-5 sm:-right-5 sm:h-40 sm:w-40 sm:opacity-80" />
          <FloralCornerSprig className="pointer-events-none absolute -bottom-1 -left-2 z-20 h-24 w-24 opacity-65 sm:-bottom-2 sm:-left-4 sm:h-36 sm:w-36 sm:opacity-80" />

          {/* Thin antique gold arch halo framing Bir Singh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 -top-3 bottom-6 rounded-t-full border border-[#C99A35]/38"
          />

          <div className="portrait-blend-mask relative z-10 aspect-square w-full overflow-hidden">
            {!imgFailed ? (
              <motion.img
                src={config.assets.portraitUrl}
                alt={config.assets.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                style={{ scale: portraitScale }}
                className="h-full w-full object-cover object-top mix-blend-multiply"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-t-full border border-[#C99A35]/45 bg-gradient-to-b from-[#EADCF0]/70 to-[#FFF9EF] p-8 text-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#C99A35] bg-[#54205B] shadow-lg">
                  <span className="font-serif text-4xl font-semibold tracking-widest text-[#F4DDA0]">
                    {config.monogram}
                  </span>
                </div>
                <p className="mt-5 font-[family-name:var(--font-script)] text-4xl text-[#54205B]">
                  {config.honoreeName}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom center scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.7 }}
        className="relative z-10 mt-2 flex justify-center pt-2"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          className="group flex min-h-[44px] cursor-pointer flex-col items-center gap-1.5 rounded-sm bg-[#FFF9EF]/85 px-5 py-1.5 text-[#54205B] backdrop-blur-[2px] transition-colors hover:text-[#9E741F]"
        >
          <span className="text-[11px] font-medium tracking-[0.26em] whitespace-nowrap sm:text-xs">
            {config.copy.scrollIndicator}
          </span>
          <motion.span
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#C99A35]"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
