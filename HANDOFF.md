# Implementation Handoff — Portafolio Jhoan Alexander Guevara Adrada

This document is written so a **new Claude Code conversation** can continue this project immediately, without re-reading the prior conversation. Read this file fully before touching any code.

**Project root**: `C:\Users\sopor\Downloads\portafolio\portafolio\`

---

# 1. Current Project Status

- **Roadmap document**: `docs/08_IMPLEMENTATION_ROADMAP.md` (v2.0) — implementation must follow it exactly, phase by phase, never skipping ahead.
- **Current phase**: Phase 5 (Layout) is **implemented and self-reviewed in this conversation, pending the user's explicit approval** before Phase 6 starts.
- **Completed phases**: 1 (Project Initialization), 2 (Theme System), 3 (Data Layer), 4 (Shared UI Components), 5 (Layout — pending approval).
- **Next phase to start**: **Phase 6 — Hero**, only after the user approves Phase 5. Do not start it until the user explicitly says so in the new conversation — this handoff itself is not that approval.
- **Pending phases**: 6 through 17 (see Section 6).
- **Overall status**: foundation, theme engine, content layer, reusable UI library, and the structural layout (Navbar/MainLayout/Footer/VisualThread/ScrollProgress) are done and verified. Zero page sections exist yet — `App.jsx` renders `<MainLayout />` with no children, so `<main>` is currently empty between the Navbar and Footer. No git commits have been made (repo is `git init`'d only); the user never asked for a commit.

---

# 2. Completed Work

## Phase 1 — Project Initialization

**Objectives completed**: clean Vite + React + Tailwind v4 project, folder structure, Design System CSS foundation, tooling (ESLint/Prettier/Git), no UI expected (per roadmap).

**Files created**:
- `docs/00_PROJECT_PHILOSOPHY.md` … `docs/11_DEFINITION_OF_DONE.md` + `docs/VISUAL_BRIEF.md` — moved (renamed, content untouched) from the original `.txt` files.
- `CLAUDE.md` (root) — moved from `CLAUDE.md.txt`.
- `package.json`, `vite.config.js`, `index.html`, `eslint.config.js`, `.prettierrc`, `.gitignore`, `README.md`.
- `src/main.jsx`, `src/App.jsx`, `src/styles/globals.css`.
- `public/favicon.svg`.
- Empty folder skeleton: `src/{assets/{images,illustrations}, components/{layout,sections,ui}, config, constants, data, hooks, styles, utils}`.
- `git init` (no commits).

**Files modified**: none (first phase).

**Important implementation decisions**:
- **Tailwind v4 via `@tailwindcss/vite`** (Decision 06) — no `tailwind.config.js`, no PostCSS config. `@import 'tailwindcss';` in `globals.css`.
- **Design tokens hardcoded directly inside `@theme`** in `globals.css` (colors, font sizes with `clamp()`, radius, shadows, breakpoints), with the Light Theme override in `:root[data-theme='light']`. This is the single source of truth for every visual token — see Section 3.
- **Spacing scale and font-weight scale were NOT redefined** — Tailwind's own defaults already match `04_DESIGN_SYSTEM.md` exactly: `p-1/p-2/p-3/p-4/p-6/p-8/p-12/p-16/p-24/p-32` = 4/8/12/16/24/32/48/64/96/128px, and `font-light/normal/medium/semibold/bold` = 300/400/500/600/700. Documented via a comment in `globals.css`.
- **Motion durations (`--duration-fast/default/slow/max`) are plain CSS custom properties**, not a Tailwind `@theme` namespace — there's no confirmed `--duration-*` Tailwind v4 namespace, so these are consumed directly via `var()` in raw CSS.
- **Fonts self-hosted via `@fontsource`**, importing only the **`latin` subset** (not the full multi-script package) — cut the font CSS from 23 KB to 11 KB. The `latin` subset covers all Spanish diacritics (ñ, á/é/í/ó/ú/ü, ¿¡).
- **No `pages/` or `services/` folder** — simplified `App → Layout → Sections → Components` hierarchy per Decision 07.

**Technical issues found and resolved**: none in this phase.

**Verification performed**: `npm install` (0 vulnerabilities), `npm run build` (clean), `npm run lint` (clean), `npm run dev` tested live in browser — no console errors, no failed network requests. A **separate formal technical review** was done afterward (the user asked for it explicitly) confirming: all doc 04 hex/typography/radius/shadow/duration/breakpoint values match exactly, no legacy Tailwind v3 artifacts, no hardcoded design values outside `globals.css` (except `public/favicon.svg`, which is a static asset that structurally cannot consume CSS variables — flagged and accepted as a necessary exception), light/dark foundations ready for Phase 2. Verdict: **"Phase 1 passes the technical review and no changes are required."**

---

## Phase 2 — Theme System

**Objectives completed**: theme **infrastructure** only (detection, persistence, anti-flash, CSS transition timing). The visual `AppearanceSwitch` component was deliberately **not** built in this phase — see decision below.

**Files created**:
- `src/config/theme.js` — `THEME_STORAGE_KEY = 'portfolio-appearance'`, `THEME_ATTRIBUTE = 'data-theme'`, `THEME_DEFAULT = 'dark'`.
- `src/hooks/useTheme.js` — computes initial theme (localStorage → else `prefers-color-scheme: light` → else dark default), applies `data-theme` to `<html>` and persists on every change via a `useEffect`, returns `{ theme, setTheme, toggleTheme }`.

**Files modified**:
- `index.html` — added an inline, **synchronous, blocking `<script>`** in `<head>` (before `<link rel="icon">`) that duplicates `useTheme`'s initial-theme logic in vanilla JS and sets `data-theme` on `<html>` before first paint (anti-flash). The storage key `'portfolio-appearance'` is **intentionally duplicated** here — an inline pre-mount script cannot `import` an ES module. Comment in both files cross-references the other.
- `src/App.jsx` — now calls `useTheme()` at the root (no destructured return value used, just to activate the hook's sync effect).
- `src/styles/globals.css` — added a `body` transition on `background-color`/`color` using `var(--duration-slow)` (500ms, per Architectural Decision 05: "changing theme should feel like changing the atmosphere of the same room"), wrapped in `@media (prefers-reduced-motion: no-preference)`.

**Important implementation decisions**:
- **`AppearanceSwitch` was NOT built in Phase 2** — even though the roadmap's Phase 2 task list literally says "Configure AppearanceSwitch," Phase 4's task list also names it explicitly among the shared component library (Button, Card, Badge...). Initial interpretation: Phase 2 = infrastructure, Phase 4 = the actual visual component. **The user confirmed this interpretation was correct** after Phase 2 was reported complete. This is now settled and must not be revisited.
- Theme detection only runs once on mount (per Architectural Decision 04: "on the first visit"); there's no live-listening to OS theme changes while the tab stays open — that behavior isn't required by the spec.

**Technical issues found and resolved**: none.

**Verification performed**: `npm run lint`/`build` clean. Live browser verification via direct DOM/localStorage manipulation (no UI control existed yet to click):
1. Default state → `data-theme="dark"`, computed `background-color: rgb(7,11,20)` = `#070B14` exact.
2. Cleared localStorage + emulated OS `prefers-color-scheme: light` + reload → `data-theme="light"` detected correctly, computed colors matched `#F8FAFC`/`#0F172A` exactly, no flash observed.
3. Forced `localStorage = 'dark'` while OS emulated light + reload → stored preference correctly overrode OS preference (persistence confirmed).
Full Definition of Done Theme System checklist passed.

