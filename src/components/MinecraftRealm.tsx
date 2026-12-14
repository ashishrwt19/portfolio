import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  Hammer,
  Pickaxe,
  Sun,
  Moon,
  RotateCcw,
  Maximize2,
  X,
  Compass,
  Footprints,
} from 'lucide-react';
import {
  ALL_BLOCKS,
  HOTBAR_BLOCKS,
  createMinecraftMaterialBank,
  type MinecraftBlockId,
} from '../utils/minecraftTextures';

export type WorldPreset = 'island' | 'shrine' | 'flat';

interface MinecraftRealmProps {
  fullscreen?: boolean;
  onRequestFullscreen?: () => void;
  onCloseFullscreen?: () => void;
  initialPreset?: WorldPreset;
}

interface VoxelEntry {
  x: number;
  y: number;
  z: number;
  type: MinecraftBlockId;
}

const coordKey = (x: number, y: number, z: number) => `${x},${y},${z}`;

function generateWorldPreset(preset: WorldPreset): VoxelEntry[] {
  const map = new Map<string, VoxelEntry>();
  const set = (x: number, y: number, z: number, type: MinecraftBlockId) => {
    map.set(coordKey(x, y, z), { x, y, z, type });
  };

  if (preset === 'flat') {
    for (let x = -5; x <= 5; x++) {
      for (let z = -5; z <= 5; z++) {
        set(x, -1, z, 'stone');
        set(x, 0, z, 'grass');
      }
    }
    set(0, 1, 0, 'lantern');
    return Array.from(map.values());
  }

  if (preset === 'shrine') {
    for (let x = -4; x <= 4; x++) {
      for (let z = -4; z <= 4; z++) {
        const edge = Math.abs(x) === 4 || Math.abs(z) === 4;
        set(x, -1, z, 'obsidian');
        set(x, 0, z, edge ? 'obsidian' : 'stone');
      }
    }
    // 4 Corner Monolith Pillars
    const corners = [
      [-3, -3],
      [3, -3],
      [-3, 3],
      [3, 3],
    ];
    for (const [cx, cz] of corners) {
      for (let y = 1; y <= 4; y++) {
        set(cx, y, cz, y === 4 ? 'lantern' : 'obsidian');
      }
    }
    // Center Emerald Altar
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        set(x, 1, z, x === 0 && z === 0 ? 'emerald_ore' : 'obsidian');
      }
    }
    set(0, 2, 0, 'lantern');
    return Array.from(map.values());
  }

  // Default: 'island' — Floating Minecraft Island with Oak Tree, Obsidian Portal & Emerald Veins
  for (let x = -4; x <= 4; x++) {
    for (let z = -4; z <= 4; z++) {
      const dist = Math.abs(x) + Math.abs(z);
      if (dist <= 7) {
        set(x, 0, z, 'grass');
      }
      if (dist <= 6) {
        set(x, -1, z, 'dirt');
      }
      if (dist <= 5) {
        const isEmerald =
          (x === 3 && z === 1) ||
          (x === -2 && z === 3) ||
          (x === 1 && z === -3) ||
          (x === -3 && z === -1);
        set(x, -2, z, isEmerald ? 'emerald_ore' : 'stone');
      }
      if (dist <= 3) {
        set(x, -3, z, x === 0 && z === 0 ? 'emerald_ore' : 'stone');
      }
    }
  }

  // Small stepped terrace & wooden planks walkway
  set(-1, 0, 3, 'planks');
  set(0, 0, 3, 'planks');
  set(1, 0, 3, 'planks');
  set(0, 0, 2, 'planks');
  set(0, 0, 1, 'planks');

  // Authentic Minecraft Oak Tree at (-2, 1..5, -1)
  const tx = -2;
  const tz = -1;
  for (let y = 1; y <= 4; y++) {
    set(tx, y, tz, 'oak_log');
  }
  for (let lx = tx - 2; lx <= tx + 2; lx++) {
    for (let lz = tz - 2; lz <= tz + 2; lz++) {
      for (let ly = 3; ly <= 4; ly++) {
        if (Math.abs(lx - tx) === 2 && Math.abs(lz - tz) === 2) continue;
        if (lx === tx && lz === tz && ly === 3) continue;
        set(lx, ly, lz, 'leaves');
      }
    }
  }
  for (let lx = tx - 1; lx <= tx + 1; lx++) {
    for (let lz = tz - 1; lz <= tz + 1; lz++) {
      if (Math.abs(lx - tx) === 1 && Math.abs(lz - tz) === 1) continue;
      set(lx, 5, lz, 'leaves');
    }
  }

  // Iconic Obsidian Portal Arch (Minecraft x Ulquiorra Garganta) at x = 1..4, z = -2
  for (let px = 0; px <= 3; px++) {
    set(px, 1, -2, 'obsidian');
    set(px, 5, -2, 'obsidian');
  }
  for (let py = 2; py <= 4; py++) {
    set(0, py, -2, 'obsidian');
    set(3, py, -2, 'obsidian');
  }

  // Decorative Lanterns & Glass accent
  set(-1, 1, -2, 'lantern');
  set(4, 1, -2, 'lantern');
  set(2, 1, 2, 'stone');
  set(3, 1, 2, 'emerald_ore');
  set(2, 2, 2, 'glass');

  return Array.from(map.values());
}

