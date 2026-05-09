// components/SoundOrb.tsx
"use client";

import { useRef, useState } from "react";
import { useSoundStore } from "@/store/useSoundStore";
import type { Sound } from "@/lib/sounds";

type Props = {
  sound: Sound;
  index: number;
};

const RING_RADIUS = 46;
const RING_CIRCUM = 2 * Math.PI * RING_RADIUS;

export function SoundOrb({ sound, index }: Props) {
  const isPlaying = useSoundStore((s) => s.playing[sound.id] ?? false);
  const volume = useSoundStore((s) => s.volumes[sound.id] ?? 0.5);
  const toggle = useSoundStore((s) => s.toggle);
  const setVolume = useSoundStore((s) => s.setVolume);

  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const orbRef = useRef<HTMLDivElement>(null);

  // Each orb gets a unique drift trajectory and timing.
  // We use index to vary the path so orbs don't move in lockstep.
  const driftDuration = 14 + (index * 2.3) % 9; // 14-23s
  const driftDelay = -((index * 1.7) % driftDuration);
  const breatheDelay = `${(index * 0.4) % 4}s`;
  const riseDelay = `${index * 0.06}s`;

  // Pick one of 5 drift patterns based on index — each orb takes a different path.
  const driftPattern = `orb-drift-${(index % 5) + 1}`;

  const startVolumeDrag = (e: React.PointerEvent) => {
    if (!orbRef.current) return;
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
      const next = clamp01(startVol + dy / sensitivity);
      setVolume(sound.id, next);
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
      className={`orb-rise ${driftPattern} flex flex-col items-center`}
      style={{
        animationDelay: `${riseDelay}, ${driftDelay}s`,
        animationDuration: `0.8s, ${driftDuration}s`,
      }}
    >
      <div
        ref={orbRef}
        role="button"
        tabIndex={0}
        aria-pressed={isPlaying}
        aria-label={`${sound.name} — ${isPlaying ? "playing" : "paused"} at ${volumePct}%`}
        onPointerDown={startVolumeDrag}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onKeyDown={onKeyDown}
        className={[
          "relative size-[110px] sm:size-[125px] cursor-grab active:cursor-grabbing",
          "rounded-full select-none transition-[box-shadow,background] duration-700 ease-out",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent",
          isPlaying ? "orb-breathe" : "",
        ].join(" ")}
        style={{
          ["--orb-glow" as string]: sound.glow,
          background: isPlaying
            ? `radial-gradient(circle at 30% 30%, ${sound.glow}, transparent 70%), radial-gradient(circle at 70% 70%, ${sound.glow}33, transparent 60%)`
            : `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.04), transparent 70%)`,
          animationDelay: breatheDelay,
        }}
      >
        <div
          className={[
            "absolute inset-0 rounded-full border transition-colors duration-500",
            isPlaying ? "border-white/25" : "border-white/10",
          ].join(" ")}
        />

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
            stroke={sound.glow}
            strokeWidth={isPlaying ? 1.2 : 0.6}
            strokeDasharray={RING_CIRCUM}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset,stroke-width,opacity] duration-300 ease-out"
            style={{ opacity: showLabel || isPlaying ? 1 : 0.35 }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span
            className={[
              "text-3xl sm:text-4xl transition-transform duration-500",
              isPlaying ? "scale-100" : "scale-90 opacity-70",
            ].join(" ")}
          >
            {sound.emoji}
          </span>
          <span
            className={[
              "absolute bottom-[22%] text-[10px] tabular-nums tracking-[0.15em] transition-opacity duration-300",
              showLabel ? "opacity-50" : "opacity-0",
            ].join(" ")}
            style={{ color: "#f4ede4" }}
          >
            {volumePct}
          </span>
        </div>
      </div>

      <span
        className={[
          "mt-3 text-xs tracking-wide transition-colors duration-500",
          isPlaying ? "text-white/85" : "text-white/45",
        ].join(" ")}
      >
        {sound.name}
      </span>
    </div>
  );
}

function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}
