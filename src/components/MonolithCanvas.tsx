import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type SculptureMode = 'voxel' | 'filament' | 'ink';

interface MonolithCanvasProps {
  mode: SculptureMode;
  theme: 'ink' | 'paper';
  onZReadout?: (zMm: number) => void;
}

const INSTANCE_COUNT = 360;

export function MonolithCanvas({ mode, theme, onZReadout }: MonolithCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SculptureMode>(mode);
  const themeRef = useRef<'ink' | 'paper'>(theme);
  const onZReadoutRef = useRef(onZReadout);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    onZReadoutRef.current = onZReadout;
  }, [onZReadout]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const inkFogColor = new THREE.Color(0x07090b);
    const paperFogColor = new THREE.Color(0xf4f1e8);
    const fog = new THREE.FogExp2(themeRef.current === 'paper' ? 0xf4f1e8 : 0x07090b, 0.062);
    scene.fog = fog;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 9.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Master sculpture group (positioned slightly right on desktop for editorial balance)
    const rootGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      rootGroup.position.x = w >= 1024 ? 1.85 : 0;
      rootGroup.scale.setScalar(w >= 1024 ? 1.0 : 0.78);
    };
    updateGroupOffset(width);
    scene.add(rootGroup);

    // Lighting — studio obsidian rim + Cero Emerald core glow
    const ambientLight = new THREE.AmbientLight(0xd8e0e8, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf2f1ec, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x10e5a1, 1.8);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight(0x10e5a1, 5.5, 11);
    coreLight.position.set(0, 0, 0);
    rootGroup.add(coreLight);

    // Precompute deterministic target transforms for each of the 3 modes
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    };

    interface TargetPose {
      pos: THREE.Vector3;
      rot: THREE.Euler;
      scale: THREE.Vector3;
    }

    const targets: Record<SculptureMode, TargetPose[]> = {
      voxel: [],
      filament: [],
      ink: [],
    };

    // 1) VOXEL MODE (Minecraft-inspired precision obsidian & emerald crystal monolith + orbiting voxels)
    const voxelGridCoords: THREE.Vector3[] = [];
    for (let y = -4; y <= 4; y++) {
      const radius = 2.6 - Math.abs(y) * 0.42;
      for (let x = -2; x <= 2; x++) {
        for (let z = -2; z <= 2; z++) {
          const dist = Math.sqrt(x * x + z * z);
          if (dist <= radius && dist >= radius - 1.15) {
            voxelGridCoords.push(new THREE.Vector3(x * 0.44, y * 0.44, z * 0.44));
          }
        }
      }
    }

    for (let i = 0; i < INSTANCE_COUNT; i++) {
      // --- VOXEL TARGET ---
      if (i < voxelGridCoords.length) {
        const v = voxelGridCoords[i];
        targets.voxel.push({
          pos: v.clone(),
          rot: new THREE.Euler(0, 0, 0),
          scale: new THREE.Vector3(0.39, 0.39, 0.39),
        });
      } else {
        // Floating satellite voxel blocks orbiting the monolith
        const r1 = seededRandom(i * 3 + 1);
        const r2 = seededRandom(i * 3 + 2);
        const r3 = seededRandom(i * 3 + 3);
        const angle = r1 * Math.PI * 2;
        const rad = 1.65 + r2 * 1.95;
        const y = (r3 - 0.5) * 4.4;
        const s = 0.08 + seededRandom(i * 7) * 0.2;
        targets.voxel.push({
          pos: new THREE.Vector3(Math.cos(angle) * rad, y, Math.sin(angle) * rad),
          rot: new THREE.Euler(0, Math.floor(r1 * 4) * (Math.PI / 2), 0),
          scale: new THREE.Vector3(s, s, s),
        });
      }

      // --- FILAMENT MODE (3D Printing layered FDM amphora / sculptural vase contour slices) ---
      const layers = 30;
      const perLayer = Math.floor(INSTANCE_COUNT / layers);
      const layerIdx = Math.min(layers - 1, Math.floor(i / perLayer));
      const segIdx = i % perLayer;
      const tLayer = layerIdx / (layers - 1); // 0 to 1
      const yFilament = (tLayer - 0.5) * 4.1;
      // Sculptural twisted parametric radius
      const profileRadius =
        1.05 +
        Math.sin(tLayer * Math.PI) * 0.85 +
        Math.sin(tLayer * Math.PI * 3) * 0.16;
      const angleF =
        (segIdx / perLayer) * Math.PI * 2 + layerIdx * 0.14;
      const fx = Math.cos(angleF) * profileRadius;
      const fz = Math.sin(angleF) * profileRadius;
      targets.filament.push({
        pos: new THREE.Vector3(fx, yFilament, fz),
        rot: new THREE.Euler(0, -angleF, 0),
        scale: new THREE.Vector3(0.11, 0.075, 0.48),
      });

      // --- INK / MURCIÉLAGO MODE (Bleach Ulquiorra crescent + sweeping obsidian ink feather arcs) ---
      if (i < 110) {
        // Luminous Crescent / Hollow Ring formation
        const t = i / 110;
        const arcAngle = t * Math.PI * 1.55 - Math.PI * 0.3;
        const ringRad = 1.68 + Math.sin(t * Math.PI) * 0.18;
        const thickness = 0.08 + Math.sin(t * Math.PI) * 0.24;
        targets.ink.push({
          pos: new THREE.Vector3(
            Math.cos(arcAngle) * ringRad,
            Math.sin(arcAngle) * ringRad,
            Math.sin(t * Math.PI * 2) * 0.25
          ),
          rot: new THREE.Euler(0, 0, arcAngle + Math.PI / 2),
          scale: new THREE.Vector3(thickness * 0.85, 0.36, 0.08),
        });
      } else {
        // Twin sweeping angular obsidian ink wings (Murciélago motif)
        const wingIdx = i - 110;
        const side = wingIdx % 2 === 0 ? 1 : -1;
        const u = Math.floor(wingIdx / 2) / 125; // 0..1 along wing span
        const span = 0.65 + u * 2.85;
        const curveY =
          Math.sin(u * Math.PI * 1.15) * 1.65 -
          u * u * 1.1 +
          (seededRandom(i * 11) - 0.5) * 0.65;
        const curveZ = -0.3 - u * 0.9 + (seededRandom(i * 13) - 0.5) * 0.5;
        const bladeLen = 0.25 + (1 - u * 0.5) * 0.65;
        targets.ink.push({
          pos: new THREE.Vector3(side * span, curveY, curveZ),
          rot: new THREE.Euler(
            0.2 * side,
            side * (0.35 + u * 0.4),
            side * (-0.55 - u * 0.65)
          ),
          scale: new THREE.Vector3(0.055, bladeLen, 0.14),
        });
      }
    }

    // Procedural 16x16 crisp Minecraft chiseled obsidian/deepslate pixel texture for the monolith blocks
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 16;
    texCanvas.height = 16;
    const tctx = texCanvas.getContext('2d')!;
    tctx.imageSmoothingEnabled = false;
    tctx.fillStyle = '#d4d8de';
    tctx.fillRect(0, 0, 16, 16);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const isEdge = x === 0 || y === 0 || x === 15 || y === 15;
        const isInnerBevel = x === 1 || y === 1;
        const n = seededRandom(x * 17 + y * 31 + 7);
        if (isEdge) {
          tctx.fillStyle = '#5c6672';
        } else if (isInnerBevel) {
          tctx.fillStyle = '#ffffff';
        } else if (n > 0.78) {
          tctx.fillStyle = '#f2f4f7';
        } else if (n < 0.25) {
          tctx.fillStyle = '#9aa4b0';
        } else {
          tctx.fillStyle = '#ccd3dc';
        }
        tctx.fillRect(x, y, 1, 1);
      }
    }
    const voxelBlockTex = new THREE.CanvasTexture(texCanvas);
    voxelBlockTex.magFilter = THREE.NearestFilter;
    voxelBlockTex.minFilter = THREE.NearestFilter;
    voxelBlockTex.colorSpace = THREE.SRGBColorSpace;
    voxelBlockTex.generateMipmaps = false;

    // InstancedMesh for all sculptural elements
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: voxelBlockTex,
      roughness: 0.42,
      metalness: 0.55,
    });
    const instancedMesh = new THREE.InstancedMesh(boxGeo, boxMat, INSTANCE_COUNT);

    // Assign monochrome obsidian, gallery bone, and surgical Cero Emerald colors
    const obsidianDark = new THREE.Color(0x131921);
    const obsidianMid = new THREE.Color(0x1e2733);
    const boneHighlight = new THREE.Color(0xdad8cf);
    const ceroEmerald = new THREE.Color(0x10e5a1);

    for (let i = 0; i < INSTANCE_COUNT; i++) {
      const r = seededRandom(i * 19 + 5);
      if (r > 0.88) {
        instancedMesh.setColorAt(i, ceroEmerald);
      } else if (r > 0.74) {
        instancedMesh.setColorAt(i, boneHighlight);
      } else if (r > 0.4) {
        instancedMesh.setColorAt(i, obsidianMid);
      } else {
        instancedMesh.setColorAt(i, obsidianDark);
      }
    }
    if (instancedMesh.instanceColor) {
      instancedMesh.instanceColor.needsUpdate = true;
    }
    rootGroup.add(instancedMesh);

    // Subtle Cero Emerald Inner Core Ring (enhances Ink & Filament modes)
    const coreRingGeo = new THREE.TorusGeometry(1.15, 0.012, 12, 96);
    const coreRingMat = new THREE.MeshBasicMaterial({
      color: 0x10e5a1,
      transparent: true,
      opacity: 0.42,
    });
    const coreRing = new THREE.Mesh(coreRingGeo, coreRingMat);
    rootGroup.add(coreRing);

    // 3D Printer Slicer Active Nozzle Scan Ring (glows prominently in filament mode)
    const scanRingGeo = new THREE.TorusGeometry(2.15, 0.014, 8, 72);
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: 0x10e5a1,
      transparent: true,
      opacity: 0.0,
    });
    const scanRing = new THREE.Mesh(scanRingGeo, scanRingMat);
    scanRing.rotation.x = Math.PI / 2;
    rootGroup.add(scanRing);

    // Minimalist Build-Plate Wireframe Grid beneath sculpture
    const gridHelper = new THREE.GridHelper(6.4, 16, 0x10e5a1, 0x1b242e);
    gridHelper.position.y = -2.45;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.24;
    rootGroup.add(gridHelper);

    // Ambient Hueco Mundo Dust Particles
    const particleCount = 160;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (seededRandom(i * 5 + 1) - 0.5) * 14;
      particlePositions[i * 3 + 1] = (seededRandom(i * 5 + 2) - 0.5) * 9;
      particlePositions[i * 3 + 2] = (seededRandom(i * 5 + 3) - 0.5) * 8 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x10e5a1,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(particleGeo, particleMat);
    scene.add(dustParticles);

    // Current animated state per instance
    const currentPos = targets.voxel.map((t) => t.pos.clone());
    const currentQuat = targets.voxel.map((t) => new THREE.Quaternion().setFromEuler(t.rot));
    const currentScale = targets.voxel.map((t) => t.scale.clone());
    const targetQuat = new THREE.Quaternion();
    const dummy = new THREE.Object3D();

    // Pointer & Scroll state
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let scrollRatio = 0;
    const handleScroll = () => {
      scrollRatio = Math.min(window.scrollY / window.innerHeight, 1.5);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateGroupOffset(w);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Pause animation when hero is completely scrolled out of view
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    // Animation loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let lastZReport = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const activeMode = modeRef.current;
      const activeTargets = targets[activeMode];

      // Smooth pointer damping
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Subtle continuous sculpture orbit + pointer tilt + scroll depth
      rootGroup.rotation.y = elapsed * 0.16 + pointer.x * 0.48 + scrollRatio * 0.85;
      rootGroup.rotation.x = pointer.y * 0.24 + scrollRatio * 0.22;
      rootGroup.position.y = Math.sin(elapsed * 0.85) * 0.12 - scrollRatio * 0.9;

      // Morph instances smoothly toward active mode targets
      const lerpAlpha = 1 - Math.exp(-delta * 4.5);

      for (let i = 0; i < INSTANCE_COUNT; i++) {
        const tgt = activeTargets[i];

        // Subtle organic wave per instance
        const floatY =
          activeMode === 'voxel' && i >= voxelGridCoords.length
            ? Math.sin(elapsed * 1.4 + i) * 0.14
            : activeMode === 'ink'
              ? Math.sin(elapsed * 1.8 + i * 0.08) * 0.06
              : 0;

        currentPos[i].x += (tgt.pos.x - currentPos[i].x) * lerpAlpha;
        currentPos[i].y += (tgt.pos.y + floatY - currentPos[i].y) * lerpAlpha;
        currentPos[i].z += (tgt.pos.z - currentPos[i].z) * lerpAlpha;

        targetQuat.setFromEuler(tgt.rot);
        currentQuat[i].slerp(targetQuat, lerpAlpha);

        currentScale[i].lerp(tgt.scale, lerpAlpha);

        dummy.position.copy(currentPos[i]);
        dummy.quaternion.copy(currentQuat[i]);
        dummy.scale.copy(currentScale[i]);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;

      // Animate core ring & 3D slicer scan beam
      coreRing.rotation.x = Math.sin(elapsed * 0.5) * 0.4 + 0.5;
      coreRing.rotation.y = elapsed * 0.35;
      const targetCoreOpacity = activeMode === 'ink' ? 0.78 : activeMode === 'voxel' ? 0.28 : 0.18;
      coreRingMat.opacity += (targetCoreOpacity - coreRingMat.opacity) * 0.08;

      const scanPhase = (Math.sin(elapsed * 0.9) + 1) * 0.5; // 0..1
      scanRing.position.y = (scanPhase - 0.5) * 4.1;
      const scanTargetOpacity = activeMode === 'filament' ? 0.82 : 0.0;
      scanRingMat.opacity += (scanTargetOpacity - scanRingMat.opacity) * 0.08;

      const gridTargetOpacity = activeMode === 'filament' ? 0.42 : activeMode === 'voxel' ? 0.2 : 0.08;
      const gridMat = gridHelper.material as THREE.Material;
      gridMat.opacity += (gridTargetOpacity - gridMat.opacity) * 0.08;

      // Report live Z-height in mm occasionally for HUD readout
      if (onZReadoutRef.current && elapsed - lastZReport > 0.14) {
        lastZReport = elapsed;
        onZReadoutRef.current(Number((scanPhase * 220).toFixed(1)));
      }

      // Smoothly adapt Three.js atmosphere between Ink (Dark) and Paper (Light) modes
      const isPaper = themeRef.current === 'paper';
      fog.color.lerp(isPaper ? paperFogColor : inkFogColor, 0.08);
      ambientLight.intensity += ((isPaper ? 1.15 : 0.55) - ambientLight.intensity) * 0.08;
      keyLight.intensity += ((isPaper ? 2.5 : 2.2) - keyLight.intensity) * 0.08;
      coreLight.intensity += ((isPaper ? 3.2 : 5.5) - coreLight.intensity) * 0.08;
      coreRingMat.color.lerp(new THREE.Color(isPaper ? 0x04875e : 0x10e5a1), 0.08);
      scanRingMat.color.lerp(new THREE.Color(isPaper ? 0x04875e : 0x10e5a1), 0.08);
      particleMat.color.lerp(new THREE.Color(isPaper ? 0x04875e : 0x10e5a1), 0.08);
      particleMat.blending = isPaper ? THREE.NormalBlending : THREE.AdditiveBlending;

      // Gentle ambient dust drift
      dustParticles.rotation.y = elapsed * 0.03;
      dustParticles.rotation.x = pointer.y * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      boxGeo.dispose();
      boxMat.dispose();
      voxelBlockTex.dispose();
      coreRingGeo.dispose();
      coreRingMat.dispose();
      scanRingGeo.dispose();
      scanRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