export function MinecraftRealm({
  fullscreen = false,
  onRequestFullscreen,
  onCloseFullscreen,
  initialPreset = 'island',
}: MinecraftRealmProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedBlock, setSelectedBlock] = useState<MinecraftBlockId>('obsidian');
  const [tool, setTool] = useState<'build' | 'mine'>('build');
  const [timeOfDay, setTimeOfDay] = useState<'night' | 'day'>('night');
  const [cameraMode, setCameraMode] = useState<'orbit' | 'walk'>('orbit');
  const [preset, setPreset] = useState<WorldPreset>(initialPreset);
  const [blockCount, setBlockCount] = useState(0);
  const [playerCoords, setPlayerCoords] = useState({ x: 0, y: 2, z: 4 });
  const [swatches, setSwatches] = useState<Record<MinecraftBlockId, string> | null>(null);

  // Refs for synchronous access inside Three.js animation & event listeners
  const selectedBlockRef = useRef<MinecraftBlockId>(selectedBlock);
  const toolRef = useRef<'build' | 'mine'>(tool);
  const timeOfDayRef = useRef<'night' | 'day'>(timeOfDay);
  const cameraModeRef = useRef<'orbit' | 'walk'>(cameraMode);
  const rebuildWorldRef = useRef<((p: WorldPreset) => void) | null>(null);

  useEffect(() => {
    selectedBlockRef.current = selectedBlock;
  }, [selectedBlock]);

  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);

  useEffect(() => {
    timeOfDayRef.current = timeOfDay;
  }, [timeOfDay]);

  useEffect(() => {
    cameraModeRef.current = cameraMode;
  }, [cameraMode]);

  // Keyboard shortcuts for Hotbar (1-9), Tool toggle (B/M), Escape
  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.pointerLockElement) {
          document.exitPointerLock();
        } else {
          onCloseFullscreen?.();
        }
        return;
      }
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= HOTBAR_BLOCKS.length) {
        setSelectedBlock(HOTBAR_BLOCKS[num - 1].id);
      } else if (e.key.toLowerCase() === 'b') {
        setTool('build');
      } else if (e.key.toLowerCase() === 'm') {
        setTool('mine');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen, onCloseFullscreen]);

  // Lock body scroll while fullscreen realm is active
  useEffect(() => {
    if (!fullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [fullscreen]);

  const handlePresetChange = useCallback((nextPreset: WorldPreset) => {
    setPreset(nextPreset);
    rebuildWorldRef.current?.(nextPreset);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    // Scene & Atmosphere
    const scene = new THREE.Scene();
    const nightBg = new THREE.Color(0x070a0e);
    const dayBg = new THREE.Color(0x7eb6e8);
    scene.background = nightBg.clone();
    const fog = new THREE.FogExp2(0x070a0e, fullscreen ? 0.022 : 0.032);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      fullscreen ? 55 : 44,
      width / height,
      0.1,
      120
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Crisp Pixel Material Bank
    const materialBank = createMinecraftMaterialBank();
    setSwatches(materialBank.swatches);

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0xd7f5ec, 0x1a202c, 0.75);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xf2f1ec, 1.5);
    sunLight.position.set(10, 18, 12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 45;
    sunLight.shadow.camera.left = -12;
    sunLight.shadow.camera.right = 12;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    scene.add(sunLight);

    // Subtle Emerald Portal Light
    const portalLight = new THREE.PointLight(0x10e5a1, 4.2, 10);
    portalLight.position.set(1.5, 3, -2);
    scene.add(portalLight);

    // Celestial Body (Square Minecraft Sun / Emerald-Tinted Moon) & Pixel Clouds
    const celestialGeo = new THREE.BoxGeometry(2.4, 2.4, 2.4);
    const celestialMat = new THREE.MeshBasicMaterial({ color: 0x10e5a1 });
    const celestial = new THREE.Mesh(celestialGeo, celestialMat);
    celestial.position.set(16, 18, -22);
    scene.add(celestial);

    const cloudGroup = new THREE.Group();
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
    });
    const cloudGeos: THREE.BoxGeometry[] = [];
    const cloudDefs = [
      [-12, 11, -10, 5, 0.7, 2.5],
      [9, 13, -14, 6, 0.7, 3],
      [-5, 12, 11, 4.5, 0.7, 2.2],
      [13, 10, 7, 5, 0.7, 2.5],
    ];
    for (const [cx, cy, cz, sx, sy, sz] of cloudDefs) {
      const g = new THREE.BoxGeometry(sx, sy, sz);
      cloudGeos.push(g);
      const m = new THREE.Mesh(g, cloudMat);
      m.position.set(cx, cy, cz);
      cloudGroup.add(m);
    }
    scene.add(cloudGroup);

    // Portal Energy Plane (Active in 'island' preset inside the obsidian frame)
    const portalGeo = new THREE.PlaneGeometry(2, 3);
    const portalMat = new THREE.MeshBasicMaterial({
      color: 0x10e5a1,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    });
    const portalMesh = new THREE.Mesh(portalGeo, portalMat);
    portalMesh.position.set(1.5, 3, -2);
    scene.add(portalMesh);

    // Voxel World Storage
    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    const voxelGroup = new THREE.Group();
    scene.add(voxelGroup);

    const blockMap = new Map<string, { mesh: THREE.Mesh; type: MinecraftBlockId }>();

    const addBlock = (x: number, y: number, z: number, type: MinecraftBlockId) => {
      if (Math.abs(x) > 12 || Math.abs(z) > 12 || y < -6 || y > 14) return;
      const key = coordKey(x, y, z);
      if (blockMap.has(key)) return;
      const mesh = new THREE.Mesh(cubeGeo, materialBank.materials[type]);
      mesh.position.set(x, y, z);
      mesh.castShadow = type !== 'glass';
      mesh.receiveShadow = true;
      mesh.userData = { x, y, z, type };
      voxelGroup.add(mesh);
      blockMap.set(key, { mesh, type });
      setBlockCount(blockMap.size);
    };

    // Mining break particles
    interface Particle {
      mesh: THREE.Mesh;
      vel: THREE.Vector3;
      life: number;
    }
    const particles: Particle[] = [];
    const particleGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    const particleGroup = new THREE.Group();
    scene.add(particleGroup);

    const spawnBreakParticles = (x: number, y: number, z: number, type: MinecraftBlockId) => {
      const color = ALL_BLOCKS[type]?.particleColor ?? 0x10e5a1;
      for (let i = 0; i < 8; i++) {
        const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
        const m = new THREE.Mesh(particleGeo, mat);
        m.position.set(
          x + (Math.random() - 0.5) * 0.6,
          y + (Math.random() - 0.5) * 0.6,
          z + (Math.random() - 0.5) * 0.6
        );
        particleGroup.add(m);
        particles.push({
          mesh: m,
          vel: new THREE.Vector3(
            (Math.random() - 0.5) * 3.5,
            2.2 + Math.random() * 2.5,
            (Math.random() - 0.5) * 3.5
          ),
          life: 0.65,
        });
      }
    };

    const removeBlock = (x: number, y: number, z: number) => {
      const key = coordKey(x, y, z);
      const entry = blockMap.get(key);
      if (!entry) return;
      spawnBreakParticles(x, y, z, entry.type);
      voxelGroup.remove(entry.mesh);
      blockMap.delete(key);
      setBlockCount(blockMap.size);
    };

    const loadPreset = (p: WorldPreset) => {
      blockMap.forEach(({ mesh }) => voxelGroup.remove(mesh));
      blockMap.clear();
      const entries = generateWorldPreset(p);
      entries.forEach((e) => addBlock(e.x, e.y, e.z, e.type));
      portalMesh.visible = p === 'island';
      portalLight.intensity = p === 'island' ? 4.2 : 1.5;
      setBlockCount(blockMap.size);
    };

    rebuildWorldRef.current = loadPreset;
    loadPreset(preset);

    // Minecraft Block Selection Wireframe Outline & Ghost Preview
    const edgesGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02));
    const highlightMat = new THREE.LineBasicMaterial({ color: 0x10e5a1 });
    const highlightBox = new THREE.LineSegments(edgesGeo, highlightMat);
    highlightBox.visible = false;
    scene.add(highlightBox);

    // Camera Controllers State (Orbit + First-Person Walk)
    const orbit = {
      yaw: 0.72,
      pitch: 0.46,
      distance: fullscreen ? 13.5 : 14.2,
      target: new THREE.Vector3(0, 1.2, 0),
      autoRotate: !fullscreen,
    };

    const player = {
      pos: new THREE.Vector3(0, 2.6, 3.6),
      vel: new THREE.Vector3(0, 0, 0),
      yaw: 0, // faces -z directly toward the Oak tree, Obsidian Portal & Shrine altar
      pitch: -0.1,
      fov: 82, // wide zoomed-out Minecraft first-person FOV
      onGround: false,
    };

    const keys: Record<string, boolean> = {};
    const onKeyDownMove = (e: KeyboardEvent) => {
      keys[e.code] = true;
    };
    const onKeyUpMove = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDownMove);
    window.addEventListener('keyup', onKeyUpMove);

    // Pointer interaction (Orbit drag + Raycast build/mine + Walk look)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let isDragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let lastY = 0;

    const getRaycastHit = (clientX?: number, clientY?: number) => {
      if (cameraModeRef.current === 'walk' && document.pointerLockElement === renderer.domElement) {
        pointerNdc.set(0, 0);
      } else if (clientX !== undefined && clientY !== undefined) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      } else {
        return null;
      }
      raycaster.setFromCamera(pointerNdc, camera);
      const meshes = Array.from(blockMap.values()).map((v) => v.mesh);
      const hits = raycaster.intersectObjects(meshes, false);
      return hits[0] ?? null;
    };

    const performBlockAction = (hit: THREE.Intersection, action: 'build' | 'mine') => {
      const { x, y, z } = hit.object.userData as { x: number; y: number; z: number };
      if (action === 'mine') {
        if (blockMap.size > 1) {
          removeBlock(x, y, z);
        }
      } else if (hit.face) {
        const nx = x + Math.round(hit.face.normal.x);
        const ny = y + Math.round(hit.face.normal.y);
        const nz = z + Math.round(hit.face.normal.z);
        // Prevent placing block directly inside player in walk mode
        if (cameraModeRef.current === 'walk') {
          const dx = Math.abs(nx - player.pos.x);
          const dz = Math.abs(nz - player.pos.z);
          if (dx < 0.7 && dz < 0.7 && ny >= Math.floor(player.pos.y - 1.5) && ny <= Math.ceil(player.pos.y)) {
            return;
          }
        }
        addBlock(nx, ny, nz, selectedBlockRef.current);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      orbit.autoRotate = false;
      isDragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (document.pointerLockElement === renderer.domElement && cameraModeRef.current === 'walk') {
        player.yaw -= e.movementX * 0.0024;
        player.pitch = Math.max(-1.35, Math.min(1.35, player.pitch - e.movementY * 0.0024));
        return;
      }

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragDistance += Math.abs(dx) + Math.abs(dy);
        lastX = e.clientX;
        lastY = e.clientY;

        if (cameraModeRef.current === 'orbit') {
          orbit.yaw -= dx * 0.0075;
          orbit.pitch = Math.max(-0.45, Math.min(1.38, orbit.pitch + dy * 0.0065));
        } else {
          player.yaw -= dx * 0.0055;
          player.pitch = Math.max(-1.35, Math.min(1.35, player.pitch - dy * 0.0055));
        }
      } else {
        // Update Minecraft wireframe target outline
        const hit = getRaycastHit(e.clientX, e.clientY);
        if (hit && hit.object.userData) {
          const { x, y, z } = hit.object.userData as { x: number; y: number; z: number };
          highlightBox.position.set(x, y, z);
          highlightBox.visible = true;
          highlightMat.color.setHex(toolRef.current === 'mine' ? 0xf87171 : 0x10e5a1);
        } else {
          highlightBox.visible = false;
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = dragDistance < 7;
      isDragging = false;
      if (!wasClick) return;

      const hit = getRaycastHit(e.clientX, e.clientY);
      if (!hit) return;

      // Right-click or Shift+Click performs secondary action
      const isSecondary = e.button === 2 || e.shiftKey;
      const action: 'build' | 'mine' = isSecondary
        ? toolRef.current === 'build'
          ? 'mine'
          : 'build'
        : toolRef.current;

      performBlockAction(hit, action);
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onWheel = (e: WheelEvent) => {
      if (!fullscreen) return;
      e.preventDefault();
      if (cameraModeRef.current === 'walk') {
        player.fov = Math.max(65, Math.min(105, player.fov + e.deltaY * 0.03));
      } else {
        orbit.distance = Math.max(5.5, Math.min(26, orbit.distance + e.deltaY * 0.01));
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('contextmenu', onContextMenu);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Visibility pause when embedded & off-screen
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    // Simple Voxel AABB collision check for Walk Mode
    const isSolidAt = (x: number, y: number, z: number) =>
      blockMap.has(coordKey(Math.round(x), Math.round(y), Math.round(z)));

    const clock = new THREE.Clock();
    let frameId = 0;
    let coordReportTimer = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible && !fullscreen) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth Day / Hueco Night atmosphere interpolation
      const isDay = timeOfDayRef.current === 'day';
      const targetBg = isDay ? dayBg : nightBg;
      (scene.background as THREE.Color).lerp(targetBg, 0.06);
      fog.color.lerp(targetBg, 0.06);
      hemiLight.intensity += ((isDay ? 1.15 : 0.65) - hemiLight.intensity) * 0.06;
      sunLight.intensity += ((isDay ? 1.9 : 1.1) - sunLight.intensity) * 0.06;
      celestialMat.color.lerp(new THREE.Color(isDay ? 0xfff3b0 : 0x10e5a1), 0.08);
      cloudMat.opacity += ((isDay ? 0.55 : 0.1) - cloudMat.opacity) * 0.06;

      // Animate Portal Shimmer & Drifting Clouds
      if (portalMesh.visible) {
        portalMat.opacity = 0.28 + Math.sin(elapsed * 3.4) * 0.1;
        portalLight.intensity = 3.6 + Math.sin(elapsed * 4.2) * 0.9;
      }
      cloudGroup.position.x = Math.sin(elapsed * 0.08) * 3.5;

      // Update break particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particleGroup.remove(p.mesh);
          (p.mesh.material as THREE.Material).dispose();
          particles.splice(i, 1);
        } else {
          p.vel.y -= 11 * dt;
          p.mesh.position.addScaledVector(p.vel, dt);
          p.mesh.rotation.x += 6 * dt;
          p.mesh.rotation.y += 5 * dt;
          p.mesh.scale.setScalar(Math.max(0.01, p.life / 0.65));
        }
      }

      // Smooth FOV transition between Orbit (55) and zoomed-out Walk (82)
      const targetFov =
        cameraModeRef.current === 'walk' ? player.fov : fullscreen ? 55 : 44;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov += (targetFov - camera.fov) * 0.14;
        camera.updateProjectionMatrix();
      }

      // Camera Update
      if (cameraModeRef.current === 'orbit') {
        if (orbit.autoRotate) {
          orbit.yaw += dt * 0.22;
        }
        const cx =
          orbit.target.x +
          Math.sin(orbit.yaw) * Math.cos(orbit.pitch) * orbit.distance;
        const cy = orbit.target.y + Math.sin(orbit.pitch) * orbit.distance;
        const cz =
          orbit.target.z +
          Math.cos(orbit.yaw) * Math.cos(orbit.pitch) * orbit.distance;
        camera.position.set(cx, cy, cz);
        camera.lookAt(orbit.target);
      } else {
        // First-Person Minecraft Walk + Jump Physics
        const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
        const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
        const move = new THREE.Vector3();

        if (keys['KeyW'] || keys['ArrowUp']) move.add(forward);
        if (keys['KeyS'] || keys['ArrowDown']) move.sub(forward);
        if (keys['KeyD'] || keys['ArrowRight']) move.add(right);
        if (keys['KeyA'] || keys['ArrowLeft']) move.sub(right);

        if (move.lengthSq() > 0) {
          move.normalize().multiplyScalar(4.4 * dt);
          const nextX = player.pos.x + move.x;
          const nextZ = player.pos.z + move.z;
          const footY = player.pos.y - 1.3;
          if (!isSolidAt(nextX, footY + 0.3, player.pos.z)) {
            player.pos.x = nextX;
          }
          if (!isSolidAt(player.pos.x, footY + 0.3, nextZ)) {
            player.pos.z = nextZ;
          }
        }

        if (keys['Space'] && player.onGround) {
          player.vel.y = 6.8;
          player.onGround = false;
        }

        // Gravity & floor collision
        player.vel.y -= 18 * dt;
        const nextY = player.pos.y + player.vel.y * dt;
        const belowY = nextY - 1.65;
        if (player.vel.y <= 0 && isSolidAt(player.pos.x, belowY, player.pos.z)) {
          player.pos.y = Math.round(belowY) + 0.5 + 1.62;
          player.vel.y = 0;
          player.onGround = true;
        } else {
          player.pos.y = nextY;
          player.onGround = false;
        }

        // Respawn cleanly if player walks off floating island
        if (player.pos.y < -12) {
          player.pos.set(0, 4.5, 3);
          player.vel.set(0, 0, 0);
        }

        camera.position.copy(player.pos);
        // Explicitly zero Z-roll so switching from Orbit's lookAt() never tilts the horizon
        camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

        // Crosshair raycast highlight in walk mode
        const centerHit = getRaycastHit(
          renderer.domElement.getBoundingClientRect().left +
            renderer.domElement.clientWidth / 2,
          renderer.domElement.getBoundingClientRect().top +
            renderer.domElement.clientHeight / 2
        );
        if (centerHit && centerHit.object.userData && centerHit.distance < 7) {
          const { x, y, z } = centerHit.object.userData as { x: number; y: number; z: number };
          highlightBox.position.set(x, y, z);
          highlightBox.visible = true;
        } else {
          highlightBox.visible = false;
        }

        coordReportTimer += dt;
        if (coordReportTimer > 0.2) {
          coordReportTimer = 0;
          setPlayerCoords({
            x: Math.round(player.pos.x),
            y: Math.round(player.pos.y),
            z: Math.round(player.pos.z),
          });
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', onKeyDownMove);
      window.removeEventListener('keyup', onKeyUpMove);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('contextmenu', onContextMenu);
      dom.removeEventListener('wheel', onWheel);
      resizeObserver.disconnect();
      io.disconnect();

      cubeGeo.dispose();
      edgesGeo.dispose();
      highlightMat.dispose();
      particleGeo.dispose();
      portalGeo.dispose();
      portalMat.dispose();
      celestialGeo.dispose();
      celestialMat.dispose();
      cloudMat.dispose();
      cloudGeos.forEach((g) => g.dispose());
      materialBank.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [fullscreen]);

  // Embedded compact card mode (inside Atelier Panel 03)
  if (!fullscreen) {
    return (
      <div className="relative h-full w-full overflow-hidden border border-white/10 bg-[#07090B]">
        <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

        {/* Subtle Top-Left Inline Controls */}
        <div className="pointer-events-auto absolute left-2.5 top-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTool((t) => (t === 'build' ? 'mine' : 'build'))}
            className={`inline-flex items-center gap-1 border px-2 py-1 font-mono text-[9px] tracking-[0.14em] uppercase backdrop-blur-md transition-colors ${
              tool === 'build'
                ? 'border-[#10E5A1]/70 bg-[#07090B]/85 text-[#10E5A1]'
                : 'border-red-400/70 bg-[#07090B]/85 text-red-300'
            }`}
          >
            {tool === 'build' ? <Hammer className="h-2.5 w-2.5" /> : <Pickaxe className="h-2.5 w-2.5" />}
            <span>{tool}</span>
          </button>
          <button
            type="button"
            onClick={() => setTimeOfDay((t) => (t === 'night' ? 'day' : 'night'))}
            title="Toggle Hueco Night / Overworld Day"
            className="flex h-6 w-6 items-center justify-center border border-white/15 bg-[#07090B]/85 text-[#F2F1EC] backdrop-blur-md hover:border-[#10E5A1] hover:text-[#10E5A1]"
          >
            {timeOfDay === 'night' ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
          </button>
        </div>

        {/* Expand to Playable Fullscreen Sandbox Button */}
        {onRequestFullscreen && (
          <button
            type="button"
            onClick={onRequestFullscreen}
            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1.5 border border-[#10E5A1] bg-[#10E5A1] px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#07090B] uppercase transition-colors hover:bg-[#07090B] hover:text-[#10E5A1]"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Play Realm</span>
          </button>
        )}

        {/* Compact Mini-Hotbar Swatches along bottom */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
          <span className="bg-[#07090B]/80 px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-[#8E969D] uppercase backdrop-blur-sm">
            Drag to orbit · Click to {tool}
          </span>
          {swatches && (
            <div className="pointer-events-auto flex items-center gap-1 border border-white/15 bg-[#07090B]/85 p-1 backdrop-blur-md">
              {HOTBAR_BLOCKS.slice(0, 5).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setSelectedBlock(b.id);
                    setTool('build');
                  }}
                  title={b.name}
                  className={`h-5 w-5 border p-0.5 transition-transform ${
                    selectedBlock === b.id
                      ? 'scale-110 border-[#10E5A1]'
                      : 'border-white/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={swatches[b.id]}
                    alt={b.name}
                    className="h-full w-full [image-rendering:pixelated]"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Fullscreen Playable Minecraft Sandbox Mode
  const activeBlockDef = ALL_BLOCKS[selectedBlock];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Playable Minecraft Realm"
      className="fixed inset-0 z-[95] flex flex-col bg-[#07090B] select-none"
    >
      {/* Full-Viewport WebGL Canvas */}
      <div ref={mountRef} className="h-full w-full cursor-crosshair" />

      {/* Center Minecraft Crosshair in Walk Mode */}
      {cameraMode === 'walk' && (
        <div className="pointer-events-none fixed left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-5 w-5">
            <span className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-[#F2F1EC]/90 shadow-[0_0_6px_rgba(0,0,0,0.9)]" />
            <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-[#F2F1EC]/90 shadow-[0_0_6px_rgba(0,0,0,0.9)]" />
          </div>
        </div>
      )}

      {/* Top HUD Bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-3 p-4 md:p-6">
        {/* Left Title & Telemetry */}
        <div className="pointer-events-auto flex flex-col gap-2 border border-white/15 bg-[#07090B]/85 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 bg-[#10E5A1] shadow-[0_0_10px_rgba(16,229,161,0.9)]" />
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F2F1EC] uppercase">
              Minecraft // Hueco Sandbox
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.16em] text-[#8E969D]">
            <span>BLOCKS: <strong className="text-[#F2F1EC]">{blockCount}</strong></span>
            {cameraMode === 'walk' && (
              <span>
                XYZ: <strong className="text-[#10E5A1]">{playerCoords.x} / {playerCoords.y} / {playerCoords.z}</strong>
              </span>
            )}
            <span className="hidden sm:inline">
              {cameraMode === 'orbit'
                ? 'DRAG ORBIT · CLICK ACTION · RIGHT-CLICK ALT · SCROLL ZOOM'
                : 'WASD MOVE · SPACE JUMP · DRAG LOOK · CLICK ACTION'}
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          {/* World Presets */}
          <div className="flex border border-white/15 bg-[#07090B]/85 p-1 backdrop-blur-xl">
            {(
              [
                ['island', 'Island'],
                ['shrine', 'Shrine'],
                ['flat', 'Flat'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handlePresetChange(id)}
                className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                  preset === id
                    ? 'bg-[#10E5A1] font-semibold text-[#07090B]'
                    : 'text-[#8E969D] hover:text-[#F2F1EC]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Orbit / First-Person Walk Toggle */}
          <button
            type="button"
            onClick={() => setCameraMode((m) => (m === 'orbit' ? 'walk' : 'orbit'))}
            className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase backdrop-blur-xl transition-colors ${
              cameraMode === 'walk'
                ? 'border-[#10E5A1] bg-[#07090B]/90 text-[#10E5A1]'
                : 'border-white/15 bg-[#07090B]/85 text-[#F2F1EC] hover:border-white/40'
            }`}
          >
            {cameraMode === 'orbit' ? (
              <>
                <Footprints className="h-3.5 w-3.5" />
                <span>Walk (WASD)</span>
              </>
            ) : (
              <>
                <Compass className="h-3.5 w-3.5" />
                <span>Orbit Cam</span>
              </>
            )}
          </button>

          {/* Day / Night Toggle */}
          <button
            type="button"
            onClick={() => setTimeOfDay((t) => (t === 'night' ? 'day' : 'night'))}
            className="inline-flex items-center gap-1.5 border border-white/15 bg-[#07090B]/85 px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-[#F2F1EC] uppercase backdrop-blur-xl hover:border-[#10E5A1]"
          >
            {timeOfDay === 'night' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#10E5A1]" />
                <span>Day</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#10E5A1]" />
                <span>Hueco Night</span>
              </>
            )}
          </button>

          {/* Reset World */}
          <button
            type="button"
            onClick={() => handlePresetChange(preset)}
            title="Reset Current World"
            className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#07090B]/85 text-[#8E969D] backdrop-blur-xl hover:border-[#F2F1EC] hover:text-[#F2F1EC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          {/* Exit Fullscreen */}
          <button
            type="button"
            onClick={onCloseFullscreen}
            className="inline-flex items-center gap-1.5 border border-white/25 bg-[#F2F1EC] px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#07090B] uppercase transition-colors hover:border-[#10E5A1] hover:bg-[#10E5A1]"
          >
            <X className="h-3.5 w-3.5" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {/* Bottom Minecraft 9-Slot Hotbar + Build/Mine Switch */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2.5 p-4 md:p-6">
        {/* Selected Block Name Pill */}
        <div className="pointer-events-auto flex items-center gap-3 border border-white/15 bg-[#07090B]/85 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#F2F1EC] uppercase backdrop-blur-xl">
          <span>{activeBlockDef.name}</span>
          <span className="text-white/20">|</span>
          <button
            type="button"
            onClick={() => setTool('build')}
            className={`inline-flex items-center gap-1 ${
              tool === 'build' ? 'text-[#10E5A1]' : 'text-[#8E969D] hover:text-[#F2F1EC]'
            }`}
          >
            <Hammer className="h-3 w-3" />
            <span>Build [B]</span>
          </button>
          <button
            type="button"
            onClick={() => setTool('mine')}
            className={`inline-flex items-center gap-1 ${
              tool === 'mine' ? 'text-red-400' : 'text-[#8E969D] hover:text-[#F2F1EC]'
            }`}
          >
            <Pickaxe className="h-3 w-3" />
            <span>Mine [M]</span>
          </button>
        </div>

        {/* 9-Slot Pixel Hotbar */}
        {swatches && (
          <div className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto border border-white/20 bg-[#07090B]/90 p-1.5 backdrop-blur-xl">
            {HOTBAR_BLOCKS.map((block) => {
              const active = selectedBlock === block.id;
              return (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => {
                    setSelectedBlock(block.id);
                    setTool('build');
                  }}
                  title={`${block.key}: ${block.name}`}
                  className={`relative flex h-11 w-11 shrink-0 items-center justify-center border p-1.5 transition-all md:h-12 md:w-12 ${
                    active
                      ? 'border-[#10E5A1] bg-[#10E5A1]/15 shadow-[0_0_16px_rgba(16,229,161,0.35)]'
                      : 'border-white/12 bg-[#0E1217]/90 hover:border-white/35'
                  }`}
                >
                  <span className="absolute left-1 top-0.5 font-mono text-[9px] text-[#8E969D]">
                    {block.key}
                  </span>
                  <img
                    src={swatches[block.id]}
                    alt={block.name}
                    className="h-7 w-7 [image-rendering:pixelated]"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
