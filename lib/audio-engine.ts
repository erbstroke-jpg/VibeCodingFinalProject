// lib/audio-engine.ts
// THE ONLY FILE that calls `new Audio()` or audio APIs.
// Rule 2 from CLAUDE.md.
//
// We use HTMLAudioElement (not full Web Audio API) because:
//  - Per-element .volume and .loop are enough for this MVP.
//  - No graph, no nodes, no autoplay headaches.
//  - Simpler to test and reason about.

import { SOUNDS, type Sound } from "./sounds";

type AudioMap = Map<string, HTMLAudioElement>;

let audioMap: AudioMap | null = null;

/** Lazily initialise one HTMLAudioElement per sound. SSR-safe. */
function getMap(): AudioMap {
  if (typeof window === "undefined") {
    // Should never happen — engine is only called from client components.
    // Return an empty map so types stay honest.
    return new Map();
  }
  if (audioMap) return audioMap;

  const map: AudioMap = new Map();
  for (const sound of SOUNDS) {
    const el = new Audio(sound.src);
    el.loop = true;
    el.preload = "none"; // don't fetch until user clicks
    el.volume = 0.5;
    map.set(sound.id, el);
  }
  audioMap = map;
  return map;
}

/** Start playing a sound (loops automatically). Idempotent. */
export async function play(id: string): Promise<void> {
  const el = getMap().get(id);
  if (!el) return;
  try {
    await el.play();
  } catch (err) {
    // Autoplay block or load error. Surface to console for debugging.
    console.warn(`[audio-engine] play("${id}") failed:`, err);
  }
}

/** Pause a sound. Position is preserved. */
export function pause(id: string): void {
  const el = getMap().get(id);
  if (!el) return;
  el.pause();
}

/** Set per-sound volume in [0, 1]. */
export function setVolume(id: string, volume: number): void {
  const el = getMap().get(id);
  if (!el) return;
  el.volume = clamp01(volume);
}

/** Pause every sound (used by master pause). Returns ids that were active. */
export function pauseAll(): string[] {
  const active: string[] = [];
  for (const [id, el] of getMap()) {
    if (!el.paused) {
      el.pause();
      active.push(id);
    }
  }
  return active;
}

/** Resume the given sounds (used by master play after master pause). */
export async function resumeMany(ids: string[]): Promise<void> {
  await Promise.all(ids.map((id) => play(id)));
}

/** Apply a master scale to every sound's *current* effective volume.
 *  We pass the per-sound base volumes from the store so the engine stays stateless. */
export function applyMasterVolume(
  baseVolumes: Record<string, number>,
  master: number
): void {
  const m = clamp01(master);
  for (const [id, el] of getMap()) {
    const base = clamp01(baseVolumes[id] ?? 0.5);
    el.volume = base * m;
  }
}

/** Test/inspection helper. Returns a snapshot of the current engine state. */
export function _snapshot(): Array<{ id: string; paused: boolean; volume: number }> {
  return Array.from(getMap().entries()).map(([id, el]) => ({
    id,
    paused: el.paused,
    volume: el.volume,
  }));
}

/** Reset between tests. */
export function _reset(): void {
  if (audioMap) {
    for (const el of audioMap.values()) el.pause();
    audioMap = null;
  }
}

function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

// Re-export for convenience.
export type { Sound };
