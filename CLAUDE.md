# Prime Directive

This site is built for understanding, not impression. The YouTube context creates constant ambient pressure to perform credibility rather than demonstrate it. That pressure will feel like good judgment in the moment.

Actively resist:

- "This would look cool on YouTube"
- "This makes the demo more impressive"
- "Let's add one more interaction"

**Build the simplest version first. Ship it. Then ask what the user still doesn't understand — not what you could add.** Addition is a response to a specific failure, not an anticipation of one.

The philosophy is strong enough to collapse under ambition.

**A second failure mode exists alongside ego: over-crafting.** You can be completely faithful to this philosophy and still spend 3 weeks perfecting scroll orchestration for a teaching loop that doesn't work. Validate the arc before you polish the implementation. Rough scroll, rough sandbox, show it to engineers — does confusion-to-resolution work? If yes, polish. If you polish first, you'll be reluctant to throw it away when the arc fails.

---

## Definition of Done

A module is shippable when:

1. The scroll produces confusion in at least 3 engineers
2. The sandbox resolves that confusion without verbal explanation
3. No interaction exists that does not directly serve that resolution

This is external and binary. You cannot argue your way past it with taste or discipline.

---

# Project Overview

I'm building a prerequisites website for an AI engineering cohort.

## What it does

Teaches software engineers what they need before the cohort starts. Instead of explaining concepts with text, the site puts engineers in a situation where they feel the gap in their understanding, then gives them a sandbox to resolve it. The resolution is the learning.

## Audience

Software engineers with technical backgrounds. Not beginners.

## Teaching philosophy

- Every element exists only to make a concept understood
- No decoration, no engagement gimmicks
- Visuals and interaction replace text wherever possible
- Text only when nothing else can carry the idea
- 3D only if the concept genuinely lives in 3D space
- Animations only when the concept is about change over time
- Sandboxes only when touching a variable builds intuition that watching alone can't

## Format

Hybrid scrollytelling and interactive sandbox. Scroll reveals a situation, not an explanation. The sandbox lets the user resolve it.

## Purpose

This site will be used as the visual for YouTube videos — the site is the artifact, I'm the voice explaining it on camera. Two goals: teach prerequisites, establish me as a credible AI instructor.

## Tech Stack

### Core

- **Framework:** Next.js (App Router, static export)
- **Scrollytelling:** Scrollama
- **3D:** React Three Fiber (R3F)
- **2D / Data Viz:** D3
- **Styling:** Tailwind CSS + CSS custom properties
- **Scroll-synchronized animation:** GSAP
- **Component transitions:** Framer Motion
- **Hosting:** Vercel

### Decisions

- No component libraries (shadcn, MUI, etc.) — too much override friction
- No Lottie — decoration, conflicts with teaching philosophy
- No chart libraries — D3 only, for full interactivity control
- Raw Three.js only if R3F abstraction becomes a blocker

## Design Constraints

### Lab Aesthetic

Lean into an IDE/lab environment feel — it's an honest signal that the math is actually running, not pre-baked.

- **Typography:** JetBrains Mono for all data readouts, axis labels, and live values
- **Visual language:** Grid lines, coordinate axes, real-time performance monitors
- **Honesty rule:** Every "lab" element must reflect something real. A counter showing actual computation = constraint discipline. A counter showing fake numbers because it looks credible = Prime Directive violation.

### Navigation

Scrollytelling is hostile to reference use. Engineers will return to specific concepts.

- Implement a **Chapters nav** for instant jumping to any module
- Use GSAP `scrollTo` to fire scroll-position state triggers even when jumping — so the Zustand store doesn't receive an undefined or stale state on arrival
- Without this, a jumped chapter loads with a broken sandbox

**The chapter list is a forcing function:** if you can't name a chapter in 2–4 words that make an engineer immediately understand what gap it addresses, the module isn't scoped correctly yet.

## Architecture Constraints

### Scroll + Sandbox

The scroll narrative must create pressure, not resolution. Scroll stops when the user feels the gap. The sandbox resolves it. If the scroll already answers the question, the sandbox has nothing left to do — you've built a worse blog post.

Test for every module: _can the user feel what's missing before the sandbox appears?_

### Guardrails

- **Over-engineering:** Every interaction must earn its complexity. If a static diagram communicates the concept, use it.
- **Complexity ≠ depth:** A 3D rotating architecture looks impressive but teaches nothing a flat diagram couldn't. Visual complexity is not a proxy for conceptual depth.
- **Minimalism is constraint discipline, not aesthetic:** Every decision is made by asking "does this earn its place?" — not "does this look clean?"

### D3 + React

- D3 for math: scales, shapes, projections
- React for rendering: SVG paths and groups
- Never use `d3-selection` — React owns the DOM

### State Management

