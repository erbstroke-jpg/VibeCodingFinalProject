// components/PresetsModal.tsx
"use client";

import { useEffect } from "react";
import { PRESETS } from "@/lib/presets";
import { SOUNDS } from "@/lib/sounds";
import { useSoundStore } from "@/store/useSoundStore";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function PresetsModal({ open, onClose }: Props) {
  const applyPreset = useSoundStore((s) => s.applyPreset);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-30 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Presets"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-3xl border"
        style={{
          background: "var(--paper)",
          borderColor: "var(--line)",
          boxShadow: "0 24px 60px rgba(61, 40, 23, 0.3)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid var(--line-soft)" }}
        >
          <div>
            <h2 className="font-display text-2xl italic" style={{ color: "var(--ink)" }}>
              Presets
            </h2>
            <p className="mt-1 text-xs" style={{ color: "var(--ink-fade)" }}>
              Hand-picked mixes for a moment
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-black/5"
            style={{ color: "var(--ink-soft)" }}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Preset cards */}
        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
          {PRESETS.map((preset) => {
            const soundsInPreset = SOUNDS.filter((s) => preset.mix[s.id]);
            return (
              <button
                key={preset.id}
                onClick={() => {
                  applyPreset(preset.mix);
                  onClose();
                }}
                className="group relative overflow-hidden rounded-2xl border p-5 text-left transition-all hover:scale-[1.02]"
                style={{
                  background: "rgba(255, 250, 240, 0.6)",
                  borderColor: "var(--line)",
                }}
              >
                {/* Decorative blob in corner */}
                <div
                  className="absolute -right-6 -top-6 size-20 rounded-full opacity-50 blur-xl transition-opacity group-hover:opacity-80"
                  style={{ background: soundsInPreset[0]?.bg ?? "var(--peach)" }}
                />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{preset.emoji}</span>
                    <h3 className="font-display text-2xl italic" style={{ color: "var(--ink)" }}>
                      {preset.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                    {preset.description}
                  </p>

                  {/* Sound chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {soundsInPreset.map((s) => (
                      <span
                        key={s.id}
                        className="rounded-full px-2.5 py-1 text-[11px]"
                        style={{
                          background: s.bg,
                          color: "var(--ink)",
                        }}
                      >
                        {s.emoji} {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
