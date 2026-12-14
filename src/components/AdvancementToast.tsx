import { AnimatePresence, motion } from 'framer-motion';
import { PixelIcon, type PixelIconName } from '../utils/minecraftIcons';

export interface AdvancementNotification {
  id: number;
  eyebrow: string;
  title: string;
  icon: PixelIconName;
}

interface AdvancementToastProps {
  toast: AdvancementNotification | null;
}

export function AdvancementToast({ toast }: AdvancementToastProps) {
  return (
    <div className="pointer-events-none fixed right-5 top-20 z-[85] md:right-8 md:top-24">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mc-block-frame flex items-center gap-3.5 border border-[#10E5A1]/65 bg-[#0A0E14]/95 px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#10E5A1]/50 bg-[#10E5A1]/10">
              <PixelIcon name={toast.icon} className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-pixel text-[9px] tracking-[0.14em] text-[#10E5A1] uppercase">
                {toast.eyebrow}
              </span>
              <span className="mt-0.5 font-mc text-base font-bold tracking-[0.02em] text-[#F2F1EC]">
                {toast.title}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
