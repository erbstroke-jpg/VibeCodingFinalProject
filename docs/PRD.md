# PRD: Ambient Noise Generator

**Author:** Erbol
**Course:** VibeCoding 101 — Final Project
**Status:** v1.0 — MVP scope locked
**Last updated:** 2026-05-09

---

## 1. Overview

### What
A web application that lets users mix multiple ambient sounds (rain, white noise, cafe chatter, fireplace, ocean, forest, etc.) simultaneously, each with its own volume control, to create a personalized soundscape for focus, relaxation, or sleep.

### Who
University students, remote workers, writers, and anyone who works or relaxes in noisy or silent environments and wants curated background sound without committing to a single track.

### Why
Existing solutions are either single-purpose (one rain track) or paywalled (Endel, Calm). A free, fast, no-signup mixer that runs entirely in the browser fills the gap. Users get to *compose* their environment instead of *picking* one.

---

## 2. Core Features (MVP only)

1. **Sound library** — 8–10 curated ambient sounds, each represented by a clickable card with an icon and label.
2. **Per-sound volume** — each card has an individual volume slider (0–100%).
3. **Independent toggle** — clicking a card plays/pauses that single sound; multiple sounds can play simultaneously.
4. **Looping playback** — every sound loops seamlessly.
5. **Master controls** — global play/pause-all and master volume.
6. **Presets** — three one-click presets (Focus, Sleep, Cafe) that activate a curated mix.
7. **Visual feedback** — playing cards have an active visual state (glow, animation).
8. **Dark, calm UI** — minimal, distraction-free, mobile-responsive.

---

## 3. Non-Goals (CRITICAL — what we DO NOT build)

> Per Week 1: "Non-Goals are CRITICAL for AI." These tell the AI assistant what to refuse.

- **NO user accounts, login, or auth.** No Firebase, no Supabase, no backend.
- **NO database.** No persistence of user mixes across sessions in v1.0.
- **NO custom sound upload** by users.
- **NO timer / sleep timer** in v1.0 (potential v1.1 feature).
- **NO equalizer / pitch / reverb effects.** Volume control only.
- **NO payment, subscriptions, or premium tier.**
- **NO mobile native app.** Web only.
- **NO analytics, tracking, or third-party scripts.**
- **NO server-side rendering of audio.** All audio runs in the browser via Web Audio API / HTMLAudioElement.
- **NO music tracks** with melody — only ambient/atmospheric loops.

---

## 4. Technical Constraints

- **Language:** TypeScript (strict mode).
- **Framework:** Next.js 14+ App Router.
- **Styling:** Tailwind CSS only. No UI component libraries (avoids package-hallucination risk per Week 7).
- **State:** Zustand for sound state.
- **Audio:** HTMLAudioElement API (broad compatibility, simpler than full Web Audio graph for this scope).
- **Sound files:** CC0-licensed `.mp3` files in `public/sounds/`. Max ~500 KB each.
- **Deployment:** Vercel (free tier).
- **No environment variables required for MVP.** If added later, must be in `.env.local` and `.env.local` must be in `.gitignore`.
- **Browsers:** Latest Chrome, Firefox, Safari, Edge. No IE.

---

## 5. Success Criteria

The project is "done" when ALL of the following are true:

1. ✅ Public Vercel URL is live and loads in <3s.
2. ✅ User can click any sound card and hear that sound looping.
3. ✅ User can play 3+ sounds simultaneously, each at independent volume.
4. ✅ Each preset button activates a distinct mix in <1 second.
5. ✅ Master pause stops all sounds; master play resumes them.
6. ✅ UI is responsive — usable on a 375px-wide mobile screen.
7. ✅ At least one passing automated test exists (hallucination check + one logic test).
8. ✅ No console errors on page load or during interaction.
9. ✅ `CLAUDE.md`, `docs/PRD.md`, and `README.md` exist in repo.
10. ✅ `git status` clean before final deploy; `.env*` files in `.gitignore`.

---

## 6. Phases (Sequential, Verifiable Chunks)

Each phase is independently shippable. Don't start phase N+1 until phase N's checklist is green.

### Phase 1 — Skeleton & one working sound (Step 2 in build)
- Sound catalog data file with 8–10 entries.
- Single hardcoded sound playing on page load loops correctly.
- **Verify:** Open localhost, hear sound, refresh, hear sound again.

### Phase 2 — Full mixable grid (Step 3)
- All sounds rendered as cards.
- Each card toggles play/pause for its own sound.
- Each card has a volume slider that works in real time.
- Multiple sounds play simultaneously.
- **Verify:** Three cards active at once, three different volume levels, all audible.

### Phase 3 — Master controls + presets (Step 4)
- Master play/pause toggles all currently-active sounds.
- Master volume scales all sound volumes.
- Three presets (Focus / Sleep / Cafe) snap to predefined mixes.
- **Verify:** Click "Focus" → exactly the right 2–3 sounds at right volumes.

### Phase 4 — Visual polish (Step 5)
- Dark theme with calm, focused palette.
- Active cards have subtle animation (pulse / glow).
- Smooth transitions on volume changes.
- Mobile responsive 375px → 1440px.
- **Verify:** App looks intentional and polished, not AI-generic.

### Phase 5 — Tests + docs + deploy (Steps 6–7)
- Hallucination test: assert all sound file paths in catalog exist on disk.
- Logic test: preset activation produces expected state.
- README with screenshot, run instructions, credits for sound files.
- Deployed to Vercel; URL added to README.
- **Verify:** All success criteria checked off.
