// lib/sounds.ts
// Static sound catalog. Vibrant pastels designed for night theme.

export type Sound = {
  id: string;
  name: string;
  emoji: string;
  src: string;
  bg: string;
  glow: string;
};

export const SOUNDS: Sound[] = [
  { id: "rain",        name: "Rain",        emoji: "🌧️", src: "/sounds/rain.mp3",        bg: "#7ba8d4", glow: "rgba(125, 175, 220, 0.65)" },
  { id: "thunder",     name: "Thunder",     emoji: "⛈️", src: "/sounds/thunder.mp3",     bg: "#9888c8", glow: "rgba(155, 140, 210, 0.65)" },
  { id: "ocean",       name: "Ocean",       emoji: "🌊", src: "/sounds/ocean.mp3",       bg: "#6dc4b4", glow: "rgba(110, 200, 185, 0.65)" },
  { id: "forest",      name: "Forest",      emoji: "🌲", src: "/sounds/forest.mp3",      bg: "#8cc678", glow: "rgba(145, 200, 125, 0.65)" },
  { id: "fireplace",   name: "Fireplace",   emoji: "🔥", src: "/sounds/fireplace.mp3",   bg: "#f0a070", glow: "rgba(245, 165, 110, 0.7)" },
  { id: "cafe",        name: "Cafe",        emoji: "☕", src: "/sounds/cafe.mp3",        bg: "#e8b878", glow: "rgba(235, 185, 125, 0.65)" },
  { id: "white-noise", name: "White Noise", emoji: "📻", src: "/sounds/white-noise.mp3", bg: "#c8c0b0", glow: "rgba(210, 200, 185, 0.6)" },
  { id: "pink-noise",  name: "Pink Noise",  emoji: "🎵", src: "/sounds/pink-noise.mp3",  bg: "#ed9caf", glow: "rgba(240, 165, 180, 0.65)" },
  { id: "crickets",    name: "Crickets",    emoji: "🦗", src: "/sounds/crickets.mp3",    bg: "#c4cc70", glow: "rgba(195, 205, 120, 0.65)" },
];

export const SOUND_IDS = SOUNDS.map((s) => s.id);
export type SoundId = (typeof SOUNDS)[number]["id"];