- Use a **Zustand store** to sync scroll progress with sandbox variables
- Store owns: scroll progress, narrative-unlocked sandbox variables
- Store does NOT own: ephemeral sandbox state (e.g. a slider mid-drag) — that stays local
- Keeps the UI layer and 3D scene in lockstep without prop drilling

### Performance

- **Dynamic imports are non-negotiable** for all heavy sandbox components (R3F, D3)
- R3F cold-loads Three.js — if it blocks initial scroll paint, the experience is dead before it starts
- SEO matters less than scroll performance for this use case

---

## Established Patterns (Do Not Reinvent)

These were settled building the first module. Every subsequent module follows them exactly unless there is a specific reason to deviate — and that reason must be documented.

### YouTube Safe Zone

The site is filmed for YouTube. The progress bar covers roughly the bottom 80px of the viewport during playback.

**Never place meaningful content below `bottom: 5rem`.** All captions, section labels, readouts, and interactive elements must live in the upper 80% of the viewport during scroll stages.

### Design Tokens

All modules share these CSS custom properties. Never hardcode color values:

```
--color-bg: #0a0a0a             page background
--color-surface: #111111        panel / card background
--color-surface-2: #161616      hover state for surfaces
--color-border: #1f1f1f         borders, dividers
--color-grid: #1a1a1a           minor grid lines
--color-grid-accent: #222222    major grid lines
--color-axis: #2e2e2e           axis lines
--color-vector-a: #22d3ee       cyan  — the fixed reference vector
--color-vector-b: #fb923c       orange — the variable being manipulated
--color-projection: #6b7280     projection / secondary geometry
--color-text: #e5e7eb           primary text
--color-muted: #6b7280          labels, secondary text
--color-correct: #4ade80        correct answer feedback
--color-wrong: #f87171          wrong answer / negative values
--color-accent-violet: #a78bfa  violet — third geometric element or concept
--color-accent-yellow: #facc15  yellow — emphasis, insight moments
--font-mono: 'JetBrains Mono', monospace
```

Color semantics matter: cyan is always the reference (fixed), orange is always the variable being manipulated. Do not swap these. Violet and yellow are available for modules that need a third/fourth element — use only when a new concept genuinely requires a distinct color, not for decoration.

### Module Anatomy

Every scroll module has two persistent UI elements anchored inside `.sticky-panel`:

- **Top-right** (`position: absolute; top: 3rem; right: 3rem; text-align: right`):
  - `.module-eyebrow` — "prerequisites" (the series name)
  - `.module-heading` — the module title (e.g. "Dot Product as Similarity")
- **Top-left** (`position: absolute; top: 3rem; left: 3rem`):
  - `.section-label` — current stage (e.g. "01 — direction"), updates per scroll stage
  - The stage's live data / caption below it

These are the viewer's orientation layer. Always present, never move.

### Scroll Architecture

Every module uses this structure:

```
<div ref={containerRef}>          // 400vh+, position: relative
  <div>                           // position: sticky, height: 100vh
    <StickyPanel />
  </div>
  <div class="scroll-step" />     // ghost step 0
  <div class="scroll-step" />     // ghost step 1
  <div class="scroll-step" />     // ghost step 2 ...
</div>
```

Ghost divs are `position: absolute`, `pointer-events: none`. They drive Scrollama but are invisible. The sticky panel never moves — only its contents change via Zustand.

Stage 0 is always the "before" state (no data yet, introduces the question). Stage N-1 is always the prediction/quiz before the sandbox.

### Zustand Store Shape

Each module gets one store file. The store has two namespaces that must never mix:

- **Scroll state**: `scrollStage`, `scrollAngle`, `scrollMagnitude`, etc. — driven by Scrollama `onStepProgress`, consumed by `StickyPanel` only
- **Sandbox state**: `angle`, `magnitude`, `normalized`, `hasInteracted`, etc. — driven by controls, consumed by sandbox only

Scroll state never flows into sandbox sliders. The two namespaces are independently resettable.

Derived values (dot product, projection point, cosine) are computed in a `useXxxGeometry` hook using `useMemo` — never stored in Zustand.

### CSS Conventions

- All component styles live in `src/app/globals.css`. No CSS modules. No styled-components.
- Inline styles only for dynamic values (e.g. `style={{ color: value < 0 ? ... }}`).
- Tailwind for layout only: grid, flex, padding, margin.
- CSS custom properties for all color and typography.
- Class naming: BEM-like `block__element--modifier` (e.g. `.sticky-panel__caption`, `.prediction-btn--correct`).
- Typography hierarchy in use:
  - `.module-heading` — 1.5rem, weight 600, module title
  - `.caption-value` — 3.5rem, weight 600, the live number (the thing they're watching change)
  - `.caption-label` — 0.75rem, uppercase, names what the number is
  - `.section-label` — 0.65rem, uppercase, names the current stage
  - `.module-eyebrow` — 0.65rem, uppercase, series context
