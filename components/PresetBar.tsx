// components/PresetBar.tsx
"use client";

import { PRESETS } from "@/lib/presets";
import { useSoundStore } from "@/store/useSoundStore";

export function PresetBar() {
  const applyPreset = useSoundStore((s) => s.applyPreset);

  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {PRESETS.map((preset) => (
        <button
          key={preset.id}
          onClick={() => applyPreset(preset.mix)}
          title={preset.description}
          className={[
            "group flex items-center gap-2.5 rounded-full border px-4 py-2 transition-all",
            "hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
          ].join(" ")}
          style={{
            background: "rgba(244, 237, 228, 0.03)",
            borderColor: "rgba(244, 237, 228, 0.12)",
            color: "rgba(244, 237, 228, 0.85)",
          }}
        >
          <span className="text-base">{preset.emoji}</span>
          <span className="font-display text-lg italic leading-none">
            {preset.name}
          </span>
        </button>
      ))}
    </div>
  );
}
