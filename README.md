<div align="center">

<!-- Animated Emerald Spatial Header -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:07130F,50:0B3D2E,100:00C98D&height=210&section=header&text=Priyadarshini%20K.&fontSize=52&fontColor=F2F8F4&fontAlignY=38&desc=Interactive%203D%20Portfolio%20%E2%80%A2%20UI%2FUX%20%26%20Frontend%20Engineering&descSize=17&descColor=8AF0C5&descAlignY=62&animation=fadeIn" width="100%" alt="Priyadarshini K. Interactive 3D Portfolio Banner" />

<!-- Live Animated Developer Mindset Typing Stream -->
<a href="https://priyadarshini-portfolio.pages.dev/" target="_blank">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=2800&pause=900&color=00C98D&center=true&vCenter=true&multiline=false&width=760&height=42&lines=Procedural+Three.js+3D+Concierge+Robot+%E2%80%A2+Zero+.glb+Bloat;Persistent+Emerald+Spatial+WebGL+Universe+%E2%80%A2+Scroll-Choreographed;Liquid-Glass+Dual-Theme+System+%E2%80%A2+Automated+WCAG+Contrast+Tests;React+19+%2B+TypeScript+5.8+%2B+Tailwind+v4+%E2%80%A2+Cloudflare+Edge+Live" alt="Live Engineering Highlights" />
</a>

<br />

<!-- Live Status & Tech Stack Badges -->
<p>
  <a href="https://priyadarshini-portfolio.pages.dev/" target="_blank">
    <img src="https://img.shields.io/website?url=https%3A%2F%2Fpriyadarshini-portfolio.pages.dev&up_message=LIVE%20%E2%80%A2%20priyadarshini-portfolio.pages.dev&down_message=OFFLINE&label=PRODUCTION&style=for-the-badge&color=00C98D&labelColor=07130F&logo=cloudflarepages&logoColor=8AF0C5" alt="Live Production Status" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react&logoColor=07130F" alt="React 19.1" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Three.js-0.188-00C98D?style=flat-square&logo=threedotjs&logoColor=07130F" alt="Three.js 0.188" />
  <img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vitest-12%20Suites%20%7C%2049%20Passed-00C98D?style=flat-square&logo=vitest&logoColor=07130F" alt="Vitest 49 Passed" />
</p>

<!-- Interactive Live Section Jump Bar -->
<p>
  <strong>Live Section Jump:</strong>&nbsp;
  <a href="https://priyadarshini-portfolio.pages.dev/#home" target="_blank"><code>01 Home & 3D Robot</code></a> ·
  <a href="https://priyadarshini-portfolio.pages.dev/#about" target="_blank"><code>02 About</code></a> ·
  <a href="https://priyadarshini-portfolio.pages.dev/#skills" target="_blank"><code>03 Skills</code></a> ·
  <a href="https://priyadarshini-portfolio.pages.dev/#projects" target="_blank"><code>04 Projects</code></a> ·
  <a href="https://priyadarshini-portfolio.pages.dev/#experience" target="_blank"><code>05 Experience</code></a> ·
  <a href="https://priyadarshini-portfolio.pages.dev/#education" target="_blank"><code>06 Education</code></a> ·
  <a href="https://priyadarshini-portfolio.pages.dev/#certifications" target="_blank"><code>07 Certifications</code></a>
</p>

</div>

---

## Developer Mindset — Engineered, Not Templated

This repository approaches a personal portfolio as a **resilient, real-time frontend systems architecture**:

> **Core Premise:** Deliver a studio-grade 3D spatial web experience with **zero external `.glb`/`.gltf` model downloads**, **zero paid infrastructure (`₹0`)**, **mathematically verified dual-theme contrast**, and **graceful degradation** across desktop, mobile, and reduced-motion environments.

