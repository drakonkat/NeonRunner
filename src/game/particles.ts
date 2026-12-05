import * as THREE from 'three';
import { COLORS, CHARACTERS } from '../config';
import { GameContext } from './context';

export interface ParticleFx {
  createTrail: (pos: THREE.Vector3, rot: THREE.Euler, scale: THREE.Vector3) => void;
  createExplosion: (pos: THREE.Vector3) => void;
  createCoinSparkle: (pos: THREE.Vector3) => void;
  createLandingDust: (pos: THREE.Vector3) => void;
}

/** Factory for one-shot visual effects (trail, explosion, sparkle, dust). */
export function createParticleFx(ctx: GameContext): ParticleFx {
  const createTrail = (pos: THREE.Vector3, rot: THREE.Euler, scale: THREE.Vector3) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const charConfig = CHARACTERS.find(c => c.id === ctx.selectedCharacterIdRef.current) || CHARACTERS[0];
    let geo;
    if (charConfig.shape === 'SPHERE') geo = new THREE.SphereGeometry(0.2, 8, 8);
    else if (charConfig.shape === 'TETRA') geo = new THREE.TetrahedronGeometry(0.25);
    else geo = new THREE.BoxGeometry(0.3, 0.3, 0.3);

    const mat = new THREE.MeshBasicMaterial({
      color: charConfig.color,
      transparent: true,
      opacity: 0.4,
      wireframe: ctx.activeGlitchesRef.current.includes('WIRE_FRAME')
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.rotation.copy(rot);
    mesh.scale.copy(scale).multiplyScalar(0.5);

    mesh.userData = { life: 1.0 };
    scene.add(mesh);
    ctx.trailRef.current.push(mesh);
  };

  const createExplosion = (pos: THREE.Vector3) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const group = new THREE.Group();
    const charConfig = CHARACTERS.find(c => c.id === ctx.selectedCharacterIdRef.current) || CHARACTERS[0];
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
      const size = 0.15 + Math.random() * 0.2;
      const geo = new THREE.BoxGeometry(size, size, size);
      const mat = new THREE.MeshBasicMaterial({ color: charConfig.color });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.position.x += (Math.random() - 0.5) * 0.5;
      mesh.position.y += (Math.random() - 0.5) * 0.5;
      mesh.position.z += (Math.random() - 0.5) * 0.5;
      mesh.userData.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.8, Math.random() * 0.8 + 0.2, (Math.random() - 0.5) * 0.5 + 0.5
      );
      mesh.userData.rotSpeed = new THREE.Vector3(
        Math.random() * 0.5, Math.random() * 0.5, Math.random() * 0.5
      );
      group.add(mesh);
    }
    group.userData = { type: 'EXPLOSION', life: 1.0 };
    scene.add(group);
    ctx.activeEffectsRef.current.push(group);
  };

  const createCoinSparkle = (pos: THREE.Vector3) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const group = new THREE.Group();
    for (let i = 0; i < 10; i++) {
      const size = 0.1 + Math.random() * 0.1;
      const geo = new THREE.BoxGeometry(size, size, size);
      const mat = new THREE.MeshBasicMaterial({ color: COLORS.COIN, transparent: true, opacity: 1 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.position.x += (Math.random() - 0.5) * 0.3;
      mesh.position.y += (Math.random() - 0.5) * 0.3;
      mesh.userData.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.4, Math.random() * 0.6 + 0.2, (Math.random() - 0.5) * 0.4
      );
      mesh.userData.rotSpeed = new THREE.Vector3(Math.random(), Math.random(), Math.random());
      group.add(mesh);
    }
    group.userData = { type: 'SPARKLE', life: 1.0 };
    scene.add(group);
    ctx.activeEffectsRef.current.push(group);
  };

  const createLandingDust = (pos: THREE.Vector3) => {
    const scene = ctx.sceneRef.current;
    if (!scene) return;
    const group = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const size = 0.1 + Math.random() * 0.15;
      const geo = new THREE.BoxGeometry(size, size, size);
      const mat = new THREE.MeshBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.6 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.position.y = 0.05;
      mesh.position.x += (Math.random() - 0.5) * 0.6;
      mesh.position.z += (Math.random() - 0.5) * 0.6;
      mesh.userData.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.2, Math.random() * 0.1, (Math.random() - 0.5) * 0.2
      );
      mesh.userData.rotSpeed = new THREE.Vector3(Math.random(), Math.random(), Math.random());
      group.add(mesh);
    }
    group.userData = { type: 'DUST', life: 0.6 };
    scene.add(group);
    ctx.activeEffectsRef.current.push(group);
  };

  return { createTrail, createExplosion, createCoinSparkle, createLandingDust };
}
