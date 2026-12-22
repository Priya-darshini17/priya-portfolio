# PORT-011 BILINGUAL CONTENT REVIEW (EN / TA) — Priyadarshini K. Portfolio

**Document ID:** `DOC-PORT011-BILINGUAL-001`  
**Prompt ID:** `PORT-011-TAMIL-CONTENT-REVIEW-001`  
**Date:** 2026-12-22  
**Sources Extracted (Read-Only):** `src/locales/en.ts`, `src/locales/ta.ts`, `src/constants/site.ts`, `src/sections/*`, `src/app/App.tsx`, `public/404.html`  
**Purpose:** Owner review and sign-off for `PEND-015` (English & Tamil user-visible copy). Zero source code modified; zero personal information invented or rewritten.

---

## 1. SEO Metadata & Browser Document Strings

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `meta.title` | `Priyadarshini K. — Creative UI/UX Designer & Frontend Developer` | `பிரியதர்ஷினி K. — படைப்பாற்றல் UI/UX வடிவமைப்பாளர் & Frontend உருவாக்குநர்` | Active (dynamic on switch) |
| `meta.description` | `Priyadarshini K. — Creative UI/UX Designer & Frontend Developer based in Puducherry, India. Designing meaningful digital experiences.` | `புதுச்சேரி, இந்தியாவைச் சேர்ந்த படைப்பாற்றல் UI/UX வடிவமைப்பாளர் மற்றும் Frontend உருவாக்குநர். அர்த்தமுள்ள டிஜிட்டல் அனுபவங்களை வடிவமைத்தல்.` | Active (dynamic on switch) |

---

## 2. Navigation & Brand Identity

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `skipToContent` | `Skip to main content` | `முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்` | A11y skip link |
| `brand.name` | `Priyadarshini K.` | `பிரியதர்ஷினி K.` | Initial initial `K.` kept Latin |
| `brand.positioning` | `Creative UI/UX Designer & Frontend Developer` | `படைப்பாற்றல் UI/UX வடிவமைப்பாளர் & Frontend உருவாக்குநர்` | `UI/UX`, `Frontend` in English |
| `brand.tagline` | `Designing meaningful digital experiences.` | `அர்த்தமுள்ள டிஜிட்டல் அனுபவங்களை வடிவமைத்தல்.` | Active |
| `brand.location` | `Puducherry, India` | `புதுச்சேரி, இந்தியா` | Active |
| `brand.availability` | `Open to freelance and full-time opportunities, including remote` | `ஃப்ரீலான்ஸ், முழுநேர மற்றும் தொலைதூர வாய்ப்புகளுக்குத் தயார்` | Active |
| `nav.ariaLabel` | `Primary navigation` | `முதன்மை வழிசெலுத்தல்` | A11y label |
| `nav.mobileMenuOpen` | `Open navigation menu` | `வழிசெலுத்தல் பட்டியலைத் திற` | A11y button label |
| `nav.mobileMenuClose` | `Close navigation menu` | `வழிசெலுத்தல் பட்டியலை மூடு` | A11y button label |
| `nav.upcomingLabel` | `Planned for upcoming phase` | `அடுத்த கட்டத்தில் சேர்க்கப்படும்` | Shown on disabled `Services` nav item (`ISS-BILINGUAL-03`) |
| `nav.items.home` | `Home` | `முகப்பு` | Live `#home` |
| `nav.items.about` | `About Me` | `என்னைப் பற்றி` | Live `#about` |
| `nav.items.skills` | `Skills` | `திறன்கள்` | Live `#skills` |
| `nav.items.services` | `Services` | `சேவைகள்` | **Disabled (`aria-disabled="true"`)** — no standalone `#services` section yet |
| `nav.items.projects` | `Projects` | `திட்டங்கள்` | Live `#projects` (post-launch empty state) |
| `nav.items.experience` | `Experience` | `அனுபவம்` | Live `#experience` (post-launch empty state) |
| `nav.items.education` | `Education` | `கல்வி` | Live `#education` |
| `nav.items.certifications` | `Certifications` | `சான்றிதழ்கள்` | Live `#certifications` (post-launch empty state) |
| `nav.items.freelance` | `Freelance Work` | `ஃப்ரீலான்ஸ் பணிகள்` | Live `#freelance` |
| `nav.items.contact` | `Contact` | `தொடர்பு` | Live `#contact` |

