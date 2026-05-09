// lib/presets.ts
// Curated sound mixes. Map: soundId -> volume in [0, 1].
// Sounds not listed = silent.

export type Preset = {
  id: string;
  name: string;
  description: string;
  emoji: string;
  mix: Record<string, number>;
};

export const PRESETS: Preset[] = [
  {
    id: "focus",
    name: "Focus",
    description: "Deep work — steady rain on a quiet cafe backdrop",
    emoji: "🎯",
    mix: {
      rain: 0.6,
      cafe: 0.3,
      "white-noise": 0.15,
    },
  },
  {
    id: "sleep",
    name: "Sleep",
    description: "Drift off — soft ocean and crickets at low volume",
    emoji: "🌙",
    mix: {
      ocean: 0.45,
      crickets: 0.3,
      "pink-noise": 0.2,
    },
  },
  {
    id: "cafe",
    name: "Cafe",
    description: "Cozy reading — fireplace and gentle chatter",
    emoji: "☕",
    mix: {
      cafe: 0.55,
      fireplace: 0.4,
      rain: 0.2,
    },
  },
  {
    id: "storm",
    name: "Storm",
    description: "Heavy weather — rain, thunder, and forest",
    emoji: "⛈️",
    mix: {
      rain: 0.7,
      thunder: 0.5,
      forest: 0.3,
    },
  },
];