| Engineering Pillar | Architectural Decision | Source |
| :--- | :--- | :--- |
| **Procedural 3D Concierge** | Modeled in pure Three.js (`MeshPhysicalMaterial`, `RoomEnvironment` IBL, blinking/smiling LED eyes, articulated waving arm) — zero heavy 3D asset files. | [`HeroRobotScene.tsx`](src/features/robot3d/HeroRobotScene.tsx) |
| **Scroll-Choreographed 3D Universe** | Single persistent, lazy-loaded WebGL canvas behind all sections with DOM-calibrated chapter anchors (`#home` → `#certifications`) and custom volumetric light beams. | [`EmeraldUniverseScene.tsx`](src/features/universe3d/EmeraldUniverseScene.tsx) |
| **Concierge-First Contact Flow** | Eliminated clunky footer forms: clicking the 3D Robot waves + greets `"Hi Guys!"` → reveals `"Connect with Me"` after `7s` (or instantly via Header `Contact`) → opens glassmorphic modal with direct `mailto:`, 1-click Copy, socials & in-portfolio email composer. | [`HeroRobotStage.tsx`](src/features/robot3d/HeroRobotStage.tsx) · [`RobotConnectModal.tsx`](src/features/robot3d/RobotConnectModal.tsx) |
| **Failure-Proof WebGL Guard** | Runtime WebGL capability detection + React Error Boundary + context-loss recovery + `prefers-reduced-motion` static fallback. | [`capabilities.ts`](src/features/hero3d/capabilities.ts) · [`Hero3dErrorBoundary.tsx`](src/features/hero3d/Hero3dErrorBoundary.tsx) |
| **Automated Contrast & QA Gates** | Dual-theme CSS tokens are verified for WCAG contrast inside Vitest alongside 12 automated suites (`49/49` passing). | [`contrast.test.ts`](src/test/contrast.test.ts) |

---

## Interactive Architecture Explorer

> **Tip:** GitHub natively renders the diagrams below as **interactive pan-and-zoom charts**, and every panel below expands on click.

### System Architecture (Zoomable)

```mermaid
flowchart TB
  subgraph Shell["Context & Preference Layer"]
    Theme["ThemeProvider\nDark Forest / Warm Ivory + OS Sync"]
    Motion["MotionProvider\nReduced-Motion Guard"]
    Privacy["PrivacyProvider\nZero-Tracker Default"]
  end

  subgraph WebGL["Dual-Layer Lazy WebGL Engine"]
    Guard["WebGL Capability Probe + Hero3dErrorBoundary"]
    Universe["EmeraldUniverseStage\nPersistent Scroll-Choreographed Scene"]
    Robot["HeroRobotStage\nInteractive 3D Concierge Robot"]
  end

  subgraph UI["Liquid-Glass Interface"]
    Header["Full-Width Frosted Header + Scroll-Spy"]
    Sections["7 Main Sections\nHome · About · Skills · Projects · Experience · Education · Certifications"]
    Modal["RobotConnectModal\nDirect Mailto · Copy Email · In-Portfolio Composer · Socials"]
  end

  Shell --> WebGL
  Shell --> UI
  Guard --> Universe
  Guard --> Robot
  Header -->|"Contact Click"| Robot
  Robot -->|"Wave → Hi Guys! → Connect with Me"| Modal
```

<details>
<summary><strong>Click to Inspect — 3D Robot Concierge State Machine (Interactive Diagram)</strong></summary>

<br />

```mermaid
stateDiagram-v2
  [*] --> IdleFloating: Page Load (WebGL Ready)
  IdleFloating --> HoverHalo: Pointer Enter
  HoverHalo --> IdleFloating: Pointer Leave

  IdleFloating --> WavingGreeting: Click 3D Robot
  HoverHalo --> WavingGreeting: Click 3D Robot
  WavingGreeting --> ConnectReady: 7s Timer Elapsed\n("Hi Guys!" → "Connect with Me" + X)

  IdleFloating --> ConnectReady: Header "Contact" / Hero CTA / Footer CTA
  WavingGreeting --> IdleFloating: Click "X" Dismiss
  ConnectReady --> IdleFloating: Click "X" Dismiss

  ConnectReady --> ConnectModalOpen: Click "Connect with Me"
  ConnectModalOpen --> DirectMailto: "Open Email App" / "Copy Email"
  ConnectModalOpen --> InAppComposer: Fill Name, Email, Subject, Message → Prefilled Draft
  ConnectModalOpen --> IdleFloating: Click "X" / Press Escape / Backdrop Click
```

