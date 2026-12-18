import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createSpawners } from '../../game/spawner';
import type { GameContext } from '../../game/context';

describe('coin pool', () => {
  it('reuses released coin groups', () => {
    const coinsRef: { current: THREE.Group[] } = { current: [] };
    const ctx = {
      sceneRef: { current: new THREE.Scene() },
      coinsRef,
      obstaclesRef: { current: [] },
      gapsRef: { current: [] },
    } as unknown as GameContext;
    const spawners = createSpawners(ctx);

    spawners.spawnCoin(-50);
    expect(coinsRef.current).toHaveLength(3);

    const reused = coinsRef.current[0];
    spawners.releaseCoin(reused);
    expect(reused.visible).toBe(false);

    spawners.spawnCoin(-50);
    expect(coinsRef.current).toHaveLength(6);
    expect(coinsRef.current).toContain(reused);
    expect(reused.visible).toBe(true);
  });
});
