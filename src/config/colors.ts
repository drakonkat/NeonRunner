import { PowerUpType } from '../types';
export const COLORS = {
  PLAYER: '#38bdf8', 
  OBSTACLE: '#f472b6', 
  OBSTACLE_LOW: '#fb923c', 
  OBSTACLE_HIGH: '#22d3ee', 
  OBSTACLE_FLYING: '#fbbf24', 
  ENEMY: '#ef4444', 
  COIN: '#facc15', 
  POWERUPS: {
    [PowerUpType.SHIELD]: '#22d3ee', 
    [PowerUpType.MULTIPLIER]: '#a855f7', 
    [PowerUpType.SPEED]: '#f97316' 
  }
};
