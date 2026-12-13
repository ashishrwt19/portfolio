import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eraser, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

/** 01. FINE ARTS — Interactive Sumi-e / Minimal Ink Sketchpad */
function InkSketchPanel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [inkColor, setInkColor] = useState<'#F2F1EC' | '#10E5A1'>('#F2F1EC');
  const [hasDrawn, setHasDrawn] = useState(false);

  const drawInitialFlourish = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h);
    // Subtle minimalist ink enso circle as initial art piece
    ctx.save();
    ctx.strokeStyle = 'rgba(242, 241, 236, 0.22)';
    ctx.lineCap = 'round';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0.35, Math.PI * 1.92);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(16, 229, 161, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.28, h * 0.68);
    ctx.quadraticCurveTo(w * 0.52, h * 0.42, w * 0.74, h * 0.34);
    ctx.stroke();
    ctx.restore();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    drawInitialFlourish(ctx, rect.width, rect.height);
  }, []);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = getPos(e);
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const pt = getPos(e);
    const dx = pt.x - lastPointRef.current.x;
    const dy = pt.y - lastPointRef.current.y;
    const speed = Math.sqrt(dx * dx + dy * dy);
    const width = Math.max(1.2, Math.min(5.2, 5.4 - speed * 0.14));

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    setHasDrawn(false);
  };

  return (
    <div className="flex h-full flex-col justify-between border border-white/12 bg-[#0E1217]/75 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#10E5A1] uppercase">
            PANEL 01 // FINE ARTS
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F2F1EC]">
            Ink & Composition
          </h3>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setInkColor('#F2F1EC')}
            title="Bone White Ink"
            className={`h-6 w-6 border transition-all ${
              inkColor === '#F2F1EC' ? 'border-[#10E5A1] scale-110' : 'border-white/25'
            } bg-[#F2F1EC]`}
          />
          <button
            type="button"
            onClick={() => setInkColor('#10E5A1')}
            title="Cero Emerald Ink"
            className={`h-6 w-6 border transition-all ${
              inkColor === '#10E5A1' ? 'border-[#F2F1EC] scale-110' : 'border-white/25'
            } bg-[#10E5A1]`}
          />
          <button
            type="button"
            onClick={handleClear}
            title="Clear Canvas"
            className="ml-1 flex h-6 w-6 items-center justify-center border border-white/15 text-[#8E969D] hover:border-[#F2F1EC] hover:text-[#F2F1EC]"
          >
            <Eraser className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative my-5 h-56 w-full overflow-hidden border border-white/10 bg-[#07090B]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="h-full w-full touch-none cursor-crosshair"
        />
        {!hasDrawn && (
          <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.2em] text-[#8E969D]/80 uppercase">
            Drag to sketch · Sumi-e brush
          </div>
        )}
      </div>

      <p className="text-xs leading-relaxed text-[#8E969D]">
        Awarded <span className="text-[#F2F1EC]">Artist of the Year</span> in school. Visual rhythm, negative space, and ink contrast still shape how I design software interfaces.
      </p>
    </div>
  );
}

