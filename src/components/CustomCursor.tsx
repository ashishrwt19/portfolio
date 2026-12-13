import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'pointer' | 'view'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.45 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('custom-cursor-enabled');

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setHoverState('view');
      } else if (target.closest('a, button, input, canvas, [role="button"]')) {
        setHoverState('pointer');
      } else {
        setHoverState('default');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      {/* Crisp emerald center dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="fixed -left-1 -top-1 h-2 w-2 rounded-full bg-[#10E5A1] shadow-[0_0_12px_rgba(16,229,161,0.8)]"
      />
      {/* Trailing ink/emerald ring */}
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: hoverState === 'view' ? 76 : hoverState === 'pointer' ? 44 : 30,
          height: hoverState === 'view' ? 76 : hoverState === 'pointer' ? 44 : 30,
          marginLeft: hoverState === 'view' ? -38 : hoverState === 'pointer' ? -22 : -15,
          marginTop: hoverState === 'view' ? -38 : hoverState === 'pointer' ? -22 : -15,
          borderColor:
            hoverState === 'default' ? 'rgba(242, 241, 236, 0.35)' : 'rgba(16, 229, 161, 0.85)',
          backgroundColor:
            hoverState === 'view' ? 'rgba(16, 229, 161, 0.12)' : 'rgba(16, 229, 161, 0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {hoverState === 'view' && (
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#10E5A1]">OPEN</span>
        )}
      </motion.div>
    </div>
  );
}
