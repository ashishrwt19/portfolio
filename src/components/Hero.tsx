import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Box, Layers, Feather } from 'lucide-react';
import { MonolithCanvas, type SculptureMode } from './MonolithCanvas';
import { MinecraftText } from './MinecraftWordmark';
import { PixelIcon } from '../utils/minecraftIcons';
import { PROFILE } from '../data/profile';

interface HeroProps {
  ready: boolean;
  theme: 'ink' | 'paper';
}

const MODES: {
  id: SculptureMode;
  num: string;
  label: string;
  caption: string;
  icon: typeof Box;
}[] = [
  {
    id: 'voxel',
    num: '01',
    label: 'Voxel',
    caption: 'Minecraft obsidian & emerald lattice',
    icon: Box,
  },
  {
    id: 'filament',
    num: '02',
    label: 'Filament',
    caption: '3D-printed FDM parametric layers',
    icon: Layers,
  },
  {
    id: 'ink',
    num: '03',
    label: 'Ink · 04',
    caption: 'Murciélago crescent & sumi-e arcs',
    icon: Feather,
  },
];

export function Hero({ ready, theme }: HeroProps) {
  const [mode, setMode] = useState<SculptureMode>('voxel');
  const [zHeight, setZHeight] = useState(112.4);

  const easeCurve = [0.22, 1, 0.36, 1] as const;
  const isPaper = theme === 'paper';

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-white/10 pt-28 pb-10 md:pt-32 md:pb-32"
    >
      {/* Interactive Three.js Sculpture */}
      <MonolithCanvas mode={mode} theme={theme} onZReadout={setZHeight} />

      {/* Subtle directional vignette for razor-sharp typography readability */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isPaper
            ? 'bg-gradient-to-r from-[#F4F1E8]/92 via-[#F4F1E8]/55 to-transparent'
            : 'bg-gradient-to-r from-[#07090B]/92 via-[#07090B]/55 to-transparent'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-44 ${
          isPaper
            ? 'bg-gradient-to-t from-[#F4F1E8] to-transparent'
            : 'bg-gradient-to-t from-[#07090B] to-transparent'
        }`}
        aria-hidden="true"
      />

      {/* Right vertical manga/editorial margin stamp */}
      <div
        className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
        aria-hidden="true"
      >
        <span className="h-12 w-[1px] bg-white/15" />
        <span className="writing-vertical font-mono text-[10px] tracking-[0.35em] text-[#8E969D]/70 uppercase">
          第四 // HUECO MONOLITH · 2026
        </span>
        <span className="h-2 w-2 rounded-full bg-[#10E5A1]/80 shadow-[0_0_10px_rgba(16,229,161,0.8)]" />
        <span className="h-12 w-[1px] bg-white/15" />
      </div>

      {/* Top Spacer / Eyebrow */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: easeCurve }}
          className="inline-flex items-center gap-3 border border-white/12 bg-[#0E1217]/75 px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10E5A1] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10E5A1]" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#F2F1EC]/85 uppercase md:text-[11px]">
            {PROFILE.hero.eyebrow}
          </span>
        </motion.div>
      </div>

      {/* Main Monumental Headline */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-12 md:px-10">
        <div className="max-w-3xl">
          <div className="overflow-hidden pb-2">
            <motion.h1
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.15, ease: easeCurve }}
              className="mc-title-3d text-[clamp(3.6rem,10.5vw,8.2rem)] font-bold leading-[0.94] tracking-[0.04em] text-[#F2F1EC]"
            >
              <MinecraftText text={PROFILE.hero.headlineTop} theme={theme} variant="primary" />
            </motion.h1>
          </div>
          <div className="overflow-hidden pb-3">
            <motion.div
              initial={{ y: '105%' }}
              animate={ready ? { y: 0 } : {}}
              transition={{ duration: 0.85, delay: 0.25, ease: easeCurve }}
              className="flex flex-wrap items-baseline gap-x-5"
            >
              <span
                className={`mc-title-3d-sub text-[clamp(3.6rem,10.5vw,8.2rem)] font-bold leading-[0.94] tracking-[0.04em] ${
                  isPaper ? 'text-[#26303D]' : 'text-[#D4D7DC]'
                }`}
              >
                <MinecraftText
                  text={PROFILE.hero.headlineBottom}
                  theme={theme}
                  variant="secondary"
                />
              </span>
              <span className="font-pixel text-xs tracking-[0.2em] text-[#10E5A1] md:text-sm">
                // 04
              </span>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: easeCurve }}
            className="mt-6 font-serif text-2xl italic leading-snug text-[#F2F1EC]/95 md:text-4xl"
          >
            {PROFILE.hero.italicTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: easeCurve }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#8E969D] md:text-base"
          >
            {PROFILE.hero.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.62, ease: easeCurve }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="mc-block-frame mc-enchant-glint group relative inline-flex items-center gap-3 overflow-hidden border border-[#10E5A1] bg-[#10E5A1] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#07090B] uppercase transition-all duration-300 hover:bg-transparent hover:text-[#10E5A1]"
            >
              <span>Inspect Builds</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#atelier"
              className="mc-block-frame group inline-flex items-center gap-3 border border-white/20 bg-[#0E1217]/80 px-6 py-3.5 font-mono text-xs tracking-[0.18em] text-[#F2F1EC] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#10E5A1] hover:text-[#10E5A1]"
            >
              <PixelIcon name="portal" className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>Enter Atelier</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Interactive Sculpture Morph Controller + Telemetry HUD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.72, ease: easeCurve }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-6 pt-4 md:flex-row md:items-end md:px-10"
      >
        {/* Morph Mode Switcher */}
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#8E969D] uppercase">
            Interactive 3D Sculpture — Morph Form
          </span>
          <div className="inline-flex flex-wrap border border-white/12 bg-[#0E1217]/80 p-1 backdrop-blur-md">
            {MODES.map((m) => {
              const Icon = m.icon;
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                    active ? 'text-[#07090B]' : 'text-[#8E969D] hover:text-[#F2F1EC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-mode-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#10E5A1]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="font-pixel relative z-10 text-[10px]">
                    {m.num} {m.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Technical Readout */}
        <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.18em] text-[#8E969D]">
          <div className="hidden lg:block">
            <span className="text-[#8E969D]/60">BIOME: </span>
            <span className="text-[#F2F1EC]">HUECO MUNDO</span>
          </div>
          <div className="hidden border-l border-white/15 pl-5 sm:block">
            <span className="text-[#8E969D]/60">FORM: </span>
            <span className="text-[#F2F1EC]">
              {MODES.find((m) => m.id === mode)?.label}
            </span>
          </div>
          <div className="border-l border-white/15 pl-5">
            <span className="text-[#8E969D]/60">Z: </span>
            <span className="text-[#10E5A1]">{zHeight.toFixed(1)}MM</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
