import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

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

export function CraftSection() {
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
              <span>Polyglot Craft & Tooling</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F1EC] md:text-6xl">
              Technical Matrix
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[#8E969D]">
            Language-agnostic engineering: picking the right stack for the product, from frontend micro-interactions to backend & mobile delivery.
          </p>
        </div>

        {/* 4-Domain Architectural Matrix */}
        <div className="grid grid-cols-1 border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-4">
          {PROFILE.skills.map((group, idx) => (
            <motion.div
              key={group.domain}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group flex flex-col justify-between border-b border-r border-white/10 bg-[#0E1217]/35 p-7 transition-colors duration-400 hover:bg-[#0E1217]/85"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#10E5A1]">
                    {group.index}
                  </span>
                  <span className="h-1.5 w-1.5 bg-white/20 transition-colors group-hover:bg-[#10E5A1]" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F2F1EC]">
                  {group.domain}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8E969D]">
                  {group.tagline}
                </p>

                <ul className="mt-7 space-y-2.5 border-t border-white/10 pt-5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between font-mono text-xs text-[#F2F1EC]/85 transition-colors group-hover:text-[#F2F1EC]"
                    >
                      <span>{skill}</span>
                      <span className="h-[1px] w-3 bg-white/15 transition-all group-hover:w-5 group-hover:bg-[#10E5A1]" />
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
    </section>
  );
}
