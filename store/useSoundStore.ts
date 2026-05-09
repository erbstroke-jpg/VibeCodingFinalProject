// store/useSoundStore.ts
// Coordinates sound state. Calls the audio engine inside actions.
// No JSX, no DOM. Rule 3 from CLAUDE.md.

import { create } from "zustand";
import * as engine from "@/lib/audio-engine";
import { SOUNDS } from "@/lib/sounds";

type State = {
  /** Per-sound: is it currently playing? */
  playing: Record<string, boolean>;
  /** Per-sound base volume in [0, 1]. */
  volumes: Record<string, number>;
  /** Global volume multiplier in [0, 1]. */
  masterVolume: number;
  /** When master-paused, we remember which ids were active so we can resume. */
  masterPaused: boolean;
  pausedByMaster: string[];
};

type Actions = {
  toggle: (id: string) => void;
  setVolume: (id: string, v: number) => void;
  setMasterVolume: (v: number) => void;
  toggleMaster: () => void;
  applyPreset: (mix: Record<string, number>) => void;
  stopAll: () => void;
};

const initialPlaying: Record<string, boolean> = Object.fromEntries(
  SOUNDS.map((s) => [s.id, false])
);
const initialVolumes: Record<string, number> = Object.fromEntries(
  SOUNDS.map((s) => [s.id, 0.5])
);

export const useSoundStore = create<State & Actions>((set, get) => ({
  playing: initialPlaying,
  volumes: initialVolumes,
  masterVolume: 0.8,
  masterPaused: false,
  pausedByMaster: [],

  toggle: (id) => {
    const { playing, volumes, masterVolume } = get();
    const wasPlaying = playing[id];

    if (wasPlaying) {
      engine.pause(id);
    } else {
      engine.setVolume(id, (volumes[id] ?? 0.5) * masterVolume);
      void engine.play(id);
    }

    set({
      playing: { ...playing, [id]: !wasPlaying },
      // Any user toggle exits "master paused" mode.
      masterPaused: false,
      pausedByMaster: [],
    });
  },

  setVolume: (id, v) => {
    const { volumes, masterVolume } = get();
    const next = clamp01(v);
    engine.setVolume(id, next * masterVolume);
    set({ volumes: { ...volumes, [id]: next } });
  },

  setMasterVolume: (v) => {
    const next = clamp01(v);
    const { volumes } = get();
    engine.applyMasterVolume(volumes, next);
    set({ masterVolume: next });
  },

  toggleMaster: () => {
    const { masterPaused, pausedByMaster, playing } = get();

    if (masterPaused) {
      // Resume only the ones we paused.
      void engine.resumeMany(pausedByMaster);
      const restored = { ...playing };
      for (const id of pausedByMaster) restored[id] = true;
      set({ playing: restored, masterPaused: false, pausedByMaster: [] });
    } else {
      const wereActive = engine.pauseAll();
      const cleared = { ...playing };
      for (const id of wereActive) cleared[id] = false;
      set({ playing: cleared, masterPaused: true, pausedByMaster: wereActive });
    }
  },

  applyPreset: (mix) => {
    const { masterVolume } = get();
    // 1. Pause every sound NOT in the preset.
    const nextPlaying: Record<string, boolean> = { ...initialPlaying };
    const nextVolumes: Record<string, number> = { ...get().volumes };

    for (const sound of SOUNDS) {
      const target = mix[sound.id];
      if (target && target > 0) {
        nextVolumes[sound.id] = clamp01(target);
        nextPlaying[sound.id] = true;
        engine.setVolume(sound.id, clamp01(target) * masterVolume);
        void engine.play(sound.id);
      } else {
        engine.pause(sound.id);
      }
    }

    set({
      playing: nextPlaying,
      volumes: nextVolumes,
      masterPaused: false,
      pausedByMaster: [],
    });
  },

  stopAll: () => {
    engine.pauseAll();
    set({
      playing: { ...initialPlaying },
      masterPaused: false,
      pausedByMaster: [],
    });
  },
}));

function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}
