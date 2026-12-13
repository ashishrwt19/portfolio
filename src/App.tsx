import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WorkSection } from './components/WorkSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CraftSection } from './components/CraftSection';
import { AtelierSection } from './components/AtelierSection';
import { ContactSection } from './components/ContactSection';
import { MinecraftHotbarNav } from './components/MinecraftHotbarNav';
import {
  AdvancementToast,
  type AdvancementNotification,
} from './components/AdvancementToast';
import type { PixelIconName } from './utils/minecraftIcons';

export default function App() {
  const [ready, setReady] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [toast, setToast] = useState<AdvancementNotification | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const triggerAdvancement = useCallback(
    (eyebrow: string, title: string, icon: PixelIconName) => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), eyebrow, title, icon });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3400);
    },
    []
  );

  // Subtle biome-entry advancement toast once preloader finishes
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => {
      triggerAdvancement('Biome Entered', 'Hueco Monolith · No. 04', 'obsidian');
    }, 600);
    return () => window.clearTimeout(t);
  }, [ready, triggerAdvancement]);

  // Smooth inertia scroll via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      const dest = document.querySelector(href);
      if (dest) {
        e.preventDefault();
        lenis.scrollTo(dest as HTMLElement, { offset: -20 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07090B] text-[#F2F1EC]">
      {/* Quick 3D-Slicer Entrance Curtain */}
      <Preloader onComplete={() => setReady(true)} />

      {/* Custom Precision Cursor */}
      <CustomCursor />

      {/* Minecraft Advancement Notification Toast */}
      <AdvancementToast toast={toast} />

      {/* Persistent Floating Hueco-Minecraft Hotbar + XP Scroll Bar */}
      <MinecraftHotbarNav
        onReachMaxLevel={() =>
          triggerAdvancement('Advancement Made!', 'World Explorer · LVL 99', 'beacon')
        }
      />

      {/* Subtle Paper / Ink Micro-Grain Overlay */}
      <div className="ink-grain fixed inset-0 z-[60] opacity-70" aria-hidden="true" />

      {/* Optional Toggleable 3D-Printer Build-Plate Blueprint Grid */}
      {showGrid && (
        <div
          className="buildplate-grid pointer-events-none fixed inset-0 z-[55] opacity-90 transition-opacity duration-500"
          aria-hidden="true"
        />
      )}

      {/* Fixed Navigation */}
      <Navbar showGrid={showGrid} onToggleGrid={() => setShowGrid((v) => !v)} />

      {/* Main Editorial Flow */}
      <main>
        <Hero ready={ready} />
        <AboutSection />
        <WorkSection />
        <ExperienceSection />
        <CraftSection />
        <AtelierSection />
      </main>

      {/* Contact Beacon & Footer */}
      <ContactSection
        onEmailCopied={() =>
          triggerAdvancement('Advancement Made!', 'Signal Linked · Email Copied', 'emerald')
        }
      />
    </div>
  );
}
