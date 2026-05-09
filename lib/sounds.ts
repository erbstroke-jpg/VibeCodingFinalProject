// lib/sounds.ts
// Static sound catalog. Data only — no logic.
// To add a sound: drop the .mp3 in public/sounds/ and add an entry below.

export type Sound = {
  id: string;
  name: string;
  emoji: string;
  src: string;
  // Hint for visual theming — Tailwind class fragment used in SoundCard.
  accent: string;
};

export const SOUNDS: Sound[] = [
  { id: "rain",        name: "Rain",        emoji: "🌧️", src: "/sounds/rain.mp3",        accent: "from-blue-500/30 to-blue-700/10" },
  { id: "thunder",     name: "Thunder",     emoji: "⛈️", src: "/sounds/thunder.mp3",     accent: "from-indigo-500/30 to-purple-700/10" },
  { id: "ocean",       name: "Ocean",       emoji: "🌊", src: "/sounds/ocean.mp3",       accent: "from-cyan-500/30 to-teal-700/10" },
  { id: "forest",      name: "Forest",      emoji: "🌲", src: "/sounds/forest.mp3",      accent: "from-emerald-500/30 to-green-700/10" },
  { id: "fireplace",   name: "Fireplace",   emoji: "🔥", src: "/sounds/fireplace.mp3",   accent: "from-orange-500/30 to-red-700/10" },
  { id: "cafe",        name: "Cafe",        emoji: "☕", src: "/sounds/cafe.mp3",        accent: "from-amber-500/30 to-yellow-700/10" },
  { id: "white-noise", name: "White Noise", emoji: "📻", src: "/sounds/white-noise.mp3", accent: "from-slate-400/30 to-slate-600/10" },
  { id: "pink-noise",  name: "Pink Noise",  emoji: "🎵", src: "/sounds/pink-noise.mp3",  accent: "from-pink-500/30 to-rose-700/10" },
  { id: "crickets",    name: "Crickets",    emoji: "🦗", src: "/sounds/crickets.mp3",    accent: "from-lime-500/30 to-green-700/10" },
];

export const SOUND_IDS = SOUNDS.map((s) => s.id);
export type SoundId = (typeof SOUNDS)[number]["id"];
