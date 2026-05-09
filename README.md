# Ambient — A Small Place to Gather Your Sounds

> Final project · **Vibe Coding 101** · Erbol

A web app where you mix ambient sounds (rain, ocean, fireplace, white noise, …) into your own quiet soundscape for focus, sleep, or calm. Built in one day using disciplined vibe coding.

**Live:** [_add Vercel URL after deploy_](https://vibe-coding-final-project.vercel.app)

---

## What it does

- **9 ambient sounds** floating around a rainy night window. Click any orb to start it playing.
- **Personal mix** — each sound has its own play/pause and volume. Layer 3, 4, 5 sounds at once.
- **Presets** — Focus, Sleep, Cafe, Storm. One click sets a curated mix.
- **Master controls** at the bottom — pause everything, master volume, see what's blending.
- All audio runs in the browser. No signup, no backend, no tracking.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling, custom CSS for slider/orbit animations
- **Zustand** for state
- **HTMLAudioElement** API for audio playback
- **Hand-drawn SVG** scene (no external assets)
- **Jest** + **ts-jest** for tests
- Deployed on **Vercel**

## How vibe-coding principles shaped this build

This wasn't "describe a vague idea, accept whatever AI produces." Every decision came from the course material:

| Concept (week)                                           | Where it shows up                                                      |
|----------------------------------------------------------|------------------------------------------------------------------------|
| **PRD-First Development** (W1)                           | [`docs/PRD.md`](./docs/PRD.md) — written before any code               |
| **Non-Goals are CRITICAL for AI** (W1)                   | PRD lists what the project explicitly *won't* be                       |
| **CLAUDE.md as architecture contract** (W3, W6)          | [`CLAUDE.md`](./CLAUDE.md) — commands, structure, boundaries, rules    |
| **80/20 — ship working before perfect** (W3)             | Phase 1 shipped one working sound before phase 2 added mixing          |
| **EPCV cycle** (W4)                                      | Each phase: Explore the existing files → Plan → Code → Verify → commit |
| **Modular architecture, files do ONE thing** (W6)        | Clear split: `lib/` (logic), `store/` (state), `components/` (view)    |
| **Hallucination + boundary tests** (W5)                  | [`__tests__/sounds.test.ts`](./__tests__/sounds.test.ts)               |
| **No package hallucination** (W7)                        | Tailwind primitives only; no shadcn / MUI / icon libraries             |
| **Secrets handling** (W7)                                | `.env*` in `.gitignore`. No keys in source.                            |
| **Ship to a public URL** (W3)                            | Deployed on Vercel, free tier                                          |

## Architecture

Every file does one thing. From [`CLAUDE.md`](./CLAUDE.md):

```
ambient-noise/
├── app/                      Next.js pages and global CSS
├── components/               Presentational React (no audio API calls)
│   ├── SoundOrb.tsx          One floating sound orb + its volume popover
│   ├── CenterScene.tsx       Hand-drawn SVG window
│   ├── BottomDock.tsx        Spotify-style bottom bar
│   └── PresetsModal.tsx      Preset picker
├── lib/                      Pure logic, no React
│   ├── audio-engine.ts       The ONLY file that calls new Audio()
│   ├── sounds.ts             Static catalog (data only)
│   └── presets.ts            Curated mixes (data only)
├── store/
│   └── useSoundStore.ts      Zustand: state + actions that call the engine
├── public/sounds/            CC0-licensed mp3 files
├── docs/PRD.md               Product requirements
├── CLAUDE.md                 Architectural contract for AI
└── __tests__/                Hallucination + boundary tests
```

The hard rules from CLAUDE.md:
1. Components never call audio APIs.
2. Audio APIs live only in `lib/audio-engine.ts`.
3. The store coordinates; it doesn't render.
4. Adding a sound = adding one entry to `lib/sounds.ts`.

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # hallucination + boundary tests
npm run build        # production build (must pass before deploy)
```

## Sound credits

All sound files are CC0 / Pixabay Content License (royalty-free, commercial use OK):

- Rain, Thunder, Ocean, Forest, Fireplace, Cafe, White noise, Pink noise, Crickets — sourced from [pixabay.com/sound-effects](https://pixabay.com/sound-effects).

## Author

Erbol — Software Engineering student, Bishkek, Kyrgyzstan.
Built for VibeCoding 101 final, May 2026.
