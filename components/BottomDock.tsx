// components/BottomDock.tsx
"use client";

import { useState } from "react";
import { useSoundStore } from "@/store/useSoundStore";
import { SOUNDS } from "@/lib/sounds";
import { PresetsModal } from "./PresetsModal";

export function BottomDock() {
  const playing = useSoundStore((s) => s.playing);
  const masterVolume = useSoundStore((s) => s.masterVolume);
  const masterPaused = useSoundStore((s) => s.masterPaused);
  const setMasterVolume = useSoundStore((s) => s.setMasterVolume);
  const toggleMaster = useSoundStore((s) => s.toggleMaster);

  const [presetsOpen, setPresetsOpen] = useState(false);

  const activeSounds = SOUNDS.filter((s) => playing[s.id]);
  const hasActive = activeSounds.length > 0 || masterPaused;
  const masterPct = Math.round(masterVolume * 100);

  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 z-20 px-3 pb-3 pt-2 sm:px-5 sm:pb-5"
        style={{
          background:
            "linear-gradient(to top, rgba(248, 238, 220, 0.95) 60%, rgba(248, 238, 220, 0))",
        }}
      >
        <div
          className="mx-auto flex max-w-5xl items-center gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md sm:gap-5 sm:px-5"
          style={{
            background: "rgba(255, 250, 240, 0.85)",
            borderColor: "var(--line)",
            boxShadow:
              "0 6px 24px rgba(61, 40, 23, 0.12), inset 0 1px 0 rgba(255,255,255,0.6)",
          }}
        >
          {/* LEFT — Now playing summary */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <MixVisualizer sounds={activeSounds} />
            <div className="min-w-0 flex-1">
              <div className="font-display truncate text-sm italic sm:text-base" style={{ color: "var(--ink)" }}>
                {activeSounds.length === 0 && !masterPaused
                  ? "Choose a sound"
                  : masterPaused
                    ? "Paused"
                    : activeSounds.map((s) => s.name).join(" · ")}
              </div>
              <div
                className="text-[10px] uppercase tracking-[0.18em]"
                style={{ color: "var(--ink-fade)" }}
              >
                {activeSounds.length > 0
                  ? `${activeSounds.length} layer${activeSounds.length === 1 ? "" : "s"} blending`
                  : masterPaused
                    ? "tap play to resume"
                    : "ambient"}
              </div>
            </div>
          </div>

          {/* CENTER — play + master volume */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={toggleMaster}
              disabled={!hasActive}
              aria-label={masterPaused ? "Resume" : "Pause"}
              className={[
                "flex size-11 shrink-0 items-center justify-center rounded-full transition-all",
                "disabled:cursor-not-allowed disabled:opacity-25",
                hasActive ? "hover:scale-105" : "",
              ].join(" ")}
              style={{
                background: hasActive ? "var(--ink)" : "rgba(61, 40, 23, 0.15)",
                color: hasActive ? "var(--paper)" : "var(--ink-fade)",
                boxShadow: hasActive
                  ? "0 4px 12px rgba(61, 40, 23, 0.25)"
                  : "none",
              }}
            >
              {masterPaused ? <PlayIcon /> : <PauseIcon />}
            </button>

            {/* Master volume slider — hidden on very small screens */}
            <div className="hidden w-32 items-center gap-2 md:flex">
              <VolumeIcon />
              <input
                type="range"
                min={0}
                max={100}
                value={masterPct}
                onChange={(e) => setMasterVolume(Number(e.target.value) / 100)}
                aria-label="Master volume"
                className="cream-slider w-full"
              />
            </div>
          </div>

          {/* RIGHT — presets button */}
          <button
            onClick={() => setPresetsOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 transition-all hover:scale-105 sm:px-4"
            style={{
              borderColor: "var(--line)",
              background: "rgba(61, 40, 23, 0.04)",
              color: "var(--ink)",
            }}
          >
            <SparkleIcon />
            <span className="hidden font-display text-sm italic sm:inline">
              Presets
            </span>
          </button>
        </div>
      </div>

      <PresetsModal open={presetsOpen} onClose={() => setPresetsOpen(false)} />
    </>
  );
}

/** Tiny dot visualization of active sounds. */
function MixVisualizer({ sounds }: { sounds: typeof SOUNDS }) {
  if (sounds.length === 0) {
    return (
      <div
        className="flex size-11 shrink-0 items-center justify-center rounded-xl"
        style={{ background: "rgba(61, 40, 23, 0.06)" }}
      >
        <span className="text-base opacity-50">🎧</span>
      </div>
    );
  }

  return (
    <div
      className="grid size-11 shrink-0 grid-cols-2 grid-rows-2 gap-0.5 rounded-xl p-1"
      style={{ background: "rgba(61, 40, 23, 0.06)" }}
    >
      {sounds.slice(0, 4).map((s) => (
        <div
          key={s.id}
          className="rounded-md"
          style={{ background: s.bg }}
          title={s.name}
        />
      ))}
      {/* Fill empty cells if fewer than 4 sounds */}
      {Array.from({ length: Math.max(0, 4 - sounds.length) }).map((_, i) => (
        <div key={`empty-${i}`} />
      ))}
    </div>
  );
}

function PlayIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden><path d="M8 5v14l11-7z" /></svg>;
}
function PauseIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>;
}
function VolumeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ color: "var(--ink-fade)" }}>
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 010 7.07" />
    </svg>
  );
}
function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M12 2l1.5 5L18 8.5l-4.5 1.5L12 15l-1.5-5L6 8.5 10.5 7z" opacity="0.9" />
      <path d="M19 14l0.7 2.3L22 17l-2.3 0.7L19 20l-0.7-2.3L16 17l2.3-0.7z" opacity="0.7" />
    </svg>
  );
}
