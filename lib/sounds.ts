// lib/sounds.ts
// Static sound catalog. Pastel palette tuned for the Ghibli paper theme.

export type Sound = {
  id: string;
  name: string;
  emoji: string;
  src: string;
  /** Soft pastel fill for the orb body. */
  bg: string;
  /** Glow used in active halo. */
  glow: string;
};

export const SOUNDS: Sound[] = [
  { id: "rain",        name: "Rain",        emoji: "🌧️", src: "/sounds/rain.mp3",        bg: "#bcd4e6", glow: "rgba(150, 180, 220, 0.55)" },
  { id: "thunder",     name: "Thunder",     emoji: "⛈️", src: "/sounds/thunder.mp3",     bg: "#c8b8d8", glow: "rgba(170, 145, 200, 0.55)" },
  { id: "ocean",       name: "Ocean",       emoji: "🌊", src: "/sounds/ocean.mp3",       bg: "#a8d4cc", glow: "rgba(130, 195, 180, 0.55)" },
  { id: "forest",      name: "Forest",      emoji: "🌲", src: "/sounds/forest.mp3",      bg: "#bcd4a8", glow: "rgba(160, 195, 130, 0.55)" },
  { id: "fireplace",   name: "Fireplace",   emoji: "🔥", src: "/sounds/fireplace.mp3",   bg: "#f4b894", glow: "rgba(240, 160, 110, 0.6)" },
  { id: "cafe",        name: "Cafe",        emoji: "☕", src: "/sounds/cafe.mp3",        bg: "#e8c898", glow: "rgba(220, 180, 130, 0.55)" },
  { id: "white-noise", name: "White Noise", emoji: "📻", src: "/sounds/white-noise.mp3", bg: "#e0d4c4", glow: "rgba(200, 185, 165, 0.5)" },
  { id: "pink-noise",  name: "Pink Noise",  emoji: "🎵", src: "/sounds/pink-noise.mp3",  bg: "#f0c0c8", glow: "rgba(230, 165, 180, 0.55)" },
  { id: "crickets",    name: "Crickets",    emoji: "🦗", src: "/sounds/crickets.mp3",    bg: "#d4d8a8", glow: "rgba(180, 195, 130, 0.55)" },
];

export const SOUND_IDS = SOUNDS.map((s) => s.id);
export type SoundId = (typeof SOUNDS)[number]["id"];
