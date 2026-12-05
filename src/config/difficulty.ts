import { Difficulty, LocalizedText } from '../types';
export const DIFFICULTY_MODS: Record<Difficulty, { speed: number, density: number, score: number, coinMultiplier: number, label: LocalizedText, color: string }> = {
  SCRIPT_KIDDIE: {
    speed: 0.8,     
    density: 0.7,    
    score: 0.5,      
    coinMultiplier: 0.5, 
    label: { en: "NOOB", it: "NOOB" },
    color: "#4ade80" 
  },
  CYBER_PUNK: {
    speed: 1.5,
    density: 1.2,
    score: 1.0,
    coinMultiplier: 1.0, 
    label: { en: "HACKER", it: "HACKER" },
    color: "#22d3ee" 
  },
  NET_RUNNER: {
    speed: 2.3,      
    density: 1.9,    
    score: 2.5,      
    coinMultiplier: 2.5, 
    label: { en: "GOD", it: "DIO" },
    color: "#ef4444" 
  }
};
