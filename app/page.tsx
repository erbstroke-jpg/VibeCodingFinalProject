// app/page.tsx
"use client";

import { useEffect } from "react";
import { SOUNDS } from "@/lib/sounds";
import { SoundOrb } from "@/components/SoundOrb";
import { MasterDock } from "@/components/MasterDock";
import { PresetBar } from "@/components/PresetBar";
import { useSoundStore } from "@/store/useSoundStore";

export default function Home() {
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
        <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
          {/* Header — capital A, generous size */}
          <header className="mb-12 text-center sm:mb-16">
            <h1
              className="font-display text-6xl italic leading-none tracking-tight sm:text-7xl"
              style={{ color: "#f4ede4" }}
            >
              Ambient
            </h1>
            <p
              className="mt-4 font-display text-base italic sm:text-lg"
              style={{ color: "rgba(244, 237, 228, 0.5)" }}
            >
              A small place to gather your sounds
            </p>
          </header>

          {/* Presets */}
          <section className="mb-14" aria-label="Presets">
            <PresetBar />
          </section>

          {/* Sound orbs grid */}
          <section
            className="mb-14 grid grid-cols-3 gap-x-4 gap-y-12 sm:grid-cols-4 md:grid-cols-5"
            aria-label="Sounds"
          >
            {SOUNDS.map((sound, i) => (
              <SoundOrb key={sound.id} sound={sound} index={i} />
            ))}
          </section>

          {/* Master dock — sticky bottom */}
          <div className="sticky bottom-6 z-10 flex justify-center">
            <MasterDock />
          </div>

          {/* Footer hint */}
          <footer
            className="mt-12 text-center text-[10px] uppercase tracking-[0.25em]"
            style={{ color: "rgba(244, 237, 228, 0.25)" }}
          >
            <p>Drag any orb up or down · Click to toggle</p>
          </footer>
        </div>
      </main>
    </>
  );
}
