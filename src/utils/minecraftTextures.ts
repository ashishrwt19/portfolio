import * as THREE from 'three';

export type MinecraftBlockId =
  | 'grass'
  | 'stone'
  | 'planks'
  | 'oak_log'
  | 'leaves'
  | 'obsidian'
  | 'emerald_ore'
  | 'lantern'
  | 'glass'
  | 'dirt';

export interface BlockDefinition {
  id: MinecraftBlockId;
  name: string;
  key: string;
  particleColor: number;
  transparent?: boolean;
  emissive?: boolean;
}

export const HOTBAR_BLOCKS: BlockDefinition[] = [
  { id: 'grass', name: 'Grass Block', key: '1', particleColor: 0x4ca964 },
  { id: 'stone', name: 'Cobblestone', key: '2', particleColor: 0x7c838a },
  { id: 'planks', name: 'Oak Planks', key: '3', particleColor: 0xb68b57 },
  { id: 'oak_log', name: 'Oak Log', key: '4', particleColor: 0x6e5034 },
  { id: 'leaves', name: 'Oak Leaves', key: '5', particleColor: 0x3b8a57 },
  { id: 'obsidian', name: 'Obsidian', key: '6', particleColor: 0x1c1629 },
  { id: 'emerald_ore', name: 'Emerald Ore', key: '7', particleColor: 0x10e5a1, emissive: true },
  { id: 'lantern', name: 'Cero Lantern', key: '8', particleColor: 0x10e5a1, emissive: true },
  { id: 'glass', name: 'Glass', key: '9', particleColor: 0xcbe8f0, transparent: true },
];

export const ALL_BLOCKS: Record<MinecraftBlockId, BlockDefinition> = {
  ...Object.fromEntries(HOTBAR_BLOCKS.map((b) => [b.id, b])),
  dirt: { id: 'dirt', name: 'Dirt', key: '0', particleColor: 0x7a563b },
} as Record<MinecraftBlockId, BlockDefinition>;

// Deterministic pseudo-random for crisp consistent pixel art
function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function createPixelCanvas(draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  draw(ctx);
  return canvas;
}

function canvasToTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  return tex;
}