</details>

<details>
<summary><strong>Click to Inspect — Live Dual-Theme Color Swatches & Liquid-Glass Tokens</strong></summary>

<br />

Defined in [`src/styles/tokens.css`](src/styles/tokens.css) and [`src/styles/index.css`](src/styles/index.css), verified automatically in [`src/test/contrast.test.ts`](src/test/contrast.test.ts):

| Token Role | Dark Mode (Deep Forest Emerald) | Light Mode (Warm Ivory & Pine) |
| :--- | :--- | :--- |
| **Background** | ![#07130F](https://img.shields.io/badge/-%2307130F-07130F?style=flat-square) `#07130F` | ![#F7F8F2](https://img.shields.io/badge/-%23F7F8F2-F7F8F2?style=flat-square) `#F7F8F2` |
| **Surface** | ![#0B1D17](https://img.shields.io/badge/-%230B1D17-0B1D17?style=flat-square) `#0B1D17` / `#102820` | ![#EDF3EC](https://img.shields.io/badge/-%23EDF3EC-EDF3EC?style=flat-square) `#EDF3EC` / `#FFFFFF` |
| **Primary Accent** | ![#00C98D](https://img.shields.io/badge/-%2300C98D-00C98D?style=flat-square) `#00C98D` | ![#075B43](https://img.shields.io/badge/-%23075B43-075B43?style=flat-square) `#075B43` |
| **Luminous Highlight** | ![#8AF0C5](https://img.shields.io/badge/-%238AF0C5-8AF0C5?style=flat-square) `#8AF0C5` | ![#11A878](https://img.shields.io/badge/-%2311A878-11A878?style=flat-square) `#11A878` |
| **Primary Text** | ![#F2F8F4](https://img.shields.io/badge/-%23F2F8F4-F2F8F4?style=flat-square) `#F2F8F4` | ![#14251D](https://img.shields.io/badge/-%2314251D-14251D?style=flat-square) `#14251D` |
| **Secondary Text** | ![#A9BDB2](https://img.shields.io/badge/-%23A9BDB2-A9BDB2?style=flat-square) `#A9BDB2` | ![#43574D](https://img.shields.io/badge/-%2343574D-43574D?style=flat-square) `#43574D` |

- **Liquid Glass:** `.liquid-glass` and `.liquid-glass-strong` layer emerald top-left specular gradients with `backdrop-filter: blur(22px–28px) saturate(160%–175%)`.

</details>

<details>
<summary><strong>Click to Inspect — Repository File Map & Module Boundaries</strong></summary>

<br />

```text
priya-portfolio/
├── .github/workflows/
│   ├── ci.yml                       # Automated typecheck, lint, format, test & build pipeline
│   └── deploy.yml                   # Non-deploying release governance & validation workflow
├── public/
│   ├── 404.html                     # Static fallback page
│   ├── Priyadarshini_K_Resume.pdf   # Verified downloadable resume
│   ├── favicon.svg                  # PK monogram favicon
│   ├── og-preview.png               # 1200×630 Open Graph / Twitter social card
│   ├── og-preview.svg               # Vector source for social preview
│   ├── priya-photo.jpeg             # Owner-approved portrait
│   ├── robots.txt                   # Crawler directives + production sitemap reference
│   └── sitemap.xml                  # Canonical sitemap
├── src/
│   ├── app/App.tsx                  # Root shell, section orchestration & robot contact routing
│   ├── components/                  # Glass cards, SpotlightCursor, Magnetic, Reveal, IntroReveal
│   ├── config/env.ts                # Typed environment configuration
│   ├── constants/site.ts            # Verified identity, navigation & social links
│   ├── data/showcase.ts             # Verified projects, certifications & achievements
│   ├── features/
│   │   ├── hero3d/                  # WebGL capability detection & error boundary
│   │   ├── robot3d/                 # Procedural 3D Robot scene, stage & Connect modal
│   │   ├── universe3d/              # Persistent Emerald Spatial Universe WebGL scene
│   │   ├── theme/                   # Dark / Light theme provider with localStorage & OS sync
│   │   ├── motion/                  # Reduced-motion preference provider
│   │   ├── locale/                  # Localization provider
│   │   └── privacy/                 # Privacy-first consent boundary (zero default trackers)
│   ├── hooks/                       # Active-section scroll-spy & scroll reveal hooks
│   ├── locales/                     # Typed copy dictionaries
│   ├── sections/                    # Header, Hero, About, Skills, Projects, Experience, Education, Certifications
│   ├── styles/                      # Semantic design tokens & liquid-glass stylesheet
│   ├── test/                        # 12 Vitest suites (49 unit, contrast, SEO & integration tests)
│   ├── types/                       # TypeScript domain contracts
│   └── utils/                       # Safe HTTP URL validator, class merge & helpers
├── index.html                       # Canonical SEO, Open Graph, Twitter Cards & Person JSON-LD
├── vite.config.ts                   # Vite 6 + Tailwind v4 + manual chunking
└── vitest.config.ts                 # jsdom test environment configuration
```

</details>

<details>
<summary><strong>Click to Inspect — Automated Quality Gates & Local Development Commands</strong></summary>

<br />

| Gate | Command | Verified Result |
| :--- | :--- | :--- |
| **Type Safety** | `npm run typecheck` | Strict TypeScript 5.8 (`0` errors) |
| **Static Analysis** | `npm run lint` | ESLint 9 + `typescript-eslint` (`0` errors) |
| **Code Formatting** | `npm run format:check` | Prettier 100% compliant |
| **Automated Tests** | `npm run test` | `12/12` suites · `49/49` tests passing |
| **Production Build** | `npm run build` | Lazy-split Three.js + React chunks via Vite 6 |
| **Full Pipeline** | `npm run verify` | Runs all 5 verification gates end-to-end |

```bash
# Clone & run locally (Node >= 20.19.0, npm >= 10.0.0)
git clone https://github.com/Priya-darshini17/priya-portfolio.git
cd priya-portfolio
npm ci
npm run dev
```

</details>

---

## Connect

<div align="center">

<p>
  <a href="https://priyadarshini-portfolio.pages.dev/" target="_blank">
    <img src="https://img.shields.io/badge/Portfolio-priyadarshini--portfolio.pages.dev-00C98D?style=for-the-badge&logo=googlechrome&logoColor=07130F" alt="Live Portfolio" />
  </a>
  <a href="mailto:priyadarshini172005@gmail.com">
    <img src="https://img.shields.io/badge/Email-priyadarshini172005%40gmail.com-0B3D2E?style=for-the-badge&logo=gmail&logoColor=8AF0C5" alt="Email" />
  </a>
</p>

<p>
  <a href="https://www.linkedin.com/in/priya-darshini-karthikdasan/" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-Priyadarshini_K.-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://github.com/Priya-darshini17" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-Priya--darshini17-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.behance.net/priyadarshini60" target="_blank">
    <img src="https://img.shields.io/badge/Behance-priyadarshini60-1769FF?style=flat-square&logo=behance&logoColor=white" alt="Behance" />
  </a>
</p>

<!-- Animated Emerald Spatial Footer -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00C98D,50:0B3D2E,100:07130F&height=110&section=footer" width="100%" alt="Footer Wave" />

</div>
