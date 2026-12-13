import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });

  return (
    <section
      id="experience"
      className="relative border-b border-white/10 py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#8E969D] uppercase">
              <span className="text-[#10E5A1]">03</span>
              <span>/</span>
              <span>Career Chronicle</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F1EC] md:text-6xl">
              Experience Arc
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[#8E969D]">
            From Trainee Engineer to Associate Lead & Product Owner — evolving across stacks and ownership layers.
          </p>
        </div>

        {/* Scroll-extruded Filament Timeline */}
        <div ref={timelineRef} className="relative pl-6 md:pl-12">
          {/* Static background rail */}
          <div className="absolute bottom-0 left-[5px] top-0 w-[1px] bg-white/12 md:left-[11px]" />
          {/* Animated glowing emerald filament rail */}
          <motion.div
            style={{ scaleY: railScaleY, transformOrigin: 'top' }}
            className="absolute bottom-0 left-[5px] top-0 w-[2px] bg-[#10E5A1] shadow-[0_0_12px_rgba(16,229,161,0.8)] md:left-[11px]"
          />

          <div className="space-y-14">
            {PROFILE.experience.map((item, idx) => (
              <motion.div
                key={`${item.company}-${item.chapter}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className="relative grid grid-cols-1 gap-6 border border-white/10 bg-[#0E1217]/55 p-6 transition-colors duration-300 hover:border-white/25 md:grid-cols-12 md:p-8"
              >
                {/* Node dot */}
                <div
                  className={`absolute -left-[25px] top-8 h-3 w-3 border md:-left-[43px] ${
                    item.isCurrent
                      ? 'border-[#10E5A1] bg-[#10E5A1] shadow-[0_0_14px_rgba(16,229,161,0.9)]'
                      : 'border-white/40 bg-[#07090B]'
                  }`}
                />

                {/* Left Chapter & Period */}
                <div className="flex flex-col justify-between gap-2 md:col-span-4">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em]">
                      <span className="text-[#10E5A1]">{item.chapter}</span>
                      <span className="text-[#8E969D]/50">{item.kanji}</span>
                    </div>
                    <div className="mt-2 font-mono text-xs tracking-[0.16em] text-[#F2F1EC]/90">
                      {item.period}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#8E969D]">
                      {item.company} · {item.location}
                    </div>
                  </div>
                  {item.isCurrent && (
                    <span className="mt-3 inline-flex w-fit items-center gap-2 border border-[#10E5A1]/40 bg-[#10E5A1]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#10E5A1] uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#10E5A1]" />
                      Current Role
                    </span>
                  )}
                </div>

                {/* Right Role Details */}
                <div className="md:col-span-8">
                  <h3 className="font-display text-2xl font-bold text-[#F2F1EC]">
                    {item.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8E969D] md:text-base">
                    {item.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F2F1EC]/80"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[#10E5A1]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#8E969D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Honors Strip */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROFILE.education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex items-start gap-4 border border-white/10 bg-[#0E1217]/40 p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-[#07090B] text-[#10E5A1]">
                {idx === 0 ? (
                  <GraduationCap className="h-5 w-5" />
                ) : (
                  <Award className="h-5 w-5" />
                )}
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#10E5A1]">
                  {edu.period}
                </span>
                <h4 className="mt-1 font-display text-lg font-bold text-[#F2F1EC]">
                  {edu.degree}
                </h4>
                <p className="text-sm text-[#8E969D]">{edu.institution}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#F2F1EC]/75">
                  {edu.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