---

## Phase 3 — Data Layer

**Objectives completed**: all portfolio content extracted into `src/data/`, app behavior constants into `src/constants/`, app settings into `src/config/` — zero hardcoded content in components (verified — `App.jsx` unchanged from Phase 2).

**Files created** (9 files, exactly the roadmap's Phase 3 list, distributed to their correct folder per `07_FRONTEND_ARCHITECTURE.md`'s folder responsibilities — the roadmap lists them together but the architecture doc separates them):
- `src/data/profile.js` — exports `profile` (fullName, professionalIdentity, professionalGoal, academicProgram, institution, currentStatus, location, coreMessage) and `hero` (narrativeFragments array for the staggered reveal, name, introduction as an array of 3 complete sentences, primaryCta: `'Ver proyectos'`, secondaryCta: `'Descargar CV'`).
- `src/data/about.js` — `about.story` (5 sentences), `about.philosophy` (5 sentences), `about.values` (5 items), `about.languages` (Español/Inglés with notes).
- `src/data/skills.js` — `skillCategories` (Frontend/Backend/Bases de datos/Herramientas, 4 categories), `exploring` (Cloud/DevOps/Testing + intro/note), `currentlyLearning` (8 technologies + intro/note — **imported by `future.js`, see below**), `artificialIntelligence` (summary/goals/principle).
- `src/data/projects.js` — array with **one** project object: `id: 'health-center-management-system'`, `name: 'Sistema de Gestión de Centro de Salud'` (translated to Spanish from the doc's English section heading, id kept English/kebab-case), businessProblem/solution/impact/technologies/`githubUrl` (temporary → `https://github.com/UltraPez`)/`githubIsTemporary: true`/`githubNote`/`demoUrl: null`/`learning{intro,points,closing}`.
- `src/data/timeline.js` — `intro` + `milestones` (6 entries, each `{id, title, description}`), no dates/icons (not given by the source doc, not invented).
- `src/data/future.js` — **imports** `profile.academicProgram`/`profile.institution` from `profile.js` and `currentlyLearning` from `skills.js` instead of duplicating them (see "never duplicate data" decision below); exports `academicStage`, `currentLearning` (technologies array + its own distinct note), `professionalObjective`, `careerDirection`.
- `src/data/social.js` — `email`, `github`, `linkedin`, **`resumeUrl: null`**.
- `src/constants/navigation.js` — `NAVIGATION_ITEMS`: 6 items (Inicio/Mi historia/Lo que he aprendido/Lo que he construido/Hacia dónde voy/Hablemos → sectionId hero/about/skills/projects/future/contact). Trayectoria intentionally absent (Architectural Decision 11).
- `src/config/site.js` — **minimal**: `LANGUAGE = 'es'`, `LOCALE = 'es-CO'` only.

**Files modified**: none.

**Important implementation decisions**:
- **Reassembled fragmented sentences.** `docs/09_PORTFOLIO_DATA.md` is written with a line break after nearly every comma/conjunction (an artifact of the source file's own formatting, not intentional content structure). Every data file reconstructs the text as complete grammatical sentences, not the raw line-broken fragments.
- **No duplicated data across files** (`07_FRONTEND_ARCHITECTURE.md`: "Never duplicate data"), even though the architecture doc itself assigns "Currently Learning" to both `skills.js` and `future.js`, and academic info to both `profile.js`/`about.js` and `future.js`. Resolution: `future.js` imports the shared values from `skills.js`/`profile.js` rather than re-typing strings; each file still gets its own distinct contextual note where the source doc actually differs.
- **Project name translated to Spanish.** `docs/09_PORTFOLIO_DATA.md`'s section heading "Health Center Management System" is in English but every other word of that section is Spanish, and CLAUDE.md's Spanish-only UI rule includes "Titles." Translated to "Sistema de Gestión de Centro de Salud"; kept an English `id` for code use per naming conventions.
- **No phone number.** An earlier draft of `09_PORTFOLIO_DATA.md` (seen mid-conversation, v3.0) had a phone field; the frozen v4.0 does not. Excluded per "discard assumptions from previous document versions."
- **`resumeUrl: null`, no placeholder PDF.** Earlier in the conversation (before the spec freeze) the user had asked for a temporary placeholder PDF; the frozen `09_PORTFOLIO_DATA.md` v4.0 explicitly overrides that: "El botón de descarga solo debe mostrarse cuando exista una versión pública del CV." The frozen doc wins. **Any component that renders a CV download button must conditionally hide it when `social.resumeUrl` is falsy — do not invent a placeholder link.**
- **`config/site.js` kept minimal on purpose** — does not derive a site title/name from `profile.js`, to keep the Configuration layer free of portfolio content (per `07_FRONTEND_ARCHITECTURE.md`: "Configuration... Never portfolio content"). `index.html`'s static `<title>`/meta description (written correctly in Phase 1) were left as-is; not touched in Phase 3 since editing `index.html` further would exceed the literal scope of "create and populate the data layer."

**Technical issues found and resolved**: none — all 9 modules were verified to import and cross-reference correctly (Node ESM smoke test), no circular import issues.

**Verification performed**: `npm run lint`/`build` clean. Node script imported every data module directly and printed key counts/values to confirm correctness (e.g., `future.currentLearning.technologies.length === 8` sourced via `skills.js`). Live dev server checked for console errors (none) and network errors (none).

---

## Phase 4 — Shared UI Components

**Objectives completed**: the full reusable UI library, including the visual `AppearanceSwitch` (confirmed by the user to belong here, not Phase 2). No page sections were built.

**Files created** — 11 components in `src/components/ui/`:
- `Button.jsx` — variants primary/secondary/ghost/danger, sizes sm/md/lg, states incl. loading (`Loader2` spin icon), polymorphic (renders `<a>` if given an `href` prop, with `target="_blank" rel="noopener noreferrer"` auto-applied for external URLs).
- `Card.jsx` — variants default/glass/elevated/featured. Comment documents that `glass` must stay restricted to overlay-style use (nav/AppearanceSwitch/floating panels per doc 04), never a general content-card style.
- `Badge.jsx`, `Chip.jsx` — static display components (Chip used for technology stacks — text only, never logos, per doc 04).
- `SectionTitle.jsx` — eyebrow (optional) + title (h2 default) + description (optional).
- `Container.jsx` — max-width 1200px, responsive horizontal padding aligned to doc 04's breakpoints.
- `Divider.jsx` — semantic `<hr>`.
- `Tooltip.jsx` — shows on **both** hover and keyboard focus, `aria-describedby` links the real trigger element to the tooltip text, `role="tooltip"`.
- `Modal.jsx` — see "Modal implementation" decision below for the full story; portal to `document.body`, focus trap (Tab/Shift+Tab wrap), closes on Escape/backdrop-click, restores focus to the trigger, locks `body` scroll, `role="dialog"` + `aria-modal` + `aria-labelledby`.
- `SocialButton.jsx` — circular icon-only link, `aria-label` + `title`.
- `AppearanceSwitch.jsx` — the premium segmented control: pill shape, glass surface (`bg-surface/10 backdrop-blur-lg`), animated sliding indicator (`motion.span` with `layoutId="appearance-indicator"`), Lucide `Sun`/`Moon` icons, labels **"Claro"/"Oscuro" hardcoded directly in the component** (not `data/` — these are UI chrome intrinsic to the component per doc 06, not portfolio content), `role="radiogroup"` + `aria-checked`, built on top of `useTheme` (Phase 2) and `useReducedMotion` (new this phase).

**Supporting files created** (only because Phase 4 components genuinely needed them — see Section 4 for full justification):
- `src/utils/cn.js` — small `classnames`-style className joiner (no new dependency added; pure utility function).
- `src/hooks/useReducedMotion.js` — reads/subscribes to `prefers-reduced-motion: reduce`, returns a boolean. Nothing more.
- `src/constants/motion.js` — `DURATION_FAST = 0.15`, `DURATION_DEFAULT = 0.25`, `DURATION_SLOW = 0.5` (seconds), for `motion/react`'s numeric `transition={{ duration }}` prop.

**Files modified**:
- `src/styles/globals.css` — added `--color-on-primary` token (fixed dark-text value used on the primary-accent background, per doc 04's button color rule: primary buttons always use dark text, never white, in both themes).
- `src/App.jsx` — temporarily held a manual QA harness rendering every component for live browser testing, then **reverted to the exact minimal Phase-1/2 shell** (`useTheme(); return <div className="min-h-screen bg-background text-text" />;`) before the phase was reported done. **Confirm this is still the current state before starting Phase 5** — `App.jsx` should have no component imports beyond `useTheme`.

**Important implementation decisions**: see Section 4 — this phase's decisions are substantial enough that the user asked for (and received) a dedicated justification round on two of them. Summary list:
- `AppearanceSwitch` built here (not Phase 2) — user-confirmed.
- `Icon`, `Tag`, `Pill`, `ScrollProgress`, `VisualThread` **not** built — `Icon` unnecessary (Lucide used directly), `Tag`/`Pill` absent from the roadmap's literal Phase 4 task list with no distinct spec from Badge/Chip, `ScrollProgress`/`VisualThread` explicitly belong to Phase 5.
- `useReducedMotion` and `constants/motion.js` justified in detail — see Section 4.
- Modal rewritten away from `AnimatePresence` — see Section 4.
- CSS transition scope narrowed on Button/Card/SocialButton/AppearanceSwitch/Modal's close button — see Section 4 ("Theme transition fix").

**Technical issues found and resolved**:
1. **CSS transition "stuck color" issue** — with `transition-all`/`transition-colors`, when a color changes only because an *ancestor's* CSS custom property changed (exactly the theme-switch scenario: `bg-primary` resolves to a different `var()` value when `data-theme` flips on `<html>`), the test browser's `getComputedStyle` reported the **old** color indefinitely. Reproduced and confirmed via `element.style.transition = 'none'` immediately revealing the correct value. **Fix**: narrowed `transition-property` to `transform, box-shadow` only on `Button`, `Card`, `SocialButton`, `AppearanceSwitch`'s option buttons, and `Modal`'s close button — colors now change instantly (no animation) instead of getting stuck; `transform`/`box-shadow` (the two hover effects doc 04 actually requires) still animate. **Important caveat**: while investigating a similar symptom on `Tooltip`'s opacity (unrelated to theme colors — a local React-state class toggle), the same "stuck" `getComputedStyle` behavior appeared, and `computer{action:"screenshot"}` failed with *"the page is not compositing frames"* — meaning this browser tab isn't visually rendering in this session. **This means the root cause may be partly or wholly a testing-environment artifact** (a non-compositing page can make `getComputedStyle` report stale values mid-transition) rather than a genuine cross-browser bug. The fix was kept regardless because it's safe and still fully doc-04-compliant either way, but **this should be visually re-confirmed in a real, actively-rendered browser tab at some point** — it was never done in this conversation.
2. **`Modal`'s `AnimatePresence` never unmounted the closed modal.** Confirmed definitively (not ambiguous like #1) via an `onExitComplete` diagnostic callback that **never fired**, even after waiting 2+ seconds. The closed modal stayed in the DOM at `opacity: 0` — invisible but still focusable/tabbable, a genuine accessibility defect regardless of the compositing question. **Fix**: rewrote `Modal.jsx` to stop relying on `AnimatePresence`'s exit-completion detection entirely. Mount/unmount is now driven directly by the `isOpen` prop plus a plain `setTimeout` matching the fade duration; the "start closing" state transition uses React's documented "adjust state during render" pattern (comparing `isOpen` against a `prevIsOpen` state on every render) rather than a synchronous `setState` inside a `useEffect`, specifically to satisfy the `react-hooks/set-state-in-effect` ESLint rule (which the naive effect-based version tripped). Verified robust across 3 full open/close cycles, via Escape, via backdrop click, and confirmed clicking inside the panel does **not** close it.

**Verification performed**: `npm run lint`/`build` clean (final build: CSS 22.81 KB / JS 190.92 KB gzip 60.17 KB — App.jsx has zero component imports at build time since nothing is wired up yet beyond `useTheme`, so this size is essentially fixed cost). Extensive live browser testing: theme toggled multiple times with exact computed-hex verification against doc 04 for both themes across Button/Card/AppearanceSwitch/body; Modal opened/closed 3 times via all three interaction paths with focus-trap (Tab wrap) and ARIA verified; Tooltip verified via keyboard focus. Console and network clean on a fresh tab after reverting `App.jsx`.

---

## Phase 5 — Layout

**Objectives completed**: Navbar, MainLayout, Footer, VisualThread, ScrollProgress, and the `useScrollSpy` hook — the application's structural foundation, per `docs/06_COMPONENT_SPECIFICATION.md` and `docs/08_IMPLEMENTATION_ROADMAP.md` Phase 5. `App.jsx` now renders `<MainLayout />`; still no page sections (Phase 6+).

**Files created**:
- `src/components/layout/Navbar.jsx` — fixed header (`h-16`, glass surface: `bg-background/70 backdrop-blur-lg`), developer name as a brand link back to `#hero`, desktop nav from `NAVIGATION_ITEMS` with active-section highlight (`aria-current`), `AppearanceSwitch` wired in, mobile hamburger toggle (Lucide `Menu`/`X`) driving a CSS-grid collapsible panel (`grid-rows-[0fr]` ↔ `grid-rows-[1fr]`, see technical issue #1 below), duplicate nav + `AppearanceSwitch` inside that panel for mobile.
- `src/components/layout/Footer.jsx` — developer name + identity line, quick navigation (reuses `NAVIGATION_ITEMS`), social links (email/GitHub/LinkedIn via `SocialButton`), dynamic copyright (`new Date().getFullYear()`), Back To Top button.
- `src/components/layout/MainLayout.jsx` — renders `ScrollProgress`, `VisualThread`, `Navbar`, `<main className="pt-16">{children}</main>`, `Footer` in order. `pt-16` matches Navbar's fixed `h-16` so future sections never sit underneath it.
- `src/components/layout/VisualThread.jsx` — Decision 14's continuous accent line: a static low-opacity base (`--color-border-strong`) plus a `motion/react` `scaleY` overlay bound to `useScroll().scrollYProgress` (brand accent, `bg-primary/25`), fixed at `left-6`/`xl:left-10`, hidden below `lg` (1024px) so it never crosses narrow, text-heavy mobile content. `aria-hidden="true"`, `pointer-events-none` — it's narrative, not content. Static (no `scaleY` binding) when `useReducedMotion()` is true, per doc 07 "Visual Thread becomes static."
- `src/components/ui/ScrollProgress.jsx` — thin fixed top bar (`h-1`, `bg-primary`), `scaleX` bound directly to `useScroll().scrollYProgress`. Not gated behind Reduced Motion: it's a direct reflection of scroll position (like a native scrollbar thumb), not an autoplaying/decorative animation.
- `src/components/ui/GithubIcon.jsx`, `src/components/ui/LinkedinIcon.jsx` — see "GitHub/LinkedIn icons" decision below.
- `src/hooks/useScrollSpy.js` — `IntersectionObserver`-based hook, takes an array of section ids, returns the currently active id (or `null` if none of those ids exist in the DOM yet — true today, since no sections are built).
- `src/utils/scroll.js` — `scrollToSection(sectionId)` and `scrollToTop()`, both reduced-motion-aware (`window.matchMedia('(prefers-reduced-motion: reduce)')` decides `'smooth'` vs `'auto'`). Matches the `scrollToSection()` example function named explicitly in `07_FRONTEND_ARCHITECTURE.md`'s Naming Convention section.
- `src/constants/layout.js` — `NAVBAR_HEIGHT = 64` (mirrors Navbar's `h-16`), `SCROLL_OFFSET_GAP = 24`. Consumed by `utils/scroll.js` to offset scroll targets under the fixed navbar. Same "duplicated but justified" reasoning as `constants/motion.js` (Phase 4).
- `.claude/launch.json` — dev-server preview config for this session's working directory (`npm run dev`, port 5173). **A future session may need to recreate this** if its working directory differs; see Section 8.

**Files modified**:
- `src/App.jsx` — now renders `<MainLayout />` inside the existing `min-h-screen bg-background text-text` div, still calling `useTheme()` at the root. No section content yet.

**Important implementation decisions**:
- **GitHub/LinkedIn icons.** `lucide-react` v1.28.0 (installed) ships no brand icons at all (confirmed by enumerating the package's exports — `Github`/`Linkedin` don't exist, flagged as an open question in the Phase 4 handoff). **Asked the user directly**; they chose hand-drawn inline SVG marks over generic Lucide stand-ins or a text-only fallback. `GithubIcon.jsx`/`LinkedinIcon.jsx` use the standard public octocat/"in" mark paths, same 24×24 canvas and `size`/`className`/`...props` contract as every Lucide icon `SocialButton` already calls, so they drop into `SocialButton`'s existing `icon={Icon}` prop with zero changes to that component. Not "mixing icon libraries" in the sense doc 06 warns against — Lucide has zero coverage for these two marks, so nothing is being chosen over a Lucide equivalent.
- **Navbar brand text.** Doc 06's Navbar responsibilities list doesn't mention a logo/brand element, only nav + AppearanceSwitch + active-highlight + mobile collapse + smooth scroll + accessibility. Added `profile.fullName` as a plain text link back to `#hero` anyway — a persistent identity anchor is standard, expected navbar UX, doesn't contradict any documented rule, and reinforces doc 05's Content Hierarchy ("Identity" is the top primary item) at every scroll position. Sourced entirely from existing `data/profile.js` — nothing invented.
- **Navbar height fixed at `h-16` (64px) on every breakpoint**, not responsive. 64px is on the doc 04 spacing scale (80px, a common "compact navbar" value, is not — 64 or 96 were the only scale-legal options, and 96px felt closer to "excessive vertical space", which doc 06 explicitly forbids for Navbar). Keeping it non-responsive avoids extra complexity in the `NAVBAR_HEIGHT` scroll-offset math.
- **Back To Top lives only in the Footer**, not as a separate floating button. Doc 05 Section 08 (Footer) explicitly lists "Back To Top Action" as Footer content; no other document calls for a persistent floating back-to-top control, so one wasn't invented.
- **Mobile menu accessibility (`inert`).** The collapsible panel technique (CSS grid `0fr`↔`1fr`) keeps the closed panel in the DOM at zero height so it can animate open — but that means its links stayed keyboard-focusable and screen-reader-visible while visually collapsed, a real defect caught during this phase's own browser testing (found via `read_page`'s accessibility-tree dump showing duplicate nav links even while the menu was closed). **Fix**: `inert={!isOpen}` on the panel (React 19 supports `inert` as a real boolean DOM prop). Verified via direct DOM `.focus()` calls: while closed, focusing a link inside the panel is silently rejected (`document.activeElement` stays `<body>`); once opened, focus works normally. This is the correct native-platform fix — no manual tabindex/aria-hidden juggling needed.
- **`useScrollSpy` returns `null` today.** No section exists in the DOM yet with ids matching `NAVIGATION_ITEMS`' `sectionId`s, so the hook's `IntersectionObserver` has nothing to observe and it never sets an active id — confirmed this doesn't throw or warn. It will start working automatically once Phase 6+ sections render `<section id="hero">` etc.; no changes to the hook itself should be needed.
- **`scrollToSection`/nav links degrade gracefully today.** Every nav `<a href="#sectionId">` still has a real `href` (so it's a valid link even with JS disabled or before sections exist); the `onClick` handler calls `event.preventDefault()` and `scrollToSection()`, which itself no-ops (`if (!target) return`) when the target id isn't in the DOM yet. Confirmed via live testing: clicking a nav link today changes nothing (no crash, no hash change), exactly as expected until real sections exist.

**Technical issues found and resolved**:
1. **Mobile menu `inert` accessibility bug** — see decision above. Confirmed fixed via direct DOM focus testing (not just visual inspection).
2. **CSS grid `grid-template-rows` collapse animation doesn't visually resolve in this session's non-compositing browser tab.** Same root cause category as the Phase 4 "stuck color" issue: `computer{action:"screenshot"}` fails with "the page is not compositing frames" in this environment, and `getComputedStyle` on the animated `grid-template-rows` property kept reporting `0px` even after the `isOpen` class flipped to `grid-rows-[1fr]` and `aria-expanded`/`inert` updated correctly. **Isolated the cause**: setting `grid-template-rows: 1fr` directly via inline style with `transition: none` (bypassing the animated class swap entirely) correctly resolved to the full content height (445px in the test case) — proving the CSS technique itself is correct and the failure is specific to the *transition* not resolving in a non-compositing tab, not a logic bug. Kept the implementation as-is (it's standard, correct CSS); **flagging again, as Phase 4 did, that a real visual re-confirmation in an actively-rendered browser would be worthwhile but is not blocking.**

**Verification performed**: `npm run lint`/`npm run build` clean (build: CSS 25.76 KB gzip 5.63 KB / JS 332.57 KB gzip 106.84 KB — the JS jump from Phase 4's 190.92 KB is `motion/react`'s `useScroll` scroll-tracking code, newly pulled in by VisualThread/ScrollProgress). Live dev server testing via DOM/JS inspection (see technical issue #2 for why not via screenshot): confirmed no console errors and no failed network requests; confirmed desktop (1280px) shows one nav+AppearanceSwitch instance with the mobile panel correctly `inert`-excluded; confirmed mobile (375px) shows the hamburger, hides desktop nav, and the mobile panel's `inert` toggles correctly on open/close with real `.focus()` verification; confirmed theme switching still works end-to-end (`data-theme` attribute, `localStorage['portfolio-appearance']`, and the `--color-background` CSS variable all updated correctly — computed `background-color` itself is subject to the same stale-value artifact as technical issue #2, not a new bug); confirmed nav link clicks don't change `location.hash` and close the mobile menu; confirmed Footer's Back To Top button calls `scrollTo` correctly (page had no scrollable height to verify visually, since no sections exist yet); confirmed VisualThread/ScrollProgress render and respond to the `lg`/`xl` breakpoints correctly via `getComputedStyle` checks.

---

# 3. Current Architecture

## Folder structure (current, matches `07_FRONTEND_ARCHITECTURE.md` exactly)

```
portafolio/
├── docs/                          # 12 frozen spec files — NEVER edit
├── CLAUDE.md                      # project instructions — NEVER edit
├── HANDOFF.md                     # this file
├── README.md
├── public/
│   └── favicon.svg
├── index.html                     # lang="es", anti-flash theme script in <head>
├── vite.config.js
├── eslint.config.js
├── .prettierrc
├── .gitignore
├── package.json / package-lock.json
└── src/
    ├── main.jsx                   # createRoot, font imports, globals.css import
    ├── App.jsx                    # calls useTheme(), renders <MainLayout /> (no sections passed yet)
    ├── assets/
    │   ├── images/                # empty
    │   └── illustrations/         # empty
    ├── components/
    │   ├── layout/                # Navbar, Footer, MainLayout, VisualThread — Phase 5
    │   ├── sections/               # empty — Phase 6+
    │   └── ui/                    # 14 components, see Section 2 Phase 4 + 5
    ├── config/
    │   ├── theme.js                # THEME_STORAGE_KEY, THEME_ATTRIBUTE, THEME_DEFAULT
    │   └── site.js                 # LANGUAGE, LOCALE
    ├── constants/
    │   ├── navigation.js           # NAVIGATION_ITEMS
    │   ├── motion.js                # DURATION_FAST/DEFAULT/SLOW (seconds, mirrors globals.css)
    │   └── layout.js                # NAVBAR_HEIGHT, SCROLL_OFFSET_GAP
    ├── data/
    │   ├── profile.js               # profile, hero
    │   ├── about.js                 # about (story/philosophy/values/languages)
    │   ├── skills.js                # skillCategories, exploring, currentlyLearning, artificialIntelligence
    │   ├── projects.js              # projects[] (1 project)
    │   ├── timeline.js              # timeline (intro + 6 milestones)
    │   ├── future.js                # future (imports from profile.js + skills.js)
    │   └── social.js                # social (resumeUrl: null)
    ├── hooks/
    │   ├── useTheme.js
    │   ├── useReducedMotion.js
    │   └── useScrollSpy.js          # Phase 5 — IntersectionObserver-based active-section tracking
    ├── styles/
    │   └── globals.css              # THE Design System entry point — see below
    └── utils/
        ├── cn.js
        └── scroll.js                 # Phase 5 — scrollToSection(), scrollToTop()
```

No `pages/` folder, no `services/` folder (Architectural Decision 07 — do not add either unless the user explicitly changes this).

## Theme system

- **Default**: dark. **Detection**: on first visit only (no stored preference), reads `prefers-color-scheme: light`; anything else → dark.
- **Persistence**: `localStorage['portfolio-appearance']` (key defined once, in `src/config/theme.js`, and duplicated as a literal string only in `index.html`'s inline anti-flash script — that duplication is unavoidable, see Section 2 Phase 2).
- **Anti-flash**: synchronous inline `<script>` in `index.html`'s `<head>`, runs before first paint, sets `<html data-theme="...">`.
- **React-side sync**: `src/hooks/useTheme.js` — `{ theme, setTheme, toggleTheme }`. Called once at the root in `App.jsx` (`useTheme();`, return value unused there) to keep the DOM attribute + localStorage in sync with React state going forward. **Any component that needs to read or change the theme should call `useTheme()` directly** (e.g. `AppearanceSwitch` does).
- **CSS**: `src/styles/globals.css` defines every dark-theme color inside `@theme { ... }` (these become the default `:root` values), and every light-theme override inside `:root[data-theme='light'] { ... }` (same property names, different hex values — **only colors differ, nothing else**). `body` has a 500ms `background-color`/`color` transition (guarded by `prefers-reduced-motion`) for the "atmosphere change" feel.
- **`AppearanceSwitch` is now rendered in the Navbar** (both the desktop bar and the mobile collapsible panel), per doc 06 ("Display AppearanceSwitch" is a Navbar responsibility). Wired in during Phase 5.

## Data layer

All portfolio content lives in `src/data/*.js` as plain exported objects/arrays — no JSX, no UI logic. See Section 2 Phase 3 for the full file-by-file content summary. **Components must never hardcode portfolio content** — always import from `data/`. Two cross-file imports exist by design to avoid duplication: `future.js` imports from `profile.js` and `skills.js`.

## Configuration layer (`src/config/`)

App-level settings only, never portfolio content: `theme.js` (storage key/attribute/default), `site.js` (language/locale). If more app-level settings are needed later (external URLs, etc. — doc 07 mentions `language.js` as a possible future file), follow the same "settings, not content" boundary.

## Constants layer (`src/constants/`)

Immutable, implementation-facing values, never portfolio content: `navigation.js` (nav items), `motion.js` (JS-side animation durations). Doc 07 also anticipates `breakpoints.js` and `links.js` here eventually — **neither exists yet**; only create them when a real consumer needs them (same principle applied throughout: don't build ahead of need).

## Shared UI components (`src/components/ui/`)

14 components — Button, Card, Badge, Chip, SectionTitle, Container, Divider, Tooltip, Modal, SocialButton, AppearanceSwitch (Phase 4), plus ScrollProgress, GithubIcon, LinkedinIcon (Phase 5). Full detail in Section 2 Phases 4–5. All consume only Tailwind utility classes backed by the `@theme` tokens (no hardcoded hex/px anywhere in component files — verified by grep during reviews).

## Layout components (`src/components/layout/`)

4 components, all Phase 5 — Navbar, Footer, MainLayout, VisualThread. Full detail in Section 2 Phase 5. `MainLayout` is the only one `App.jsx` imports directly; `App.jsx` currently renders `<MainLayout />` with no children, so `<main>` is empty until Phase 6+ sections exist.

## Custom hooks (`src/hooks/`)

- `useTheme()` — theme engine (Phase 2).
- `useReducedMotion()` — returns boolean, subscribes to live OS preference changes (Phase 4). See Section 4 for why this exists now and not later.
- `useScrollSpy(sectionIds)` — `IntersectionObserver`-based active-section tracking (Phase 5). Returns `null` until real `<section id="...">` elements exist in the DOM (Phase 6+); confirmed this doesn't throw or warn in the meantime.

## Utility functions (`src/utils/`)

- `cn.js` — className-joining helper used by every `ui/` component that accepts a `className` override prop. No third-party dependency added for this.
- `scroll.js` — `scrollToSection(sectionId)` / `scrollToTop()` (Phase 5), both reduced-motion-aware. Named explicitly as an example in `07_FRONTEND_ARCHITECTURE.md`'s Naming Convention section.

---

# 4. Important Implementation Decisions

Decisions not obvious from the specification, in the order the user asked about them:

### `useReducedMotion`
A 16-line hook that does exactly one thing: reads `window.matchMedia('(prefers-reduced-motion: reduce)').matches` on mount and subscribes to live changes, returning a plain boolean. It has **no side effects** — it doesn't touch the DOM, doesn't skip/alter any animation itself. It is a pure read-only sensor; the *behavior* (what a component does with that boolean) is entirely up to the consumer. This is why it does **not** anticipate Phase 13 ("Implement Reduced Motion behavior") — Phase 13's actual work (auditing/adjusting the Hero sequence, Visual Thread, and section-entrance animations, none of which exist yet) is completely untouched. It was built in Phase 4 because `Modal` and `AppearanceSwitch` already have their own animations in this phase and doc 06's baseline "Shared Component Rules" require Reduced Motion support unconditionally (not deferred), and because `07_FRONTEND_ARCHITECTURE.md` names `useReducedMotion()` explicitly among the three "Expected hooks," alongside `useTheme()` — it's named infrastructure, not an invention.

### `constants/motion.js`
Three constants (`DURATION_FAST/DEFAULT/SLOW` = 0.15/0.25/0.5, in seconds) that numerically mirror `globals.css`'s `--duration-fast/default/slow` CSS variables. This **is** a literal duplication — acknowledged directly in a comment in the file. It is not a "single source of truth" violation because the actual source of truth is `docs/04_DESIGN_SYSTEM.md`'s documented values (150/250/500/700ms, a closed and stable set); both `globals.css` and `constants/motion.js` are independent, faithful transcriptions of those same documented numbers into the syntax their respective consumer needs — exactly like Tailwind's `@theme` block already transcribes doc 04's hex colors directly rather than "reading" them from elsewhere. The duplication is necessary because `motion/react`'s `transition={{ duration }}` prop needs a plain JS number, evaluated synchronously during React's render phase; reading `getComputedStyle().getPropertyValue('--duration-fast')` at runtime would return a string requiring parsing, force a style recalc on every render of every animated component, and be fragile before CSS has loaded. `07_FRONTEND_ARCHITECTURE.md` itself anticipates this split (CSS handles hover/focus/opacity/color, `motion/react` handles narrative sequences/Visual Thread/presence — two different runtime mechanisms). Building a token-codegen pipeline to avoid the duplication would be exactly the "unnecessary complexity/dependency" the project philosophy explicitly warns against, for 3 numbers that doc 04 treats as fixed rules ("never exceed 700ms"). The file's existence and purpose is also explicitly named in `07_FRONTEND_ARCHITECTURE.md`'s `constants/` examples. **If `docs/04_DESIGN_SYSTEM.md`'s duration values are ever revised, both `globals.css` and `constants/motion.js` must be updated together** — there is no automated sync.

### Modal implementation
Originally built with `motion/react`'s `AnimatePresence` (the idiomatic pattern for animated mount/unmount). Found, via a diagnostic `onExitComplete` console log, that the exit-completion callback **never fired** — the closed modal stayed in the DOM at `opacity: 0`, invisible but still focusable/tabbable (confirmed via checking `document.querySelectorAll('[role="dialog"]')` still returned the node 2+ seconds after closing, and via Tab-key testing). This is a real accessibility defect independent of any testing-environment concerns. Rewrote the component to stop depending on `AnimatePresence`'s exit tracking: mounting is now driven directly by the `isOpen` prop; a `closing` boolean (adjusted **during render**, comparing `isOpen` to a `prevIsOpen` state — React's documented pattern for "reacting to a prop change," not inside a `useEffect`) triggers a `setTimeout` matching `DURATION_DEFAULT` before actually unmounting. The render-time-adjustment pattern was specifically needed to satisfy ESLint's `react-hooks/set-state-in-effect` rule, which flagged the more obvious effect-based version. Verified robust across multiple open/close cycles via Escape, backdrop click, and the close button; confirmed a click inside the panel does not close it (`stopPropagation`); confirmed the focus trap (Tab wraps back to the sole focusable element) and focus restoration to the trigger element on close.

### Theme transition fix (CSS "stuck color" issue)
See Section 2 Phase 4, technical issue #1, in full. Short version: `transition-all`/`transition-colors` combined with a color that only changes because an ancestor's CSS variable changed (the theme-switch case) caused `getComputedStyle` to report the old color indefinitely in this session's test browser; `transition: none` immediately proved the underlying value was correct. Fixed by narrowing `transition-property` to `transform, box-shadow` only on the affected components, letting color/background/border snap instantly instead of animating. **Important**: this may be partly a testing-environment artifact (the browser pane in this session reported "the page is not compositing frames," which can make `getComputedStyle` unreliable during active CSS transitions) rather than a universal cross-browser bug — this was flagged transparently to the user and the fix was kept regardless because it's safe and still fully doc-04-compliant. **A real visual re-confirmation in an actively-rendered browser has not been done and would be worthwhile at some point**, though it is not blocking.

### Other decisions worth knowing
- **`AppearanceSwitch` belongs to Phase 4, not Phase 2** — user-confirmed explicitly; do not move it or rebuild it elsewhere.
- **`Icon`, `Tag`, `Pill`, `ScrollProgress`, `VisualThread` were not built in Phase 4.** `Icon` is unnecessary (Lucide icons are used directly everywhere). `Tag`/`Pill` appear in doc 06's shared-component inventory but not in doc 08's literal Phase 4 task list and have no spec distinguishing them from `Badge`/`Chip` — left unbuilt until a real, distinct need appears. `ScrollProgress` and `VisualThread` are explicitly Phase 5 (Layout) components per doc 07/08 — **do not build these before Phase 5**.
- **`lucide-react` v1.28.0 (the installed version) does not export brand icons like `Github`/`Linkedin`.** This didn't affect any real component (icons are passed in as props), but it will matter in Phase 5 (Footer) and Phase 12 (Contact) when picking icons for GitHub/LinkedIn links — check what's actually exported by the installed version before assuming an icon name exists.
- **`resumeUrl` is `null` in `data/social.js`.** Any component that renders a "Descargar CV" button (Hero, Contact) must conditionally render/hide it based on this being truthy — never fabricate a placeholder link. This overrides an earlier, pre-freeze conversation agreement to use a placeholder PDF; the frozen `09_PORTFOLIO_DATA.md` v4.0 explicitly requires hiding the button until a real CV exists.
- **Project GitHub link is temporary** (`projects[0].githubUrl` points at the developer's profile, not a project-specific repo) and `projects[0].githubIsTemporary`/`githubNote` exist so a future component can optionally communicate that, though nothing currently reads those two fields.

---

# 5. Current Validation Status

Re-confirmed immediately before writing this handoff (not from memory):

- **`npm run lint`** → clean, zero errors/warnings.
- **`npm run build`** → clean, builds in ~0.3s. Output: `dist/assets/index-*.css` 25.76 KB (gzip 5.63 KB), `dist/assets/index-*.js` 332.57 KB (gzip 106.84 KB — up from Phase 4's 190.92 KB because `motion/react`'s `useScroll` scroll-tracking is now pulled in by VisualThread/ScrollProgress), plus self-hosted `latin`-subset font files.
- **`npm run dev`** → verified via DOM/JS inspection in this session's browser tool (screenshot/`computer` actions don't work here — see known issue #1 below); console and network clean.

**Known issues remaining**:
1. Neither the Phase 4 CSS "stuck color" transition issue nor Phase 5's CSS grid `grid-template-rows` collapse-animation issue is 100% conclusively diagnosed as a real cross-browser bug vs. a testing-environment (non-compositing tab) artifact — see Section 4 (Phase 4 and Phase 5 "Technical issues found and resolved"). Both fixes are safe/correct either way (verified via direct DOM manipulation bypassing the transition), but **a real, visually-rendered browser spot-check has never been done in any session so far** and would be worthwhile once real page sections exist to look at.
2. ~~`lucide-react` v1.28.0 doesn't export `Github`/`Linkedin` icon names~~ — **resolved in Phase 5**: `GithubIcon.jsx`/`LinkedinIcon.jsx` (custom inline SVG marks, user-approved) are used wherever Footer/Contact need those two icons.

No other known issues. Everything currently in the repo has been built, linted, built (production), and manually tested in a live dev server.

---

# 6. Remaining Roadmap

In order, per `docs/08_IMPLEMENTATION_ROADMAP.md` — **do not skip any**:

- ~~Phase 5 — Layout~~ — implemented this session, **pending user approval**. Navbar, MainLayout, Footer, VisualThread, ScrollProgress, `useScrollSpy`, `utils/scroll.js` all done — see Section 2 Phase 5.
- **Phase 6 — Hero** ← **NEXT PHASE once Phase 5 is approved.** Staggered narrative reveal using `data/profile.js`'s `hero` export.
- Phase 7 — About
- Phase 8 — Skills
- Phase 9 — Projects
- Phase 10 — Trayectoria
- Phase 11 — Future
- Phase 12 — Contact
- Phase 13 — Microinteractions & Motion
- Phase 14 — Responsive Design
- Phase 15 — Accessibility
- Phase 16 — Performance
- Phase 17 — Final Validation

---

# 7. Rules For Continuation

- The specification (`docs/*.md` + `CLAUDE.md`, 12 files) is **frozen**. Never modify or rewrite it.
- Never redesign the product. The product has already been designed; implement it faithfully.
- Never skip roadmap phases — Phase 6 is next, in order, once Phase 5 is approved.
- Continue using the existing architecture exactly as described in Section 3 (`App → Layout → Sections → Components`, no `pages/`, no `services/`).
- Preserve every implementation decision already made and documented in Section 4 — do not silently revisit them. If one seems wrong, ask the user before changing it, the same way clarification was asked for in this conversation.
- At the end of every phase: explain what was implemented, explain non-obvious decisions, verify against `docs/11_DEFINITION_OF_DONE.md`, run `npm run lint` / `npm run build` / `npm run dev`, confirm no console errors/warnings, report any issue found and how it was resolved, then **stop and wait for explicit approval** before starting the next phase. This has been the working pattern for all five completed-or-pending phases and the user expects it to continue.
- Before starting Phase 6, confirm `src/App.jsx` still renders `<MainLayout />` with no section children (see Section 2 Phase 5) — if anything else changed it since this handoff was written, investigate why before proceeding.

---

# 8. Environment Notes (not in the spec, needed to actually run this)

- **Project root**: `C:\Users\sopor\Downloads\portafolio\portafolio\` — this is a Windows path; the shell available is Git Bash (POSIX-style paths like `/c/Users/...` also work).
- **To preview the dev server**: as of Phase 5, this session's Claude Code working directory *is* the project root, so `.claude/launch.json` now lives directly at `C:\Users\sopor\Downloads\portafolio\portafolio\.claude\launch.json` with `runtimeExecutable: "npm"`, `runtimeArgs: ["run", "dev"]`, `port: 5173`. (An earlier session had a different working directory and needed `--prefix`/a launch.json elsewhere — that workaround is no longer needed but is left here in case a future session's working directory differs again.) Confirm the working directory situation at the start of a new conversation rather than assuming it matches this one.
- **The embedded browser tool's `computer`/`screenshot` actions do not work in this environment** — the pane reports "the page is not compositing frames." Use `read_page`, `read_console_messages`, `read_network_requests`, and `javascript_tool` (DOM inspection + dispatching real events/clicks via JS) to verify behavior instead. This also means CSS transitions/animations can report stale `getComputedStyle` values even when the underlying state (attributes, classes, CSS variables) is correct — isolate by re-reading the value with `transition: none` forced, as done for the Phase 4 and Phase 5 technical issues.
- No git remote is configured; only a local `git init` has been done, no commits exist.
