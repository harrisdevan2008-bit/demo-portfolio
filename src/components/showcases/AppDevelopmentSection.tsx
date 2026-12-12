import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Github, Smartphone } from 'lucide-react';
import { APP_PROJECTS, type AppProject } from '../../data/projects';
import { isConfiguredUrl } from '../../utils/links';
import { ProjectImage } from '../ui/ProjectImage';
import { SectionShell } from '../ui/SectionShell';

function RealisticPhoneMockup({ app }: { app: AppProject }) {
  return (
    <div className="relative mx-auto w-[210px] sm:w-[238px] select-none">
      {/* Subtle floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 left-1/2 h-6 w-4/5 -translate-x-1/2 rounded-full bg-black/70 blur-xl"
      />

      {/* Side hardware buttons */}
      <div
        aria-hidden="true"
        className="absolute top-20 -left-[3px] h-7 w-[3px] rounded-l-sm bg-white/20"
      />
      <div
        aria-hidden="true"
        className="absolute top-30 -left-[3px] h-11 w-[3px] rounded-l-sm bg-white/20"
      />
      <div
        aria-hidden="true"
        className="absolute top-24 -right-[3px] h-14 w-[3px] rounded-r-sm bg-white/20"
      />

      {/* Sculpted Chassis */}
      <div className="relative aspect-[9/19] w-full rounded-[2.4rem] border-[2px] border-white/18 bg-[#0B0D12] p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        {/* Inner Display Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[1.85rem] border border-white/10 bg-[#07090D]">
          {/* Dynamic Island */}
          <div
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 z-20 flex h-4.5 w-20 -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E293B]" />
          </div>

          <ProjectImage
            src={app.previewImage}
            alt={`${app.name} mobile UI preview`}
            className="h-full w-full object-cover"
            fallbackNode={
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#131824] via-[#0B0E15] to-[#07080B] p-5 pt-11">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E2B86B]/30 bg-[#E2B86B]/12 font-mono text-sm font-semibold text-[#E2B86B]">
                    {app.iconLabel}
                  </div>
                  <p className="mt-4 font-display text-base font-semibold leading-snug text-[#F3F4F6]">
                    {app.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                    {app.category}
                  </p>
                </div>

                <div className="space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3">
                  <div className="h-2 w-2/3 rounded-full bg-white/15" />
                  <div className="h-2 w-full rounded-full bg-white/10" />
                  <p className="pt-1 font-mono text-[9px] leading-relaxed text-[#6B7280]">
                    Add image in public/images/projects/apps/
                  </p>
                </div>
              </div>
            }
          />

          {/* Home Indicator Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-1 w-20 -translate-x-1/2 rounded-full bg-white/30"
          />
        </div>
      </div>
    </div>
  );
}

export function AppDevelopmentSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const wheelLockRef = useRef(0);

  const total = APP_PROJECTS.length;
  const activeApp = APP_PROJECTS[activeIndex];

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -48 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 48 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Only respond to horizontal trackpad/wheel gestures or Shift+Wheel so vertical page scrolling is never trapped
    const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (Math.abs(horizontalDelta) < 18) return;

    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;
    wheelLockRef.current = now;

    if (horizontalDelta > 0) handleNext();
    else handlePrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? 44 : -44, scale: 0.96 },
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? -44 : 44, scale: 0.96 },
  };

  if (!activeApp) return null;

  const hasGithub = isConfiguredUrl(activeApp.githubUrl);
  const hasLive = isConfiguredUrl(activeApp.liveUrl);

  return (
    <SectionShell
      id="app-development"
      kicker="03 / Mobile Craft"
      title="App Development"
      subtitle="[PLACEHOLDER: Mobile applications crafted with tactile motion, clean architecture, and focused usability.]"
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="App Development Showcase"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onWheel={handleWheel}
        className="relative focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B86B]"
      >
        {/* Layered Background Card Depth Stack */}
        {total > 1 && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 -bottom-3 -z-10 h-full rounded-[2rem] border border-white/[0.06] bg-[#0B0E14]/80 scale-[0.97]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 -bottom-6 -z-20 h-full rounded-[2rem] border border-white/[0.04] bg-[#090B10]/60 scale-[0.94]"
            />
          </>
        )}

        {/* Active Rounded Card */}
        <div className="overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#121620] via-[#0C0F16] to-[#080A0E] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:p-10 lg:p-12">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeApp.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              drag={total > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              style={{ touchAction: 'pan-y' }}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left: App Icon, Metadata, Description, Stack & Links */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2B86B]/35 bg-[#E2B86B]/12 font-mono text-sm font-bold text-[#E2B86B]">
                    {activeApp.iconLabel || <Smartphone className="h-5 w-5" />}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-wider text-[#D1D5DB]">
                      {activeApp.category}
                    </span>
                    <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] tracking-wider text-[#6EE7B7]">
                      {activeApp.status}
                    </span>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl lg:text-4xl">
                  {activeApp.name}
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9CA3AF]">
                  {activeApp.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeApp.techStack.map((tech, idx) => (
                      <span
                        key={`${activeApp.id}-tech-${idx}`}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* GitHub or Live Links */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {hasLive ? (
                    <a
                      href={activeApp.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E2B86B] px-5 py-2.5 text-sm font-semibold text-[#07080A] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    activeApp.liveUrl && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-4 py-2 font-mono text-xs text-[#6B7280]">
                        Live URL: Add in src/data/projects.ts
                      </span>
                    )
                  )}

                  {hasGithub ? (
                    <a
                      href={activeApp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    activeApp.githubUrl && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-4 py-2 font-mono text-xs text-[#6B7280]">
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub: Add in src/data/projects.ts</span>
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Right: Realistic Phone Mockup */}
              <div className="order-1 lg:order-2 lg:col-span-5">
                <RealisticPhoneMockup app={activeApp} />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls Bar: Slide Indicator + Prev/Next Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-widest text-[#E2B86B]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>

              <div className="flex items-center gap-2" role="tablist" aria-label="Choose app slide">
                {APP_PROJECTS.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`View ${item.name}`}
                      onClick={() => goTo(idx)}
                      className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B] ${
                        isCurrent ? 'w-7 bg-[#E2B86B]' : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden font-mono text-[11px] text-[#6B7280] sm:inline">
                Swipe, Shift+Scroll, or Arrow Keys
              </span>
              <button
                type="button"
                onClick={handlePrev}
                disabled={total <= 1}
                aria-label="Previous app"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F3F4F6] transition-colors hover:border-[#E2B86B]/50 hover:text-[#E2B86B] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={total <= 1}
                aria-label="Next app"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F3F4F6] transition-colors hover:border-[#E2B86B]/50 hover:text-[#E2B86B] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
