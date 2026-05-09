// components/MasterControls.tsx
"use client";

import { useSoundStore } from "@/store/useSoundStore";

export function MasterControls() {
  const masterVolume = useSoundStore((s) => s.masterVolume);
  const masterPaused = useSoundStore((s) => s.masterPaused);
  const playing = useSoundStore((s) => s.playing);
  const setMasterVolume = useSoundStore((s) => s.setMasterVolume);
  const toggleMaster = useSoundStore((s) => s.toggleMaster);
  const stopAll = useSoundStore((s) => s.stopAll);

  const activeCount = Object.values(playing).filter(Boolean).length;
  const hasActive = activeCount > 0 || masterPaused;
  const masterPct = Math.round(masterVolume * 100);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm">
      <div className="flex flex-wrap items-center gap-4">
        {/* Play / Pause All */}
        <button
          onClick={toggleMaster}
          disabled={!hasActive}
          aria-label={masterPaused ? "Resume all sounds" : "Pause all sounds"}
          className={[
            "flex size-11 items-center justify-center rounded-full transition-all",
            "disabled:cursor-not-allowed disabled:opacity-30",
            hasActive
              ? "bg-white text-black hover:scale-105"
              : "bg-white/10 text-white/40",
          ].join(" ")}
        >
          {masterPaused ? <PlayIcon /> : <PauseIcon />}
        </button>

        {/* Master volume */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <VolumeIcon className="size-4 shrink-0 text-white/50" />
          <input
            type="range"
            min={0}
            max={100}
            value={masterPct}
            onChange={(e) => setMasterVolume(Number(e.target.value) / 100)}
            aria-label="Master volume"
            className="noise-slider w-full"
          />
          <span className="w-10 shrink-0 text-right text-xs tabular-nums text-white/50">
            {masterPct}%
          </span>
        </div>

        {/* Status + Stop All */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/40">
            {activeCount > 0
              ? `${activeCount} playing`
              : masterPaused
                ? "Paused"
                : "Idle"}
          </span>
          <button
            onClick={stopAll}
            disabled={!hasActive}
            className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            Stop all
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Inline icons (no icon-library dependency) ---------- */

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}

function VolumeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 010 7.07" />
    </svg>
  );
}
