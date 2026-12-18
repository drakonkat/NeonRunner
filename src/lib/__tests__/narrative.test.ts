import { describe, expect, it } from 'vitest';
import { GLITCH_MODS, NARRATIVE_SCENARIOS } from '../../config';

describe('local narrative content', () => {
  it('keeps scenarios localized and connected to real glitches', () => {
    const glitchIds = new Set(GLITCH_MODS.map(mod => mod.id));

    expect(NARRATIVE_SCENARIOS.length).toBeGreaterThan(8);
    for (const scenario of NARRATIVE_SCENARIOS) {
      expect(scenario.question.en).toBeTruthy();
      expect(scenario.question.it).toBeTruthy();
      expect(scenario.options).toHaveLength(3);

      for (const option of scenario.options) {
        expect(glitchIds.has(option.glitchId)).toBe(true);
        expect(option.text.en).toBeTruthy();
        expect(option.text.it).toBeTruthy();
        expect(option.flavorResult.en).toBeTruthy();
        expect(option.flavorResult.it).toBeTruthy();
      }
    }
  });
});
