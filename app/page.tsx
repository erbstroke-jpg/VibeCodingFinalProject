// app/page.tsx
"use client";

import { useEffect } from "react";
import { SOUNDS } from "@/lib/sounds";
import { SoundOrb } from "@/components/SoundOrb";
import { MasterControls } from "@/components/MasterControls";
import { PresetBar } from "@/components/PresetBar";
import { useSoundStore } from "@/store/useSoundStore";

export default function Home() {
  // Reactive background: shift hue based on weighted average of active sounds.
  const playing = useSoundStore((s) => s.playing);
  const volumes = useSoundStore((s) => s.volumes);

  useEffect(() => {
    let totalWeight = 0;
    let weightedShift = 0;
    for (const sound of SOUNDS) {
      if (playing[sound.id]) {
        const w = volumes[sound.id] ?? 0.5;
        totalWeight += w;
        weightedShift += sound.moodShift * w;
      }
    }
    const finalShift = totalWeight > 0 ? weightedShift / totalWeight : 0;
    document.body.style.setProperty("--mood-shift", `${finalShift}deg`);
  }, [playing, volumes]);

  return (
    <>
      <div className="atmos-bg" aria-hidden />
      <div className="atmos-noise" aria-hidden />

      <main className="relative min-h-dvh">
        <div className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
          {/* Header */}
          <header className="mb-12 text-center sm:mb-16">
            <h1 className="font-display text-5xl italic tracking-tight sm:text-6xl">
              ambient
            </h1>
            <p className="mt-3 text-sm tracking-wide text-white/45">
              A small place to gather your sounds.
            </p>
          </header>

          {/* Presets */}
          <section className="mb-10" aria-label="Presets">
            <PresetBar />
          </section>

          {/* Sound orbs grid */}
          <section
            className="mb-12 grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 md:grid-cols-5"
            aria-label="Sounds"
          >
            {SOUNDS.map((sound, i) => (
              <SoundOrb key={sound.id} sound={sound} index={i} />
            ))}
          </section>

          {/* Master controls — sticky at bottom on small screens */}
          <div className="sticky bottom-4 z-10 mx-auto max-w-2xl sm:relative sm:bottom-auto">
            <MasterControls />
          </div>

          {/* Footer */}
          <footer className="mt-16 text-center text-[11px] tracking-wider text-white/25">
            <p>Drag any orb up or down to set volume · Click to toggle</p>
          </footer>
        </div>
      </main>
    </>
  );
}