---

## 3. Hero Section & Professional Introduction

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `hero.availabilityBadge` | `Open to freelance & full-time · Remote friendly` | `ஃப்ரீலான்ஸ் & முழுநேர வாய்ப்புகள் · தொலைதூரப் பணி` | Active |
| `hero.primaryCtaWork` | `View My Work` | `எனது பணிகளைப் பார்` | Links to `#projects` |
| `hero.primaryCtaCollaborate` | `Let's Collaborate` | `இணைந்து பணியாற்றுவோம்` | Links to `#contact` |
| `hero.secondaryCtaResume` | `Download Resume` | `சுயவிவரத்தைப் பதிவிறக்கு` | Disabled (post-launch `PEND-004`) |
| `hero.secondaryCtaSkills` | `Explore My Skills` | `திறன்களை அறிந்துகொள்` | Links to `#skills` |
| `hero.secondaryCtaContact` | `Contact Me` | `என்னைத் தொடர்புகொள்` | Links to `#contact` |
| `hero.resumePendingNote` | `Resume PDF pending owner publication approval` | `சுயவிவர PDF உரிமையாளர் ஒப்புதலுக்காகக் காத்திருக்கிறது` | Tooltip / note on Resume CTA |
| `hero.upcomingSectionNote` | `Section scheduled for upcoming build phase` | `இந்தப் பகுதி அடுத்த உருவாக்கக் கட்டத்தில் இணைக்கப்படும்` | Fallback note |
| `hero.ribbonCaption` | `Editorial static ribbon preview — interactive 3D upgrade scheduled for PORT-007` | `நிலையான வடிவமைப்பு முன்னோட்டம் — 3D மேம்பாடு PORT-007 இல் சேர்க்கப்படும்` | **STALE (`ISS-BILINGUAL-01`)** — `sr-only` text still cites internal `PORT-007` as scheduled |

---

## 4. About Section

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `about.eyebrow` | `About Me` | `என்னைப் பற்றி` | Active |
| `about.title` | `Design Clarity Meets Frontend Craft` | `வடிவமைப்புத் தெளிவும் Frontend நுட்பமும்` | Active |
| `about.lead` | `Priyadarshini K. is a Creative UI/UX Designer and Frontend Developer based in Puducherry, India, focused on designing meaningful digital experiences.` | `பிரியதர்ஷினி K., புதுச்சேரி, இந்தியாவைச் சேர்ந்த படைப்பாற்றல் UI/UX வடிவமைப்பாளர் மற்றும் Frontend உருவாக்குநர்; அர்த்தமுள்ள டிஜிட்டல் அனுபவங்களை வடிவமைப்பதில் கவனம் செலுத்துகிறார்.` | Active |
| `about.focusSummary` | `Her work centers on user-centered interface design, clean frontend implementation, and responsive web experiences. She is currently pursuing a B.Tech in Artificial Intelligence and Data Science while remaining open to freelance and full-time opportunities, including remote roles.` | `பயனர் மைய இடைமுக வடிவமைப்பு, தெளிவான Frontend உருவாக்கம் மற்றும் அனைத்துத் திரைகளுக்கும் ஏற்படும் வலை அனுபவங்களில் கவனம் செலுத்துகிறார். தற்போது செயற்கை நுண்ணறிவு மற்றும் தரவு அறிவியல் B.Tech பட்டப்படிப்பைப் பயின்று வருகிறார்.` | **DRIFT (`ISS-BILINGUAL-04`)** — Tamil omits the closing availability clause present in English |
| `about.portraitFallbackTitle` | `Portrait Pending Approval` | `புகைப்படம் ஒப்புதலுக்குக் காத்திருக்கிறது` | Shown when `PEND-003` photo not supplied |
| `about.portraitFallbackNote` | `Owner-approved photograph will appear here once published.` | `உரிமையாளர் ஒப்புதல் பெற்ற புகைப்படம் வெளியீட்டின்போது இங்கு இடம்பெறும்.` | Shown when `PEND-003` photo not supplied |
| `about.facts.locationLabel` | `Location` | `இடம்` | Active |
| `about.facts.locationValue` | `Puducherry, India` | `புதுச்சேரி, இந்தியா` | Active |
| `about.facts.focusLabel` | `Focus` | `கவனம்` | Active |
| `about.facts.focusValue` | `UI/UX Design & Frontend Development` | `UI/UX வடிவமைப்பு & Frontend உருவாக்கம்` | Active |
| `about.facts.availabilityLabel` | `Availability` | `கிடைக்கும் நிலை` | Active |
| `about.facts.availabilityValue` | `Freelance, Full-Time & Remote` | `ஃப்ரீலான்ஸ், முழுநேர & தொலைதூரப் பணி` | Active |
| `about.facts.studyLabel` | `Education` | `கல்வி` | Active |
| `about.facts.studyValue` | `B.Tech AI & Data Science (2027)` | `B.Tech AI & தரவு அறிவியல் (2027)` | Active |

