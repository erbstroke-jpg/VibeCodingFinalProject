// app/page.tsx
import { SOUNDS } from "@/lib/sounds";
import { SoundOrb } from "@/components/SoundOrb";
import { CenterScene } from "@/components/CenterScene";
import { BottomDock } from "@/components/BottomDock";

// Generate page-wide rain streaks. Static positions for SSR consistency.
const RAIN_STREAKS = Array.from({ length: 60 }).map((_, i) => ({
  left: `${(i * 17.3) % 100}%`,
  height: `${30 + (i * 7) % 60}px`,
  duration: `${1.2 + (i % 5) * 0.3}s`,
  delay: `${(i * 0.13) % 3}s`,
}));

export default function Home() {
  return (
    <>
      <div className="night-bg" aria-hidden />
      <div className="page-rain" aria-hidden>
        {RAIN_STREAKS.map((s, i) => (
          <span
            key={i}
            className="page-rain-streak"
            style={{
              left: s.left,
              height: s.height,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>
      <div className="night-grain" aria-hidden />

      <main className="relative min-h-dvh pb-32">
        <header
          className="fade-in pt-8 text-center sm:pt-12"
          style={{ animationDelay: "0.2s" }}
        >
          <h1
            className="font-hand text-6xl leading-none sm:text-7xl"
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

        {/* Orbital playground — bigger to fit large window + outer orbit */}
        <div className="relative mx-auto mt-2 h-[860px] w-full max-w-[960px] sm:mt-4 sm:h-[920px]">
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
      </main>

      <BottomDock />
    </>
  );
}
