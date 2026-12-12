import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Paintbrush, RotateCcw } from 'lucide-react';

interface InteractivePortraitProps {
  photoSrc: string;
  photoAlt: string;
  resetTrigger: number;
  onColorStateChange?: (hasRevealedColor: boolean) => void;
}

export function InteractivePortrait({
  photoSrc,
  photoAlt,
  resetTrigger,
  onColorStateChange,
}: InteractivePortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bwOffscreenRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const isDrawingRef = useRef(false);
  const resetAnimRef = useRef<number | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [revealStep, setRevealStep] = useState(0);

  const notifyColorState = useCallback(
    (revealed: boolean) => {
      setHasRevealed(revealed);
      onColorStateChange?.(revealed);
    },
    [onColorStateChange]
  );

  // Build monochrome offscreen buffer and paint visible canvas
  const syncCanvasBuffers = useCallback(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (!container || !canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);

    // Offscreen B&W canvas
    let bwCanvas = bwOffscreenRef.current;
    if (!bwCanvas) {
      bwCanvas = document.createElement('canvas');
      bwOffscreenRef.current = bwCanvas;
    }
    bwCanvas.width = width;
    bwCanvas.height = height;

    const bwCtx = bwCanvas.getContext('2d', { willReadFrequently: true });
    if (!bwCtx) return;

    bwCtx.clearRect(0, 0, width, height);
    bwCtx.drawImage(img, 0, 0, width, height);

    // Reliable pixel-luminance grayscale conversion across all browsers
    const imgData = bwCtx.getImageData(0, 0, width, height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      // Subtle cinematic contrast curve without altering proportions
      const contrasted = Math.max(0, Math.min(255, (lum - 128) * 1.06 + 128));
      data[i] = contrasted;
      data[i + 1] = contrasted;
      data[i + 2] = contrasted;
    }
    bwCtx.putImageData(imgData, 0, 0);

    // Visible canvas
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(bwCanvas, 0, 0);
  }, []);

  useEffect(() => {
    const img = new Image();
    img.src = photoSrc;
    img.onload = () => {
      imageRef.current = img;
      setIsLoaded(true);
      syncCanvasBuffers();
    };
  }, [photoSrc, syncCanvasBuffers]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      if (isLoaded && !hasRevealed) {
        syncCanvasBuffers();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [isLoaded, hasRevealed, syncCanvasBuffers]);

  // Smoothly animate back to black & white when second rope is pulled
  useEffect(() => {
    if (resetTrigger === 0) return;

    const canvas = canvasRef.current;
    const bwCanvas = bwOffscreenRef.current;
    if (!canvas || !bwCanvas) return;

    if (resetAnimRef.current !== null) {
      cancelAnimationFrame(resetAnimRef.current);
      resetAnimRef.current = null;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (prefersReducedMotion) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bwCanvas, 0, 0);
      setRevealStep(0);
      notifyColorState(false);
      return;
    }

    // Snapshot current partially-revealed mask so we can smoothly dissolve B&W back over it
    const snapshot = document.createElement('canvas');
    snapshot.width = canvas.width;
    snapshot.height = canvas.height;
    const snapCtx = snapshot.getContext('2d');
    snapCtx?.drawImage(canvas, 0, 0);

    const duration = 680;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);

      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.globalAlpha = 1;
      ctx.drawImage(snapshot, 0, 0);

      ctx.globalAlpha = eased;
      ctx.drawImage(bwCanvas, 0, 0);
      ctx.globalAlpha = 1;

      if (progress < 1) {
        resetAnimRef.current = requestAnimationFrame(step);
      } else {
        resetAnimRef.current = null;
        setRevealStep(0);
        notifyColorState(false);
      }
    };

    resetAnimRef.current = requestAnimationFrame(step);
    return () => {
      if (resetAnimRef.current !== null) {
        cancelAnimationFrame(resetAnimRef.current);
      }
    };
  }, [resetTrigger, prefersReducedMotion, notifyColorState]);

  const eraseBrushAt = useCallback(
    (clientX: number, clientY: number, radiusPx = 46) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;
      const r = radiusPx * scaleX;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const drawSoftCircle = (cx: number, cy: number) => {
        const grad = ctx.createRadialGradient(cx, cy, r * 0.15, cx, cy, r);
        grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
        grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.72)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      };

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';

      const prev = lastPointRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(dist / (r * 0.28)));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          drawSoftCircle(prev.x + dx * t, prev.y + dy * t);
        }
      } else {
        drawSoftCircle(x, y);
      }

      ctx.restore();
      lastPointRef.current = { x, y };
      if (!hasRevealed) notifyColorState(true);
    },
    [hasRevealed, notifyColorState]
  );

  // Progressive tap / keyboard colour reveal so every interaction works without drag
  const handleProgressiveReveal = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nextStep = (revealStep % 3) + 1;
    setRevealStep(nextStep);

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';

    if (nextStep === 3) {
      // Full colour reveal
      ctx.fillStyle = 'rgba(0, 0, 0, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      const cx = canvas.width * (nextStep === 1 ? 0.5 : 0.45);
      const cy = canvas.height * (nextStep === 1 ? 0.36 : 0.55);
      const r = Math.max(canvas.width, canvas.height) * (nextStep === 1 ? 0.38 : 0.58);
      const grad = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
      grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.85)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    notifyColorState(true);
  }, [revealStep, notifyColorState]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    // Cancel any active B&W return animation if user starts rubbing again
    if (resetAnimRef.current !== null) {
      cancelAnimationFrame(resetAnimRef.current);
      resetAnimRef.current = null;
    }
    isDrawingRef.current = true;
    lastPointRef.current = null;
    eraseBrushAt(e.clientX, e.clientY, 52);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    eraseBrushAt(e.clientX, e.clientY, 48);
  };

  const handlePointerEnd = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleProgressiveReveal();
    }
  };

  return (
    <div className="relative w-full max-w-[350px] sm:max-w-[380px]">
      {/* Subtle ambient backlight behind portrait frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-b from-[#E2B86B]/12 via-transparent to-transparent blur-2xl"
      />

      {/* Portrait Frame locked strictly to 3:4 natural aspect ratio (1086x1448) — zero cropping or distortion */}
      <div
        ref={containerRef}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem] border border-white/14 bg-[#0D1016] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Untouched original color portrait underneath */}
        <img
          src={photoSrc}
          alt={photoAlt}
          draggable={false}
          className="block h-full w-full object-contain select-none"
        />

        {/* Grayscale mask canvas — touch-action: pan-y preserves native vertical page scrolling */}
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="img"
          aria-label={`${photoAlt}. Currently ${
            hasRevealed ? 'revealing original colour' : 'in black and white'
          }. Drag, tap, or press Enter to reveal colour.`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onKeyDown={handleCanvasKeyDown}
          style={{ touchAction: 'pan-y' }}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#E2B86B]"
        />

        {/* Subtle non-intrusive bottom bar outside face area */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pt-8 pb-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#E5E7EB]/90 uppercase">
            <Paintbrush className="h-3 w-3 text-[#E2B86B]" />
            <span>{hasRevealed ? 'Colour Revealed' : 'Rub / Tap to Reveal'}</span>
          </span>

          <button
            type="button"
            onClick={handleProgressiveReveal}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#F3F4F6] backdrop-blur-md transition-colors hover:border-[#E2B86B]/60 hover:text-[#E2B86B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            <span>{revealStep >= 3 ? 'Revealed' : 'Reveal'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