---

## 5. Skills & Tools

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `skills.eyebrow` | `Skills` | `திறன்கள்` | Active |
| `skills.title` | `Confirmed Tools & Technologies` | `உறுதிப்படுத்தப்பட்ட கருவிகள் & தொழில்நுட்பங்கள்` | Active |
| `skills.subtitle` | `Verified design, frontend, and development tools used in day-to-day craft.` | `வடிவமைப்பு மற்றும் Frontend உருவாக்கத்தில் பயன்படுத்தப்படும் உறுதிப்படுத்தப்பட்ட கருவிகள்.` | Active |
| `skills.groups.design.title` | `Design Tools` | `வடிவமைப்பு கருவிகள்` | Items (English proper nouns): `Figma`, `Canva`, `Framer` |
| `skills.groups.design.description` | `Interface design, visual systems, wireframing, and interactive prototyping.` | `இடைமுக வடிவமைப்பு, காட்சி அமைப்புகள் மற்றும் முன்மாதிரி உருவாக்கம்.` | Active |
| `skills.groups.frontend.title` | `Frontend Technologies` | `Frontend தொழில்நுட்பங்கள்` | Items (English proper nouns): `JavaScript`, `HTML`, `CSS`, `Tailwind CSS` |
| `skills.groups.frontend.description` | `Semantic markup, responsive styling, utility-first layouts, and interactivity.` | `பொருளுள்ள அமைப்பு, பதிலளிக்கக்கூடிய வடிவமைப்பு மற்றும் வலை ஊடாடல்.` | Active |
| `skills.groups.development.title` | `Development Tools` | `உருவாக்கக் கருவிகள்` | Item (English proper noun): `VS Code` |
| `skills.groups.development.description` | `Primary code editing and frontend development environment.` | `முதன்மை நிரலாக்க மற்றும் Frontend உருவாக்கச் சூழல்.` | Active |

---

## 6. Education

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `education.eyebrow` | `Education` | `கல்வி` | Active |
| `education.title` | `Academic Background` | `கல்விப் பின்னணி` | Active |
| `education.subtitle` | `Confirmed undergraduate engineering program.` | `உறுதிப்படுத்தப்பட்ட இளங்கலைப் பொறியியல் படிப்பு.` | Active |
| `education.degree` | `B.Tech — Artificial Intelligence and Data Science` | `B.Tech — செயற்கை நுண்ணறிவு மற்றும் தரவு அறிவியல்` | Active |
| `education.institution` | `Sri Manakula Vinayagar Engineering College` | `ஸ்ரீ மணக்குள விநாயகர் பொறியியல் கல்லூரி` | Active |
| `education.graduationLabel` | `Expected Graduation` | `எதிர்பார்க்கப்படும் பட்டமளிப்பு` | Active |
| `education.graduationYear` | `2027` | `2027` | Active |
| `education.statusBadge` | `Currently Studying` | `தற்போது பயின்று வருகிறார்` | Active |

