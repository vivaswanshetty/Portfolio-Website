# Vivaswan Shetty — Spatial WebGL Developer Portfolio

Interactive spatial WebGL and systems-engineering portfolio built with React 19, Three.js, Framer Motion 12, and Vite 7. Designed around zero-jank GPU scroll choreography, custom GLSL shaders, Snell-refraction Liquid Glass UI surfaces, and multi-world 3D navigation.

## Spatial Architecture & Features

- **Harbor Hero & VHS Archive (`/`)**: Twilight penthouse harbor parallax with real-time foreground rain canvas, kinetic typography primitives, and a curved 3D 36-tape VHS build shelf tracking 12 releases (`2022–2026`).
- **Night Flower Valley 3D (`/about`)**: Three.js terrain canyon engine (`nightValleyEngine.js`) with `UnrealBloomPass`, portal vortex entry (`#go`), and refractive `LiquidGlass` identity panels.
- **21-Node 3D Fibonacci Project Sphere (`/projects` & `/projects/:slug`)**: Interactive spherical project lattice with drag/inertia kinematics, depth-based dark wash fades, lightbox inspection, and scroll-to-grid morphing across flagship engineering case studies.
- **3D Cylindrical Skills Gallery (`/skills`)**: 60-plate cylindrical museum exhibition corridor across 9 core disciplines with shortest-arc camera glide, frame finish selector, Stack Brief shortlist drawer, and accessible List View.
- **Skyline-to-Studio Window Pullback (`/resume`)**: Depth-masked skyline choreography with monotone Fritsch-Carlson pullback curve transitioning seamlessly into the full CV dossier.
- **Cinema Contact Stage (`/contact`)**: Fullscreen obsidian video portal stage with Web3Forms inquiry composer modal, direct email copy, and monochrome channel bar.
- **Persistent Systems**: Dynamic Island hover Peek Tray navbar, 3D stealth **CyberDrone** navigator (`companionFlight.js`), 4-layer GLSL **Starfield** backdrop, **Web Audio** ambient score synth, and consent-gated Vercel Analytics & GA4 telemetry.

## Tech Stack

- **Framework & Build**: React 19 (`^19.2.0`), Vite 7 (`^7.2.4`), React Router (`^7.10.1`)
- **3D Graphics & Motion**: Three.js (`^0.187.0` with `UnrealBloomPass` & custom GLSL), Framer Motion (`^12.23.25`)
- **Icons, Fonts & Telemetry**: `lucide-react`, `@fontsource/inter`, `@fontsource/outfit`, `@vercel/analytics`

## Project Layout

```text
├── public/                 # Static imagery, robots.txt, sitemap.xml, favicon assets
├── scripts/                # 9 standalone Node assert verification suites (verify-*.mjs)
├── src/
│   ├── assets/             # Project covers, UI captures, logos, portraits, audio
│   ├── components/         # Spatial route views, CyberDrone, Navbar, LiquidGlass primitives
│   ├── context/            # Intro choreography, global Web Audio, consent & UI contexts
│   ├── data/               # portfolioData, projectScreenshots, projectSphereItems, skillsGalleryData
│   └── utils/              # Pure Three.js engines, Fibonacci/VHS/Skyline math, GLSL helpers
└── vercel.json             # Production headers & SPA rewrite configuration
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (v18+) and npm installed on your system.

### Installation

1. Clone this repository to your local machine:
   ```bash
   git clone https://github.com/vivaswanshetty/Portfolio-Website.git
   cd Portfolio-Website
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

3. Launch the local development server:
   ```bash
   npm run dev
   ```
   *The site will be available locally at `http://localhost:5173` (or the next available port).*

### Verification & Production Build

Run ESLint, all 9 pure-math/geometry Node verification suites, and compile the optimized bundle into `dist/`:
```bash
npm run lint
for s in scripts/verify-*.mjs; do node "$s"; done
npm run build
```

---

## 🌐 Deployment Configuration

This codebase includes a pre-configured [vercel.json](./vercel.json) routing configuration to automatically map all sub-routes (`/about`, `/projects`, `/resume`, etc.) to `index.html` on Vercel. This secures the application from returning `404 Not Found` errors when page refreshes are triggered in production.