function drawDirt(ctx: CanvasRenderingContext2D) {
  const palette = ['#6d4c35', '#7c583e', '#5d3f2b', '#876246'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2(x, y, 1);
      ctx.fillStyle = palette[Math.floor(r * palette.length)];
      ctx.fillRect(x, y, 1, 1);
      if (hash2(x, y, 2) > 0.91) {
        ctx.fillStyle = '#4e3525';
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}

function drawGrassTop(ctx: CanvasRenderingContext2D) {
  const palette = ['#3d995d', '#49ac6b', '#32824e', '#55ba75', '#2a7244'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2(x, y, 3);
      ctx.fillStyle = palette[Math.floor(r * palette.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

function drawGrassSide(ctx: CanvasRenderingContext2D) {
  drawDirt(ctx);
  const greens = ['#3d995d', '#49ac6b', '#2f7f4c', '#55ba75'];
  for (let x = 0; x < 16; x++) {
    const overhang = 3 + Math.floor(hash2(x, 0, 4) * 3);
    for (let y = 0; y < overhang; y++) {
      const g = greens[Math.floor(hash2(x, y, 5) * greens.length)];
      ctx.fillStyle = g;
      ctx.fillRect(x, y, 1, 1);
    }
    // Subtle dark shadow pixel below grass overhang
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, overhang, 1, 1);
  }
}

function drawStone(ctx: CanvasRenderingContext2D) {
  const palette = ['#6b737b', '#7a828b', '#5d646c', '#879099'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2(x, y, 6);
      ctx.fillStyle = palette[Math.floor(r * palette.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  // Classic Minecraft stone/cobble mortar accents
  ctx.fillStyle = '#4c5259';
  ctx.fillRect(0, 4, 16, 1);
  ctx.fillRect(0, 11, 16, 1);
  ctx.fillRect(6, 0, 1, 5);
  ctx.fillRect(12, 4, 1, 8);
  ctx.fillRect(4, 11, 1, 5);
}

function drawPlanks(ctx: CanvasRenderingContext2D) {
  const tones = ['#b58a54', '#c19660', '#a67d4a', '#9c7342'];
  for (let y = 0; y < 16; y++) {
    const isSeam = y === 0 || y === 4 || y === 8 || y === 12;
    for (let x = 0; x < 16; x++) {
      if (isSeam) {
        ctx.fillStyle = '#6e4e2a';
      } else {
        const grain = hash2(Math.floor(x / 2), y, 8);
        ctx.fillStyle = tones[Math.floor(grain * tones.length)];
      }
      ctx.fillRect(x, y, 1, 1);
    }
  }
  ctx.fillStyle = '#6e4e2a';
  ctx.fillRect(7, 0, 1, 4);
  ctx.fillRect(13, 4, 1, 4);
  ctx.fillRect(4, 8, 1, 4);
  ctx.fillRect(10, 12, 1, 4);
}

function drawOakLogSide(ctx: CanvasRenderingContext2D) {
  const tones = ['#5a4028', '#6b4d32', '#4c3420', '#77583a'];
  for (let x = 0; x < 16; x++) {
    const base = x % 3 === 0 ? 2 : x % 2 === 0 ? 0 : 1;
    for (let y = 0; y < 16; y++) {
      const jitter = hash2(x, y, 9) > 0.65 ? 1 : 0;
      ctx.fillStyle = tones[(base + jitter) % tones.length];
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

function drawOakLogTop(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#b99262';
  ctx.fillRect(2, 2, 12, 12);
  ctx.fillStyle = '#9b764b';
  ctx.fillRect(4, 4, 8, 8);
  ctx.fillStyle = '#c8a373';
  ctx.fillRect(6, 6, 4, 4);
  ctx.fillStyle = '#8b663f';
  ctx.fillRect(7, 7, 2, 2);
}

function drawLeaves(ctx: CanvasRenderingContext2D) {
  const palette = ['#25633c', '#317d4d', '#3e945d', '#1c4d2e', '#10b981'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2(x, y, 11);
      const idx = r > 0.94 ? 4 : Math.floor(r * 4);
      ctx.fillStyle = palette[idx];
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

function drawObsidian(ctx: CanvasRenderingContext2D) {
  const palette = ['#110e1b', '#191428', '#221b38', '#0c0a14', '#2f234c'];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2(x, y, 12);
      ctx.fillStyle = palette[Math.floor(r * palette.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  // Signature crystalline purple-obsidian glints
  ctx.fillStyle = '#4c387a';
  ctx.fillRect(3, 4, 2, 1);
  ctx.fillRect(10, 10, 2, 2);
  ctx.fillRect(5, 12, 1, 2);
  ctx.fillStyle = '#10e5a1';
  ctx.fillRect(11, 3, 1, 1);
}

function drawEmeraldOre(ctx: CanvasRenderingContext2D) {
  drawStone(ctx);
  // Glowing Cero Emerald crystal flecks embedded in stone
  const gems = [
    [3, 3], [4, 3], [3, 4],
    [10, 5], [11, 5], [11, 6],
    [5, 10], [6, 10], [6, 11],
    [12, 12], [13, 12],
  ];
  for (const [gx, gy] of gems) {
    ctx.fillStyle = '#078f63';
    ctx.fillRect(gx - 1, gy, 1, 1);
    ctx.fillStyle = '#10e5a1';
    ctx.fillRect(gx, gy, 1, 1);
  }
  ctx.fillStyle = '#a7ffdf';
  ctx.fillRect(4, 3, 1, 1);
  ctx.fillRect(11, 5, 1, 1);
  ctx.fillRect(6, 10, 1, 1);
}

function drawLantern(ctx: CanvasRenderingContext2D) {
  // Architectural Bone Frame + Glowing Emerald Core (Sea Lantern / Hueco Lantern)
  ctx.fillStyle = '#1e2730';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#cbd5dc';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = '#0d9e6e';
  ctx.fillRect(2, 2, 12, 12);
  ctx.fillStyle = '#10e5a1';
  ctx.fillRect(3, 3, 10, 10);
  ctx.fillStyle = '#b4ffe5';
  ctx.fillRect(5, 5, 6, 6);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(7, 7, 2, 2);
}

function drawGlass(ctx: CanvasRenderingContext2D) {
  ctx.clearRect(0, 0, 16, 16);
  ctx.fillStyle = 'rgba(200, 238, 248, 0.14)';
  ctx.fillRect(1, 1, 14, 14);
  ctx.fillStyle = 'rgba(242, 241, 236, 0.8)';
  ctx.fillRect(0, 0, 16, 1);
  ctx.fillRect(0, 15, 16, 1);
  ctx.fillRect(0, 0, 1, 16);
  ctx.fillRect(15, 0, 1, 16);
  // Crisp diagonal Minecraft glass specular streaks
  ctx.fillStyle = 'rgba(242, 241, 236, 0.72)';
  ctx.fillRect(3, 5, 1, 1);
  ctx.fillRect(4, 4, 1, 1);
  ctx.fillRect(5, 3, 1, 1);
  ctx.fillRect(10, 12, 1, 1);
  ctx.fillRect(11, 11, 1, 1);
  ctx.fillRect(12, 10, 1, 1);
}

export interface MinecraftMaterialBank {
  materials: Record<MinecraftBlockId, THREE.Material | THREE.Material[]>;
  swatches: Record<MinecraftBlockId, string>;
  dispose: () => void;
}

export function createMinecraftMaterialBank(): MinecraftMaterialBank {
  const textures: THREE.Texture[] = [];
  const matsToDispose: THREE.Material[] = [];

  const registerTex = (canvas: HTMLCanvasElement) => {
    const tex = canvasToTexture(canvas);
    textures.push(tex);
    return tex;
  };

  const makeStd = (
    tex: THREE.Texture,
    opts?: { transparent?: boolean; opacity?: number; emissive?: number; emissiveIntensity?: number }
  ) => {
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: opts?.transparent ? 0.12 : 0.85,
      metalness: 0.05,
      transparent: opts?.transparent ?? false,
      opacity: opts?.opacity ?? 1,
      emissive: opts?.emissive ? new THREE.Color(opts.emissive) : new THREE.Color(0x000000),
      emissiveIntensity: opts?.emissiveIntensity ?? 0,
      side: opts?.transparent ? THREE.DoubleSide : THREE.FrontSide,
    });
    matsToDispose.push(mat);
    return mat;
  };

  const dirtCanvas = createPixelCanvas(drawDirt);
  const grassTopCanvas = createPixelCanvas(drawGrassTop);
  const grassSideCanvas = createPixelCanvas(drawGrassSide);
  const stoneCanvas = createPixelCanvas(drawStone);
  const planksCanvas = createPixelCanvas(drawPlanks);
  const oakSideCanvas = createPixelCanvas(drawOakLogSide);
  const oakTopCanvas = createPixelCanvas(drawOakLogTop);
  const leavesCanvas = createPixelCanvas(drawLeaves);
  const obsidianCanvas = createPixelCanvas(drawObsidian);
  const emeraldCanvas = createPixelCanvas(drawEmeraldOre);
  const lanternCanvas = createPixelCanvas(drawLantern);
  const glassCanvas = createPixelCanvas(drawGlass);

  const dirtMat = makeStd(registerTex(dirtCanvas));
  const grassTopMat = makeStd(registerTex(grassTopCanvas));
  const grassSideMat = makeStd(registerTex(grassSideCanvas));
  const oakSideMat = makeStd(registerTex(oakSideCanvas));
  const oakTopMat = makeStd(registerTex(oakTopCanvas));

  const materials: Record<MinecraftBlockId, THREE.Material | THREE.Material[]> = {
    // BoxGeometry face order: +x, -x, +y (top), -y (bottom), +z, -z
    grass: [grassSideMat, grassSideMat, grassTopMat, dirtMat, grassSideMat, grassSideMat],
    dirt: dirtMat,
    stone: makeStd(registerTex(stoneCanvas)),
    planks: makeStd(registerTex(planksCanvas)),
    oak_log: [oakSideMat, oakSideMat, oakTopMat, oakTopMat, oakSideMat, oakSideMat],
    leaves: makeStd(registerTex(leavesCanvas)),
    obsidian: makeStd(registerTex(obsidianCanvas)),
    emerald_ore: makeStd(registerTex(emeraldCanvas), {
      emissive: 0x0c704e,
      emissiveIntensity: 0.45,
    }),
    lantern: makeStd(registerTex(lanternCanvas), {
      emissive: 0x10e5a1,
      emissiveIntensity: 0.72,
    }),
    glass: makeStd(registerTex(glassCanvas), {
      transparent: true,
      opacity: 0.85,
    }),
  };

  const swatches: Record<MinecraftBlockId, string> = {
    grass: grassSideCanvas.toDataURL(),
    dirt: dirtCanvas.toDataURL(),
    stone: stoneCanvas.toDataURL(),
    planks: planksCanvas.toDataURL(),
    oak_log: oakSideCanvas.toDataURL(),
    leaves: leavesCanvas.toDataURL(),
    obsidian: obsidianCanvas.toDataURL(),
    emerald_ore: emeraldCanvas.toDataURL(),
    lantern: lanternCanvas.toDataURL(),
    glass: glassCanvas.toDataURL(),
  };

  return {
    materials,
    swatches,
    dispose: () => {
      textures.forEach((t) => t.dispose());
      matsToDispose.forEach((m) => m.dispose());
    },
  };
}
