// lib/sounds.ts
// Static sound catalog. Data only — no logic.

export type Sound = {
  id: string;
  name: string;
  emoji: string;
  src: string;
  /** Glow color used by the orb's radial gradient and progress ring. */
  glow: string;
  /** Hue rotation (deg) added to background when this sound is loud. */
  moodShift: number;
};

export const SOUNDS: Sound[] = [
  { id: "rain",        name: "Rain",        emoji: "🌧️", src: "/sounds/rain.mp3",        glow: "#7aa6ff", moodShift: 0 },
  { id: "thunder",     name: "Thunder",     emoji: "⛈️", src: "/sounds/thunder.mp3",     glow: "#9d8cff", moodShift: 20 },
  { id: "ocean",       name: "Ocean",       emoji: "🌊", src: "/sounds/ocean.mp3",       glow: "#5eead4", moodShift: -10 },
  { id: "forest",      name: "Forest",      emoji: "🌲", src: "/sounds/forest.mp3",      glow: "#86efac", moodShift: -20 },
  { id: "fireplace",   name: "Fireplace",   emoji: "🔥", src: "/sounds/fireplace.mp3",   glow: "#fb923c", moodShift: -40 },
  { id: "cafe",        name: "Cafe",        emoji: "☕", src: "/sounds/cafe.mp3",        glow: "#fbbf24", moodShift: -30 },
  { id: "white-noise", name: "White Noise", emoji: "📻", src: "/sounds/white-noise.mp3", glow: "#e5e7eb", moodShift: 0 },
  { id: "pink-noise",  name: "Pink Noise",  emoji: "🎵", src: "/sounds/pink-noise.mp3",  glow: "#f9a8d4", moodShift: 30 },
  { id: "crickets",    name: "Crickets",    emoji: "🦗", src: "/sounds/crickets.mp3",    glow: "#bef264", moodShift: -25 },
];

export const SOUND_IDS = SOUNDS.map((s) => s.id);
export type SoundId = (typeof SOUNDS)[number]["id"];