---

## 7. Services & Freelance Section

> **Note (`ISS-BILINGUAL-03`):** There is no standalone `#services` section yet (`nav.items.services` is disabled). Six of the eight confirmed services (`D-057`) are currently rendered as category pills in `FreelanceSection.tsx`; **`Mobile App UI Design`** and **`Wireframing & Prototyping`** are not yet rendered in the UI.

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `freelance.eyebrow` | `Freelance Work` | `ஃப்ரீலான்ஸ் பணிகள்` | Active |
| `freelance.title` | `Client Collaborations` | `வாடிக்கையாளர் ஒத்துழைப்புகள்` | Active |
| `freelance.subtitle` | `UI/UX design and frontend website development for individuals and organizations.` | `தனிநபர்கள் மற்றும் நிறுவனங்களுக்கான UI/UX வடிவமைப்பு & Frontend வலைத்தள உருவாக்கம்.` | Active |
| `freelance.scopeSummary` | `Priyadarshini provides independent UI/UX design and frontend website development services for individual clients and organizations. Client names and deliverables are published strictly with explicit client permission.` | `பிரியதர்ஷினி தனிநபர்கள் மற்றும் நிறுவனங்களுக்காக சுயாதீன UI/UX வடிவமைப்பு மற்றும் Frontend வலைத்தள உருவாக்கச் சேவைகளை வழங்குகிறார். வாடிக்கையாளர் பெயர்கள் மற்றும் விவரங்கள் வெளிப்படையான அனுமதியுடன் மட்டுமே வெளியிடப்படும்.` | Active |
| `freelance.serviceCategoriesLabel` | `Freelance service categories` | `ஃப்ரீலான்ஸ் சேவை வகைகள்` | A11y list label |
| `freelance.projectTypes.uiUxDesign` | `UI/UX Design` | `UI/UX வடிவமைப்பு` | Active pill |
| `freelance.projectTypes.websiteUiDesign` | `Website UI Design` | `வலைத்தள இடைமுக வடிவமைப்பு` | Active pill |
| `freelance.projectTypes.responsiveWebsiteDevelopment` | `Responsive Website Development` | `பதிலளிக்கக்கூடிய வலைத்தள உருவாக்கம்` | Active pill |
| `freelance.projectTypes.frontendDevelopment` | `Frontend Development` | `Frontend உருவாக்கம்` | Active pill |
| `freelance.projectTypes.landingPage` | `Landing Pages` | `இறங்கு பக்கங்கள்` | Active pill |
| `freelance.projectTypes.websiteRedesign` | `Website Redesign` | `வலைத்தள மறுவடிவமைப்பு` | Active pill |
| `freelance.emptyTitle` | `Freelance Case Studies Curating` | `ஃப்ரீலான்ஸ் பணிகள் தயாராகின்றன` | Post-launch empty state |
| `freelance.emptyDescription` | `Owner-approved freelance engagements and client-permitted deliverables are currently pending publication review. Client confidentiality is strictly protected.` | `உரிமையாளர் ஒப்புதல் மற்றும் வாடிக்கையாளர் வெளியீட்டு அனுமதி பெற்ற ஃப்ரீலான்ஸ் பணிகள் இங்கு வெளியிடப்படும்.` | Post-launch empty state |
| `freelance.pendingBadge` | `Pending Owner Approval` | `உரிமையாளர் ஒப்புதலுக்குக் காத்திருக்கிறது` | Post-launch empty state |

---

## 8. Post-Launch Showcase Empty States (Experience, Projects, Certifications)

