// components/SoundOrb.tsx
"use client";

import { useState } from "react";
import { useSoundStore } from "@/store/useSoundStore";
import type { Sound } from "@/lib/sounds";

type Props = {
  sound: Sound;
  /** Index for orbit phase variation. */
  index: number;
  /** Total number of orbs (for phase calculation). */
  total: number;
};

const RING_RADIUS = 44;
const RING_CIRCUM = 2 * Math.PI * RING_RADIUS;

export function SoundOrb({ sound, index, total }: Props) {
  const isPlaying = useSoundStore((s) => s.playing[sound.id] ?? false);
  const volume = useSoundStore((s) => s.volumes[sound.id] ?? 0.5);
  const toggle = useSoundStore((s) => s.toggle);
  const setVolume = useSoundStore((s) => s.setVolume);

  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Orbit parameters — alternate between two radii so orbs ring in 2 layers.
  const radius = index % 2 === 0 ? 280 : 360;
  // Start each orb at evenly-distributed phase points around the ring.
  const startAngleSec = -(index / total) * 80; // negative = "skip ahead" in animation
  // Slight per-orb speed variation so they don't lock in formation.
  const orbitDuration = 80 + (index * 4) % 25; // 80–105s
  const bobDelay = `${(index * 0.6) % 6}s`;

  const startVolumeDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    setDragging(true);
    const startY = e.clientY;
    const startVol = volume;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
    let moved = false;

    const onMove = (ev: PointerEvent) => {
      const dy = startY - ev.clientY;
      if (Math.abs(dy) > 3) moved = true;
      const sensitivity = ev.shiftKey ? 400 : 200;
      setVolume(sound.id, clamp01(startVol + dy / sensitivity));
    };
    const onUp = (ev: PointerEvent) => {
      target.releasePointerCapture(ev.pointerId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      setDragging(false);
      if (!moved) toggle(sound.id);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(sound.id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setVolume(sound.id, clamp01(volume + 0.05));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setVolume(sound.id, clamp01(volume - 0.05));
    }
  };

  const volumePct = Math.round(volume * 100);
  const dashOffset = RING_CIRCUM * (1 - volume);
  const showLabel = hover || dragging || isPlaying;

  return (
    <div
      className="orbit-wrapper fade-in"
      style={
        {
          "--orbit-radius": `${radius}px`,
          "--orbit-duration": `${orbitDuration}s`,
          "--orbit-delay": `${startAngleSec}s`,
          "--bob-delay": bobDelay,
          "--orb-glow": sound.glow,
        } as React.CSSProperties
      }
    >
      <div className="orb-bob" style={{ animationDelay: bobDelay }}>
        <div
          role="button"
          tabIndex={0}
          aria-pressed={isPlaying}
          aria-label={`${sound.name} — ${isPlaying ? "playing" : "paused"} at ${volumePct}%`}
          onPointerDown={startVolumeDrag}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          onKeyDown={onKeyDown}
          className={[
            "relative size-[78px] sm:size-[88px] cursor-grab active:cursor-grabbing",
            "rounded-full select-none transition-all duration-500",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3d2817]/30 focus-visible:ring-offset-2",
            isPlaying ? "orb-halo scale-110" : "scale-100 hover:scale-105",
          ].join(" ")}
          style={{
            background: `radial-gradient(circle at 35% 30%, #ffffff66, transparent 50%), ${sound.bg}`,
            boxShadow: isPlaying
              ? undefined // overridden by orb-halo animation
              : "0 4px 14px rgba(61, 40, 23, 0.15), inset 0 -3px 8px rgba(61, 40, 23, 0.08)",
            opacity: isPlaying ? 1 : 0.78,
          }}
        >
          {/* Volume ring */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full -rotate-90 pointer-events-none"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r={RING_RADIUS}
              fill="none"
              stroke="#3d2817"
              strokeWidth={isPlaying ? 1.4 : 0.6}
              strokeDasharray={RING_CIRCUM}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              opacity={showLabel || isPlaying ? 0.55 : 0.2}
              className="transition-[stroke-dashoffset,stroke-width,opacity] duration-300 ease-out"
            />
          </svg>

          {/* Center: emoji */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-2xl sm:text-3xl">{sound.emoji}</span>
          </div>

          {/* Volume label appears on hover/active */}
          <span
            className={[
              "absolute -bottom-7 left-1/2 -translate-x-1/2 text-[10px] tabular-nums font-medium transition-opacity duration-300 pointer-events-none whitespace-nowrap",
              showLabel ? "opacity-70" : "opacity-0",
            ].join(" ")}
            style={{ color: "var(--ink-soft)" }}
          >
            {sound.name} · {volumePct}
          </span>
        </div>
      </div>
    </div>
  );
}

function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}
