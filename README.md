# Ashish Rawat — Hueco Monolith Portfolio

> **Associate Lead Engineer · Module Product Owner · Polyglot Builder**  
> **Live Site:** https://ashishrwt19.github.io/portfolio/  
> An editorial, Awwwards-inspired personal portfolio blending **Fine Arts**, **Bleach (Ulquiorra Cifer · № 04)** high-contrast monochrome aesthetics, **Minecraft** voxel architecture & gameplay, and **3D Printing** layer-slicing precision.

---

## ✨ Highlights

- **Interactive Three.js Hero Sculpture** — A 360-instance WebGL monolith textured with procedural 16×16 chiseled obsidian/deepslate Minecraft blocks that reacts to cursor parallax & scroll and morphs live between three forms:
  - `01 Voxel` — Obsidian & emerald crystal lattice
  - `02 Filament` — Parametric 3D-printed FDM contour layers with an active extruder scan ring
  - `03 Ink · 04` — Sweeping Murciélago wing-strokes orbiting a crescent hollow ring
- **Archival `Ink` / `Paper` Editions** — Live dark (`#07090B` Void Obsidian + `#10E5A1` Cero Emerald) and light (`#F4F1E8` Archival Manga Paper + `#04875E` Deep Emerald) mode toggle persisted in `localStorage`, dynamically adapting the Three.js lighting, fog, and UI surfaces.
- **Site-Wide Hueco × Minecraft UI**:
  - **Floating 7-Slot Hotbar & Live XP Scroll Bar** (`1`–`7` keyboard shortcuts, scroll-spy, `LVL 00 → 99`)
  - **Interactive 3×3 Crafting Table Workbench** showing each shipped product's stack recipe & enchantment tags
  - **Advancement Tree Career Chronicle** linked by a scroll-powered Cero-Emerald circuit rail
  - **Enchanted Inventory & Interactive Mineable Ore Vein**
  - **Cero-Emerald Beacon** monument in the Contact footer + **Advancement Toasts**
- **The Atelier (Off The Clock)** — Four interactive gallery panels:
  1. *Ink & Composition* — Pressure-tapered Sumi-e sketchpad
  2. *Cuarta Espada · 04* — Minimalist halftone Bleach / Ulquiorra panel with `Release / Segunda Etapa` toggle
  3. *Voxel Sandbox Realm* — Playable 3D Three.js **Minecraft** island with block mining/placement, break particles, 9-slot pixel hotbar, `Island` / `Shrine` / `Flat` presets, `Hueco Night / Overworld Day`, and full-screen `WASD` first-person walk mode
  4. *FDM Layer Slicer* — Live animated parametric 3D-printer slicer with G-code telemetry and manual `Z-SCRUB`

---

## 🛠 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Core** | React 19, TypeScript, Vite 6 |
| **Styling** | Tailwind CSS v4, Custom Archival CSS Theme Tokens |
| **3D & WebGL** | Three.js (InstancedMesh, procedural `NearestFilter` CanvasTextures, Raycasting) |
| **Motion & Scroll** | Framer Motion, Lenis Smooth Scroll |
| **Icons** | Custom 16×16 SVG Pixel Icon Set + Lucide React |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and create production build
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── AboutSection.tsx        # Lore, philosophy & levitating block pedestals
│   ├── AdvancementToast.tsx    # Minecraft-style advancement notifications
│   ├── AtelierSection.tsx      # 4 interactive creative studio panels
│   ├── ContactSection.tsx      # Contact strip & Cero-Emerald Beacon monument
│   ├── CraftSection.tsx        # Enchanted inventory chests & mineable ore vein
│   ├── CustomCursor.tsx        # Precision dot + trailing ring cursor
│   ├── ExperienceSection.tsx   # Advancement tree career chronicle & education
│   ├── Hero.tsx                # Monumental editorial hero & mode switcher
│   ├── MinecraftHotbarNav.tsx  # Persistent bottom-center 7-slot Hotbar + XP bar
│   ├── MinecraftRealm.tsx      # Playable 3D Minecraft sandbox (Orbit + WASD)
│   ├── MonolithCanvas.tsx      # Three.js morphing Voxel / Filament / Ink scene
│   ├── Navbar.tsx              # Fixed header with Ink / Paper edition toggle
│   ├── Preloader.tsx           # 3D-slicer layer-progress entrance curtain
│   └── WorkSection.tsx         # 3x3 Crafting Table, project plates & case-study drawer
├── data/
│   └── profile.ts              # Centralized bio, projects, experience, skills & links
├── utils/
│   ├── minecraftIcons.tsx      # Hueco-palette 16x16 crisp SVG pixel icons
│   └── minecraftTextures.ts    # Procedural 16x16 pixel-art Three.js block textures
├── App.tsx
├── index.css                   # Theme tokens, Paper mode & animation utilities
└── main.tsx
```

---

## ✏️ Customization

All biographical details, projects, product URLs, experience chapters, skills, and social links live in [`src/data/profile.ts`](src/data/profile.ts).

---

## 🌐 Deployment

This project outputs a static Vite bundle in `dist/` and deploys cleanly to **Vercel**, **Netlify**, or **GitHub Pages**:

- **Build command**: `npm run build`
- **Output directory**: `dist`

---

## 🔖 Version Checkpoints

- `v1-checkpoint` — Original Hueco Monolith portfolio with Three.js hero & Atelier
- `v2-minecraft-realm` — Added playable 3D Minecraft sandbox realm in Atelier
- `v3-hueco-minecraft` — Site-wide Hueco × Minecraft UI architecture
- `v4-ink-paper-mode` — Archival Ink & Paper mode switcher

---

© Ashish Rawat · Crafted with ink, voxels & Three.js.
