import { describe, expect, it } from 'vitest';
import { DEFAULT_DIFFICULTY, DIFFICULTY_MODS, scaleDensity } from '../../config/difficulty';
import { INFINITE_SCALING } from '../../config/levels';

describe('difficulty balance', () => {
  it('starts new players on the beginner difficulty', () => {
    expect(DEFAULT_DIFFICULTY).toBe('SCRIPT_KIDDIE');
  });

  it('keeps density within the cap for every difficulty', () => {
    for (const difficulty of Object.keys(DIFFICULTY_MODS)) {
      expect(scaleDensity(100, difficulty as keyof typeof DIFFICULTY_MODS)).toBe(INFINITE_SCALING.DENSITY_CAP);
    }
  });

  it('gives beginner mode fewer enemies and no platform gaps', () => {
    const beginner = DIFFICULTY_MODS.SCRIPT_KIDDIE;
    const normal = DIFFICULTY_MODS.CYBER_PUNK;

    expect(beginner.enemyRatio).toBeLessThan(normal.enemyRatio);
    expect(beginner.gapChance).toBe(0);
    expect(beginner.spawnDistance).toBeGreaterThan(normal.spawnDistance);
  });
});
