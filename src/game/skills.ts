import * as THREE from 'three';
import { CHARACTERS } from '../config';
import { GameContext } from './context';

/** Activates the selected character's ultimate skill. */
export function activateSkill(ctx: GameContext): void {
  if (ctx.skillCooldownRef.current > 0) return;

  const charConfig = CHARACTERS.find(c => c.id === ctx.selectedCharacterIdRef.current) || CHARACTERS[0];
  const skill = charConfig.skillId;

  ctx.activeSkillRef.current = skill;
  ctx.skillCooldownRef.current = charConfig.skillCooldown;
  ctx.skillActiveTimeRef.current = charConfig.skillDuration || 0;

  // Immediate Effects
  if (skill === 'BLAST') {
    // Destroy obstacles in front (Beam blast)
    const playerZ = 0;

    // Create visual beam
    const beamGeo = new THREE.CylinderGeometry(0.5, 2, 40, 8, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({ color: charConfig.emissive, transparent: true, opacity: 0.8 });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.rotation.x = -Math.PI / 2;
    beam.position.set(ctx.playerRef.current?.position.x || 0, 0.5, -20);
    ctx.sceneRef.current?.add(beam);

    // Animate beam removal
    setTimeout(() => ctx.sceneRef.current?.remove(beam), 300);

    // Destroy logic
    const laneX = (ctx.playerRef.current?.position.x || 0);
    const laneTolerance = 1.5;

    const destroyList = (list: THREE.Object3D[]) => {
      for (let i = list.length - 1; i >= 0; i--) {
        const obj = list[i];
        if (obj.position.z < 5 && obj.position.z > -50 && Math.abs(obj.position.x - laneX) < laneTolerance) {
          ctx.createExplosionRef.current(obj.position);
          ctx.sceneRef.current?.remove(obj);
          list.splice(i, 1);
        }
      }
    };
    destroyList(ctx.obstaclesRef.current);
    destroyList(ctx.enemiesRef.current);
  } else if (skill === 'ALCHEMY') {
    // Convert obstacles to coins
    const radius = 30;
    for (let i = ctx.obstaclesRef.current.length - 1; i >= 0; i--) {
      const obj = ctx.obstaclesRef.current[i];
      if (obj.position.z < 10 && obj.position.z > -radius) {
        ctx.createExplosionRef.current(obj.position);
        ctx.spawnCoinRef.current(obj.position.z);
        ctx.sceneRef.current?.remove(obj);
        ctx.obstaclesRef.current.splice(i, 1);
      }
    }
  }
}
