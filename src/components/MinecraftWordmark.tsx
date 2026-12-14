import React from 'react';

interface CreeperLetterAProps {
  className?: string;
  theme?: 'ink' | 'paper';
  variant?: 'primary' | 'secondary' | 'accent';
}

/**
 * Pixel-accurate 10x11 Minecraft-logo inspired capital "A" featuring
 * the iconic Creeper face cutout + 3D stepped block extrusion shadow,
 * styled in the Hueco Monolith (Obsidian / Bone / Cero Emerald) palette.
 */
export function CreeperLetterA({
  className = 'inline-block h-[0.74em] w-[0.74em] align-baseline',
  theme = 'ink',
  variant = 'primary',
}: CreeperLetterAProps) {
  const isPaper = theme === 'paper';

  // Front face color
  const faceFill =
    variant === 'accent'
      ? isPaper
        ? '#04875E'
        : '#10E5A1'
      : variant === 'secondary'
        ? isPaper
          ? '#26303D'
          : '#D4D7DC'
        : isPaper
          ? '#0C1016'
          : '#F2F1EC';

  // Top 1px pixel bevel highlight
  const bevelTop =
    variant === 'accent'
      ? isPaper
        ? '#10B981'
        : '#9EFFDE'
      : isPaper
        ? '#394656'
        : '#FFFFFF';

  // 3D stepped bottom extrusion shadow
  const extrudeFill = isPaper ? '#BDB6A2' : '#131922';
  const extrudeEdge = isPaper ? '#04875E' : '#10E5A1';

  // Creeper face cutout (eyes + iconic frown)
  const creeperCutout =
    variant === 'accent'
      ? isPaper
        ? '#FAF8F3'
        : '#07090B'
      : isPaper
        ? '#04875E'
        : '#07090B';

  const creeperGlow = isPaper ? '#04875E' : '#10E5A1';

  return (
    <span className="inline-flex items-baseline">
      <span className="sr-only">A</span>
      <svg
        viewBox="0 0 10 11.2"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={`group/creeper select-none ${className}`}
        style={{ transform: 'translateY(0.055em)' }}
      >
      {/* 1. Bottom Emerald Rim Glow Accent (3D depth under-edge) */}
      <g fill={extrudeEdge} fillOpacity={isPaper ? '0.45' : '0.55'}>
        <rect x="0" y="10.4" width="3" height="0.8" />
        <rect x="7" y="10.4" width="3" height="0.8" />
        <rect x="4" y="8.4" width="2" height="0.7" />
      </g>

      {/* 2. 3D Stepped Extrusion Depth Layer */}
      <g fill={extrudeFill}>
        <rect x="0" y="9.4" width="3" height="1.1" />
        <rect x="7" y="9.4" width="3" height="1.1" />
        <rect x="4" y="7.4" width="2" height="1.1" />
        <rect x="0" y="1" width="10" height="8.5" fillOpacity="0.4" />
      </g>

      {/* 3. Main Chunky Minecraft Blocky Capital "A" Silhouette */}
      <g fill={faceFill}>
        {/* Top beveled cap */}
        <rect x="1" y="0" width="8" height="1" />
        {/* Upper solid body */}
        <rect x="0" y="1" width="10" height="7" />
        {/* Left & Right sturdy legs (open arch between x=3..6 on rows 8..9) */}
        <rect x="0" y="8" width="3" height="2" />
        <rect x="7" y="8" width="3" height="2" />
      </g>

      {/* 4. Crisp 1px Minecraft Top-Edge Bevel Highlight */}
      <rect x="1" y="0" width="8" height="0.55" fill={bevelTop} fillOpacity="0.85" />
      <rect x="0" y="1" width="1" height="0.55" fill={bevelTop} fillOpacity="0.55" />
      <rect x="9" y="1" width="1" height="0.55" fill={bevelTop} fillOpacity="0.55" />

      {/* 5. Iconic Creeper Face Cutout (Eyes + Nose + Frown) */}
      <g fill={creeperCutout}>
        {/* Left Eye (2x2) */}
        <rect x="2" y="2" width="2" height="2" />
        {/* Right Eye (2x2) */}
        <rect x="6" y="2" width="2" height="2" />
        {/* Center Nose Bridge (2x1) */}
        <rect x="4" y="4" width="2" height="1" />
        {/* Mid Mouth Block (4x2) */}
        <rect x="3" y="5" width="4" height="2" />
        {/* Hanging Frown Corners (1x1 each on row 7) */}
        <rect x="3" y="7" width="1" height="1" />
        <rect x="6" y="7" width="1" height="1" />
      </g>

      {/* 6. Signature Ulquiorra Cero-Emerald Creeper Eye Glint Pixels */}
      {variant !== 'accent' && (
        <g fill={creeperGlow} fillOpacity={isPaper ? '0.95' : '0.92'}>
          <rect x="2.35" y="2.35" width="1.3" height="1.3" />
          <rect x="6.35" y="2.35" width="1.3" height="1.3" />
          <rect x="4.3" y="5.3" width="1.4" height="1.2" fillOpacity={isPaper ? '0.5' : '0.42'} />
        </g>
      )}
      </svg>
    </span>
  );
}

interface MinecraftTextProps {
  text: string;
  theme?: 'ink' | 'paper';
  variant?: 'primary' | 'secondary' | 'accent';
  creeperA?: boolean;
  className?: string;
}

/**
 * Renders uppercase/title text in chunky Pixelify Sans with every "A"
 * seamlessly replaced by our bespoke 3D Creeper-Face "A" glyph.
 */
export function MinecraftText({
  text,
  theme = 'ink',
  variant = 'primary',
  creeperA = true,
  className = '',
}: MinecraftTextProps) {
  if (!creeperA) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span className={`inline-flex flex-wrap items-baseline ${className}`}>
      {chars.map((char, idx) => {
        if (char === 'A') {
          return (
            <CreeperLetterA
              key={`creeper-a-${idx}`}
              theme={theme}
              variant={variant}
              className="mx-[0.02em] inline-block h-[0.7em] w-[0.68em] shrink-0"
            />
          );
        }
        if (char === ' ') {
          return (
            <span key={`sp-${idx}`} className="inline-block w-[0.28em]">
              &nbsp;
            </span>
          );
        }
        return <React.Fragment key={`ch-${idx}`}>{char}</React.Fragment>;
      })}
    </span>
  );
}