/** 02. MANGA & BLEACH (ULQUIORRA · 04) — Editorial Halftone Panel */
function UlquiorraMangaPanel() {
  const [resurreccion, setResurreccion] = useState(false);

  return (
    <div className="flex h-full flex-col justify-between border border-white/12 bg-[#0E1217]/75 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#10E5A1] uppercase">
            PANEL 02 // MANGA · BLEACH
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F2F1EC]">
            Cuarta Espada · 04
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setResurreccion((v) => !v)}
          className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-all ${
            resurreccion
              ? 'border-[#10E5A1] bg-[#10E5A1] text-[#07090B]'
              : 'border-white/20 text-[#F2F1EC] hover:border-[#10E5A1] hover:text-[#10E5A1]'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>{resurreccion ? 'Segunda Etapa' : 'Release'}</span>
        </button>
      </div>

      {/* Original Minimalist Graphic Manga Plate (Hueco Mundo / Ulquiorra Motif) */}
      <div
        onClick={() => setResurreccion((v) => !v)}
        className="group relative my-5 h-56 w-full cursor-pointer overflow-hidden border border-white/15 bg-[#06080A]"
      >
        {/* Halftone Screentone Background */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            resurreccion ? 'manga-screentone-emerald opacity-45' : 'manga-screentone opacity-35'
          }`}
        />

        {/* Crisp SVG Composition: Hueco Mundo Crescent + Hollow Ring + Twin Emerald Tear Marks + Obsidian Wings */}
        <svg viewBox="0 0 420 220" className="relative z-10 h-full w-full" fill="none">
          {/* Speed lines when released */}
          {resurreccion && (
            <g stroke="#10E5A1" strokeOpacity="0.28" strokeWidth="1">
              <line x1="210" y1="110" x2="10" y2="10" />
              <line x1="210" y1="110" x2="410" y2="14" />
              <line x1="210" y1="110" x2="0" y2="120" />
              <line x1="210" y1="110" x2="420" y2="115" />
              <line x1="210" y1="110" x2="30" y2="215" />
              <line x1="210" y1="110" x2="395" y2="210" />
            </g>
          )}

          {/* Hueco Mundo Crescent Moon */}
          <path
            d="M222 24 A66 66 0 1 0 222 152 A52 52 0 1 1 222 24 Z"
            fill={resurreccion ? '#10E5A1' : '#F2F1EC'}
            fillOpacity={resurreccion ? '0.92' : '0.88'}
            className="transition-all duration-500"
          />

          {/* Minimalist Angular Murciélago Wing Silhouettes */}
          <path
            d={
              resurreccion
                ? 'M185 112 L78 52 L110 105 L56 122 L126 142 L95 178 L185 138 Z'
                : 'M185 114 L112 76 L132 110 L96 128 L145 142 L185 134 Z'
            }
            fill="#0D1116"
            stroke={resurreccion ? '#10E5A1' : 'rgba(242,241,236,0.4)'}
            strokeWidth="1.2"
            className="transition-all duration-500"
          />
          <path
            d={
              resurreccion
                ? 'M235 112 L342 52 L310 105 L364 122 L294 142 L325 178 L235 138 Z'
                : 'M235 114 L308 76 L288 110 L324 128 L275 142 L235 134 Z'
            }
            fill="#0D1116"
            stroke={resurreccion ? '#10E5A1' : 'rgba(242,241,236,0.4)'}
            strokeWidth="1.2"
            className="transition-all duration-500"
          />

          {/* Iconic Twin Emerald Tear-Streak Motif & Hollow Ring */}
          <circle
            cx="210"
            cy="112"
            r="26"
            fill="#07090B"
            stroke={resurreccion ? '#10E5A1' : '#F2F1EC'}
            strokeWidth="1.5"
          />
          <circle
            cx="210"
            cy="112"
            r="9"
            fill={resurreccion ? '#10E5A1' : 'none'}
            stroke="#10E5A1"
            strokeWidth="1.8"
          />
          {/* Left & Right Emerald Tear Lines */}
          <path
            d="M196 124 L196 168"
            stroke="#10E5A1"
            strokeWidth={resurreccion ? '3' : '2.2'}
            strokeLinecap="round"
          />
          <path
            d="M224 124 L224 168"
            stroke="#10E5A1"
            strokeWidth={resurreccion ? '3' : '2.2'}
            strokeLinecap="round"
          />

          {/* Minimal Dune Horizon */}
          <path
            d="M0 194 Q110 176 210 192 T420 186 L420 220 L0 220 Z"
            fill="#0A0D12"
            stroke="rgba(242,241,236,0.18)"
          />
        </svg>

        {/* Manga Corner Caption Box */}
        <div className="absolute left-3 top-3 z-20 border border-white/25 bg-[#07090B]/90 px-2 py-1 font-mono text-[9px] tracking-[0.22em] text-[#F2F1EC]">
          黒翼大魔 // NO.04
        </div>
        <div className="absolute bottom-3 right-3 z-20 font-serif text-xs italic text-[#10E5A1]">
          {resurreccion ? '“Lanza del Relámpago”' : '“Quiet discipline & form.”'}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#8E969D]">
        Inspired by Tite Kubo’s stark ink minimalism in <span className="text-[#F2F1EC]">Bleach</span> — especially <span className="text-[#F2F1EC]">Ulquiorra Cifer</span>’s monochrome silhouette and emerald contrast that anchors this entire portfolio palette.
      </p>
    </div>
  );
}

/** 03. MINECRAFT — Interactive Isometric Voxel Micro-Builder */
type BlockType = 0 | 1 | 2 | 3; // 0 empty, 1 obsidian, 2 quartz, 3 emerald

const INITIAL_VOXELS: BlockType[][] = [
  [0, 1, 1, 0, 0],
  [1, 2, 3, 1, 0],
  [1, 3, 2, 1, 0],
  [0, 1, 1, 2, 1],
  [0, 0, 0, 1, 0],
];

const BLOCK_STYLES: Record<Exclude<BlockType, 0>, { top: string; left: string; right: string }> = {
  1: { top: '#242D38', left: '#121820', right: '#1A222C' }, // Obsidian
  2: { top: '#F2F1EC', left: '#ABA9A1', right: '#CECCC3' }, // Quartz Bone
  3: { top: '#10E5A1', left: '#098B62', right: '#0DB882' }, // Emerald Ore
};

function VoxelBuilderPanel() {
  const [grid, setGrid] = useState<BlockType[][]>(INITIAL_VOXELS);

  const cycleCell = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) =>
        row.map((val, ci) => (ri === r && ci === c ? (((val + 1) % 4) as BlockType) : val))
      )
    );
  };

  const resetGrid = () => setGrid(INITIAL_VOXELS);

  // Isometric projection helper
  const tileW = 30;
  const tileH = 15;
  const originX = 180;
  const originY = 58;

  return (
    <div className="flex h-full flex-col justify-between border border-white/12 bg-[#0E1217]/75 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#10E5A1] uppercase">
            PANEL 03 // MINECRAFT
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F2F1EC]">
            Voxel Architecture
          </h3>
        </div>
        <button
          type="button"
          onClick={resetGrid}
          title="Reset Voxel Grid"
          className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#8E969D] uppercase hover:border-[#F2F1EC] hover:text-[#F2F1EC]"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="relative my-5 flex h-56 w-full items-center justify-center overflow-hidden border border-white/10 bg-[#07090B]">
        <svg viewBox="0 0 360 215" className="h-full w-full">
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const cx = originX + (c - r) * tileW;
              const cy = originY + (c + r) * tileH;
              const h = cell === 3 ? 28 : cell === 2 ? 22 : 16;

              return (
                <g
                  key={`${r}-${c}`}
                  onClick={() => cycleCell(r, c)}
                  className="cursor-pointer transition-opacity hover:opacity-90"
                >
                  {/* Base grid diamond */}
                  <polygon
                    points={`${cx},${cy} ${cx + tileW},${cy + tileH} ${cx},${cy + tileH * 2} ${cx - tileW},${cy + tileH}`}
                    fill="rgba(255,255,255,0.02)"
                    stroke="rgba(242,241,236,0.14)"
                    strokeWidth="1"
                  />
                  {/* Extruded Voxel Cube */}
                  {cell !== 0 && (
                    <g>
                      {/* Top face */}
                      <polygon
                        points={`${cx},${cy - h} ${cx + tileW},${cy + tileH - h} ${cx},${cy + tileH * 2 - h} ${cx - tileW},${cy + tileH - h}`}
                        fill={BLOCK_STYLES[cell].top}
                        stroke="rgba(7,9,11,0.5)"
                        strokeWidth="0.8"
                      />
                      {/* Left face */}
                      <polygon
                        points={`${cx - tileW},${cy + tileH - h} ${cx},${cy + tileH * 2 - h} ${cx},${cy + tileH * 2} ${cx - tileW},${cy + tileH}`}
                        fill={BLOCK_STYLES[cell].left}
                        stroke="rgba(7,9,11,0.5)"
                        strokeWidth="0.8"
                      />
                      {/* Right face */}
                      <polygon
                        points={`${cx + tileW},${cy + tileH - h} ${cx},${cy + tileH * 2 - h} ${cx},${cy + tileH * 2} ${cx + tileW},${cy + tileH}`}
                        fill={BLOCK_STYLES[cell].right}
                        stroke="rgba(7,9,11,0.5)"
                        strokeWidth="0.8"
                      />
                    </g>
                  )}
                </g>
              );
            })
          )}
        </svg>

        <div className="pointer-events-none absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.18em] text-[#8E969D]/80 uppercase">
          Click tiles · Obsidian / Quartz / Emerald
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#8E969D]">
        Systems thinking meets sandbox creativity — turning simple modular blocks into resilient worlds, redstone logic, and clean software architecture.
      </p>
    </div>
  );
}

/** 04. 3D PRINTING — Interactive FDM Layer Slicer Simulator */
function SlicerPanel() {
  const TOTAL_LAYERS = 34;
  const [layer, setLayer] = useState(24);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setLayer((prev) => (prev >= TOTAL_LAYERS ? 2 : prev + 1));
    }, 160);
    return () => window.clearInterval(id);
  }, [playing]);

  const zMm = (layer * 0.2 * 18).toFixed(1);
  const gcodeX = (110 + Math.cos(layer * 0.45) * 32).toFixed(1);
  const gcodeY = (110 + Math.sin(layer * 0.45) * 32).toFixed(1);

  return (
    <div className="flex h-full flex-col justify-between border border-white/12 bg-[#0E1217]/75 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] tracking-[0.24em] text-[#10E5A1] uppercase">
            PANEL 04 // 3D PRINTING
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-bold text-[#F2F1EC]">
            FDM Layer Slicer
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#F2F1EC] uppercase hover:border-[#10E5A1] hover:text-[#10E5A1]"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          <span>{playing ? 'Pause' : 'Print'}</span>
        </button>
      </div>

      <div className="relative my-5 flex h-56 w-full flex-col justify-between overflow-hidden border border-white/10 bg-[#07090B] p-3">
        {/* Live G-code HUD */}
        <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.16em] text-[#8E969D]">
          <span>G1 X{gcodeX} Y{gcodeY} Z{zMm}</span>
          <span className="text-[#10E5A1]">LAYER {String(layer).padStart(2, '0')}/{TOTAL_LAYERS}</span>
        </div>

        {/* Parametric Sliced Vessel SVG */}
        <svg viewBox="0 0 320 155" className="mx-auto h-36 w-full" fill="none">
          {/* Build plate perspective base */}
          <ellipse cx="160" cy="142" rx="115" ry="11" stroke="rgba(16,229,161,0.22)" strokeDasharray="3 3" />

          {/* Sliced horizontal filament contours */}
          {Array.from({ length: TOTAL_LAYERS }).map((_, idx) => {
            const t = idx / (TOTAL_LAYERS - 1);
            const y = 136 - t * 112;
            const rx = 38 + Math.sin(t * Math.PI) * 34 + Math.sin(t * Math.PI * 3) * 8;
            const ry = rx * 0.22;
            const isPrinted = idx < layer;
            const isActive = idx === layer - 1;

            return (
              <ellipse
                key={idx}
                cx="160"
                cy={y}
                rx={rx}
                ry={ry}
                stroke={
                  isActive
                    ? '#10E5A1'
                    : isPrinted
                      ? 'rgba(242,241,236,0.58)'
                      : 'rgba(242,241,236,0.08)'
                }
                strokeWidth={isActive ? '2.2' : '1'}
              />
            );
          })}

          {/* Active Extruder Nozzle Marker */}
          {(() => {
            const t = (layer - 1) / (TOTAL_LAYERS - 1);
            const y = 136 - t * 112;
            const rx = 38 + Math.sin(t * Math.PI) * 34 + Math.sin(t * Math.PI * 3) * 8;
            const angle = layer * 0.65;
            const nx = 160 + Math.cos(angle) * rx;
            const ny = y + Math.sin(angle) * rx * 0.22;
            return (
              <g>
                <line x1={nx} y1={0} x2={nx} y2={ny - 6} stroke="rgba(16,229,161,0.35)" strokeDasharray="2 2" />
                <polygon points={`${nx},${ny} ${nx - 5},${ny - 10} ${nx + 5},${ny - 10}`} fill="#10E5A1" />
                <circle cx={nx} cy={ny} r="3" fill="#10E5A1" />
              </g>
            );
          })()}
        </svg>

        {/* Manual Z-Layer Scrubbing Slider */}
        <div className="flex items-center gap-3">
          <span className="shrink-0 whitespace-nowrap font-mono text-[9px] tracking-[0.16em] text-[#8E969D]">
            Z-SCRUB
          </span>
          <input
            type="range"
            min={1}
            max={TOTAL_LAYERS}
            value={layer}
            onChange={(e) => {
              setPlaying(false);
              setLayer(Number(e.target.value));
            }}
            className="slicer-range w-full"
            aria-label="Scrub 3D print layer height"
          />
          <span className="shrink-0 whitespace-nowrap font-mono text-[9px] text-[#F2F1EC]">
            0.2mm
          </span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#8E969D]">
        Turning digital CAD meshes into tangible objects, one 0.2mm layer at a time — where calibration, tolerance, and patience meet physical craft.
      </p>
    </div>
  );
}

export function AtelierSection() {
  return (
    <section id="atelier" className="relative border-b border-white/10 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#8E969D] uppercase">
              <span className="text-[#10E5A1]">05</span>
              <span>/</span>
              <span>Off The Clock · Interactive Studio</span>
            </div>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F2F1EC] md:text-6xl">
              The Atelier
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[#8E969D]">
            Four personal obsessions distilled into interactive gallery panels — fine arts, Bleach manga aesthetics, voxel worlds, and additive manufacturing.
          </p>
        </div>

        {/* 2x2 Minimal Manga-Grid Interactive Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <InkSketchPanel />
          <UlquiorraMangaPanel />
          <VoxelBuilderPanel />
          <SlicerPanel />
        </motion.div>
      </div>
    </section>
  );
}
