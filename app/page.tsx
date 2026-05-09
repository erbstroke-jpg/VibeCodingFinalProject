// app/page.tsx
import { SOUNDS } from "@/lib/sounds";
import { SoundOrb } from "@/components/SoundOrb";
import { CenterScene } from "@/components/CenterScene";
import { BottomDock } from "@/components/BottomDock";

export default function Home() {
  return (
    <>
      <div className="paper-bg" aria-hidden />
      <div className="paper-grain" aria-hidden />

      <main className="relative min-h-dvh overflow-hidden pb-32">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pt-10 sm:pt-14">
          {/* Title */}
          <header className="fade-in text-center" style={{ animationDelay: "0.2s" }}>
            <h1
              className="font-hand text-7xl leading-none sm:text-8xl"
              style={{ color: "var(--ink)" }}
            >
              Ambient
            </h1>
            <p
              className="mt-2 font-display text-base italic sm:text-lg"
              style={{ color: "var(--ink-soft)" }}
            >
              a small place to gather your sounds
            </p>
          </header>

          {/* Orbital playground */}
          <div className="relative mt-6 flex h-[760px] w-full items-center justify-center sm:mt-8 sm:h-[820px]">
            {/* Center scene */}
            <div className="fade-in" style={{ animationDelay: "0.4s" }}>
              <CenterScene />
            </div>

            {/* Orbs orbiting around the center */}
            {SOUNDS.map((sound, i) => (
              <SoundOrb
                key={sound.id}
                sound={sound}
                index={i}
                total={SOUNDS.length}
              />
            ))}
          </div>

          {/* Hint */}
          <p
            className="fade-in mt-2 text-center text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "var(--ink-fade)", animationDelay: "1s" }}
          >
            click an orb to play · drag up or down to set volume
          </p>
        </div>

        <BottomDock />
      </main>
    </>
  );
}
