@AGENTS.md
# Project: Ambient Noise Generator

A web app to mix multiple ambient sounds for focus and relaxation.
PRD: `docs/PRD.md`. Read it first, then this file.

---

## Commands

- `npm run dev` — Start Next.js dev server on http://localhost:3000
- `npm run build` — Production build (must pass before any deploy)
- `npm run start` — Run production build locally
- `npm run lint` — ESLint check
- `npm test` — Run Jest tests (hallucination + logic)
- `git status` — Confirm clean working tree before commits

---

## Project Structure

```
ambient-noise/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout, fonts, dark theme
│   ├── page.tsx          # Main mixer page (composes components)
│   └── globals.css       # Tailwind directives + global styles
├── components/           # Presentational React components
│   ├── SoundCard.tsx     # Single sound: icon, name, slider, toggle
│   ├── SoundGrid.tsx     # Grid wrapper, maps catalog → SoundCards
│   ├── MasterControls.tsx# Global play/pause + master volume
│   └── PresetBar.tsx     # Preset buttons (Focus/Sleep/Cafe)
├── lib/                  # Pure logic, no React
│   ├── audio-engine.ts   # HTMLAudioElement wrapper, play/pause/volume
│   └── sounds.ts         # Static sound catalog (data only)
├── store/
│   └── useSoundStore.ts  # Zustand store: sound states, presets, master
├── public/sounds/        # CC0 .mp3 audio files
├── docs/PRD.md           # Product requirements (canonical scope)
├── __tests__/            # Jest tests
└── README.md
```

## Architecture Rules (NEVER violate)

Per Week 6 — files do ONE thing.

### Rule 1: Components are presentational only
- Components in `components/` MUST NOT contain audio logic.
- They read state from the Zustand store and render UI.
- They dispatch actions to the store; they don't manipulate audio directly.

### Rule 2: Audio logic lives in `lib/audio-engine.ts`
- Only this file calls `new Audio()`, `.play()`, `.pause()`, sets `.volume`.
- The engine exposes a typed API: `play(id)`, `pause(id)`, `setVolume(id, v)`, `pauseAll()`, `resumeAll()`.

### Rule 3: Store coordinates, doesn't render
- `store/useSoundStore.ts` holds state and calls audio-engine methods inside actions.
- No JSX, no DOM in the store.

### Rule 4: Sound catalog is data, not code
- `lib/sounds.ts` exports a typed array of `Sound` objects.
- Adding a new sound = adding one entry to that array. Nothing else changes.

---

## Code Style

- TypeScript strict mode. No `any`. Use `unknown` + narrowing if needed.
- Functional React components only. No classes.
- Props typed via `type`, not `interface`, for consistency.
- Tailwind utility classes only. No inline `style={}` unless dynamic value (e.g., a slider position).
- File names: `kebab-case.ts` for lib/store, `PascalCase.tsx` for components.
- Imports ordered: React → Next → third-party → `@/lib` → `@/components` → `@/store` → relative.

### Real example — how a sound card should look:

```tsx
// components/SoundCard.tsx
"use client";
import { useSoundStore } from "@/store/useSoundStore";
import type { Sound } from "@/lib/sounds";

type Props = { sound: Sound };

export function SoundCard({ sound }: Props) {
  const isPlaying = useSoundStore((s) => s.playing[sound.id] ?? false);
  const volume = useSoundStore((s) => s.volumes[sound.id] ?? 0.5);
  const toggle = useSoundStore((s) => s.toggle);
  const setVolume = useSoundStore((s) => s.setVolume);

  return (
    <button
      onClick={() => toggle(sound.id)}
      className={`rounded-2xl p-4 ${isPlaying ? "bg-indigo-500/20" : "bg-white/5"}`}
    >
      {/* ... */}
    </button>
  );
}
```

Note: this component has zero audio API calls. All audio happens in the store/engine.

---

## Boundaries (NEVER do)

- **NEVER hardcode API keys, tokens, or secrets.** Use `.env.local`. `.env*` is in `.gitignore`.
- **NEVER call `new Audio()` or audio APIs outside `lib/audio-engine.ts`.**
- **NEVER add a backend, database, or auth.** This is a Non-Goal in the PRD.
- **NEVER install a package without checking it exists on npm.** Per Week 7, AI hallucinates package names. If unsure, run `npm view <pkg>` first.
- **NEVER deploy without `npm run build` passing.**
- **NEVER skip the hallucination test.** It verifies sound files actually exist on disk.
- **NEVER add a UI component library** (shadcn, MUI, Chakra). Tailwind primitives only — keeps deps minimal and avoids hallucinated imports.
- **NEVER bypass the Zustand store** by lifting state into components.
- **NEVER commit `node_modules`, `.next/`, `.env*`, or `*.log`.**

---

## Workflow (EPCV — Week 4)

For every change:

1. **Explore** — read the file you're changing AND its imports first.
2. **Plan** — describe the change in one paragraph before writing code.
3. **Code** — make the smallest change that works.
4. **Verify** — `npm run build` passes, tests pass, manual smoke check in browser.

Then commit with a clear message. One logical change = one commit.
