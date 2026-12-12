import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionShellProps {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  phaseBadge?: string;
  children: ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  kicker,
  title,
  subtitle,
  phaseBadge,
  children,
  className = '',
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[#E2B86B] uppercase">
            {kicker}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">{subtitle}</p>
          )}
        </div>

        {phaseBadge && (
          <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-[#9CA3AF] uppercase">
            {phaseBadge}
          </span>
        )}
      </motion.div>

      {children}
    </section>
  );
}
