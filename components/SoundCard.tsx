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

  const volumePct = Math.round(volume * 100);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => toggle(sound.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle(sound.id);
        }
      }}
      aria-pressed={isPlaying}
      aria-label={`${sound.name} — ${isPlaying ? "playing" : "paused"}`}
      className={[
        "group relative aspect-square cursor-pointer rounded-2xl p-5 transition-all duration-300",
        "bg-gradient-to-br border select-none",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
        isPlaying
          ? `${sound.accent} border-white/20 shadow-lg shadow-black/40 scale-[1.02]`
          : "from-white/[0.04] to-white/[0.01] border-white/10 hover:border-white/20",
      ].join(" ")}
    >
      <div className="flex h-full flex-col justify-between">
        {/* Top: emoji + status dot */}
        <div className="flex items-start justify-between">
          <div className="text-4xl leading-none">{sound.emoji}</div>
          <div
            className={[
              "size-2 rounded-full transition-opacity",
              isPlaying ? "bg-emerald-400 animate-pulse" : "bg-white/20",
            ].join(" ")}
          />
        </div>

        {/* Bottom: name + slider */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-white/90">
              {sound.name}
            </span>
            <span className="text-[10px] tabular-nums text-white/40">
              {isPlaying ? `${volumePct}%` : ""}
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={volumePct}
            onChange={(e) => setVolume(sound.id, Number(e.target.value) / 100)}
            // Stop the click bubbling up to the card's toggle handler.
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            aria-label={`${sound.name} volume`}
            className={[
              "noise-slider w-full",
              isPlaying ? "opacity-100" : "opacity-40",
            ].join(" ")}
          />
        </div>
      </div>
    </div>
  );
}
