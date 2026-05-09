// components/SoundOrb.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useSoundStore } from "@/store/useSoundStore";
import type { Sound } from "@/lib/sounds";

type Props = {
  sound: Sound;
  index: number;
  total: number;
};

export function SoundOrb({ sound, index, total }: Props) {
  const isPlaying = useSoundStore((s) => s.playing[sound.id] ?? false);
  const volume = useSoundStore((s) => s.volumes[sound.id] ?? 0.5);
  const toggle = useSoundStore((s) => s.toggle);
  const setVolume = useSoundStore((s) => s.setVolume);

  const [popoverOpen, setPopoverOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Outer orbit reaches 380px, inner 320px.
  const radius = index % 2 === 0 ? 320 : 380;
  const orbitDuration = index % 2 === 0 ? 95 : 120;
  const startFraction = index / total;
  const orbitDelay = -startFraction * orbitDuration;

  useEffect(() => {
    if (!popoverOpen) return;
    const onDown = (e: PointerEvent) => {
      const wrapper = wrapperRef.current;
      const popover = popoverRef.current;
      const target = e.target as Node;
      if (wrapper?.contains(target)) return;
      if (popover?.contains(target)) return;
      setPopoverOpen(false);
    };
    window.addEventListener("pointerdown", onDown, true);
    return () => window.removeEventListener("pointerdown", onDown, true);
  }, [popoverOpen]);

  useEffect(() => {
    if (!popoverOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopoverOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popoverOpen]);

  // Click on orb: open popover AND start playing if not already playing.
  // This is the key UX fix — user expects sound on click.
  const handleOrbClick = () => {
    if (!isPlaying) {
      toggle(sound.id);
    }
    setPopoverOpen((v) => !v);
  };

  const volumePct = Math.round(volume * 100);

  return (
    <div
      ref={wrapperRef}
      className={`orbit-wrapper ${popoverOpen ? "orbit-paused" : ""}`}
      style={{
        animationDuration: `${orbitDuration}s`,
        animationDelay: `${orbitDelay}s`,
        ["--orbit-radius" as string]: `${radius}px`,
      }}
    >
      <div className="orb-bob fade-in" style={{ animationDelay: `${(index * 0.7) % 6}s` }}>
        <button
          type="button"
          onClick={handleOrbClick}
          aria-pressed={isPlaying}
          aria-expanded={popoverOpen}
          aria-label={`${sound.name} — ${isPlaying ? "playing" : "paused"} at ${volumePct} percent`}
          className={[
            "relative flex size-[68px] sm:size-[78px] items-center justify-center rounded-full select-none transition-all duration-500",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0e8d8]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1424]",
            isPlaying ? "orb-halo scale-110" : "scale-100 hover:scale-110",
          ].join(" ")}
          style={{
            background: `radial-gradient(circle at 35% 30%, #ffffff66, transparent 50%), ${sound.bg}`,
            boxShadow: isPlaying || popoverOpen
              ? undefined
              : "0 6px 20px rgba(0, 0, 0, 0.5), inset 0 -3px 8px rgba(0, 0, 0, 0.2)",
            opacity: isPlaying ? 1 : 0.85,
            ["--orb-glow" as string]: sound.glow,
          }}
        >
          <span className="text-[2rem] sm:text-[2.2rem] leading-none" aria-hidden>
            {sound.emoji}
          </span>
        </button>

        {popoverOpen && (
          <div
            ref={popoverRef}
            className="pop-in absolute left-1/2 z-30"
            style={{ bottom: "calc(100% + 14px)", transform: "translateX(-50%)" }}
          >
            <div
              className="flex w-[210px] flex-col gap-3 rounded-2xl border p-3 backdrop-blur-md"
              style={{
                background: "rgba(26, 34, 56, 0.95)",
                borderColor: "rgba(240, 232, 216, 0.18)",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.6)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-base italic" style={{ color: "var(--ink)" }}>
                  {sound.name}
                </span>
                <span className="text-[10px] tabular-nums" style={{ color: "var(--ink-fade)" }}>
                  {volumePct}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggle(sound.id)}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110"
                  style={{
                    background: isPlaying ? sound.bg : "rgba(240, 232, 216, 0.12)",
                    color: isPlaying ? "#0e1424" : "var(--ink)",
                  }}
                >
                  {isPlaying ? <PauseIcon /> : <PlayIcon />}
                </button>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volumePct}
                  onChange={(e) => setVolume(sound.id, Number(e.target.value) / 100)}
                  aria-label={`${sound.name} volume`}
                  className="vol-slider flex-1"
                />
              </div>
            </div>

            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{
                bottom: "-6px",
                width: 0,
                height: 0,
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "6px solid rgba(26, 34, 56, 0.95)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function PlayIcon() {
  return <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden><path d="M8 5v14l11-7z" /></svg>;
}
function PauseIcon() {
  return <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>;
}
