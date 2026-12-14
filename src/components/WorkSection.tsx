import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2, ExternalLink, ArrowRight } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/profile';
import { BlockSlot, PixelIcon, type PixelIconName } from '../utils/minecraftIcons';

const CATEGORIES = [
  'All',
  'Product & Mobile',
  'Enterprise Web',
  'Full-Stack Web',
  'Frontend & Mobile',
] as const;

interface RecipeCell {
  label: string;
  icon: PixelIconName;
}

/** 3x3 Minecraft Crafting Recipes for Featured Systems */
const SYSTEM_RECIPES: Record<
  string,
  {
    outputIcon: PixelIconName;
    enchantments: string[];
    grid: (RecipeCell | null)[];
  }
> = {
  kpifire: {
    outputIcon: 'lantern',
    enchantments: ['Product Ownership V', 'Full-Stack IV', 'Mobile Architecture IV'],
    grid: [
      { label: 'ANGULAR', icon: 'obsidian' },
      { label: 'NODE.JS', icon: 'emerald' },
      { label: 'EXPO', icon: 'lantern' },
      { label: 'RNATIVE', icon: 'enchant' },
      { label: 'PO LEAD', icon: 'beacon' },
      { label: 'AI OPS', icon: 'portal' },
      null,
      { label: 'DEVOPS', icon: 'pickaxe' },
      null,
    ],
  },
  'vision-navigation': {
    outputIcon: 'beacon',
    enchantments: ['Enterprise Scale IV', 'Angular IV', '.NET Architecture IV'],
    grid: [
      { label: 'ANGULAR', icon: 'obsidian' },
      { label: 'TS', icon: 'plank' },
      { label: '.NET', icon: 'emerald' },
      null,
      { label: 'C# API', icon: 'enchant' },
      null,
      { label: 'SQL', icon: 'obsidian' },
      { label: 'KPI UI', icon: 'lantern' },
      { label: 'TENANT', icon: 'obsidian' },
    ],
  },
  actionstrategy: {
    outputIcon: 'emerald',
    enchantments: ['Execution UX IV', 'Angular IV', '.NET Core IV'],
    grid: [
      null,
      { label: 'ANGULAR', icon: 'obsidian' },
      null,
      { label: '.NET', icon: 'emerald' },
      { label: 'REST', icon: 'enchant' },
      { label: 'TS', icon: 'plank' },
      { label: 'BOARDS', icon: 'crafting' },
      { label: 'REPORTS', icon: 'book' },
      { label: 'METRICS', icon: 'lantern' },
    ],
  },
  linkscout: {
    outputIcon: 'portal',
    enchantments: ['Polyglot Agility V', 'Ruby on Rails IV', 'Rapid Ship IV'],
    grid: [
      { label: 'RUBY', icon: 'emerald' },
      { label: 'RAILS', icon: 'portal' },
      { label: 'MVC', icon: 'obsidian' },
      null,
      { label: 'PGSQL', icon: 'enchant' },
      null,
      { label: 'JS/UI', icon: 'plank' },
      { label: 'DEPLOY', icon: 'pickaxe' },
      null,
    ],
  },
  growskills: {
    outputIcon: 'crafting',
    enchantments: ['Sole Frontend V', 'Nuxt 3 IV', 'Mentorship IV'],
    grid: [
      { label: 'NUXT 3', icon: 'emerald' },
      { label: 'VUE.JS', icon: 'lantern' },
      { label: 'CONSOLE', icon: 'crafting' },
      { label: 'ZOOM', icon: 'portal' },
      { label: 'ADMIN', icon: 'obsidian' },
      { label: 'ZOHO', icon: 'book' },
      null,
      { label: 'UI SYS', icon: 'plank' },
      null,
    ],
  },
  'justwines-mobile': {
    outputIcon: 'pickaxe',
    enchantments: ['Native Kotlin IV', 'Next.js IV', 'Cross-Platform III'],
    grid: [
      { label: 'NEXT.JS', icon: 'obsidian' },
      { label: 'REACT', icon: 'lantern' },
      { label: 'MUI', icon: 'plank' },
      { label: 'KOTLIN', icon: 'emerald' },
      { label: 'ANDROID', icon: 'pickaxe' },
      { label: 'RETROFIT', icon: 'enchant' },
      null,
      { label: 'TAILWIND', icon: 'portal' },
      null,
    ],
  },
};

