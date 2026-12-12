import { motion, useReducedMotion } from 'framer-motion';
import type { DoorColorKey } from '../../data/doors';

interface ArchDoorGraphicProps {
  color: DoorColorKey;
  isOpen: boolean;
  isHovered?: boolean;
  size?: 'grid' | 'detail';
}

interface DoorTheme {
  frameStroke: string;
  frameFill: string;
  leafBase: string;
  leafPanel: string;
  leafTrim: string;
  handleColor: string;
  portalGlow: string;
  edgeGlowShadow: string;
  thresholdCore: string;
}

const DOOR_THEMES: Record<DoorColorKey, DoorTheme> = {
  blue: {
    frameStroke: '#60A5FA',
    frameFill: '#0B1424',
    leafBase: '#122645',
    leafPanel: '#0D1C35',
    leafTrim: '#3B82F6',
    handleColor: '#93C5FD',
    portalGlow: 'rgba(59, 130, 246, 0.34)',
    edgeGlowShadow: '0 0 32px rgba(59, 130, 246, 0.28)',
    thresholdCore: 'radial-gradient(circle at 50% 45%, rgba(147,197,253,0.45), rgba(37,99,235,0.12) 65%, transparent 85%)',
  },
  black: {
    // High-contrast moonlight rim & graphite panels so Black door stands out clearly on #07080A
    frameStroke: '#E2E8F0',
    frameFill: '#12151C',
    leafBase: '#181C24',
    leafPanel: '#0F1218',
    leafTrim: '#94A3B8',
    handleColor: '#F8FAFC',
    portalGlow: 'rgba(226, 232, 240, 0.28)',
    edgeGlowShadow: '0 0 28px rgba(226, 232, 240, 0.28), inset 0 0 18px rgba(255, 255, 255, 0.08)',
    thresholdCore: 'radial-gradient(circle at 50% 45%, rgba(248,250,252,0.42), rgba(148,163,184,0.14) 65%, transparent 85%)',
  },
  green: {
    frameStroke: '#34D399',
    frameFill: '#091A15',
    leafBase: '#102D24',
    leafPanel: '#0B201A',
    leafTrim: '#10B981',
    handleColor: '#6EE7B7',
    portalGlow: 'rgba(16, 185, 129, 0.32)',
    edgeGlowShadow: '0 0 30px rgba(16, 185, 129, 0.26)',
    thresholdCore: 'radial-gradient(circle at 50% 45%, rgba(110,231,183,0.42), rgba(16,185,129,0.12) 65%, transparent 85%)',
  },
  red: {
    frameStroke: '#F87171',
    frameFill: '#1E0D11',
    leafBase: '#321319',
    leafPanel: '#230C11',
    leafTrim: '#EF4444',
    handleColor: '#FCA5A5',
    portalGlow: 'rgba(239, 68, 68, 0.32)',
    edgeGlowShadow: '0 0 30px rgba(239, 68, 68, 0.26)',
    thresholdCore: 'radial-gradient(circle at 50% 45%, rgba(252,165,165,0.42), rgba(239,68,68,0.12) 65%, transparent 85%)',
  },
};

