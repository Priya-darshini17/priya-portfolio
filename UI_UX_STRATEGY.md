# UI/UX STRATEGY — Priyadarshini K. Premium Portfolio Website

**Document ID:** `DOC-UX-001`  
**Phase:** `PORT-001` (Design Research & Creative Direction)  
**Status:** `PROPOSED — PENDING VERIFICATION & OWNER APPROVAL`  
**Last Updated:** 2026-12-21  
**Traceability:** `D-011`–`D-052`, `D-053`–`D-064`, `D-075`–`D-091`, `D-093`  

---

## 1. Information Architecture Overview

The website is structured as a cohesive, single-page narrative journey with sticky anchor navigation across all **10 approved sections** (`D-028`–`D-037`), supported by global utility controls (EN/TA language switcher, dark/light theme switcher, animation control, Privacy Preference Centre, and back-to-top button).

```
[Sticky Header: PK Monogram | Section Nav | EN/TA | Theme | Motion | Mobile Menu]
  ├── 1. Home (Immersive Split Hero: Intro + 5 CTAs | Flowing 3D Ribbon)
  ├── 2. About Me (Editorial Narrative + Positioning + Availability + Optional Photo)
  ├── 3. Skills (Categorized Design, Frontend & Tool Grid)
  ├── 4. Services (8 Premium Service Cards)
  ├── 5. Projects / Case Studies (Category Filter + Expandable Project Cards)
  ├── 6. Experience (Professional Experience Timeline)
  ├── 7. Education (B.Tech AI & DS Academic Card)
  ├── 8. Certifications & Achievements (Structured Credentials & Milestones)
  ├── 9. Freelance Work (UI/UX & Frontend Client Engagements)
  └── 10. Contact (Split-Screen: Public Email/Socials/Location | EmailJS Bilingual Form)
[Minimal Premium Footer: PK Monogram | Quick Links | Privacy Preferences | Copyright]
[Floating: Back-to-Top Button | Privacy Preference Centre Modal]
```

---

## 2. Section-by-Section UX Strategy (All 10 Approved Sections)

> **No-Invention & Pending-Content Guarantee (`D-064`, `D-093`):** Every section below explicitly defines its **Empty / Pending-Content Behaviour** so the site remains dignified and functional if any owner-approved personal asset (`PEND-002`–`PEND-014`) is not yet ready, without ever displaying fictional placeholders.

### 2.1 Section 1: Home (`#home`) (`D-023`–`D-028`)
- **Purpose:** Establish immediate brand authority, creative-engineering positioning, and clear entry pathways.
- **Visitor Intent:** Quickly understand who Priyadarshini K. is, what she does, her aesthetic craft, and where to go next (projects, resume, or contact).
- **Primary Information:** Name (`Priyadarshini K.`), Positioning (`Creative UI/UX Designer & Frontend Developer`), Tagline (`Designing meaningful digital experiences.`), Availability indicator (`Open to freelance & full-time, including remote`), 2 Primary CTAs (`View My Work`, `Let's Collaborate`), 3 Secondary CTAs (`Download Resume`, `Explore My Skills`, `Contact Me`), Flowing 3D ribbon.
- **Content Hierarchy:** Eyebrow/Availability pill → Display Name & Positioning (`H1`) → Tagline → Primary CTA pair → Secondary CTA utility row (left) + Flowing 3D Ribbon (right).
- **Layout Recommendation:** Asymmetric 12-column split (Left 7 cols editorial text & CTAs / Right 5 cols flowing 3D ribbon).
- **Main Interaction:** Smooth-scroll CTA navigation, Resume PDF download trigger, subtle pointer-reactive 3D ribbon motion.
- **Responsive Behaviour:** Stacks vertically on tablet/mobile (`< 900px`) with text/CTAs first and a compact, performance-capped 3D/static ribbon cleanly framed above or below without pushing primary CTAs below the fold.
- **Accessibility Requirements:** Single `<h1>`, `aria-hidden="true"` on decorative 3D canvas, keyboard-focusable CTAs, reduced-motion static fallback.
- **Empty / Pending-Content Behaviour:** If Resume PDF (`PEND-004`) is not yet owner-approved, `Download Resume` remains visible in a clear, accessible "Resume available on request" state linking smoothly to `#contact` (or disabled with clear bilingual status tooltip) rather than a broken 404 link.

