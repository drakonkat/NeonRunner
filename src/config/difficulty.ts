import { Difficulty, LocalizedText } from '../types';
import { INFINITE_SCALING } from './levels';

export interface DifficultyMod {
  speed: number;
  density: number;
  score: number;
  coinMultiplier: number;
  enemyRatio: number;
  gapChance: number;
  spawnDistance: number;
  label: LocalizedText;
  color: string;
}

export const DEFAULT_DIFFICULTY: Difficulty = 'SCRIPT_KIDDIE';

export const DIFFICULTY_MODS: Record<Difficulty, DifficultyMod> = {
  SCRIPT_KIDDIE: {
    speed: 0.6,
    density: 0.4,
    score: 0.5,
    coinMultiplier: 0.5,
    enemyRatio: 0.15,
    gapChance: 0,
    spawnDistance: 16,
    label: { en: "NOOB", it: "NOOB" },
    color: "#4ade80"
  },
  CYBER_PUNK: {
    speed: 1.0,
    density: 0.8,
    score: 1.0,
    coinMultiplier: 1.0,
    enemyRatio: 0.35,
    gapChance: 0.05,
    spawnDistance: 12,
    label: { en: "HACKER", it: "HACKER" },
    color: "#22d3ee"
  },
  NET_RUNNER: {
    speed: 1.6,
    density: 1.2,
    score: 2.5,
    coinMultiplier: 2.5,
    enemyRatio: 0.5,
    gapChance: 0.12,
    spawnDistance: 10,
    label: { en: "GOD", it: "DIO" },
    color: "#ef4444"
  }
};

export function scaleDensity(baseDensity: number, difficulty: Difficulty): number {
  return Math.min(INFINITE_SCALING.DENSITY_CAP, baseDensity * DIFFICULTY_MODS[difficulty].density);
}
