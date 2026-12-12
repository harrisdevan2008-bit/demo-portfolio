import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { DOORS_DATA, DOORS_SECTION_META, type DoorColorKey, type DoorEntry } from '../../data/doors';
import { SectionShell } from '../ui/SectionShell';
import { ArchDoorGraphic } from './ArchDoorGraphic';

const ACCENT_BADGE_MAP: Record<DoorColorKey, string> = {
  blue: 'border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#93C5FD]',
  black: 'border-white/30 bg-white/[0.06] text-[#F1F5F9]',
  green: 'border-[#10B981]/40 bg-[#10B981]/10 text-[#6EE7B7]',
  red: 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#FCA5A5]',
};

export function DoorsSection() {
  const [activeDoorId, setActiveDoorId] = useState<string | null>(null);
  const [hoveredDoorId, setHoveredDoorId] = useState<string | null>(null);

  const activeDoor: DoorEntry | undefined = DOORS_DATA.find((d) => d.id === activeDoorId);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeDoorId) {
        setActiveDoorId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoorId]);

  const scrollToTargetSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <SectionShell
      id="doors"
      kicker={DOORS_SECTION_META.kicker}
      title={DOORS_SECTION_META.heading}
      subtitle={DOORS_SECTION_META.subheading}
    >
      <AnimatePresence mode="wait">
        {!activeDoor ? (
          /* All Four Doors Grid */
          <motion.div
            key="doors-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.16, ease: 'easeIn' } }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {DOORS_DATA.map((door, idx) => {
              const isHovered = hoveredDoorId === door.id;
              return (
                <motion.button
                  key={door.id}
                  type="button"
                  onClick={() => setActiveDoorId(door.id)}
                  onMouseEnter={() => setHoveredDoorId(door.id)}
                  onMouseLeave={() => setHoveredDoorId(null)}
                  onFocus={() => setHoveredDoorId(door.id)}
                  onBlur={() => setHoveredDoorId(null)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="group flex flex-col items-center rounded-3xl border border-white/[0.08] bg-[#0D1016]/85 px-5 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#11151E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                >
                  <ArchDoorGraphic
                    color={door.color}
                    isOpen={false}
                    isHovered={isHovered}
                    size="grid"
                  />

                  <div className="mt-7 flex flex-col items-center">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] uppercase ${
                        ACCENT_BADGE_MAP[door.color]
                      }`}
                    >
                      {door.subtitle}
                    </span>

                    <h3 className="mt-3 font-display text-lg font-semibold text-[#F3F4F6] transition-colors group-hover:text-white">
                      {door.title}
                    </h3>

                    <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#9CA3AF] transition-colors group-hover:text-[#E2B86B]">
                      <span>Open Door</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        ) : (
          /* Opened Door Split View: Desktop = Text LEFT, Door RIGHT; Mobile = Door ABOVE Text */
          <motion.div
            key={`door-detail-${activeDoor.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.16, ease: 'easeIn' } }}
            className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0D1016]/95 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.65)] sm:p-10"
          >
            {/* Close Button */}
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <span
                className={`inline-flex items-center rounded-full border px-3.5 py-1 font-mono text-[11px] tracking-[0.18em] uppercase ${
                  ACCENT_BADGE_MAP[activeDoor.color]
                }`}
              >
                {activeDoor.subtitle} — Open
              </span>

              <button
                type="button"
                onClick={() => setActiveDoorId(null)}
                aria-label="Close opened door and return to all four doors"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#E2B86B]/50 hover:text-[#E2B86B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
              >
                <X className="h-3.5 w-3.5" />
                <span>All Doors</span>
              </button>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* RIGHT on Desktop, TOP (above text) on Mobile */}
              <div className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-5">
                <ArchDoorGraphic
                  color={activeDoor.color}
                  isOpen={true}
                  size="detail"
                />
              </div>

              {/* LEFT on Desktop, BOTTOM (below door) on Mobile */}
              <div className="order-2 lg:order-1 lg:col-span-7">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
                  {activeDoor.title}
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9CA3AF]">
                  {activeDoor.description}
                </p>

                {/* Highlight List inside this Door */}
                <ul className="mt-6 space-y-3">
                  {activeDoor.items.map((item, idx) => (
                    <li
                      key={`${activeDoor.id}-item-${idx}`}
                      className="flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#F3F4F6]">{item.label}</p>
                        {item.detail && (
                          <p className="mt-0.5 text-xs text-[#9CA3AF]">{item.detail}</p>
                        )}
                      </div>

                      {item.href && (
                        <a
                          href={item.href}
                          onClick={(e) => {
                            if (item.href?.startsWith('#')) {
                              e.preventDefault();
                              scrollToTargetSection(item.href.slice(1));
                            }
                          }}
                          className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#E2B86B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>

                {/* Direct Link to Full Section (where one exists) */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {activeDoor.targetSectionId && (
                    <button
                      type="button"
                      onClick={() => scrollToTargetSection(activeDoor.targetSectionId!)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E2B86B] px-6 py-3 text-sm font-semibold text-[#07080A] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                    >
                      <span>{activeDoor.targetSectionLabel ?? 'Go to Full Section'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveDoorId(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#D1D5DB] transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
                  >
                    Back to Four Doors
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