### 2.2 Section 2: About Me (`#about`) (`D-029`, `D-004`, `D-005`, `D-062`)
- **Purpose:** Communicate personal design-and-engineering philosophy, location, and availability with editorial warmth.
- **Visitor Intent:** Assess cultural fit, communication clarity, location (`Puducherry, India`), and work availability.
- **Primary Information:** Owner-approved biography narrative, location, availability, academic context (B.Tech AI & DS), and optional owner-approved portrait (`PEND-003`).
- **Content Hierarchy:** Section index & heading (`H2`) → Editorial lead statement → Body narrative (`60–68ch`) → Quick-fact metadata bar (Location, Availability, Focus).
- **Layout Recommendation:** 2-column editorial layout (Portrait/Visual frame 4 cols + Narrative & quick facts 8 cols).
- **Main Interaction:** Subtle scroll-reveal entrance; link to Contact section.
- **Responsive Behaviour:** Single-column editorial flow on mobile/tablet; metadata facts arranged in a 2×2 or stacked grid.
- **Accessibility Requirements:** Descriptive bilingual `alt` text on portrait when approved; clean heading hierarchy; high contrast prose.
- **Empty / Pending-Content Behaviour:** If Profile Photograph (`PEND-003`) is not yet supplied/approved, the layout collapses cleanly into a centered editorial text-and-monogram composition (no broken image box or stock avatar). Confirmed facts (Location, Availability, Positioning, Education) populate the factual summary until owner bio copy is approved.

### 2.3 Section 3: Skills (`#skills`) (`D-030`, `D-053`–`D-055`)
- **Purpose:** Showcase verified technical and design toolkit clearly without arbitrary inflated percentages.
- **Visitor Intent:** Verify tool and technology match for UI/UX design and frontend roles.
- **Primary Information:** Confirmed groups — **Design:** Figma, Canva, Framer; **Frontend:** JavaScript, HTML, CSS, Tailwind CSS; **Development Tool:** VS Code.
- **Content Hierarchy:** Section heading (`H2`) → 3 structured category cards (Design, Frontend, Development Tools) → Clean skill pills/items with minimalist icons.
- **Layout Recommendation:** 3-column bento/editorial grid on desktop, 2-column on tablet, 1-column stack on mobile.
- **Main Interaction:** Subtle hairline border highlight on hover/focus; optional keyboard-navigable category focus.
- **Responsive Behaviour:** Flexible wrapping chips inside cards so Tamil category headings never overflow.
- **Accessibility Requirements:** Semantic lists (`<ul>`/`<li>`) inside each category; no reliance on color alone; no confusing unlabelled progress bars.
- **Empty / Pending-Content Behaviour:** All core skills (`D-053`–`D-055`) are already confirmed; additional skills added only upon owner confirmation.

### 2.4 Section 4: Services (`#services`) (`D-031`, `D-046`, `D-057`)
- **Purpose:** Clearly articulate the 8 freelance and product services Priyadarshini offers to clients and teams.
- **Visitor Intent:** Determine whether Priyadarshini can handle their specific web/app UI/UX or frontend project.
- **Primary Information:** All 8 confirmed services (`UI/UX Design`, `Website UI Design`, `Responsive Website Development`, `Frontend Development`, `Mobile App UI Design`, `Wireframing & Prototyping`, `Landing Page Design`, `Website Redesign`) + owner-approved concise descriptions.
- **Content Hierarchy:** Section heading (`H2`) → 8 numbered (`01`–`08`) premium service cards with minimalist icon, title, concise description, and subtle inquiry cue.
- **Layout Recommendation:** 4×2 or 2×4 editorial grid with `1px` hairline borders on desktop, 2-column on tablet, 1-column on mobile.
- **Main Interaction:** Subtle card elevation & emerald accent line on hover/focus; optional click/CTA to jump to Contact form with service context.
- **Responsive Behaviour:** Equal-height cards per row on desktop/tablet; comfortable full-width cards on mobile.
- **Accessibility Requirements:** Proper `<h3>` card titles, clear focus rings, sufficient contrast on card indices and descriptions.
- **Empty / Pending-Content Behaviour:** All 8 service titles are confirmed; concise EN/TA descriptions will be finalized for owner approval prior to launch.

