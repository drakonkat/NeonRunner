import * as THREE from 'three';
import { LEVELS } from '../config';

export interface World {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  grid: THREE.GridHelper;
  particles: THREE.Points;
  handleResize: () => void;
}

/** Creates the Three.js scene, camera, renderer, lights, grid, particles and ground plane. */
export function createWorld(container: HTMLDivElement): World {
  const scene = new THREE.Scene();
  const initialConfig = LEVELS[0];
  scene.background = new THREE.Color(initialConfig.color);
  scene.fog = new THREE.Fog(initialConfig.color, 10, 50);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 3, 6);
  camera.lookAt(0, 0, -5);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(5, 10, 5);
  dirLight.castShadow = true;
  scene.add(dirLight);

  const rimLight = new THREE.PointLight(0xff00ff, 0.5, 30);
  rimLight.position.set(-4, 2, 4);
  scene.add(rimLight);

  const grid = new THREE.GridHelper(200, 80, 0xffffff, 0x444444);
  grid.position.y = -0.5;
  grid.position.z = -50;
  scene.add(grid);

  const particlesCount = 200;
  const posArray = new Float32Array(particlesCount * 3);
  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 50;
  }
  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  const particlesMat = new THREE.PointsMaterial({
    size: 0.1, color: 0xffffff, transparent: true, opacity: 0.6
  });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  const planeGeo = new THREE.PlaneGeometry(200, 400);
  const planeMat = new THREE.MeshStandardMaterial({ color: initialConfig.groundColor, roughness: 0.8 });
  const plane = new THREE.Mesh(planeGeo, planeMat);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = -0.6;
  plane.position.z = -50;
  scene.add(plane);

  const handleResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', handleResize);

  return { scene, camera, renderer, grid, particles, handleResize };
}
