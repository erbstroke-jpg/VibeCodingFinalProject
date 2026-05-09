// app/page.tsx
import { SOUNDS } from "@/lib/sounds";
import { SoundOrb } from "@/components/SoundOrb";
import { CenterScene } from "@/components/CenterScene";
import { BottomDock } from "@/components/BottomDock";

export default function Home() {
  return (
    <>
      <div className="night-bg" aria-hidden />
      <div className="night-stars" aria-hidden />
      <div className="night-grain" aria-hidden />

      <main className="relative min-h-dvh pb-32">
        {/* Header */}
        <header
          className="fade-in pt-10 text-center sm:pt-14"
          style={{ animationDelay: "0.2s" }}
        >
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
        <div className="relative mx-auto mt-4 h-[760px] w-full max-w-[900px] sm:mt-8 sm:h-[820px]">
          <div
            className="fade-in absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ animationDelay: "0.4s" }}
          >
            <CenterScene />
          </div>

          {SOUNDS.map((sound, i) => (
            <SoundOrb
              key={sound.id}
              sound={sound}
              index={i}
              total={SOUNDS.length}
            />
          ))}
        </div>

        <p
          className="fade-in mt-2 text-center text-[11px] uppercase tracking-[0.2em]"
          style={{ color: "var(--ink-fade)", animationDelay: "1s" }}
        >
          tap an orb to control · presets are below
        </p>
      </main>

      <BottomDock />
    </>
  );
}