### 2.5 Section 5: Projects / Case Studies (`#projects`) (`D-032`, `D-044`, `D-045`, `D-058`)
- **Purpose:** Serve as the primary proof-of-work centerpiece across 3–5 curated projects.
- **Visitor Intent:** Inspect visual quality, UX problem-solving, frontend execution, and outcomes.
- **Primary Information:** Category filter (`All`, `Website UI/UX`, `Frontend Websites`, `Mobile App UI/UX`), project title, category tag, summary, owner-approved screenshots, expandable case study details (problem, process, tools, outcome, live/design links).
- **Content Hierarchy:** Section heading (`H2`) → Category filter bar → 2-column (or featured + grid) expandable project cards.
- **Layout Recommendation:** Clean editorial cards with 16:10 visual frame, title, category badge, concise summary, and smooth expandable detail drawer/panel.
- **Main Interaction:** Filter by category (with live count announcement) + expand/collapse individual project cards via button (`aria-expanded`).
- **Responsive Behaviour:** 2-column grid on desktop/laptop, 1-column on tablet/mobile; horizontally scrollable or wrapped filter pills on narrow screens.
- **Accessibility Requirements:** `aria-pressed` on filter buttons, `aria-live="polite"` result count updates, `aria-expanded` & `aria-controls` on expandable cards, descriptive `alt` text, `rel="noopener noreferrer"` on external links.
- **Empty / Pending-Content Behaviour:** While project details/screenshots (`PEND-005`–`PEND-007`) are pending owner approval, display a custom branded editorial empty state (`Curated case studies are currently being prepared for publication`) with a direct `Let's Collaborate` CTA—never dummy projects.

### 2.6 Section 6: Experience (`#experience`) (`D-033`, `D-047`, `PEND-014`)
- **Purpose:** Present chronological professional, internship, or collaborative experience clearly.
- **Visitor Intent:** Review career trajectory, roles, and practical responsibilities.
- **Primary Information:** Chronological timeline nodes with date range, role title, organization, and concise bulleted contributions (all `PEND-014` owner-supplied).
- **Content Hierarchy:** Section heading (`H2`) → Vertical hairline timeline rail with emerald active node markers → Role cards.
- **Layout Recommendation:** Left-aligned editorial timeline (Date column 3 cols + Timeline rail & Role card 9 cols) on desktop; compact top-date stacked rail on mobile.
- **Main Interaction:** Subtle active-node highlight on scroll/hover.
- **Responsive Behaviour:** Collapses cleanly into a single vertical rail with date badge above role title on mobile.
- **Accessibility Requirements:** Semantic ordered list (`<ol>`) for chronology, clear `<time>` elements, crisp contrast on date metadata.
- **Empty / Pending-Content Behaviour:** Until owner supplies and approves experience entries (`PEND-014`), display a custom branded editorial empty state or conditionally keep the section hidden in production per owner preference—never fabricate job titles.