| Section / Key | English (`en.ts`) | Tamil (`ta.ts`) |
|---|---|---|
| `experience.title` / `subtitle` | `Professional Experience` / `Verified roles and timeline milestones.` | `தொழில்முறை அனுபவம்` / `உறுதிப்படுத்தப்பட்ட பணிகள் மற்றும் காலவரிசை.` |
| `experience.emptyTitle` | `Experience Timeline Curating` | `அனுபவக் காலவரிசை தயாராகிறது` |
| `experience.emptyDescription` | `Verified experience entries are currently pending owner confirmation and publication approval. Only confirmed roles will be published here.` | `உறுதிப்படுத்தப்பட்ட அனுபவ விவரங்கள் உரிமையாளர் ஒப்புதலுக்காகக் காத்திருக்கின்றன. ஒப்புதல் பெற்ற விவரங்கள் மட்டுமே இங்கு வெளியிடப்படும்.` |
| `projects.title` / `subtitle` | `Selected Work` / `Curated UI/UX design and frontend engineering case studies.` | `தேர்ந்தெடுக்கப்பட்ட பணிகள்` / `UI/UX வடிவமைப்பு மற்றும் Frontend உருவாக்கத் திட்டங்கள்.` |
| `projects.filters.*` | `All Projects` · `Website UI/UX` · `Frontend Websites` · `Mobile App UI/UX` | `அனைத்து திட்டங்களும்` · `வலைத்தள UI/UX` · `Frontend வலைத்தளங்கள்` · `மொபைல் செயலி UI/UX` |
| `projects.emptyTitle` | `Projects Curating for Publication` | `திட்டங்கள் வெளியீட்டிற்குத் தயாராகின்றன` |
| `projects.emptyDescription` | `Owner-approved project descriptions, screenshots, and case study materials are currently being finalized. Only verified work with publication permission will appear here.` | `உரிமையாளர் ஒப்புதல் பெற்ற திட்ட விவரங்கள் மற்றும் படங்கள் தயாரிக்கப்பட்டு வருகின்றன. வெளியீட்டு அனுமதி பெற்ற பணிகள் மட்டுமே இங்கு இடம்பெறும்.` |
| `certifications.title` / `subtitle` | `Credentials & Recognitions` / `Verified certifications, competitions, and milestones.` | `சான்றிதழ்கள் மற்றும் அங்கீகாரங்கள்` / `உறுதிப்படுத்தப்பட்ட சான்றிதழ்கள், போட்டிகள் மற்றும் மைல்கற்கள்.` |
| `certifications.certsEmptyTitle` | `Certifications Pending Verification` | `சான்றிதழ்கள் சரிபார்ப்பில் உள்ளன` |
| `certifications.achievementsEmptyTitle` | `Achievements Pending Verification` | `சாதனைகள் சரிபார்ப்பில் உள்ளன` |

*(All `caseStudy.*`, `projects.*` card labels, and `certifications.*` credential labels exist in `en.ts`/`ta.ts` with 100% key parity for post-launch records.)*

---

