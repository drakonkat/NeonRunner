import { LevelConfig } from '../types';
export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    speed: 0.65, 
    obstacleDensity: 0.5, 
    color: '#0f172a', 
    groundColor: '#1e293b',
    threshold: 2000 
  },
  {
    id: 2,
    speed: 0.8, 
    obstacleDensity: 0.6, 
    color: '#4c1d95', 
    groundColor: '#5b21b6',
    threshold: 6000 
  },
  {
    id: 3,
    speed: 0.95, 
    obstacleDensity: 0.7, 
    color: '#7f1d1d', 
    groundColor: '#991b1b',
    threshold: 12000 
  }
];

export const INFINITE_SCALING = {
  SPEED_INCREMENT: 0.05, 
  DENSITY_INCREMENT: 0.03, 
  DENSITY_CAP: 0.85, 
  SCORE_THRESHOLD_INCREMENT: 8000 
};