### 2.7 Section 7: Education (`#education`) (`D-034`, `D-056`)
- **Purpose:** Present verified academic credentials clearly.
- **Visitor Intent:** Confirm degree program, institution, and expected graduation timeline.
- **Primary Information:** **B.Tech – Artificial Intelligence and Data Science**, **Sri Manakula Vinayagar Engineering College**, **Expected Graduation: 2027**, **Currently Studying** (`D-056`).
- **Content Hierarchy:** Section heading (`H2`) → Editorial credential card with status badge (`Currently Studying`), degree title (`H3`), institution, and expected graduation year (`2027`).
- **Layout Recommendation:** Prominent horizontal editorial card (or paired neatly in a balanced grid if additional honors are later approved).
- **Main Interaction:** Static high-clarity presentation with subtle hover border response.
- **Responsive Behaviour:** Stacks status badge and year cleanly above/below degree title on mobile.
- **Accessibility Requirements:** Semantic heading and structured definition/metadata layout; high-contrast status badge.
- **Empty / Pending-Content Behaviour:** Core education record is already confirmed (`D-056`); optional details (coursework/honors) remain omitted unless explicitly supplied and approved by owner.

### 2.8 Section 8: Certifications & Achievements (`#certifications`) (`D-035`, `D-060`, `PEND-009`, `PEND-010`)
- **Purpose:** Highlight verified credentials, courses, awards, and milestones.
- **Visitor Intent:** Validate continuous learning and external recognition.
- **Primary Information:** Two clear subsections or filterable tabs (**Certifications** and **Achievements**) showing title, issuer, date, and optional verified credential link/evidence.
- **Content Hierarchy:** Section heading (`H2`) → Structured 2-column or 3-column compact credential cards.
- **Main Interaction:** Optional tab/filter toggle between Certifications & Achievements; external verification links (`rel="noopener noreferrer"`).
- **Responsive Behaviour:** 2–3 columns on desktop, 2 on tablet, 1 on mobile.
- **Accessibility Requirements:** Clear link purpose ("Verify credential — opens in new tab"), keyboard-accessible tabs if used.
- **Empty / Pending-Content Behaviour:** While items (`PEND-009`, `PEND-010`) are pending owner submission and approval, display a custom branded empty state or hide pending subsection—never fabricate certificates or dates.

### 2.9 Section 9: Freelance Work (`#freelance`) (`D-036`, `D-059`, `PEND-007`, `PEND-008`)
- **Purpose:** Showcase freelance UI/UX design and frontend website development capabilities for individual and organizational clients.
- **Visitor Intent:** Evaluate reliability, client-facing versatility, and freelance availability.
- **Primary Information:** Confirmed scope (`UI/UX Design` & `Frontend Website Development` for `Individual` & `Organizational` clients) + owner-approved freelance engagement cards (subject to client publication permissions `PEND-007`).
- **Content Hierarchy:** Section heading (`H2`) → Scope summary & availability highlight → Freelance engagement cards (when approved) + direct collaboration CTA.
- **Layout Recommendation:** Editorial 2-column card grid paired with a subtle "Available for Freelance Projects" callout strip.
- **Main Interaction:** Card inspection and direct jump to `#contact`.
- **Responsive Behaviour:** Single-column stack on mobile with full-width collaboration CTA.
- **Accessibility Requirements:** High-contrast client-type badges (`Individual` / `Organization`), clear link labels.
- **Empty / Pending-Content Behaviour:** Displays confirmed freelance scope (UI/UX + Frontend for individual & organizational clients) and a custom branded empty state for specific client case cards until owner supplies engagements and confirms publication permissions (`PEND-007`, `PEND-008`).

### 2.10 Section 10: Contact (`#contact`) (`D-037`, `D-048`, `D-006`, `D-007`, `D-061`, `D-075`–`D-081`)
- **Purpose:** Provide a frictionless, trustworthy, bilingual channel for freelance inquiries and job opportunities.
- **Visitor Intent:** Send a direct message or copy email / visit verified social profiles.
- **Primary Information:**
  - **Left Panel:** Editorial invitation, public email (`priyadarshini172005@gmail.com`) with copy-to-clipboard feedback, location (`Puducherry, India`), availability, and verified social links (`LinkedIn`, `GitHub`, `Behance`, `Figma Community` — once `PEND-002` is approved). **Phone number strictly excluded (`D-007`).**
  - **Right Panel:** EmailJS-powered contact form with 4 required fields (`Full Name`, `Email Address`, `Subject`, `Message`), live `20–2,000` character counter, honeypot field, client-side 3/10-min throttle notice, and inline bilingual feedback.
