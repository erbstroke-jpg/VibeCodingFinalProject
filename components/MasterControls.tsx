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
    <div
      className="rounded-full border px-4 py-2.5 backdrop-blur-md"
      style={{
        background: "rgba(12, 10, 20, 0.6)",
        borderColor: "var(--line)",
      }}
    >
      <div className="flex items-center gap-4">
        {/* Play / Pause All */}
        <button
          onClick={toggleMaster}
          disabled={!hasActive}
          aria-label={masterPaused ? "Resume all sounds" : "Pause all sounds"}
          className={[
            "flex size-8 items-center justify-center rounded-full transition-all",
            "disabled:cursor-not-allowed disabled:opacity-25",
            hasActive
              ? "bg-white text-black hover:scale-110"
              : "bg-white/10 text-white/40",
          ].join(" ")}
        >
          {masterPaused ? <PlayIcon /> : <PauseIcon />}
        </button>

        {/* Status */}
        <div className="hidden min-w-[80px] sm:block">
          <span className="text-[11px] uppercase tracking-[0.15em] text-white/40">
            {activeCount > 0
              ? `${activeCount} playing`
              : masterPaused
                ? "Paused"
                : "Idle"}
          </span>
        </div>

        {/* Master volume */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <VolumeIcon />
          <input
            type="range"
            min={0}
            max={100}
            value={masterPct}
            onChange={(e) => setMasterVolume(Number(e.target.value) / 100)}
            aria-label="Master volume"
            className="thin-slider w-full"
          />
          <span className="w-8 shrink-0 text-right text-[11px] tabular-nums text-white/40">
            {masterPct}
          </span>
        </div>

        {/* Stop All */}
        <button
          onClick={stopAll}
          disabled={!hasActive}
          className="text-[11px] uppercase tracking-[0.15em] text-white/40 transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          Stop
        </button>
      </div>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden>
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}

function VolumeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5 shrink-0 text-white/40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
    </svg>
  );
}
