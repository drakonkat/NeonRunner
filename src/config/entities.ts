import { PowerUpType } from '../types';
export const POWERUP_CONFIG = {
  BASE_DURATION: 5000, 
  DURATION_PER_LEVEL: 1000, 
  SPAWN_CHANCE: 0.05, 
  SPEED_BOOST_MULTIPLIER: 1.5
};

export const COIN_CONFIG = {
  SPAWN_CHANCE: 0.9,  
  POINTS: 50
};

export const ENEMY_CONFIG = {
  SPAWN_RATIO: 0.5, 
  SPEED_OFFSET: 0.15,
  WOBBLE_SPEED: 8,
  WOBBLE_AMP: 0.5
};

export const UPGRADE_CONFIG = {
  BASE_COST: 100,
  COST_MULTIPLIER: 2.0,
  MAX_LEVEL: 5,
  NAMES: {
    [PowerUpType.SHIELD]: { en: 'Plasma Shield', it: 'Plasma Shield' },
    [PowerUpType.MULTIPLIER]: { en: 'Quantum Bit', it: 'Quantum Bit' },
    [PowerUpType.SPEED]: { en: 'Overclock', it: 'Overclock' }
  }
};