- **Content Hierarchy:** Split-screen 2-column layout (5 cols info / 7 cols form on desktop).
- **Main Interaction:** Real-time/on-blur validation, live character counter, EmailJS submission with loading state, confirmed-success reset, or failure state preserving user input with inline retry.
- **Responsive Behaviour:** Stacks vertically on tablet/mobile (`< 900px`) with concise contact info above the full-width form.
- **Accessibility Requirements:** Explicit `<label for>`, `aria-required="true"`, `aria-invalid`, `aria-describedby` linking errors and character counter, `role="status"` / `aria-live="polite"` for submission notifications, honeypot hidden with `aria-hidden="true"` and `tabindex="-1"`.
- **Empty / Pending-Content Behaviour:** Social links (`PEND-002`) only render once owner provides verified URLs; if EmailJS (`PEND-013`) is unconfigured in a preview build, form gracefully displays a clear bilingual fallback pointing to `priyadarshini172005@gmail.com`.

---

## 3. Component & Interaction Design Matrix (21 Components × 8 States)

### 3.1 Universal 8-State Design Grammar
Every interactive component defines clear visual and behavioral feedback across all 8 states:
1. **Default:** Crisp baseline typography, `1px` hairline border, WCAG AA contrast.
2. **Hover:** Subtle tonal surface shift, emerald hairline accent, or gentle `translateY(-1px)` lift (disabled when reduced motion is active).
3. **Focus:** High-visibility `2px` solid emerald focus ring (`outline-offset: 3px`) via `:focus-visible` — never suppressed.
4. **Active:** Subtle pressed scale (`0.98`) or darkened emerald fill (`#065F46` light / `#059669` dark) confirming tactile engagement.
5. **Disabled:** Reduced opacity (`0.45`), `cursor-not-allowed`, `aria-disabled="true"`, non-interactive styling while preserving legible labels.
6. **Loading:** Branded subtle pulse or minimal inline spinner, locked interaction (`aria-busy="true"`), descriptive bilingual status text.
7. **Success:** Deep emerald confirmation surface/border, checkmark icon, polite screen-reader announcement (`role="status"`).
8. **Error:** Accessible crimson/rose error token (`#DC2626` light / `#F87171` dark), alert icon, explicit bilingual recovery guidance (`role="alert"`).

### 3.2 Component Specifications (All 21 Required Components)

