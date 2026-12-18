import * as THREE from 'three';
import { Lane, PowerUpType } from '../types';
import { LANE_WIDTH, COLORS } from '../config';
import { GameContext } from './context';

export interface Spawners {
  isOccupied: (lane: number, zPos: number) => boolean;
  spawnPlatformSequence: (zStart: number) => void;
  spawnObstacle: (zPos: number) => void;
  spawnEnemy: (zPos: number) => void;
  spawnCoin: (zPos: number) => void;
  releaseCoin: (group: THREE.Group) => void;
  spawnPowerUp: (zPos: number) => void;
}

/** Factory for all entity spawning logic (obstacles, enemies, coins, powerups, gaps/platforms). */
export function createSpawners(ctx: GameContext): Spawners {
  const coinPool: THREE.Group[] = [];

  const isOccupied = (lane: number, zPos: number) => {
    // Check Standard Obstacles
    const stdCheck = ctx.obstaclesRef.current.some(obj =>
      Math.abs(obj.position.z - zPos) < 2 &&
      Math.abs(obj.position.x - (lane * LANE_WIDTH)) < 0.5
    );
    if (stdCheck) return true;

    // Check Gaps (If we are in a gap, we can't spawn normal stuff unless it's a platform)
    const gapCheck = ctx.gapsRef.current.some(gap => zPos >= gap.zStart && zPos <= gap.zEnd);
    return gapCheck;
  };

  const spawnPlatformSequence = (zStart: number) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const gapLength = 20;

    // 1. Create Gap Visual
    const gapGeo = new THREE.PlaneGeometry(LANE_WIDTH * 5, gapLength);
    const gapMat = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
    const gapMesh = new THREE.Mesh(gapGeo, gapMat);
    gapMesh.rotation.x = -Math.PI / 2;
    gapMesh.position.set(0, -0.45, zStart + gapLength / 2); // Slightly above ground to cover it
    scene.add(gapMesh);

    ctx.gapsRef.current.push({
      zStart: zStart,
      zEnd: zStart + gapLength,
      mesh: gapMesh
    });

    // 2. Spawn Moving Platforms
    // We spawn 3 platforms
    const platformCount = 3;
    const spacing = gapLength / (platformCount + 1);

    for (let i = 1; i <= platformCount; i++) {
      const zPos = zStart + (i * spacing);
      const isHoriz = Math.random() > 0.5;

      const pGeo = new THREE.BoxGeometry(2.0, 0.2, 2.0);
      const pMat = new THREE.MeshStandardMaterial({
        color: 0x00ffcc,
        emissive: 0x004433,
        metalness: 0.8,
        roughness: 0.2
      });
      const platform = new THREE.Mesh(pGeo, pMat);

      platform.position.set(0, 0, zPos); // Start at 0 height
      platform.castShadow = true;

      platform.userData = {
        type: 'PLATFORM',
        moveType: isHoriz ? 'HORIZ' : 'VERT',
        speed: 2 + Math.random() * 2,
        offset: Math.random() * Math.PI * 2,
        baseY: 0,
        amp: isHoriz ? 3.5 : 1.0
      };

      scene.add(platform);
      ctx.platformsRef.current.push(platform);
    }
  };

  const spawnObstacle = (zPos: number) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const lanes = [Lane.LEFT, Lane.CENTER, Lane.RIGHT];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];

    if (isOccupied(lane, zPos)) return;

    const rand = Math.random();
    // 10% chance for Moving Platform Gap (if difficulty is high enough or randomly)
    if (rand < 0.10) {
      spawnPlatformSequence(zPos);
      return;
    }

    let type: 'WALL' | 'HURDLE' | 'BEAM' | 'RAMP' = 'WALL';

    if (rand < 0.25) type = 'HURDLE';
    else if (rand < 0.45) type = 'BEAM';
    else if (rand < 0.55) type = 'RAMP';
    else type = 'WALL';

    let geo, mat, yPos, scaleY;
    let rotationZ = 0;

    if (type === 'HURDLE') {
      geo = new THREE.BoxGeometry(1.5, 0.4, 0.4);
      mat = new THREE.MeshStandardMaterial({ color: COLORS.OBSTACLE_LOW, roughness: 0.2, emissive: COLORS.OBSTACLE_LOW, emissiveIntensity: 0.5 });
      yPos = -0.3;
      scaleY = 0.4;
    } else if (type === 'BEAM') {
      geo = new THREE.BoxGeometry(2.0, 0.4, 0.4);
      mat = new THREE.MeshStandardMaterial({ color: COLORS.OBSTACLE_FLYING, roughness: 0.2, emissive: COLORS.OBSTACLE_FLYING, emissiveIntensity: 0.5 });
      yPos = 0.65;
      scaleY = 0.4;
    } else if (type === 'RAMP') {
      geo = new THREE.CylinderGeometry(0.5, 0.5, 2.0, 3);
      mat = new THREE.MeshStandardMaterial({
        color: 0xFF4500,
        roughness: 0.1,
        emissive: 0xFF4500,
        emissiveIntensity: 0.3,
        flatShading: true
      });
      yPos = -0.25;
      scaleY = 0.6;
      rotationZ = Math.PI / 2;
    } else {
      geo = new THREE.BoxGeometry(1, 1, 1);
      mat = new THREE.MeshStandardMaterial({ color: COLORS.OBSTACLE, roughness: 0.2 });
      yPos = 0;
      scaleY = 1;
    }

    const obs = new THREE.Mesh(geo, mat);
    obs.position.set(lane * LANE_WIDTH, yPos, zPos);
    if (type === 'RAMP') {
      obs.rotation.z = rotationZ;
      obs.rotation.y = Math.PI / 2;
    }

    obs.castShadow = true;
    obs.userData = {
      type: 'OBSTACLE',
      subType: type,
      height: scaleY,
      yPos: yPos
    };
    scene.add(obs);
    ctx.obstaclesRef.current.push(obs);
  };

  const spawnEnemy = (zPos: number) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const lanes = [Lane.LEFT, Lane.CENTER, Lane.RIGHT];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    if (isOccupied(lane, zPos)) return;
    const group = new THREE.Group();
    const geo = new THREE.TetrahedronGeometry(0.6);
    const mat = new THREE.MeshStandardMaterial({
      color: COLORS.ENEMY, emissive: COLORS.ENEMY, emissiveIntensity: 0.8, roughness: 0.4
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.rotation.x = -Math.PI / 4;
    mesh.rotation.z = Math.PI / 8;
    group.add(mesh);
    group.position.set(lane * LANE_WIDTH, 0.5, zPos);
    group.userData = { type: 'ENEMY', timeOffset: Math.random() * 100 };
    scene.add(group);
    ctx.enemiesRef.current.push(group);
  };

  const spawnCoin = (zPos: number) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const lanes = [Lane.LEFT, Lane.CENTER, Lane.RIGHT];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    if (isOccupied(lane, zPos)) return;
    for (let i = 0; i < 3; i++) {
      let group = coinPool.pop();
      if (!group) {
        group = new THREE.Group();
        const geo = new THREE.CylinderGeometry(0.4, 0.4, 0.1, 16);
        const mat = new THREE.MeshStandardMaterial({
          color: COLORS.COIN, emissive: COLORS.COIN, emissiveIntensity: 0.6, metalness: 0.8
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.x = Math.PI / 2;
        mesh.rotation.z = Math.PI / 2;
        group.add(mesh);
      }
      group.visible = true;
      group.rotation.set(0, 0, 0);
      group.position.set(lane * LANE_WIDTH, 0.5, zPos - (i * 1.2));
      group.userData = { type: 'COIN' };
      scene.add(group);
      ctx.coinsRef.current.push(group);
    }
  };

  const releaseCoin = (group: THREE.Group) => {
    ctx.sceneRef.current?.remove(group);
    group.visible = false;
    coinPool.push(group);
  };

  const spawnPowerUp = (zPos: number) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    // Anti-spam: prevent powerups from spawning too close to each other
    if (Math.abs(zPos - ctx.lastPowerUpZRef.current) < 100) return;

    const types = [PowerUpType.SHIELD, PowerUpType.MULTIPLIER, PowerUpType.SPEED];
    const type = types[Math.floor(Math.random() * types.length)];

    // Smart lane selection: try to find a free lane instead of just picking one randomly
    const allLanes = [Lane.LEFT, Lane.CENTER, Lane.RIGHT];
    const shuffledLanes = allLanes.sort(() => Math.random() - 0.5);

    let chosenLane = null;
    for (const lane of shuffledLanes) {
      if (!isOccupied(lane, zPos)) {
        chosenLane = lane;
        break;
      }
    }

    if (chosenLane === null) return; // All lanes blocked

    const group = new THREE.Group();
    let geo;
    if (type === PowerUpType.SHIELD) geo = new THREE.IcosahedronGeometry(0.4);
    else if (type === PowerUpType.MULTIPLIER) geo = new THREE.TorusGeometry(0.3, 0.1, 8, 16);
    else geo = new THREE.OctahedronGeometry(0.4);
    const mat = new THREE.MeshStandardMaterial({
      color: COLORS.POWERUPS[type], emissive: COLORS.POWERUPS[type], emissiveIntensity: 0.8
    });
    const mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);
    group.position.set(chosenLane * LANE_WIDTH, 0.5, zPos);
    group.userData = { type: 'POWERUP', powerUpType: type };
    scene.add(group);
    ctx.powerUpsRef.current.push(group);

    ctx.lastPowerUpZRef.current = zPos;
  };

  return { isOccupied, spawnPlatformSequence, spawnObstacle, spawnEnemy, spawnCoin, releaseCoin, spawnPowerUp };
}
