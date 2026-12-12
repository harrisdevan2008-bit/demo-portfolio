import { useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

interface HangingRopeProps {
  label: string;
  sublabel?: string;
  isActive?: boolean;
  onTrigger: () => void;
  ropeHeight?: number;
  accent?: 'gold' | 'silver';
  ariaExpanded?: boolean;
  ariaControls?: string;
}

const PULL_THRESHOLD = 32;
const MAX_PULL = 68;

export function HangingRope({
  label,
  sublabel,
  isActive = false,
  onTrigger,
  ropeHeight = 112,
  accent = 'gold',
  ariaExpanded,
  ariaControls,
}: HangingRopeProps) {
  const prefersReducedMotion = useReducedMotion();
  const pullY = useMotionValue(0);
  const swayX = useMotionValue(0);

  const [isDragging, setIsDragging] = useState(false);
  const [thresholdReached, setThresholdReached] = useState(false);

  const dragStartRef = useRef<{ y: number; x: number; moved: boolean } | null>(null);
  const patternId = useRef(`rope-braid-${Math.random().toString(36).slice(2, 8)}`).current;

  const totalCordLength = useTransform(pullY, (v) => ropeHeight + v);
  const rotateDeg = useTransform(swayX, [-30, 30], [7, -7]);

  const animateTugAndTrigger = () => {
    onTrigger();
    if (prefersReducedMotion) return;

    animate(pullY, 26, {
      duration: 0.14,
      ease: 'easeOut',
      onComplete: () => {
        animate(pullY, 0, {
          type: 'spring',
          stiffness: 340,
          damping: 18,
          mass: 0.8,
        });
      },
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { y: e.clientY, x: e.clientX, moved: false };
    setIsDragging(true);
    setThresholdReached(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStartRef.current) return;
    const dy = e.clientY - dragStartRef.current.y;
    const dx = e.clientX - dragStartRef.current.x;

    if (Math.abs(dy) > 5 || Math.abs(dx) > 5) {
      dragStartRef.current.moved = true;
    }

    const clampedY = Math.max(0, Math.min(MAX_PULL, dy));
    const clampedX = Math.max(-24, Math.min(24, dx * 0.45));
    pullY.set(clampedY);
    swayX.set(clampedX);
    setThresholdReached(clampedY >= PULL_THRESHOLD);
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStartRef.current) return;
    const wasTap = !dragStartRef.current.moved;
    const pulledPast = pullY.get() >= PULL_THRESHOLD;

    dragStartRef.current = null;
    setIsDragging(false);
    setThresholdReached(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (wasTap) {
      animateTugAndTrigger();
      return;
    }

    if (pulledPast) {
      onTrigger();
    }

    animate(pullY, 0, {
      type: 'spring',
      stiffness: 320,
      damping: 19,
      mass: 0.85,
    });
    animate(swayX, 0, {
      type: 'spring',
      stiffness: 240,
      damping: 16,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      animateTugAndTrigger();
    }
  };

  const collarStroke = accent === 'gold' ? '#E2B86B' : '#CBD5E1';
  const ringBg =
    accent === 'gold'
      ? 'border-[#E2B86B]/45 bg-[#19150E] text-[#F3DFB5]'
      : 'border-white/25 bg-[#14171F] text-[#E5E7EB]';

  return (
    <div className="relative inline-flex flex-col items-center select-none">
      {/* Top Anchor Grommet */}
      <div
        aria-hidden="true"
        className="z-10 flex h-4 w-4 items-center justify-center rounded-full border border-white/25 bg-[#161922] shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: collarStroke }}
        />
      </div>

      {/* Swinging & Stretching Rope Assembly */}
      <motion.div
        style={{ rotate: prefersReducedMotion ? 0 : rotateDeg, transformOrigin: 'top center' }}
        className="flex flex-col items-center -mt-1"
      >
        {/* Dynamic SVG Braided Cord */}
        <motion.svg
          aria-hidden="true"
          width="20"
          style={{ height: prefersReducedMotion ? ropeHeight : totalCordLength }}
          className="overflow-visible drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <pattern
              id={patternId}
              width="12"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              {/* Core shadow */}
              <rect x="3" y="0" width="6" height="16" fill="#4E3B24" />
              {/* Twisted right-hand strand */}
              <path
                d="M2,0 C7,4 7,12 2,16"
                fill="none"
                stroke="#B99362"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Twisted highlight strand */}
              <path
                d="M10,0 C5,4 5,12 10,16"
                fill="none"
                stroke="#85633B"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Fine highlight fiber */}
              <path
                d="M3.2,2 C6.4,5 6.4,11 3.2,14"
                fill="none"
                stroke="#DFC092"
                strokeWidth="0.9"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
            </pattern>
          </defs>

          <rect x="4" y="0" width="12" height="100%" rx="5" fill={`url(#${patternId})`} />
        </motion.svg>

        {/* Interactive Weighted Brass/Steel Ferrule & Knot Handle */}
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          onKeyDown={handleKeyDown}
          aria-label={label}
          aria-expanded={ariaExpanded}
          aria-controls={ariaControls}
          style={{ touchAction: 'none' }}
          className={`group relative -mt-1 flex cursor-grab flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2B86B] active:cursor-grabbing ${
            isDragging ? 'scale-[1.03]' : ''
          }`}
        >
          {/* Metallic collar */}
          <span
            aria-hidden="true"
            className="h-3 w-4 rounded-t-sm border border-white/20 bg-gradient-to-r from-[#58472A] via-[#D8B472] to-[#58472A] shadow-md"
          />
          {/* Knotted weighted pull tab */}
          <span
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] uppercase shadow-[0_10px_25px_rgba(0,0,0,0.65)] transition-all duration-200 ${ringBg} ${
              thresholdReached || isActive
                ? 'border-[#E2B86B] shadow-[0_0_20px_rgba(226,184,107,0.3)]'
                : 'group-hover:border-white/40'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                thresholdReached || isActive ? 'bg-[#E2B86B]' : 'bg-white/45'
              }`}
            />
            <span>{thresholdReached ? 'Release' : label}</span>
          </span>
          {sublabel && (
            <span className="mt-1.5 font-mono text-[10px] tracking-wider text-[#6B7280]">
              {sublabel}
            </span>
          )}
        </button>
      </motion.div>
    </div>
  );
}