| # | Component | Intended UX & Keyboard Behaviour | Key States Emphasized |
|---|---|---|---|
| 1 | **Sticky Navigation** | Fixed top bar with subtle elevation on scroll; skip-to-content link as first tab stop; active section indicator; collapses cleanly into accessible mobile drawer | Default, Hover, Focus, Active (`aria-current="location"`), Mobile Open |
| 2 | **PK Monogram** | Top-left brand mark acting as Home anchor (`aria-label="Priyadarshini K. — Back to top"`); also powers favicon and loading mark | Default, Hover, Focus, Active |
| 3 | **Theme Switcher** | Single accessible toggle button (`aria-label` dynamically announcing next mode) switching Dark/Light and persisting to `localStorage`; zero flash on reload | Default, Hover, Focus, Active |
| 4 | **EN/TA Language Switcher** | Segmented toggle (`EN \| தமிழ்`) in sticky nav; updates `document.documentElement.lang`, persists preference, and translates full UI instantaneously | Default, Hover, Focus, Active (`aria-pressed`) |
| 5 | **Hero CTA Buttons** | 2 Primary solid/outlined buttons (`View My Work`, `Let's Collaborate`) + 3 Secondary utility buttons/links (`Download Resume`, `Explore My Skills`, `Contact Me`) | Default, Hover, Focus, Active, Disabled (if Resume pending) |
| 6 | **Project Filter Controls** | Horizontal filter pill bar (`All`, `Website UI/UX`, `Frontend Websites`, `Mobile App UI/UX`) with `aria-pressed` and live count update | Default, Hover, Focus, Active, Disabled (when 0 projects) |
| 7 | **Expandable Project Cards** | Summary card with explicit Expand/Collapse button (`aria-expanded`, `aria-controls`); reveals case study details smoothly without trapping focus | Default, Hover, Focus, Active (Expanded), Loading (image), Empty |
| 8 | **Skills Cards** | 3 categorized cards (Design, Frontend, Dev Tools) with semantic lists and clean hover border emphasis | Default, Hover, Focus |
| 9 | **Service Cards** | 8 numbered cards (`01`–`08`) with icon, title, description, and subtle inquiry affordance | Default, Hover, Focus, Active |
| 10 | **Experience Timeline** | Vertical chronological `<ol>` rail with emerald node markers and structured role details | Default, Hover, Focus, Empty (pending `PEND-014`) |
| 11 | **Education Card** | Dedicated academic credential card highlighting B.Tech AI & DS (SMVEC, 2027, Currently Studying) | Default, Hover, Focus |
| 12 | **Achievement Cards** | Structured Certification & Achievement cards with issuer, date, and external verification link | Default, Hover, Focus, Empty (pending `PEND-009`/`010`) |
| 13 | **Freelance Cards** | Client engagement cards (Individual/Organization badge, UI/UX or Frontend tag) + collaboration CTA | Default, Hover, Focus, Empty (pending `PEND-008`) |
| 14 | **Split-Screen Contact Form** | 4 required fields + live `20–2,000` char counter + honeypot + EmailJS submit; preserves input on failure, resets only on confirmed EmailJS success | All 8 states (Default, Hover, Focus, Active, Disabled, Loading, Success, Error) |
| 15 | **Privacy Preference Centre** | Non-intrusive bilingual consent banner + full accessible modal (`Accept All`, `Reject Non-Essential`, `Customise`, `Withdraw Consent`); focus trap + `Esc` close; footer re-open link | Default, Hover, Focus, Active, Success (preferences saved) |
| 16 | **Branded Loading Screen** | Brief (`≤ 400–600ms`), non-blocking PK monogram entrance; automatically skipped under `prefers-reduced-motion` | Loading, Complete |
| 17 | **Error States** | Custom branded inline/section error panels (e.g., EmailJS delivery failure, WebGL fallback, chunk load error) with clear bilingual retry action | Error, Hover/Focus (Retry), Loading (Retrying) |
| 18 | **Empty States** | Custom branded editorial empty panels (hairline frame + subtle PK/emerald motif + calm bilingual message) for pending sections (`D-049`, `D-064`) | Default (Empty), Focus (CTA) |
| 19 | **Back-to-Top Button** | Floating circular/squircle button appearing after scrolling past Hero; smooth-scrolls to top (instant under reduced motion) and moves focus safely | Default, Hover, Focus, Active |
| 20 | **Footer** | Minimal 2-row editorial footer: PK monogram, quick links, Privacy Preferences re-open button, and `© [Year] Priyadarshini K.` copyright notice | Default, Hover, Focus |
| 21 | **Social Sharing Preview** | Branded `1200×630` Open Graph card featuring PK monogram, obsidian-emerald editorial framing, Name, Positioning, and Tagline (verified via OG metadata) | Static Preview Asset (`AST-003`) |

---

## 4. Responsive Design Strategy (Content-Driven Breakpoints)

Desktop is **never** simply shrunk to mobile; layouts transform structurally based on content width and Tamil text expansion needs (`DD-005`):

