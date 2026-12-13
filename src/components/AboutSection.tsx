import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/10 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-14 flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#8E969D] uppercase">
            <span className="text-[#10E5A1]">01</span>
            <span>/</span>
            <span>Philosophy & Background</span>
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.22em] text-[#8E969D]/60 uppercase sm:inline">
            THE INTERSECTION
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left monumental statement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#F2F1EC] sm:text-4xl md:text-5xl">
              {PROFILE.about.heading}
            </h2>
            <p className="mt-6 font-serif text-xl italic text-[#10E5A1]/90 md:text-2xl">
              “Whether sketching ink contrast, slicing a 3D print layer by layer, or owning a SaaS module — precision lives in the details.”
            </p>
          </motion.div>

          {/* Right editorial bio */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-6"
          >
            <div className="space-y-5 text-base leading-relaxed text-[#8E969D] md:text-lg">
              {PROFILE.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {['Associate Lead Engineer', 'Product Ownership', 'Polyglot Full-Stack', 'AI-Era Delivery', 'Artist of the Year'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="border border-white/12 bg-white/[0.02] px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-[#F2F1EC]/85"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>

        {/* Minimal Metrics Hairline Grid */}
        <div className="mt-20 grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
          {PROFILE.about.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="border-b border-r border-white/10 px-5 py-7 last:border-r-0 [&:nth-child(2n)]:border-r-0 md:[&:nth-child(2n)]:border-r md:last:border-r-0"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-[#F2F1EC] md:text-4xl">
                {metric.value}
              </div>
              <div className="mt-2 font-mono text-[11px] tracking-[0.18em] text-[#8E969D] uppercase">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
