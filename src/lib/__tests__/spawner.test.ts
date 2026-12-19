import * as THREE from 'three';
import { describe, expect, it, vi } from 'vitest';
import { createSpawners } from '../../game/spawner';
import type { GameContext } from '../../game/context';

describe('obstacle spawning', () => {
  it('does not create platform gaps when gap chance is zero', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0);
    const ctx = {
      sceneRef: { current: new THREE.Scene() },
      obstaclesRef: { current: [] },
      gapsRef: { current: [] },
      platformsRef: { current: [] },
    } as unknown as GameContext;
    const spawners = createSpawners(ctx);

    spawners.spawnObstacle(-50, 0);

    expect(ctx.gapsRef.current).toHaveLength(0);
    expect(ctx.platformsRef.current).toHaveLength(0);
    expect(ctx.obstaclesRef.current).toHaveLength(1);
    random.mockRestore();
  });
});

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
