// app/page.tsx
import { SOUNDS } from "@/lib/sounds";
import { SoundCard } from "@/components/SoundCard";
import { MasterControls } from "@/components/MasterControls";
import { PresetBar } from "@/components/PresetBar";

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#0a0a0f] text-white">
      <div className="mx-auto max-w-5xl px-5 py-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">
            Ambient Noise
          </h1>
          <p className="mt-2 text-sm text-white/50">
            Mix sounds for focus, sleep, or calm. Click a card to toggle —
            drag the slider to set volume.
          </p>
        </header>

        {/* Presets */}
        <section className="mb-6" aria-labelledby="presets-heading">
          <h2
            id="presets-heading"
            className="mb-3 text-xs font-medium uppercase tracking-wider text-white/40"
          >
            Presets
          </h2>
          <PresetBar />
        </section>

        {/* Master controls */}
        <section className="mb-8" aria-label="Master controls">
          <MasterControls />
        </section>

        {/* Sound grid */}
        <section
          aria-labelledby="sounds-heading"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
        >
          <h2 id="sounds-heading" className="sr-only">
            Sounds
          </h2>
          {SOUNDS.map((sound) => (
            <SoundCard key={sound.id} sound={sound} />
          ))}
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-white/5 pt-6 text-xs text-white/30">
          <p>
            Built with Next.js, Tailwind, and Web Audio. Sound files licensed
            under Pixabay Content License (CC0-equivalent).
          </p>
        </footer>
      </div>
    </main>
  );
}
