import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden pt-24 pb-10 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#8E969D] uppercase">
          <span className="text-[#10E5A1]">06</span>
          <span>/</span>
          <span>Initiate Dialogue</span>
        </div>

        {/* Monumental Contact Headline */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h2 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F2F1EC] sm:text-6xl md:text-7xl">
            Let’s engineer something{' '}
            <span className="font-serif italic font-normal text-[#10E5A1]">
              unforgettable.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8E969D]">
            Open to conversations on engineering leadership, product ownership, full-stack architecture, creative web experiences, or swapping 3D-printing & manga notes.
          </p>
        </motion.div>

        {/* Direct Action Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-y border-white/10 py-8 md:grid-cols-3">
          {/* Email + Copy */}
          <div className="flex flex-col justify-between gap-3 border border-white/10 bg-[#0E1217]/60 p-6">
            <div className="flex items-center justify-between text-[#8E969D]">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Email</span>
              <Mail className="h-4 w-4 text-[#10E5A1]" />
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="break-all font-display text-lg font-semibold text-[#F2F1EC] transition-colors hover:text-[#10E5A1]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-1 inline-flex w-fit items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#10E5A1] uppercase hover:underline"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Address'}</span>
            </button>
          </div>

          {/* Phone */}
          <div className="flex flex-col justify-between gap-3 border border-white/10 bg-[#0E1217]/60 p-6">
            <div className="flex items-center justify-between text-[#8E969D]">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Phone</span>
              <Phone className="h-4 w-4 text-[#10E5A1]" />
            </div>
            <a
              href={PROFILE.phoneHref}
              className="font-display text-lg font-semibold text-[#F2F1EC] transition-colors hover:text-[#10E5A1]"
            >
              {PROFILE.phone}
            </a>
            <span className="font-mono text-[11px] tracking-[0.14em] text-[#8E969D]">
              IST (UTC +05:30)
            </span>
          </div>

          {/* Location & Socials */}
          <div className="flex flex-col justify-between gap-3 border border-white/10 bg-[#0E1217]/60 p-6">
            <div className="flex items-center justify-between text-[#8E969D]">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Base</span>
              <MapPin className="h-4 w-4 text-[#10E5A1]" />
            </div>
            <div className="font-display text-lg font-semibold text-[#F2F1EC]">
              {PROFILE.location}
            </div>
            <div className="flex items-center gap-4 pt-1">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] text-[#8E969D] uppercase transition-colors hover:text-[#10E5A1]"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 font-mono text-[11px] tracking-[0.18em] text-[#8E969D] sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {PROFILE.name.toUpperCase()} — CRAFTED WITH INK, VOXELS & THREE.JS
          </div>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[#F2F1EC] transition-colors hover:text-[#10E5A1]"
          >
            <span>BACK TO TOP</span>
            <span className="flex h-7 w-7 items-center justify-center border border-white/15 transition-colors group-hover:border-[#10E5A1]">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
