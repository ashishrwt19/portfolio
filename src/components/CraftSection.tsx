import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { BlockSlot, PixelIcon, type PixelIconName } from '../utils/minecraftIcons';

const MARQUEE_ITEMS = [
  'ANGULAR',
  'NODE.JS',
  '.NET / C#',
  'RUBY ON RAILS',
  'REACT NATIVE',
  'EXPO',
  'NUXT 3',
  'NEXT.JS',
  'TYPESCRIPT',
  'KOTLIN',
  'PRODUCT OWNERSHIP',
  'AI WORKFLOWS',
  'DEVOPS',
  'THREE.JS',
];

const DOMAIN_ICONS: PixelIconName[] = ['obsidian', 'emerald', 'pickaxe', 'enchant'];
const ENCHANT_TIERS = ['V', 'V', 'IV', 'IV', 'IV', 'IV', 'IV', 'III', 'III', 'IV'];

const SEAM_BLOCKS: ('obsidian' | 'emerald' | 'plank')[] = [
  'obsidian',
  'obsidian',
  'emerald',
  'obsidian',
  'plank',
  'obsidian',
  'obsidian',
  'emerald',
  'obsidian',
  'obsidian',
  'emerald',
  'obsidian',
  'plank',
  'obsidian',
  'emerald',
  'obsidian',
];

export function CraftSection() {
  const [minedIndices, setMinedIndices] = useState<number[]>([]);
  const [totalMined, setTotalMined] = useState(0);

  const handleMineBlock = (idx: number) => {
    if (minedIndices.includes(idx)) return;
    setMinedIndices((prev) => [...prev, idx]);
    setTotalMined((n) => n + 1);

    // Regenerate block smoothly after 4.5s so the strip stays clean
    window.setTimeout(() => {
      setMinedIndices((prev) => prev.filter((i) => i !== idx));
    }, 4500);
  };

  return (
    <section
      id="craft"
      className="relative overflow-hidden border-b border-white/10 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#8E969D] uppercase">
              <span className="text-[#10E5A1]">04</span>
              <span>/</span>
              <span>Enchanted Inventory · Polyglot Tooling</span>
            </div>
            <h2 className="mc-heading-3d text-4xl font-bold tracking-[0.02em] text-[#F2F1EC] md:text-6xl">
              Technical Matrix
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[#8E969D]">
            Language-agnostic engineering: equipping the exact stack for each build, from frontend micro-interactions to backend, mobile & product strategy.
          </p>
        </div>

        {/* 4-Domain Enchanted Obsidian Inventory Matrix */}
        <div className="grid grid-cols-1 border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-4">
          {PROFILE.skills.map((group, idx) => (
            <motion.div
              key={group.domain}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group flex flex-col justify-between border-b border-r border-white/10 bg-[#0B0F15]/60 p-6 transition-colors duration-400 hover:bg-[#0E131B]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-pixel text-[11px] tracking-[0.14em] text-[#10E5A1]">
                    CHEST {group.index}
                  </span>
                  <BlockSlot className="h-8 w-8 group-hover:border-[#10E5A1]/60">
                    <PixelIcon name={DOMAIN_ICONS[idx]} className="h-4 w-4" />
                  </BlockSlot>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F2F1EC]">
                  {group.domain}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8E969D]">
                  {group.tagline}
                </p>

                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {group.skills.map((skill, sIdx) => (
                    <li
                      key={skill}
                      className="mc-block-frame mc-enchant-glint relative flex items-center justify-between overflow-hidden border border-white/8 bg-[#070A0F]/85 px-3 py-2 font-mono text-[11px] text-[#F2F1EC]/85 transition-colors hover:border-[#10E5A1]/50 hover:text-[#F2F1EC]"
                    >
                      <span>{skill}</span>
                      <span className="font-pixel text-[10px] tracking-[0.08em] text-[#10E5A1]/85">
                        {ENCHANT_TIERS[sIdx % ENCHANT_TIERS.length]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Minimalist Kinetic Stack Marquee */}
      <div className="mt-20 border-y border-white/10 bg-[#0A0D11] py-4">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={i} className="flex items-center gap-8">
              <span className="font-display text-sm font-semibold tracking-[0.24em] text-[#8E969D]/80">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#10E5A1]/70" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Interactive Breakable Obsidian & Emerald Ore Seam */}
      <div className="mx-auto mt-10 max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#8E969D]/80 uppercase">
            <PixelIcon name="pickaxe" className="h-3.5 w-3.5" />
            <span>Interactive Ore Vein — Click blocks to mine</span>
          </div>
          <span className="font-pixel text-[10px] tracking-[0.16em] text-[#10E5A1] uppercase">
            MINED: {String(totalMined).padStart(2, '0')}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-16">
          {SEAM_BLOCKS.map((type, idx) => {
            const isMined = minedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleMineBlock(idx)}
                aria-label={`Mine ${type} block ${idx + 1}`}
                className={`group relative flex aspect-square items-center justify-center border transition-all duration-300 ${
                  isMined
                    ? 'scale-75 border-dashed border-[#10E5A1]/30 bg-transparent opacity-25'
                    : 'mc-block-frame border-white/12 bg-[#0D1117] hover:-translate-y-0.5 hover:border-[#10E5A1]'
                }`}
              >
                {!isMined && (
                  <PixelIcon
                    name={type}
                    className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
