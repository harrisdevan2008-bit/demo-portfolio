import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE_DATA } from '../../data/profile';
import { HangingRope } from './HangingRope';
import { RoleCalendarPanel } from './RoleCalendarPanel';
import { InteractivePortrait } from './InteractivePortrait';

export function HeroSection() {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [bwResetSignal, setBwResetSignal] = useState(0);
  const [hasColorRevealed, setHasColorRevealed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && calendarOpen) {
        setCalendarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [calendarOpen]);

  const handleToggleCalendar = () => {
    setCalendarOpen((prev) => !prev);
  };

  const handleReturnToBlackAndWhite = () => {
    setBwResetSignal((prev) => prev + 1);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[calc(100vh-1rem)] max-w-7xl flex-col justify-center px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left Column: Intro Typography + Pull Rope Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#E2B86B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E2B86B]" />
              {PROFILE_DATA.availabilityPlaceholder}
            </span>
          </div>

          <p className="font-mono text-xs tracking-[0.28em] text-[#9CA3AF] uppercase sm:text-sm">
            {PROFILE_DATA.headingPrefix}
          </p>
          <h1 className="mt-2.5 font-display text-4xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {PROFILE_DATA.nameDisplay}
          </h1>
          <p className="mt-2 font-mono text-xs tracking-wider text-[#9CA3AF]">
            {PROFILE_DATA.locationPlaceholder}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            {PROFILE_DATA.tagline}
          </p>

          {/* Primary Navigation CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#doors"
              onClick={(e) => scrollToSection(e, 'doors')}
              className="inline-flex items-center gap-2 rounded-full bg-[#E2B86B] px-6 py-3 text-sm font-semibold text-[#07080A] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
            >
              <span>Enter the Doors</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
            >
              Contact
            </a>
          </div>

          {/* Hanging Rope #1 & Calendar Role Panel */}
          <div className="mt-10 border-t border-white/[0.08] pt-0">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="pt-4">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#9CA3AF] uppercase">
                  Disciplines Calendar
                </p>
                <p className="mt-1 text-xs text-[#6B7280]">
                  Pull the rope down (or tap / press Enter) to reveal roles.
                </p>
              </div>

              <div className="pr-2 sm:pr-4">
                <HangingRope
                  label={calendarOpen ? 'Pull to Close' : 'Pull for Roles'}
                  sublabel="Drag / Tap"
                  isActive={calendarOpen}
                  onTrigger={handleToggleCalendar}
                  ropeHeight={78}
                  accent="gold"
                  ariaExpanded={calendarOpen}
                  ariaControls="hero-role-calendar"
                />
              </div>
            </div>

            <RoleCalendarPanel
              id="hero-role-calendar"
              isOpen={calendarOpen}
              title={PROFILE_DATA.calendarTitle}
              subtitle={PROFILE_DATA.calendarSubtitle}
              cells={PROFILE_DATA.rolesCalendar}
              onClose={() => setCalendarOpen(false)}
            />
          </div>
        </motion.div>

        {/* Right Column: Interactive B&W -> Colour Portrait + Second Reset Rope */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex items-start justify-center gap-3 sm:gap-5">
            {/* Portrait Canvas Container (3:4 untouched ratio) */}
            <div className="min-w-0 flex-1 max-w-[350px] sm:max-w-[380px]">
              <InteractivePortrait
                photoSrc={PROFILE_DATA.photoSrc}
                photoAlt={PROFILE_DATA.photoAlt}
                resetTrigger={bwResetSignal}
                onColorStateChange={setHasColorRevealed}
              />
            </div>

            {/* Second Hanging Rope beside the photo to return it smoothly to B&W */}
            <div className="flex shrink-0 flex-col items-center pt-1">
              {/* Top fixture bracket */}
              <div
                aria-hidden="true"
                className="h-1 w-14 rounded-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <HangingRope
                label="Return B&W"
                sublabel={hasColorRevealed ? 'Pull / Tap' : 'Monochrome'}
                isActive={hasColorRevealed}
                onTrigger={handleReturnToBlackAndWhite}
                ropeHeight={124}
                accent="silver"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