## 9. Contact Section (`CR-008` Direct Email UI)

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `contact.eyebrow` | `Contact` | `தொடர்பு` | Active |
| `contact.title` | `Let's Start a Conversation` | `உரையாடலைத் தொடங்குவோம்` | Active |
| `contact.subtitle` | `Discuss UI/UX design, frontend development, or collaboration opportunities.` | `UI/UX வடிவமைப்பு, Frontend உருவாக்கம் அல்லது ஒத்துழைப்பு வாய்ப்புகளைப் பகிரவும்.` | Active |
| `contact.direct.invitation` | `Have a project, freelance engagement, or full-time opportunity in mind? Email me directly and I will get back to you.` | `புதிய திட்டம், ஃப்ரீலான்ஸ் பணி அல்லது முழுநேர வாய்ப்பு உள்ளதா? எனக்கு நேரடியாக மின்னஞ்சல் அனுப்புங்கள்; விரைவில் பதிலளிக்கிறேன்.` | Active (`CR-008`) |
| `contact.publicEmailLabel` | `Public Email` | `பொது மின்னஞ்சல்` | Active |
| `contact.direct.cardTitle` | `Email Me Directly` | `நேரடியாக மின்னஞ்சல் அனுப்புங்கள்` | Active (`CR-008`) |
| `contact.direct.cardDescription` | `Opens your email app with a new message addressed to Priyadarshini K.` | `பிரியதர்ஷினி K.-க்கு முகவரியிடப்பட்ட புதிய செய்தியுடன் உங்கள் மின்னஞ்சல் செயலி திறக்கும்.` | Active (`CR-008`) |
| `contact.direct.actionLabel` | `Email Me` | `மின்னஞ்சல் அனுப்பு` | Primary `mailto:` button |
| `contact.direct.actionAriaLabel` | `Email Me at priyadarshini172005@gmail.com` | `priyadarshini172005@gmail.com-க்கு மின்னஞ்சல் அனுப்பு` | A11y label |
| `contact.copyEmailLabel` / `copiedLabel` | `Copy` / `Copied` | `நகலெடு` / `நகலெடுக்கப்பட்டது` | Secondary button |
| `contact.direct.privacyNote` | `Contact happens entirely through your own email app. This site does not collect, store, or track your messages.` | `தொடர்பு முழுவதும் உங்கள் சொந்த மின்னஞ்சல் செயலி வழியாகவே நடைபெறும். இந்தத் தளம் உங்கள் செய்திகளைச் சேகரிப்பதோ, சேமிப்பதோ, கண்காணிப்பதோ இல்லை.` | Active (`CR-008`) |
| `contact.socialTitle` | `Social Platforms` | `சமூகத் தளங்கள்` | Badges: `LinkedIn`, `GitHub`, `Behance`, `Figma Community` |
| `contact.socialPendingNote` | `Verified social profile links are pending owner confirmation.` | `சரிபார்க்கப்பட்ட சமூக இணைப்புகள் உரிமையாளர் ஒப்புதலுக்காகக் காத்திருக்கின்றன.` | Active |

---

## 10. Controls, Accessibility Labels, Privacy Centre & Footer

| Key | English (`en.ts`) | Tamil (`ta.ts`) | Status / Notes |
|---|---|---|---|
| `controls.switchToLight` / `switchToDark` | `Switch to light theme` / `Switch to dark theme` | `ஒளி தீமிற்கு மாற்று` / `இருண்ட தீமிற்கு மாற்று` | A11y labels |
| `controls.languageGroup` | `Language selection` | `மொழித் தேர்வு` | A11y group label (`EN` / `தமிழ்` buttons) |
| `controls.motionReduce` / `motionEnable` | `Reduce motion` / `Enable animations` | `அனிமேஷனைக் குறை` / `அனிமேஷனை இயக்கு` | A11y labels |
| `controls.backToTop` | `Back to top` | `மேலே செல்லவும்` | A11y label |
| `privacy.bannerTitle` | `Privacy Preferences` | `தனியுரிமை விருப்பங்கள்` | Active |
| `privacy.bannerDescription` | `Essential preferences (theme, language, motion) stay on your device. Non-essential analytics remain disabled unless you opt in.` | `அத்தியாவசிய விருப்பங்கள் (தீம், மொழி, அனிமேஷன்) உங்கள் சாதனத்தில் இருக்கும். விருப்பப் பகுப்பாய்வு உங்கள் அனுமதியின்றி இயக்கப்படாது.` | Active |
| `privacy.acceptAll` / `rejectNonEssential` / `customize` | `Accept All` / `Reject Non-Essential` / `Customize` | `அனைத்தையும் ஏற்றுக்கொள்` / `அத்தியாவசியமற்றதை நிராகரி` / `தனிப்பயனாக்கு` | Active buttons |
| `privacy.modalTitle` | `Privacy Preference Centre` | `தனியுரிமை விருப்ப மையம்` | Active |
| `privacy.modalDescription` | `Manage how optional analytics behave on this portfolio. Submitting the contact form never requires analytics consent.` | `விருப்பப் பகுப்பாய்வு அமைப்புகளை நிர்வகிக்கவும். தொடர்பு படிவத்தை அனுப்ப பகுப்பாய்வு அனுமதி தேவையில்லை.` | **STALE (`ISS-BILINGUAL-02`)** — still mentions "contact form" after `CR-008` |
| `privacy.analyticsTitle` / `analyticsDescription` | `Non-Essential Analytics (GA4)` / `...Never receives contact form data.` | `அத்தியாவசியமற்ற பகுப்பாய்வு (GA4)` / `...தொடர்பு படிவத் தகவல்கள் ஒருபோதும் அனுப்பப்படாது.` | **STALE (`ISS-BILINGUAL-02` & `ISS-014`)** — GA4 deferred (`CR-007`) & form removed (`CR-008`) |
| `privacy.savePreferences` / `withdrawConsent` / `footerTrigger` | `Save Preferences` / `Withdraw Analytics Consent` / `Privacy Preferences` | `விருப்பங்களைச் சேமி` / `பகுப்பாய்வு அனுமதியைத் திரும்பப் பெறு` / `தனியுரிமை விருப்பங்கள்` | Active |
| `footer.copyright` | `Priyadarshini K. All rights reserved.` | `பிரியதர்ஷினி K. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.` | Active |
| `footer.phaseNote` | `Contact & Privacy Foundation (PORT-006)` | `தொடர்பு & தனியுரிமை அடித்தளம் (PORT-006)` | **STALE (`ISS-BILINGUAL-01`)** — internal `PORT-006` label rendered publicly in footer (`App.tsx` line 66) |
| `public/404.html` | `Page Not Found` / `Return to Portfolio` | *(English only — static HTML)* | Static fallback page (`ISS-BILINGUAL-05`) |

