import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { TIMELINE_2024_DATA } from '../../data/timeline2024';
import { SectionShell } from '../ui/SectionShell';

export function Timeline2024Section() {
  return (
    <SectionShell
      id="additional-2024"
      kicker="09 / Archive"
      title="Additional – 2024"
      subtitle="[PLACEHOLDER: Visual timeline of 2024 activities, experiences, and achievements — editable in src/data/timeline2024.ts.]"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* Central vertical spine on md+, left-aligned on mobile */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-[#E2B86B]/60 via-white/15 to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-8 md:space-y-12">
          {TIMELINE_2024_DATA.map((item, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
              >
                {/* Luminous Node on Spine */}
                <div
                  aria-hidden="true"
                  className="absolute top-7 left-4 z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border border-[#E2B86B] bg-[#07080A] shadow-[0_0_14px_rgba(226,184,107,0.5)] md:left-1/2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E2B86B]" />
                </div>

                {/* Alternating card placement on desktop */}
                <div
                  className={
                    isLeft
                      ? 'md:col-start-1 md:pr-4'
                      : 'md:col-start-2 md:pl-4'
                  }
                >
                  <article className="rounded-3xl border border-white/10 bg-[#0D1016]/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-colors hover:border-white/20 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#E2B86B] uppercase">
                        <CalendarDays className="h-3.5 w-3.5" />
                        <span>{item.month}</span>
                      </span>

                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-wider text-[#9CA3AF]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#F3F4F6]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                      {item.description}
                    </p>
                  </article>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </SectionShell>
  );
}
