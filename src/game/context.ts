import * as THREE from 'three';
import { GlitchType, SkillType } from '../types';

export type Ref<T> = { current: T };

/**
 * Shared mutable context passed to the extracted game modules.
 * Every member is a stable ref owned by the GameCanvas component,
 * so modules can read/write game state without prop drilling.
 */
export interface GameContext {
  sceneRef: Ref<THREE.Scene | null>;
  playerRef: Ref<THREE.Mesh | null>;
  shieldMeshRef: Ref<THREE.Mesh | null>;
  gridRef: Ref<THREE.GridHelper | null>;
  particlesRef: Ref<THREE.Points | null>;
  activeEffectsRef: Ref<THREE.Group[]>;
  trailRef: Ref<THREE.Mesh[]>;
  obstaclesRef: Ref<THREE.Mesh[]>;
  enemiesRef: Ref<THREE.Group[]>;
  coinsRef: Ref<THREE.Group[]>;
  powerUpsRef: Ref<THREE.Group[]>;
  platformsRef: Ref<THREE.Mesh[]>;
  gapsRef: Ref<{ zStart: number; zEnd: number; mesh: THREE.Mesh }[]>;
  lastPowerUpZRef: Ref<number>;
  activeGlitchesRef: Ref<GlitchType[]>;
  selectedCharacterIdRef: Ref<string>;
  activeSkillRef: Ref<SkillType | null>;
  skillActiveTimeRef: Ref<number>;
  skillCooldownRef: Ref<number>;
  createExplosionRef: Ref<(pos: THREE.Vector3) => void>;
  spawnCoinRef: Ref<(zPos: number) => void>;
}
