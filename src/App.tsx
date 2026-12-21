import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { EVENT_CONFIG } from './config/eventConfig';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { HeroSection } from './components/HeroSection';
import { DateRevealSection } from './components/DateRevealSection';
import { VenueSection } from './components/VenueSection';
import { FooterSection } from './components/FooterSection';
import { shouldAutoOpenInvitation } from './utils/invitationLinks';

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return shouldAutoOpenInvitation(window.location.search);
  });
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  // Listen for Google Maps Platform quota exhaustion events (auto-provisioned key guard)
  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Lock page scrolling while the envelope intro covers the viewport
  useEffect(() => {
    if (!isEnvelopeOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isEnvelopeOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF9EF] text-[#35233A]">
        {quotaExceeded && (
          <div className="sticky top-0 z-[60] border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-950 underline hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!isEnvelopeOpen && (
            <EnvelopeIntro
              key="envelope-intro"
              config={EVENT_CONFIG}
              onOpened={() => setIsEnvelopeOpen(true)}
            />
          )}
        </AnimatePresence>

        {/* Main continuous scrollable invitation experience */}
        {isEnvelopeOpen && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Delicate antique-gold scroll progress hairline */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
              className="fixed top-0 right-0 left-0 z-40 h-[3px] bg-gradient-to-r from-[#54205B] via-[#C99A35] to-[#54205B]"
            />

            <HeroSection config={EVENT_CONFIG} />
            <DateRevealSection config={EVENT_CONFIG} />
            <VenueSection config={EVENT_CONFIG} />
            <FooterSection config={EVENT_CONFIG} />
          </motion.main>
        )}
      </div>
    </MotionConfig>
  );
}
