// components/MasterDock.tsx
"use client";

import { useRef } from "react";
import { useSoundStore } from "@/store/useSoundStore";

const KNOB_RADIUS = 22;
const KNOB_CIRCUM = 2 * Math.PI * KNOB_RADIUS;

export function MasterDock() {
  const masterVolume = useSoundStore((s) => s.masterVolume);
  const masterPaused = useSoundStore((s) => s.masterPaused);
  const playing = useSoundStore((s) => s.playing);
  const setMasterVolume = useSoundStore((s) => s.setMasterVolume);
  const toggleMaster = useSoundStore((s) => s.toggleMaster);

  const knobRef = useRef<HTMLDivElement>(null);

  const activeCount = Object.values(playing).filter(Boolean).length;
  const isAudible = activeCount > 0;

  // Master button is enabled if anything is playing OR was paused by master.
  const canToggle = isAudible || masterPaused;

  /* ---------- Drag-to-set on the knob ---------- */
  const startKnobDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const startY = e.clientY;
    const startVol = masterVolume;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const dy = startY - ev.clientY;
      const sensitivity = ev.shiftKey ? 400 : 200;
      const next = clamp01(startVol + dy / sensitivity);
      setMasterVolume(next);
    };
    const onUp = (ev: PointerEvent) => {
      target.releasePointerCapture(ev.pointerId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setMasterVolume(clamp01(masterVolume + 0.05));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setMasterVolume(clamp01(masterVolume - 0.05));
    }
  };

  const dashOffset = KNOB_CIRCUM * (1 - masterVolume);
  const masterPct = Math.round(masterVolume * 100);

  const status = activeCount > 0
    ? `${activeCount} layer${activeCount === 1 ? "" : "s"}`
    : masterPaused
      ? "paused"
      : "silent";

  return (
    <div
      className="flex items-center gap-5 rounded-full border px-4 py-3 backdrop-blur-xl"
      style={{
        background: "rgba(12, 10, 20, 0.55)",
        borderColor: "var(--line-strong)",
        boxShadow:
          "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
      }}
    >
      {/* Master play/pause */}
      <button
        onClick={toggleMaster}
        disabled={!canToggle}
        aria-label={masterPaused ? "Resume all sounds" : "Pause all sounds"}
        className={[
          "group relative flex size-11 shrink-0 items-center justify-center rounded-full transition-all",
          "disabled:cursor-not-allowed disabled:opacity-25",
          canToggle
            ? "bg-[#f4ede4] text-black hover:scale-105"
            : "bg-white/5 text-white/40",
        ].join(" ")}
      >
        {masterPaused ? <PlayIcon /> : <PauseIcon />}
      </button>

      {/* Status label — italic display font */}
      <div className="hidden flex-col leading-tight sm:flex">
        <span className="font-display text-xl italic text-white/85">
          {status}
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">
          ambient
        </span>
      </div>

      {/* Vertical separator */}
      <div className="hidden h-10 w-px bg-white/10 sm:block" />

      {/* Volume knob — drag vertically to adjust */}
      <div
        ref={knobRef}
        role="slider"
        aria-label="Master volume"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={masterPct}
        tabIndex={0}
        onPointerDown={startKnobDrag}
        onKeyDown={onKeyDown}
        className="group relative size-12 shrink-0 cursor-ns-resize rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        title="Drag up/down to adjust master volume"
      >
        {/* Track + fill ring */}
        <svg viewBox="0 0 50 50" className="size-full -rotate-90">
          <circle cx="25" cy="25" r={KNOB_RADIUS} className="knob-track" fill="none" strokeWidth={2} />
          <circle
            cx="25"
            cy="25"
            r={KNOB_RADIUS}
            className="knob-fill"
            fill="none"
            strokeWidth={2}
            strokeDasharray={KNOB_CIRCUM}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        {/* Center number */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[11px] tabular-nums text-white/80 group-hover:text-white">
            {masterPct}
          </span>
        </div>
      </div>

      {/* Helper text on wider screens */}
      <div className="hidden lg:block">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/25">
          drag to mix
        </span>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}

function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}
