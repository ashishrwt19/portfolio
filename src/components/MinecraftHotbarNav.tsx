import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PixelIcon, type PixelIconName } from '../utils/minecraftIcons';

interface HotbarSlot {
  key: string;
  id: string;
  href: string;
  label: string;
  icon: PixelIconName;
}

const SLOTS: HotbarSlot[] = [
  { key: '1', id: 'top', href: '#top', label: 'Spawn', icon: 'obsidian' },
  { key: '2', id: 'about', href: '#about', label: 'Lore', icon: 'book' },
  { key: '3', id: 'work', href: '#work', label: 'Builds', icon: 'crafting' },
  { key: '4', id: 'experience', href: '#experience', label: 'Chronicle', icon: 'emerald' },
  { key: '5', id: 'craft', href: '#craft', label: 'Inventory', icon: 'enchant' },
  { key: '6', id: 'atelier', href: '#atelier', label: 'Atelier', icon: 'portal' },
  { key: '7', id: 'contact', href: '#contact', label: 'Beacon', icon: 'beacon' },
];

const XP_SEGMENTS = 18;

interface MinecraftHotbarNavProps {
  onReachMaxLevel?: () => void;
}

export function MinecraftHotbarNav({ onReachMaxLevel }: MinecraftHotbarNavProps) {
  const [activeId, setActiveId] = useState<string>('top');
  const [scrollPct, setScrollPct] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);
  const [hiddenByDialog, setHiddenByDialog] = useState(false);
  const maxTriggeredRef = useRef(false);
  const onReachMaxLevelRef = useRef(onReachMaxLevel);

  useEffect(() => {
    onReachMaxLevelRef.current = onReachMaxLevel;
  }, [onReachMaxLevel]);

  // Track scroll progress for XP bar + active section scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollPct(pct);

      if (pct >= 0.96 && !maxTriggeredRef.current) {
        maxTriggeredRef.current = true;
        onReachMaxLevelRef.current?.();
      }

      // Determine active section
      const mid = window.scrollY + window.innerHeight * 0.4;
      let current = 'top';
      for (const slot of SLOTS) {
        const el = document.getElementById(slot.id);
        if (el && el.offsetTop <= mid) {
          current = slot.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide global hotbar whenever a fullscreen modal/drawer dialog is open
  useEffect(() => {
    const checkDialog = () => {
      setHiddenByDialog(Boolean(document.querySelector('[role="dialog"]')));
    };
    const observer = new MutationObserver(checkDialog);
    observer.observe(document.body, { childList: true, subtree: true });
    checkDialog();
    return () => observer.disconnect();
  }, []);

  // Keyboard 1-7 quick-slot jump when no modal or input is focused
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (hiddenByDialog) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= SLOTS.length) {
        const slot = SLOTS[num - 1];
        const el = document.getElementById(slot.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hiddenByDialog]);

  const xpLevel = Math.round(scrollPct * 99);
  const filledSegments = Math.round(scrollPct * XP_SEGMENTS);
  const activeSlot = SLOTS.find((s) => s.id === (hoveredSlot ?? activeId)) ?? SLOTS[0];

  if (hiddenByDialog) return null;

  return (
    <motion.nav
      aria-label="Minecraft Hotbar Section Navigation"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-1.5 md:flex"
    >
      {/* Active / Hovered Item Tooltip + Live XP Level Row */}
      <div className="flex w-full items-center justify-between border border-white/12 bg-[#07090B]/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.2em] uppercase backdrop-blur-md">
        <div className="flex items-center gap-1.5 text-[#F2F1EC]/95">
          <span className="text-[#10E5A1]">[{activeSlot.key}]</span>
          <span>{activeSlot.label}</span>
        </div>
        <span
          title="Exploration XP Level"
          className="font-bold tracking-[0.14em] text-[#10E5A1]"
        >
          LVL {String(xpLevel).padStart(2, '0')}
        </span>
      </div>

      {/* Minecraft Segmented XP Scroll Bar */}
      <div className="flex w-full items-center justify-center px-1">
        <div className="flex w-full gap-[2px] border border-white/12 bg-[#07090B]/90 p-[2px]">
          {Array.from({ length: XP_SEGMENTS }).map((_, i) => (
            <div
              key={i}
              className={`h-[4px] flex-1 transition-colors duration-200 ${
                i < filledSegments
                  ? 'bg-[#10E5A1] shadow-[0_0_8px_rgba(16,229,161,0.75)]'
                  : 'bg-white/[0.06]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 7-Slot Hueco Obsidian Hotbar */}
      <div className="pointer-events-auto flex items-center gap-1 border border-white/15 bg-[#07090B]/88 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl">
        {SLOTS.map((slot) => {
          const isActive = activeId === slot.id;
          return (
            <a
              key={slot.id}
              href={slot.href}
              onMouseEnter={() => setHoveredSlot(slot.id)}
              onMouseLeave={() => setHoveredSlot(null)}
              aria-label={`Jump to ${slot.label} (Key ${slot.key})`}
              className={`mc-block-frame group relative flex h-10 w-10 items-center justify-center border transition-all duration-200 ${
                isActive
                  ? 'border-[#10E5A1] bg-[#10E5A1]/14 shadow-[0_0_16px_rgba(16,229,161,0.3)]'
                  : 'border-white/10 bg-[#0D1117]/90 hover:border-white/35 hover:bg-[#141B24]'
              }`}
            >
              <span
                className={`absolute left-1 top-0.5 font-mono text-[8px] ${
                  isActive ? 'text-[#10E5A1]' : 'text-[#8E969D]/65'
                }`}
              >
                {slot.key}
              </span>
              <PixelIcon
                name={slot.icon}
                className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                  isActive ? 'scale-105' : 'opacity-80 group-hover:opacity-100'
                }`}
              />
              {isActive && (
                <motion.span
                  layoutId="hotbar-active-corner"
                  className="pointer-events-none absolute -inset-[1px] border border-[#10E5A1]"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
}
