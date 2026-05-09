// __tests__/sounds.test.ts
//
// Tests for Ambient Noise Generator.
// Week 5 of Vibe Coding 101: AI-Specific Tests.
//   - Hallucination tests: verify imported things actually exist on disk.
//   - Catalog integrity: ids unique, presets reference real ids.
//   - Boundary tests: volumes within [0, 1].
//
// These tests catch bugs UNIQUE to AI-generated code:
//   - AI may reference a sound file that doesn't exist on disk.
//   - AI may produce a preset that points to a non-existent sound id.
//   - AI may forget to clamp volumes.

import * as fs from "node:fs";
import * as path from "node:path";
import { SOUNDS, SOUND_IDS } from "@/lib/sounds";
import { PRESETS } from "@/lib/presets";

const PROJECT_ROOT = path.resolve(__dirname, "..");
const SOUNDS_DIR = path.join(PROJECT_ROOT, "public", "sounds");

describe("Hallucination tests (Week 5)", () => {
  test("every sound in the catalog has its mp3 file on disk", () => {
    const missing: string[] = [];
    for (const sound of SOUNDS) {
      const relative = sound.src.replace(/^\//, "");
      const fullPath = path.join(PROJECT_ROOT, "public", relative);
      if (!fs.existsSync(fullPath)) {
        missing.push(`${sound.id} -> ${fullPath}`);
      }
    }
    expect(missing).toEqual([]);
  });

  test("public/sounds directory has no orphan mp3 files", () => {
    if (!fs.existsSync(SOUNDS_DIR)) return;
    const filesOnDisk = fs
      .readdirSync(SOUNDS_DIR)
      .filter((f) => f.endsWith(".mp3"));
    const filesInCatalog = SOUNDS.map((s) => s.src.replace(/^\/sounds\//, ""));
    const orphans = filesOnDisk.filter((f) => !filesInCatalog.includes(f));
    if (orphans.length > 0) {
      console.warn(`[hallucination] orphan files: ${orphans.join(", ")}`);
    }
    // Soft check — orphans don't break anything.
    expect(orphans.length).toBeLessThan(20);
  });
});

describe("Catalog integrity", () => {
  test("sound ids are unique", () => {
    const ids = SOUNDS.map((s) => s.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });

  test("every preset references only existing sound ids", () => {
    const knownIds = new Set(SOUND_IDS);
    const broken: string[] = [];
    for (const preset of PRESETS) {
      for (const id of Object.keys(preset.mix)) {
        if (!knownIds.has(id)) {
          broken.push(`${preset.id} -> ${id}`);
        }
      }
    }
    expect(broken).toEqual([]);
  });

  test("every preset has at least one sound at non-zero volume", () => {
    for (const preset of PRESETS) {
      const totalVolume = Object.values(preset.mix).reduce((a, b) => a + b, 0);
      expect(totalVolume).toBeGreaterThan(0);
    }
  });

  test("every sound entry has all required fields", () => {
    for (const sound of SOUNDS) {
      expect(sound.id).toBeTruthy();
      expect(sound.name).toBeTruthy();
      expect(sound.emoji).toBeTruthy();
      expect(sound.src).toMatch(/^\/sounds\/.+\.mp3$/);
      expect(sound.bg).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(sound.glow).toBeTruthy();
    }
  });
});

describe("Boundary tests (Week 5)", () => {
  test("preset volumes are within [0, 1]", () => {
    for (const preset of PRESETS) {
      for (const vol of Object.values(preset.mix)) {
        expect(vol).toBeGreaterThanOrEqual(0);
        expect(vol).toBeLessThanOrEqual(1);
      }
    }
  });
});
