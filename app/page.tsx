// app/page.tsx
import { SOUNDS } from "@/lib/sounds";
import { SoundCard } from "@/components/SoundCard";

export default function Home() {
  return (
    <main className="min-h-dvh bg-[#0a0a0f] text-white">
      <div className="mx-auto max-w-5xl px-5 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight">
            Ambient Noise
          </h1>
          <p className="mt-2 text-sm text-white/50">
            Mix sounds for focus, sleep, or calm. Click a card to toggle.
          </p>
        </header>

        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {SOUNDS.map((sound) => (
            <SoundCard key={sound.id} sound={sound} />
          ))}
        </section>
      </div>
    </main>
  );
}
