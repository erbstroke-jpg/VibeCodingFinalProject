// components/PresetBar.tsx
"use client";

import { PRESETS } from "@/lib/presets";
import { useSoundStore } from "@/store/useSoundStore";

export function PresetBar() {
  const applyPreset = useSoundStore((s) => s.applyPreset);

  return (
    <div className="flex flex-wrap gap-2">
      {PRESETS.map((preset) => (
        <button
          key={preset.id}
          onClick={() => applyPreset(preset.mix)}
          title={preset.description}
          className={[
            "group flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03]",
            "px-4 py-2 text-sm text-white/80 transition-all",
            "hover:border-white/30 hover:bg-white/[0.06] hover:text-white",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
          ].join(" ")}
        >
          <span className="text-base">{preset.emoji}</span>
          <span className="font-medium">{preset.name}</span>
        </button>
      ))}
    </div>
  );
}
