import React from 'react';

export type PixelIconName =
  | 'obsidian'
  | 'book'
  | 'crafting'
  | 'emerald'
  | 'enchant'
  | 'portal'
  | 'beacon'
  | 'pickaxe'
  | 'lantern'
  | 'plank';

interface PixelIconProps {
  name: PixelIconName;
  className?: string;
}

/**
 * Crisp 16x16 architectural pixel-art icons harmonized with the Ulquiorra Hueco Monolith palette:
 * Obsidian (#121822 / #232D3B), Bone (#F2F1EC), Ash (#8E969D), and Cero Emerald (#10E5A1).
 */
export function PixelIcon({ name, className = 'h-5 w-5' }: PixelIconProps) {
  switch (name) {
    case 'obsidian':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="1" y="1" width="14" height="14" fill="#13111E" />
          <rect x="1" y="1" width="14" height="1" fill="#32284D" />
          <rect x="1" y="1" width="1" height="14" fill="#2A2142" />
          <rect x="14" y="1" width="1" height="14" fill="#09070F" />
          <rect x="1" y="14" width="14" height="1" fill="#09070F" />
          <rect x="3" y="3" width="3" height="2" fill="#271F3F" />
          <rect x="9" y="4" width="2" height="3" fill="#3C2F61" />
          <rect x="4" y="9" width="3" height="2" fill="#271F3F" />
          <rect x="10" y="10" width="2" height="2" fill="#10E5A1" />
          <rect x="6" y="6" width="2" height="1" fill="#4D3D7A" />
        </svg>
      );

    case 'book':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="2" y="3" width="10" height="11" fill="#1B232D" />
          <rect x="3" y="4" width="8" height="9" fill="#F2F1EC" />
          <rect x="4" y="6" width="5" height="1" fill="#8E969D" />
          <rect x="4" y="8" width="6" height="1" fill="#8E969D" />
          <rect x="4" y="10" width="4" height="1" fill="#10E5A1" />
          {/* Feather Quill */}
          <rect x="10" y="2" width="3" height="2" fill="#10E5A1" />
          <rect x="9" y="4" width="3" height="2" fill="#0EB881" />
          <rect x="8" y="6" width="2" height="2" fill="#F2F1EC" />
          <rect x="7" y="8" width="1" height="2" fill="#F2F1EC" />
        </svg>
      );

    case 'crafting':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="1" y="1" width="14" height="14" fill="#1A212B" />
          <rect x="2" y="2" width="12" height="12" fill="#0F141B" />
          {/* 3x3 Crafting Grid Slots */}
          {[3, 7, 11].map((x) =>
            [3, 7, 11].map((y) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="2"
                height="2"
                fill={x === 7 && y === 7 ? '#10E5A1' : '#354150'}
              />
            ))
          )}
          <rect x="1" y="1" width="14" height="1" fill="#F2F1EC" fillOpacity="0.4" />
          <rect x="1" y="14" width="14" height="1" fill="#07090B" />
        </svg>
      );

    case 'emerald':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="5" y="1" width="6" height="1" fill="#097A55" />
          <rect x="4" y="2" width="8" height="2" fill="#0DB57E" />
          <rect x="3" y="4" width="10" height="8" fill="#10E5A1" />
          <rect x="4" y="12" width="8" height="2" fill="#0B9E6F" />
          <rect x="5" y="14" width="6" height="1" fill="#076345" />
          {/* Specular pixel facets */}
          <rect x="5" y="4" width="3" height="3" fill="#B5FFE6" />
          <rect x="5" y="4" width="1" height="1" fill="#FFFFFF" />
          <rect x="9" y="8" width="2" height="3" fill="#0B9E6F" />
        </svg>
      );

    case 'enchant':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="2" y="2" width="12" height="12" fill="#111720" />
          <rect x="3" y="3" width="10" height="10" fill="#18222F" />
          <rect x="7" y="2" width="2" height="12" fill="#10E5A1" fillOpacity="0.35" />
          <rect x="2" y="7" width="12" height="2" fill="#10E5A1" fillOpacity="0.35" />
          <rect x="6" y="6" width="4" height="4" fill="#10E5A1" />
          <rect x="7" y="7" width="2" height="2" fill="#F2F1EC" />
          <rect x="4" y="4" width="1" height="1" fill="#10E5A1" />
          <rect x="11" y="4" width="1" height="1" fill="#10E5A1" />
          <rect x="4" y="11" width="1" height="1" fill="#10E5A1" />
          <rect x="11" y="11" width="1" height="1" fill="#10E5A1" />
        </svg>
      );

    case 'portal':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          {/* Obsidian Portal Frame */}
          <rect x="2" y="1" width="12" height="2" fill="#231B38" />
          <rect x="2" y="13" width="12" height="2" fill="#231B38" />
          <rect x="2" y="3" width="2" height="10" fill="#181226" />
          <rect x="12" y="3" width="2" height="10" fill="#181226" />
          {/* Glowing Cero Emerald Portal Core */}
          <rect x="4" y="3" width="8" height="10" fill="#0B8B61" />
          <rect x="5" y="4" width="6" height="8" fill="#10E5A1" />
          <rect x="6" y="5" width="2" height="3" fill="#B5FFE6" />
          <rect x="8" y="8" width="2" height="3" fill="#097350" />
        </svg>
      );

    case 'beacon':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          {/* Vertical beam */}
          <rect x="7" y="0" width="2" height="6" fill="#10E5A1" fillOpacity="0.85" />
          {/* Glass housing */}
          <rect x="3" y="4" width="10" height="8" fill="#18222D" />
          <rect x="4" y="5" width="8" height="6" fill="#0B1117" />
          <rect x="6" y="6" width="4" height="4" fill="#10E5A1" />
          <rect x="7" y="7" width="2" height="2" fill="#F2F1EC" />
          {/* Obsidian base */}
          <rect x="2" y="12" width="12" height="3" fill="#1E1830" />
          <rect x="4" y="13" width="8" height="1" fill="#3C2F61" />
        </svg>
      );

    case 'pickaxe':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          {/* Emerald Pickaxe Head */}
          <rect x="4" y="2" width="7" height="2" fill="#10E5A1" />
          <rect x="10" y="3" width="3" height="2" fill="#10E5A1" />
          <rect x="12" y="5" width="2" height="5" fill="#0DB57E" />
          <rect x="5" y="2" width="4" height="1" fill="#B5FFE6" />
          {/* Handle */}
          <rect x="9" y="5" width="2" height="2" fill="#8E969D" />
          <rect x="7" y="7" width="2" height="2" fill="#F2F1EC" />
          <rect x="5" y="9" width="2" height="2" fill="#8E969D" />
          <rect x="3" y="11" width="2" height="2" fill="#F2F1EC" />
          <rect x="2" y="13" width="2" height="2" fill="#525B66" />
        </svg>
      );

    case 'lantern':
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="1" y="1" width="14" height="14" fill="#2A3441" />
          <rect x="2" y="2" width="12" height="12" fill="#C9D2D9" />
          <rect x="3" y="3" width="10" height="10" fill="#0B9E6F" />
          <rect x="4" y="4" width="8" height="8" fill="#10E5A1" />
          <rect x="6" y="6" width="4" height="4" fill="#FFFFFF" />
        </svg>
      );

    case 'plank':
    default:
      return (
        <svg viewBox="0 0 16 16" className={className} shapeRendering="crispEdges" fill="none">
          <rect x="1" y="1" width="14" height="14" fill="#262E38" />
          <rect x="1" y="4" width="14" height="1" fill="#0D1117" />
          <rect x="1" y="8" width="14" height="1" fill="#0D1117" />
          <rect x="1" y="12" width="14" height="1" fill="#0D1117" />
          <rect x="7" y="1" width="1" height="4" fill="#0D1117" />
          <rect x="11" y="5" width="1" height="3" fill="#0D1117" />
          <rect x="5" y="9" width="1" height="3" fill="#0D1117" />
          <rect x="2" y="2" width="4" height="1" fill="#3B4756" />
          <rect x="3" y="6" width="6" height="1" fill="#3B4756" />
          <rect x="8" y="10" width="5" height="1" fill="#10E5A1" fillOpacity="0.45" />
        </svg>
      );
  }
}

/** Architectural beveled Minecraft Slot frame utility */
export function BlockSlot({
  children,
  active = false,
  className = '',
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center border transition-all duration-300 ${
        active
          ? 'border-[#10E5A1] bg-[#10E5A1]/12 shadow-[inset_0_0_0_1px_rgba(16,229,161,0.35),0_0_18px_rgba(16,229,161,0.28)]'
          : 'border-white/15 bg-[#0A0E14] shadow-[inset_2px_2px_0_rgba(255,255,255,0.05),inset_-2px_-2px_0_rgba(0,0,0,0.6)]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