| Tier | Breakpoint Range | Grid Columns | Navigation Transformation | Hero & 3D Transformation | Card & Form Transformation |
|---|---|---|---|---|---|
| **Mobile** | `< 640px` | 4 cols (`20px` gutter/pad) | Sticky bar with PK monogram + EN/TA + Theme + Hamburger drawer (`≥ 44×44px` tap targets) | Single column: Text & stacked CTAs first; compact static/low-DPR ribbon cleanly framed | 1-col stacked cards; Contact info stacked above full-width form; `≥ 44×44px` touch targets |
| **Tablet** | `640px – 899px` | 8 cols (`32px` pad) | Sticky bar with PK monogram + utility cluster + clean slide-over drawer (prevents Tamil nav wrapping) | Vertical or compact 60/40 split depending on height; capped-DPR 3D ribbon (`≤ 1.5`) | 2-col Skills/Services/Certs; 1-col Expandable Projects; stacked Contact split |
| **Laptop** | `900px – 1199px` | 12 cols (`40px` pad) | Full horizontal sticky nav (adaptive compact spacing when `lang="ta"`) + utility controls | 7/5 split Hero: Left text + CTAs, Right interactive 3D ribbon | 3-col Skills, 2-col Services/Projects, 5/7 Split-Screen Contact |
| **Desktop** | `≥ 1200px` (`1280px` max container, `1440px+` wide breathing room) | 12 cols (`48px` pad) | Full horizontal sticky nav with generous editorial spacing + all utility controls | Expansive 7/5 split Hero with full-detail flowing 3D ribbon | 3-col Skills, 4-col Services (2×4), 2-col Projects, 5/7 Split-Screen Contact |

- **Mobile Performance Constraints:** Cap WebGL DPR at `1.5`, disable pointer-parallax tracking on touch-only devices, lazy-load all below-the-fold sections/images, and honor `navigator.connection.saveData` by serving the lightweight static ribbon fallback.

---

## 5. Accessibility & Motion Strategy (WCAG 2.2 AA Target)

> **Honest Compliance Rule:** WCAG 2.2 AA is our **design target** (`D-087`). Compliance will **not** be claimed until implementation is audited with automated tools (axe/Lighthouse), keyboard-only walkthroughs, and screen-reader testing in later phases.

1. **Keyboard Navigation:** Full Tab/Shift+Tab reachability, Skip-to-Main-Content link, `Enter`/`Space` activation on all custom controls, `Esc` dismissal on Mobile Drawer and Privacy Preference Centre modal with focus restoration.
2. **Visible Focus Indicators:** Unsuppressed `2px` solid emerald focus ring (`outline-offset: 3px`) verified for ≥ 3:1 contrast in both Dark and Light themes.
3. **Colour Contrast:** Target ≥ 4.5:1 for normal text and ≥ 3:1 for large text/UI boundaries across both themes (`DD-001`, `DD-002`).
4. **Semantic Hierarchy & Landmarks:** Proper `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`, single `<h1>`, strict sequential `<h2>` → `<h3>` hierarchy.
5. **Accessible Forms:** Programmatic `<label>`, `aria-required`, `aria-invalid`, `aria-describedby` for errors and live character counter, polite `aria-live` status updates, and accessible honeypot exclusion.
6. **Reduced Motion & Manual Animation Controls (`D-050`–`D-052`):**
   - Automatically detect `prefers-reduced-motion: reduce` on load.
   - Provide a persistent manual **Motion Toggle** (in header/utility menu) allowing any visitor to pause/disable animations and 3D movement at any time.
   - **Accessible Alternative to 3D Ribbon:** Mark the 3D WebGL canvas `aria-hidden="true"` (purely decorative visual craft); when reduced motion is enabled or WebGL is unavailable, render a crisp, static editorial SVG/CSS emerald ribbon sculpture with zero motion and zero CPU overhead.
7. **Accessible Theme & Language Controls:** Theme toggle announces current/next mode; language switcher updates `<html lang>` dynamically so screen readers switch pronunciation engines accurately between English and Tamil.
