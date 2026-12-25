<div align="center">

# Priyadarshini K. — Interactive 3D Portfolio

**Creative UI/UX Designer & Frontend Developer**

An engineered, spatial-web portfolio built from first principles with **React 19**, **TypeScript**, **Three.js**, and **Tailwind CSS v4** — combining a procedural 3D concierge robot, a persistent scroll-choreographed emerald WebGL environment, liquid-glass UI surfaces, and mathematically verified dual-theme contrast on a zero-cost edge architecture.

<p>
  <a href="https://priyadarshini-portfolio.pages.dev/" target="_blank">
    <img src="https://img.shields.io/badge/LIVE%20PORTFOLIO-priyadarshini--portfolio.pages.dev-00C98D?style=for-the-badge&logo=cloudflarepages&logoColor=07130F" alt="Live Portfolio" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=07130F" alt="React 19.1" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Three.js-0.188-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js 0.188" />
  <img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vitest-12%20Suites%20%7C%2049%20Passing-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest 49 Passing" />
</p>

[Explore Live Site](https://priyadarshini-portfolio.pages.dev/) · [Architecture](#architecture--system-design) · [3D Engineering](#3d--motion-engineering) · [Design System](#design-token--theme-architecture) · [Verification](#quality-gates--testing)

</div>

---

## Engineering Philosophy

Most portfolios assemble static sections over a generic template. This repository treats a personal portfolio as a **production-grade frontend systems problem**:

- **Zero External 3D Asset Bloat** — Both the interactive hero concierge robot and the persistent spatial universe are constructed procedurally in Three.js (`MeshPhysicalMaterial`, custom shader beams, `RoomEnvironment` IBL), eliminating multi-megabyte `.glb` downloads while preserving crisp specular reflections.
- **Resilience by Construction** — Every WebGL surface sits behind capability detection, a dedicated React error boundary (`Hero3dErrorBoundary`), context-loss listeners, and `prefers-reduced-motion` fallbacks so the experience never breaks on low-power or headless environments.
- **Concierge-First Contact Flow** — Instead of a cluttered footer form, contact is anchored to the interactive 3D Robot in the hero: clicking the robot triggers a wave and greeting (`"Hi Guys!"`), followed by a timed **Connect with Me** reveal (or instant trigger via the `Contact` nav link) opening a glassmorphic modal with direct `mailto:`, one-click email copy, verified social links, and an in-portfolio email draft composer.
- **Design Tokens Backed by Automated Tests** — Dark and Light theme palettes are encoded as semantic CSS custom properties and validated against WCAG contrast ratios in Vitest on every run.
- **Zero-Cost Edge Delivery** — Pure static build output with pre-rendered Open Graph assets, canonical SEO metadata, `Person` JSON-LD, `sitemap.xml`, `robots.txt`, and `404.html` deployed on Cloudflare Pages (`₹0` infrastructure).

---

## Architecture & System Design

```mermaid
flowchart TB
  subgraph Providers["Application Shell & Context Layer"]
    Theme["ThemeProvider (Dark / Light + OS Sync)"]
    Locale["LocaleProvider"]
    Motion["MotionProvider (Reduced-Motion Guard)"]
    Privacy["PrivacyProvider (Zero-Tracker Default)"]
  end

  subgraph WebGL["Dual-Layer Lazy WebGL Engine"]
    Universe["EmeraldUniverseStage\n(Persistent Scroll-Choreographed Scene)"]
    Robot["HeroRobotStage\n(Procedural 3D Concierge Robot)"]
    Guard["Capabilities Check + Hero3dErrorBoundary"]
  end

  subgraph UI["Liquid-Glass Section Architecture"]
    Header["Full-Width Frosted Header + Scroll-Spy"]
    Sections["7 Main Sections\nHome · About · Skills · Projects · Experience · Education · Certifications"]
    Modal["RobotConnectModal\nDirect Mailto · Copy · In-Portfolio Composer · Socials"]
  end

  Providers --> WebGL
  Providers --> UI
  Guard --> Universe
  Guard --> Robot
  Header -->|"Contact Trigger"| Robot
  Robot -->|"Wave → Hi Guys! → 7s Connect CTA"| Modal
```

---

## 3D & Motion Engineering

| Subsystem | Implementation | Key Engineering Details |
| :--- | :--- | :--- |
| **Interactive 3D Concierge Robot** | `src/features/robot3d/HeroRobotScene.tsx` | Procedurally modeled ceramic torso, glossy visor, blinking/smiling LED eyes, articulated waving arm, emerald hover halo, dual-theme lighting parity, and `pointerEvents: none` canvas passthrough for clean a11y hit-testing. |
| **Robot Concierge UX** | `src/features/robot3d/HeroRobotStage.tsx` | Click triggers animated wave + `"Hi Guys!"` bubble with dismiss (`X`); after `7s` reveals `"Connect with Me"` CTA. Clicking `Contact` in Header, Hero, or Footer focuses the robot and surfaces `"Connect with Me"` immediately. |
| **Connect Modal** | `src/features/robot3d/RobotConnectModal.tsx` | Frosted glassmorphic dialog supporting direct `mailto:`, one-click Clipboard copy, verified LinkedIn/GitHub/Behance links, keyboard `Escape` dismissal, and an in-portfolio composer that pre-fills the visitor's email client. |
| **Emerald Spatial Universe** | `src/features/universe3d/EmeraldUniverseScene.tsx` | Single persistent, code-split WebGL canvas behind content with DOM-calibrated chapter anchors (`#home` → `#certifications`), recessed peripheral glass formations, volumetric shader light beams, and parallax particles. |
| **Interaction Polish** | `src/components/SpotlightCursor.tsx`, `Magnetic.tsx`, `Reveal.tsx`, `IntroReveal.tsx` | Hardware-accelerated pointer spotlight, magnetic CTA micro-physics, intersection-driven scroll reveals, and a fast intro beam — all automatically gated by `prefers-reduced-motion`. |

---

## Design Token & Theme Architecture

Built with CSS custom properties in [`src/styles/tokens.css`](src/styles/tokens.css) and frosted liquid-glass utilities in [`src/styles/index.css`](src/styles/index.css):

| Token Role | Dark Mode (Deep Forest Emerald) | Light Mode (Warm Ivory & Pine) |
| :--- | :--- | :--- |
| **Background** | `#07130F` | `#F7F8F2` |
| **Elevated Surface** | `#0B1D17` / `#102820` | `#EDF3EC` / `#FFFFFF` |
| **Primary Accent** | `#00C98D` | `#075B43` |
| **Luminous Highlight** | `#8AF0C5` | `#11A878` / `#D5F4E6` |
| **Primary Text** | `#F2F8F4` | `#14251D` |
| **Secondary Text** | `#A9BDB2` | `#43574D` |

- **Liquid-Glass Surfaces**: `.liquid-glass` and `.liquid-glass-strong` combine translucent top-left emerald specular gradients with `backdrop-filter: blur(22px–28px) saturate(160%–175%)`.
- **Contrast Enforcement**: Automated contrast ratio tests run inside [`src/test/contrast.test.ts`](src/test/contrast.test.ts).

---

## Repository Structure

```text
priya-portfolio/
├── .github/workflows/
│   ├── ci.yml                       # Continuous integration (typecheck, lint, format, test, build)
│   └── deploy.yml                   # Non-deploying governance & release validation workflow
├── public/
│   ├── 404.html                     # Static fallback page
│   ├── Priyadarshini_K_Resume.pdf   # Owner-approved downloadable resume
│   ├── favicon.svg                  # PK monogram favicon
│   ├── og-preview.png               # 1200×630 Open Graph / Twitter social preview card
│   ├── og-preview.svg               # Vector source for social preview
│   ├── priya-photo.jpeg             # Owner-approved portrait
│   ├── robots.txt                   # Crawler directives + production sitemap reference
│   └── sitemap.xml                  # Canonical production sitemap
├── src/
│   ├── app/App.tsx                  # Root shell, section orchestration & robot contact routing
│   ├── components/                  # Reusable UI primitives, glass cards, cursor & motion helpers
│   ├── config/env.ts                # Typed environment configuration
│   ├── constants/site.ts            # Verified identity, navigation & social link constants
│   ├── data/showcase.ts             # Verified projects, certifications & achievements data
│   ├── features/
│   │   ├── hero3d/                  # WebGL capability detection & error boundary
│   │   ├── robot3d/                 # Procedural 3D Robot scene, stage & Connect modal
│   │   ├── universe3d/              # Persistent Emerald Spatial Universe WebGL scene
│   │   ├── theme/                   # Dark / Light theme provider with localStorage & OS sync
│   │   ├── motion/                  # Reduced-motion preference provider
│   │   ├── locale/                  # Localization provider
│   │   └── privacy/                 # Privacy-first consent & deferred analytics boundary
│   ├── hooks/                       # Scroll-spy active section & scroll reveal hooks
│   ├── locales/                     # Typed copy dictionaries
│   ├── sections/                    # Header, Hero, About, Skills, Projects, Experience, Education, Certifications
│   ├── styles/                      # Semantic design tokens & liquid-glass stylesheet
│   ├── test/                        # 12 Vitest test suites (49 unit, contrast, SEO & integration tests)
│   ├── types/                       # TypeScript domain definitions
│   └── utils/                       # Safe URL validation, class merging & helpers
├── index.html                       # Canonical metadata, Open Graph, Twitter Cards & Person JSON-LD
├── vite.config.ts                   # Vite 6 + Tailwind v4 + chunking configuration
└── vitest.config.ts                 # jsdom test environment configuration
```

---

## Quality Gates & Testing

Every change is verified across **6 automated gates**:

| Gate | Command | Coverage |
| :--- | :--- | :--- |
| **Type Safety** | `npm run typecheck` | Strict TypeScript 5.8 (`tsc -b --noEmit`) |
| **Static Analysis** | `npm run lint` | ESLint 9 + `typescript-eslint` + React Hooks rules |
| **Formatting** | `npm run format:check` | Prettier code-style enforcement |
| **Automated Tests** | `npm run test` | **12 test suites · 49 tests** (UI, 3D fallback, contrast, responsive, SEO, privacy, integration) |
| **Production Build** | `npm run build` | Type-checked Vite 6 bundle with lazy-split 3D chunks |
| **Full Pipeline** | `npm run verify` | Runs all 5 checks sequentially |

---

## Local Development

**Prerequisites:** Node.js `>= 20.19.0` and npm `>= 10.0.0`

```bash
# 1. Clone the repository
git clone https://github.com/Priya-darshini17/priya-portfolio.git
cd priya-portfolio

# 2. Install dependencies
npm ci

# 3. Start the development server
npm run dev

# 4. Run the full verification suite
npm run verify
```

---

## Connect

- **Live Portfolio:** [https://priyadarshini-portfolio.pages.dev/](https://priyadarshini-portfolio.pages.dev/)
- **Email:** [priyadarshini172005@gmail.com](mailto:priyadarshini172005@gmail.com)
- **LinkedIn:** [linkedin.com/in/priya-darshini-karthikdasan](https://www.linkedin.com/in/priya-darshini-karthikdasan/)
- **GitHub:** [github.com/Priya-darshini17](https://github.com/Priya-darshini17)
- **Behance:** [behance.net/priyadarshini60](https://www.behance.net/priyadarshini60)