export function ArchDoorGraphic({
  color,
  isOpen,
  isHovered = false,
  size = 'grid',
}: ArchDoorGraphicProps) {
  const prefersReducedMotion = useReducedMotion();
  const theme = DOOR_THEMES[color];

  const widthClass =
    size === 'detail'
      ? 'w-[200px] sm:w-[240px] lg:w-[270px]'
      : 'w-[155px] sm:w-[175px]';

  // Door swings smoothly along left hinge
  const swingAngle = isOpen ? (prefersReducedMotion ? 0 : -64) : isHovered && !prefersReducedMotion ? -8 : 0;

  return (
    <div
      className={`relative mx-auto aspect-[3/4.3] ${widthClass} select-none`}
      style={{ perspective: '1050px' }}
    >
      {/* Ambient Edge Glow behind the Arch */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isOpen ? 0.95 : isHovered ? 0.8 : color === 'black' ? 0.65 : 0.45,
          scale: isOpen ? 1.05 : isHovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-2xl blur-xl"
        style={{ backgroundColor: theme.portalGlow }}
      />

      {/* Outer Arch Casing */}
      <div
        className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-xl border transition-shadow duration-300"
        style={{
          borderColor: isHovered || isOpen || color === 'black' ? theme.frameStroke : `${theme.frameStroke}88`,
          backgroundColor: theme.frameFill,
          boxShadow: theme.edgeGlowShadow,
        }}
      >
        {/* Illuminated Interior Portal (revealed behind swinging door leaf) */}
        <div
          aria-hidden="true"
          className="absolute inset-2.5 overflow-hidden rounded-t-[999px] rounded-b-lg bg-[#050608] border border-white/10"
        >
          <motion.div
            animate={{ opacity: isOpen ? 1 : isHovered ? 0.45 : 0.18 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
            style={{ background: theme.thresholdCore }}
          />

          {/* Subtle architectural interior perspective lines */}
          <svg
            viewBox="0 0 160 240"
            className="h-full w-full opacity-55"
            fill="none"
          >
            <path
              d="M24 238 L24 90 C24 44 50 18 80 18 C110 18 136 44 136 90 L136 238"
              stroke={theme.frameStroke}
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              d="M46 238 L46 102 C46 68 62 48 80 48 C98 48 114 68 114 102 L114 238"
              stroke={theme.frameStroke}
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <line
              x1="12"
              y1="236"
              x2="148"
              y2="236"
              stroke={theme.frameStroke}
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Hinged Illustrated 2D/3D Arch Door Leaf */}
        <motion.div
          aria-hidden="true"
          animate={{
            rotateY: swingAngle,
            opacity: prefersReducedMotion && isOpen ? 0.16 : 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 150,
            damping: 22,
            mass: 0.9,
          }}
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
          }}
          className="absolute inset-2.5 overflow-hidden rounded-t-[999px] rounded-b-lg"
        >
          <svg
            viewBox="0 0 180 264"
            className="h-full w-full"
            fill="none"
          >
            {/* Main Arch Door Body */}
            <path
              d="M2 262 L2 92 C2 40 40 2 90 2 C140 2 178 40 178 92 L178 262 Z"
              fill={theme.leafBase}
              stroke={theme.frameStroke}
              strokeWidth="2.5"
            />

            {/* Subtle 2D/3D Bevel Highlight on Inner Arch */}
            <path
              d="M12 254 L12 94 C12 48 46 12 90 12 C134 12 168 48 168 94 L168 254 Z"
              fill={theme.leafPanel}
              stroke={theme.leafTrim}
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />

            {/* Upper Geometric Arch Window / Medallion */}
            <path
              d="M34 122 L34 94 C34 61 58 36 90 36 C122 36 146 61 146 94 L146 122 Z"
              fill={theme.leafBase}
              stroke={theme.leafTrim}
              strokeOpacity="0.7"
              strokeWidth="1.4"
            />
            <circle
              cx="90"
              cy="82"
              r="18"
              stroke={theme.frameStroke}
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            <line
              x1="90"
              y1="44"
              x2="90"
              y2="116"
              stroke={theme.leafTrim}
              strokeOpacity="0.35"
              strokeWidth="1.1"
            />
            <line
              x1="44"
              y1="82"
              x2="136"
              y2="82"
              stroke={theme.leafTrim}
              strokeOpacity="0.35"
              strokeWidth="1.1"
            />

            {/* Lower Architectural Panels */}
            <rect
              x="34"
              y="140"
              width="48"
              height="96"
              rx="4"
              fill={theme.leafBase}
              stroke={theme.leafTrim}
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />
            <rect
              x="98"
              y="140"
              width="48"
              height="96"
              rx="4"
              fill={theme.leafBase}
              stroke={theme.leafTrim}
              strokeOpacity="0.55"
              strokeWidth="1.3"
            />

            {/* Door Handle / Latch */}
            <circle
              cx="154"
              cy="148"
              r="6.5"
              fill="#07080A"
              stroke={theme.handleColor}
              strokeWidth="2"
            />
            <rect
              x="146"
              y="146.5"
              width="12"
              height="3"
              rx="1.5"
              fill={theme.handleColor}
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