---

## 11. Audit Findings — Untranslated, Missing, Stale & Inconsistent Strings

| Finding ID | Severity | Location | Issue Identified (No Source Edits Applied) |
|---|---|---|---|
| **`ISS-BILINGUAL-01`** | **High** | `footer.phaseNote` (`App.tsx:66`) & `hero.ribbonCaption` | Internal build phase text (`PORT-006` in visible footer; `PORT-007` "scheduled" in `sr-only` hero caption) is still user-facing. Recommend removing `footer.phaseNote` and updating `hero.ribbonCaption` before launch (requires owner authorization). |
| **`ISS-BILINGUAL-02`** | **Medium** | `privacy.modalDescription`, `privacy.analyticsDescription` | Still reference "contact form" in both EN & TA even though `CR-008` replaced the contact form with direct `mailto:` email, and GA4 is deferred (`CR-007`, `ISS-014`). |
| **`ISS-BILINGUAL-03`** | **Medium** | `Header.tsx` (`Services` nav) & `FreelanceSection.tsx` | `Services` (`சேவைகள்`) nav item is disabled (`Planned for upcoming phase`); 6 of 8 confirmed services (`D-057`) appear in `FreelanceSection`, while `Mobile App UI Design` and `Wireframing & Prototyping` are not yet rendered as visible UI text. |
| **`ISS-BILINGUAL-04`** | **Low** | `about.focusSummary` (`ta.ts`) | Tamil paragraph omits the closing availability phrase (`"while remaining open to freelance and full-time opportunities, including remote roles"`) present in English. |
| **`ISS-BILINGUAL-05`** | **Info** | `ta.ts`, `SkillsSection`, `ContactSection`, `public/404.html` | Technical/brand terms (`UI/UX`, `Frontend`, `B.Tech`, `AI`, `PDF`, `GA4`, `K.`, tool & social names) remain in English script inside Tamil copy (standard in tech portfolios; confirm owner preference). `public/404.html` is English-only. |
| **`ISS-BILINGUAL-06`** | **Info** | `en.ts` / `ta.ts` (`contact.fields.*`, `errors.*`, `feedback.*`) | Legacy EmailJS form dictionary keys remain unused in locale files after `CR-008` (non-visible, zero runtime impact; preserved for historical parity). |

---

## 12. Owner Sign-Off Block (`PEND-015`)
- [ ] Owner reviewed English & Tamil copy above.
- [ ] Owner decision on `ISS-BILINGUAL-01` (remove public `PORT-006` footer label & stale `PORT-007` caption).
- [ ] Owner decision on `ISS-BILINGUAL-02`–`ISS-BILINGUAL-05`.
- [ ] Explicit owner approval of Tamil copy for initial launch (`PEND-015`).
