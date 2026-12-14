import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#07090B] px-6 py-8 md:px-12"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.25em] text-[#8E969D]">
            <span>ASHISH RAWAT // PORTFOLIO</span>
            <span>NO. 04 — HUECO MONOLITH</span>
          </div>

          <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs tracking-[0.22em] text-[#8E969D]">
                SLICING LAYER {String(Math.round(progress * 4.2)).padStart(3, '0')} / 420
              </span>
              <span className="mc-title-3d text-4xl font-bold tracking-[0.04em] text-[#F2F1EC] md:text-5xl">
                {String(progress).padStart(3, '0')}
                <span className="text-[#10E5A1]">%</span>
              </span>
            </div>

            {/* 3D Printer Extruder Progress Beam */}
            <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full bg-[#10E5A1] shadow-[0_0_16px_rgba(16,229,161,0.9)]"
              />
            </div>

            <div className="flex justify-between font-mono text-[10px] tracking-[0.2em] text-[#8E969D]/70">
              <span>INK · VOXEL · FILAMENT</span>
              <span>Z: {(progress * 2.2).toFixed(1)}MM</span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#8E969D]/60">
            <span>FARIDABAD, IN</span>
            <span>READYING CANVAS</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