const PROJECT_ICON_MAP: Record<ProjectItem['visualType'], PixelIconName> = {
  kpifire: 'lantern',
  vision: 'beacon',
  actionstrategy: 'emerald',
  linkscout: 'portal',
  growskills: 'crafting',
  android: 'pickaxe',
};

/** Bespoke architectural monochrome + Cero Emerald SVG artwork per project */
function ProjectPlateVisual({ type }: { type: ProjectItem['visualType'] }) {
  switch (type) {
    case 'kpifire':
      return (
        <svg viewBox="0 0 480 240" className="h-full w-full" fill="none">
          <rect x="28" y="28" width="290" height="184" stroke="rgba(242,241,236,0.22)" strokeWidth="1" />
          <line x1="28" y1="54" x2="318" y2="54" stroke="rgba(242,241,236,0.12)" />
          <circle cx="44" cy="41" r="3" fill="#10E5A1" />
          <circle cx="56" cy="41" r="3" fill="rgba(242,241,236,0.25)" />
          <path
            d="M48 168 L98 142 L145 152 L198 102 L248 112 L296 74"
            stroke="#10E5A1"
            strokeWidth="2"
          />
          <path
            d="M48 168 L98 142 L145 152 L198 102 L248 112 L296 74 L296 188 L48 188 Z"
            fill="url(#kpiGrad)"
          />
          <circle cx="198" cy="102" r="4" fill="#07090B" stroke="#10E5A1" strokeWidth="2" />
          <circle cx="296" cy="74" r="4.5" fill="#10E5A1" />
          <rect x="346" y="38" width="102" height="174" rx="10" fill="#0E1217" stroke="rgba(242,241,236,0.35)" strokeWidth="1.2" />
          <rect x="380" y="48" width="34" height="4" rx="2" fill="rgba(242,241,236,0.25)" />
          <rect x="360" y="68" width="74" height="36" stroke="#10E5A1" strokeOpacity="0.6" />
          <line x1="368" y1="82" x2="412" y2="82" stroke="#10E5A1" strokeWidth="2" />
          <line x1="368" y1="92" x2="424" y2="92" stroke="rgba(242,241,236,0.25)" />
          <rect x="360" y="114" width="74" height="24" stroke="rgba(242,241,236,0.16)" />
          <rect x="360" y="146" width="74" height="46" stroke="rgba(242,241,236,0.16)" />
          <defs>
            <linearGradient id="kpiGrad" x1="0" y1="74" x2="0" y2="188" gradientUnits="userSpaceOnUse">
              <stop stopColor="#10E5A1" stopOpacity="0.22" />
              <stop offset="1" stopColor="#10E5A1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'vision':
      return (
        <svg viewBox="0 0 480 240" className="h-full w-full" fill="none">
          <circle cx="240" cy="120" r="82" stroke="rgba(242,241,236,0.14)" strokeDasharray="4 4" />
          <circle cx="240" cy="120" r="54" stroke="rgba(242,241,236,0.25)" />
          <circle cx="240" cy="120" r="22" stroke="#10E5A1" strokeWidth="1.5" />
          <line x1="80" y1="120" x2="400" y2="120" stroke="rgba(242,241,236,0.12)" />
          <line x1="240" y1="24" x2="240" y2="216" stroke="rgba(242,241,236,0.12)" />
          <polygon points="240,42 252,120 240,198 228,120" stroke="#F2F1EC" strokeOpacity="0.45" fill="rgba(16,229,161,0.08)" />
          <circle cx="240" cy="120" r="4" fill="#10E5A1" />
          <circle cx="322" cy="120" r="3" fill="#10E5A1" />
          <circle cx="186" cy="78" r="3" fill="#F2F1EC" />
        </svg>
      );
    case 'actionstrategy':
      return (
        <svg viewBox="0 0 480 240" className="h-full w-full" fill="none">
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect
                x={46 + row * 22}
                y={40 + row * 40}
                width={260 - row * 12}
                height="26"
                stroke={row === 1 ? '#10E5A1' : 'rgba(242,241,236,0.2)'}
                fill={row === 1 ? 'rgba(16,229,161,0.08)' : 'transparent'}
              />
              <line
                x1={60 + row * 22}
                y1={53 + row * 40}
                x2={170 + row * 36}
                y2={53 + row * 40}
                stroke={row === 1 ? '#10E5A1' : 'rgba(242,241,236,0.45)'}
                strokeWidth="2"
              />
            </g>
          ))}
          <path d="M360 54 L424 54 L424 186 L360 186" stroke="rgba(242,241,236,0.2)" />
          <circle cx="424" cy="93" r="5" fill="#10E5A1" />
        </svg>
      );
    case 'linkscout':
      return (
        <svg viewBox="0 0 480 240" className="h-full w-full" fill="none">
          <path d="M90 155 L178 86 L282 146 L388 78" stroke="#10E5A1" strokeWidth="1.5" />
          <path d="M90 155 L215 178 L282 146 L360 176" stroke="rgba(242,241,236,0.22)" />
          <path d="M178 86 L252 62 L388 78" stroke="rgba(242,241,236,0.22)" />
          {[
            [90, 155, false],
            [178, 86, true],
            [282, 146, true],
            [388, 78, true],
            [215, 178, false],
            [252, 62, false],
            [360, 176, false],
          ].map(([cx, cy, accent], i) => (
            <g key={i}>
              <circle
                cx={cx as number}
                cy={cy as number}
                r={accent ? 8 : 5}
                fill="#07090B"
                stroke={accent ? '#10E5A1' : 'rgba(242,241,236,0.5)'}
                strokeWidth="1.5"
              />
              {accent && <circle cx={cx as number} cy={cy as number} r="2.5" fill="#10E5A1" />}
            </g>
          ))}
        </svg>
      );
    case 'growskills':
      return (
        <svg viewBox="0 0 480 240" className="h-full w-full" fill="none">
          <rect x="44" y="48" width="116" height="144" stroke="rgba(242,241,236,0.22)" />
          <rect x="182" y="34" width="116" height="172" stroke="#10E5A1" fill="rgba(16,229,161,0.06)" />
          <rect x="320" y="48" width="116" height="144" stroke="rgba(242,241,236,0.22)" />
          <line x1="160" y1="120" x2="182" y2="120" stroke="#10E5A1" />
          <line x1="298" y1="120" x2="320" y2="120" stroke="#10E5A1" />
          <polygon points="230,104 256,120 230,136" stroke="#10E5A1" strokeWidth="1.5" />
          <line x1="62" y1="84" x2="142" y2="84" stroke="rgba(242,241,236,0.35)" />
          <line x1="62" y1="102" x2="120" y2="102" stroke="rgba(242,241,236,0.2)" />
          <line x1="338" y1="84" x2="418" y2="84" stroke="rgba(242,241,236,0.35)" />
          <line x1="338" y1="102" x2="392" y2="102" stroke="rgba(242,241,236,0.2)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 480 240" className="h-full w-full" fill="none">
          <rect x="52" y="44" width="210" height="152" stroke="rgba(242,241,236,0.24)" />
          <rect x="70" y="66" width="80" height="50" stroke="rgba(242,241,236,0.3)" />
          <rect x="164" y="66" width="80" height="50" stroke="#10E5A1" />
          <line x1="70" y1="140" x2="244" y2="140" stroke="rgba(242,241,236,0.2)" />
          <line x1="70" y1="162" x2="190" y2="162" stroke="rgba(242,241,236,0.2)" />
          <rect x="304" y="34" width="114" height="172" rx="14" stroke="rgba(242,241,236,0.38)" />
          <path d="M336 96 L386 96 L361 120 L386 144 L336 144 Z" stroke="#10E5A1" strokeWidth="1.5" fill="rgba(16,229,161,0.1)" />
        </svg>
      );
  }
}

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [craftingId, setCraftingId] = useState<string>('kpifire');

  const filtered =
    activeCategory === 'All'
      ? PROFILE.projects
      : PROFILE.projects.filter((p) => p.category === activeCategory);

  const craftedProject =
    PROFILE.projects.find((p) => p.id === craftingId) ?? PROFILE.projects[0];
  const activeRecipe = SYSTEM_RECIPES[craftedProject.id] ?? SYSTEM_RECIPES.kpifire;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="work" className="relative border-b border-white/10 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#8E969D] uppercase">
              <span className="text-[#10E5A1]">02</span>
              <span>/</span>
              <span>Selected Production Builds</span>
            </div>
            <h2 className="mc-heading-3d text-4xl font-bold tracking-[0.02em] text-[#F2F1EC] md:text-6xl">
              Shipped Systems
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    active ? 'text-[#07090B]' : 'text-[#8E969D] hover:text-[#F2F1EC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#10E5A1]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3x3 Hueco Crafting Table Workbench */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="mc-block-frame mb-12 border border-white/12 bg-[#0A0E14]/90 p-5 md:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <PixelIcon name="crafting" className="h-4 w-4" />
              <span className="font-pixel text-[10px] tracking-[0.16em] text-[#10E5A1] uppercase">
                CRAFTING TABLE // SYSTEM RECIPES
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE.projects.slice(0, 4).map((p) => {
                const isSelected = p.id === craftingId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setCraftingId(p.id)}
                    className={`border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      isSelected
                        ? 'border-[#10E5A1] bg-[#10E5A1]/15 text-[#10E5A1]'
                        : 'border-white/10 bg-[#0E1217] text-[#8E969D] hover:border-white/30 hover:text-[#F2F1EC]'
                    }`}
                  >
                    {p.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* 3x3 Crafting Grid */}
            <div className="flex justify-center lg:col-span-5 lg:justify-start">
              <div className="grid grid-cols-3 gap-2 border border-white/10 bg-[#07090B] p-2.5">
                {activeRecipe.grid.map((cell, idx) => (
                  <motion.div
                    key={`${craftingId}-${idx}`}
                    initial={{ scale: 0.9, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25, delay: idx * 0.02 }}
                  >
                    <BlockSlot
                      active={Boolean(cell)}
                      className="h-16 w-16 flex-col gap-1 sm:h-[72px] sm:w-[72px]"
                    >
                      {cell ? (
                        <>
                          <PixelIcon name={cell.icon} className="h-5 w-5" />
                          <span className="font-mono text-[8px] tracking-[0.12em] text-[#F2F1EC]/85">
                            {cell.label}
                          </span>
                        </>
                      ) : (
                        <span className="h-1 w-1 bg-white/10" />
                      )}
                    </BlockSlot>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Arrow Divider */}
            <div className="flex items-center justify-center lg:col-span-1">
              <div className="flex h-10 w-10 items-center justify-center border border-[#10E5A1]/35 bg-[#10E5A1]/10 text-[#10E5A1]">
                <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
              </div>
            </div>

            {/* Enchanted Crafted Output Slot */}
            <div className="lg:col-span-6">
              <div className="mc-enchant-glint relative overflow-hidden border border-[#10E5A1]/50 bg-[#07090B] p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <BlockSlot active className="h-14 w-14 shrink-0">
                      <div className="mc-item-bob">
                        <PixelIcon name={activeRecipe.outputIcon} className="h-7 w-7" />
                      </div>
                    </BlockSlot>
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#10E5A1] uppercase">
                        CRAFTED ARTIFACT // {craftedProject.index}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#F2F1EC] md:text-2xl">
                        {craftedProject.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[#8E969D]">
                        {craftedProject.role}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(craftedProject)}
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[#10E5A1] bg-[#10E5A1] px-3.5 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#07090B] uppercase transition-colors hover:bg-transparent hover:text-[#10E5A1]"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Enchantment lore tags */}
                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-3.5">
                  {activeRecipe.enchantments.map((ench) => (
                    <span
                      key={ench}
                      className="font-mono text-[10px] tracking-[0.14em] text-[#10E5A1]/90"
                    >
                      ✦ {ench}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Manga-Plate Precision Project Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="view"
                onMouseEnter={() => setCraftingId(project.id)}
                onClick={() => setSelectedProject(project)}
                className="mc-block-frame group relative flex cursor-pointer flex-col overflow-hidden border border-white/12 bg-[#0E1217]/75 transition-colors duration-500 hover:border-[#10E5A1]/65"
              >
                {/* Top visual plate */}
                <div className="dark-plate relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#090C10]">
                  <div className="manga-screentone absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-45" />
                  <div className="relative z-10 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ProjectPlateVisual type={project.visualType} />
                  </div>

                  {/* Top metadata overlay with Minecraft Block Badge */}
                  <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase">
                    <span className="inline-flex items-center gap-2 border border-white/15 bg-[#07090B]/90 px-2.5 py-1 text-[#F2F1EC]">
                      <PixelIcon name={PROJECT_ICON_MAP[project.visualType]} className="h-3.5 w-3.5" />
                      <span>PLATE {project.index}</span>
                    </span>
                    <span className="border border-white/10 bg-[#07090B]/85 px-2.5 py-1 text-[#8E969D]">
                      {project.year}
                    </span>
                  </div>

                  {/* Emerald bottom scanline reveal */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#10E5A1] transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#10E5A1] uppercase">
                          {project.company} · {project.role}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F2F1EC] transition-colors group-hover:text-[#10E5A1]">
                          {project.title}
                        </h3>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#8E969D] transition-all duration-300 group-hover:border-[#10E5A1] group-hover:bg-[#10E5A1] group-hover:text-[#07090B]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#8E969D]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#F2F1EC]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Editorial Case-Study Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed bottom-0 right-0 top-0 z-[80] flex w-full max-w-xl flex-col overflow-y-auto border-l border-white/15 bg-[#0A0D11] p-6 md:p-10"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.22em] text-[#10E5A1] uppercase">
                  <PixelIcon name={PROJECT_ICON_MAP[selectedProject.visualType]} className="h-4 w-4" />
                  <span>CASE STUDY // {selectedProject.index}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#F2F1EC] transition-colors hover:border-[#10E5A1] hover:text-[#10E5A1]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="dark-plate my-6 h-48 overflow-hidden border border-white/10 bg-[#07090B]">
                <ProjectPlateVisual type={selectedProject.visualType} />
              </div>

              <div className="space-y-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#8E969D] uppercase">
                    {selectedProject.company} · {selectedProject.year}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold text-[#F2F1EC]">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-[#10E5A1]">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* Enchantment Lore Card */}
                {SYSTEM_RECIPES[selectedProject.id] && (
                  <div className="border border-[#10E5A1]/35 bg-[#07090B] p-4">
                    <span className="font-mono text-[9px] tracking-[0.22em] text-[#8E969D] uppercase">
                      Enchantments
                    </span>
                    <div className="mt-2 flex flex-wrap gap-3">
                      {SYSTEM_RECIPES[selectedProject.id].enchantments.map((ench) => (
                        <span key={ench} className="font-mono text-xs text-[#10E5A1]">
                          ✦ {ench}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-y border-white/10 py-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#8E969D] uppercase">
                    Role & Scope
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#F2F1EC]">
                    {selectedProject.role}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#8E969D] md:text-base">
                  {selectedProject.summary}
                </p>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#F2F1EC] uppercase">
                    Key Ownership & Engineering Impact
                  </h4>
                  <ul className="space-y-3">
                    {selectedProject.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[#8E969D]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10E5A1]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#F2F1EC] uppercase">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#F2F1EC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.url && (
                  <div className="pt-4">
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 border border-[#10E5A1] bg-[#10E5A1] px-5 py-3 font-mono text-xs font-medium tracking-[0.16em] text-[#07090B] uppercase transition-colors hover:bg-transparent hover:text-[#10E5A1]"
                    >
                      <span>Visit Product Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
