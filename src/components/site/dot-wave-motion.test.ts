import { describe, expect, it } from "vitest";
import { waveOpacity, wavePhase } from "./dot-wave-motion";

describe("hero dot wave", () => {
  it("reduces dot visibility by 20% then a further 30% across the wave", () => {
    for (const energy of [0, 0.5, 1]) {
      expect(waveOpacity(energy)).toBeCloseTo((0.25 + energy * 0.6) * 0.56);
    }
  });

  it("reduces the original wave speed by 40%", () => {
    expect(wavePhase(1000)).toBeCloseTo(0.72);
    expect(wavePhase(2000) - wavePhase(1000)).toBeCloseTo(0.72);
  });
});