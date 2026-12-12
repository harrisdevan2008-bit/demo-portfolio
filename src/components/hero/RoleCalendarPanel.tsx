import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clapperboard, Layers, PenTool, X } from 'lucide-react';
import type { RoleCalendarCell } from '../../data/profile';

interface RoleCalendarPanelProps {
  id: string;
  isOpen: boolean;
  title: string;
  subtitle: string;
  cells: RoleCalendarCell[];
  onClose: () => void;
}

function getRoleIcon(role: RoleCalendarCell['role']) {
  switch (role) {
    case 'Videographer':
      return Clapperboard;
    case 'UX/UI Designer':
      return Layers;
    case 'Graphic Designer':
      return PenTool;
  }
}

function getRoleAccent(role: RoleCalendarCell['role']) {
  switch (role) {
    case 'Videographer':
      return 'text-[#7DD3FC] border-[#38BDF8]/25 bg-[#38BDF8]/10';
    case 'UX/UI Designer':
      return 'text-[#E2B86B] border-[#E2B86B]/30 bg-[#E2B86B]/10';
    case 'Graphic Designer':
      return 'text-[#6EE7B7] border-[#10B981]/25 bg-[#10B981]/10';
  }
}

export function RoleCalendarPanel({
  id,
  isOpen,
  title,
  subtitle,
  cells,
  onClose,
}: RoleCalendarPanelProps) {
  const [selectedCellId, setSelectedCellId] = useState<string | null>(cells[0]?.id ?? null);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={id}
          role="region"
          aria-label="Skills Calendar"
          initial={{ opacity: 0, y: -14, scaleY: 0.94 }}
          animate={{ opacity: 1, y: 0, scaleY: 1, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, y: -10, scaleY: 0.95, transition: { duration: 0.18, ease: 'easeIn' } }}
          style={{ transformOrigin: 'top center' }}
          className="mt-4 overflow-hidden rounded-2xl border border-white/12 bg-[#0D1016]/95 shadow-[0_28px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          {/* Calendar Top Perforated Binding Strip */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E2B86B]/30 bg-[#E2B86B]/10 text-[#E2B86B]">
                <Calendar className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold tracking-wide text-[#F3F4F6]">
                  {title}
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#9CA3AF] uppercase">
                  {subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Calendar ring holes visual motif */}
              <div aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
                {[0, 1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className="h-2 w-2 rounded-full border border-white/20 bg-[#07080A]"
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close role calendar"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#9CA3AF] transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Calendar Role Cells */}
          <div className="grid grid-cols-1 gap-2.5 p-3 sm:grid-cols-3 sm:p-4">
            {cells.map((cell) => {
              const Icon = getRoleIcon(cell.role);
              const accentClass = getRoleAccent(cell.role);
              const isSelected = selectedCellId === cell.id;

              return (
                <button
                  key={cell.id}
                  type="button"
                  onClick={() => setSelectedCellId(cell.id)}
                  className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B] ${
                    isSelected
                      ? 'border-[#E2B86B]/50 bg-white/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.4)]'
                      : 'border-white/[0.08] bg-[#12161F]/70 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-md border ${accentClass}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-[#6B7280]">
                      {cell.tag}
                    </span>
                  </div>

                  <div className="mt-3">
                    <p className="font-display text-sm font-semibold text-[#F3F4F6]">
                      {cell.role}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                      {cell.note}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
