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
