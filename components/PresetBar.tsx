// components/PresetBar.tsx
"use client";

import { PRESETS } from "@/lib/presets";
import { useSoundStore } from "@/store/useSoundStore";

export function PresetBar() {
  const applyPreset = useSoundStore((s) => s.applyPreset);

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {PRESETS.map((preset) => (
        <button
          key={preset.id}
          onClick={() => applyPreset(preset.mix)}
          title={preset.description}
          className={[
            "group flex items-center gap-2 rounded-full border px-3.5 py-1.5 transition-all",
            "hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
          ].join(" ")}
          style={{
            background: "rgba(244, 237, 228, 0.025)",
            borderColor: "var(--line)",
          }}
        >
          <span className="text-sm">{preset.emoji}</span>
          <span className="font-display text-base italic text-white/75 group-hover:text-white">
            {preset.name}
          </span>
        </button>
      ))}
    </div>
  );
}
