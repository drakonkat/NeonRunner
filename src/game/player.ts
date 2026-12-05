import * as THREE from 'three';
import { COLORS, CHARACTERS } from '../config';
import { PowerUpType } from '../types';
import { GameContext } from './context';

/** Builds the player mesh (and its shield bubble) for a character id. */
export function buildCharacterMesh(characterId: string): { player: THREE.Mesh; shield: THREE.Mesh } {
  const charConfig = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];

  let playerGeo: THREE.BufferGeometry;
  if (charConfig.shape === 'SPHERE') {
    playerGeo = new THREE.SphereGeometry(0.6, 16, 16);
  } else if (charConfig.shape === 'TETRA') {
    playerGeo = new THREE.TetrahedronGeometry(0.7);
  } else {
    playerGeo = new THREE.BoxGeometry(1, 1, 1);
  }

  const playerMat = new THREE.MeshStandardMaterial({
    color: charConfig.color,
    emissive: charConfig.emissive,
    emissiveIntensity: 0.5
  });

  const player = new THREE.Mesh(playerGeo, playerMat);
  player.castShadow = true;

  if (charConfig.shape === 'TETRA') {
    player.rotation.x = -Math.PI / 4;
    player.rotation.y = Math.PI / 4;
  }

  const shieldGeo = new THREE.SphereGeometry(1.2, 16, 16);
  const shieldMat = new THREE.MeshBasicMaterial({
    color: COLORS.POWERUPS[PowerUpType.SHIELD], transparent: true, opacity: 0.3, wireframe: true
  });
  const shield = new THREE.Mesh(shieldGeo, shieldMat);
  shield.visible = false;
  player.add(shield);

  return { player, shield };
}

/** Replaces the current player mesh in the scene with the one for the selected character. */
export function syncPlayerMesh(ctx: GameContext, scene: THREE.Scene): void {
  if (ctx.playerRef.current) {
    scene.remove(ctx.playerRef.current);
  }
  const { player, shield } = buildCharacterMesh(ctx.selectedCharacterIdRef.current);
  scene.add(player);
  ctx.playerRef.current = player;
  ctx.shieldMeshRef.current = shield;
}
