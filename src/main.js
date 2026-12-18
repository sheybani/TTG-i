import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const mount = document.querySelector('#scene');
const statusText = document.querySelector('#statusText');
const saveText = document.querySelector('#saveText');
const coherenceText = document.querySelector('#coherence');
const storageKey = 'ttg-i-experiment-001';

const saved = (() => {
  try { return JSON.parse(localStorage.getItem(storageKey) || '{}'); }
  catch { return {}; }
})();
let activated = Boolean(saved.activated);
let activations = Number(saved.activations || 0);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x070a1a, 0.035);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(0, 0.3, 9.5);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
renderer.outputColorSpace = THREE.SRGBColorSpace;
mount.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.045;
controls.enablePan = false;
controls.minDistance = 5.5;
controls.maxDistance = 14;
controls.rotateSpeed = 0.55;

scene.add(new THREE.AmbientLight(0x8099ff, 1.4));
const keyLight = new THREE.PointLight(0x5bdfff, 24, 24);
keyLight.position.set(3, 3, 5);
scene.add(keyLight);
const violetLight = new THREE.PointLight(0x8b55ff, 18, 18);
violetLight.position.set(-4, -2, -3);
scene.add(violetLight);

const starsGeometry = new THREE.BufferGeometry();
const starCount = 950;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  const radius = 10 + Math.random() * 24;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  starPositions[i*3] = radius * Math.sin(phi) * Math.cos(theta);
  starPositions[i*3+1] = radius * Math.cos(phi);
  starPositions[i*3+2] = radius * Math.sin(phi) * Math.sin(theta);
}
starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const stars = new THREE.Points(starsGeometry, new THREE.PointsMaterial({ color: 0x9bcaff, size: 0.035, transparent: true, opacity: 0.8, sizeAttenuation: true }));
scene.add(stars);

const gateway = new THREE.Group();
scene.add(gateway);
const trianglePoints = [
  new THREE.Vector3(0, 2.25, 0),
  new THREE.Vector3(-1.95, -1.25, 0),
  new THREE.Vector3(1.95, -1.25, 0)
];
const edgeMaterial = new THREE.MeshStandardMaterial({ color: 0x64dfff, emissive: 0x168acb, emissiveIntensity: 1.7, metalness: 0.65, roughness: 0.25 });
const edgeGlowMaterial = new THREE.MeshBasicMaterial({ color: 0x5bdcff, transparent: true, opacity: 0.2 });
const nodes = [];

function makeBeam(a, b, radius, material, parent) {
  const direction = new THREE.Vector3().subVectors(b, a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 12), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  parent.add(mesh);
  return mesh;
}
for (let i = 0; i < 3; i++) {
  const a = trianglePoints[i], b = trianglePoints[(i+1)%3];
  makeBeam(a, b, 0.045, edgeGlowMaterial, gateway);
  makeBeam(a, b, 0.018, edgeMaterial, gateway);
  const node = new THREE.Group();
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.19, 1), new THREE.MeshStandardMaterial({ color: 0xa4f3ff, emissive: 0x2bbde9, emissiveIntensity: 2.5, metalness: 0.3, roughness: 0.2 }));
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 18), new THREE.MeshBasicMaterial({ color: 0x50dfff, transparent: true, opacity: 0.12, side: THREE.BackSide }));
  node.add(core, halo);
  node.position.copy(a);
  gateway.add(node);
  nodes.push(node);
}

const innerRing = new THREE.Mesh(
  new THREE.TorusGeometry(1.05, 0.012, 8, 96),
  new THREE.MeshBasicMaterial({ color: 0x9c8cff, transparent: true, opacity: 0.75 })
);
innerRing.scale.set(1, 1.45, 1);
gateway.add(innerRing);

const portal = new THREE.Mesh(
  new THREE.CircleGeometry(1.12, 64),
  new THREE.MeshBasicMaterial({ color: 0x183d83, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false })
);
portal.scale.y = 1.45;
portal.position.z = -0.12;
gateway.add(portal);

const portalGlow = new THREE.Mesh(
  new THREE.CircleGeometry(0.92, 64),
  new THREE.MeshBasicMaterial({ color: 0x36bde9, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false })
);
portalGlow.scale.y = 1.4;
portalGlow.position.z = -0.1;
gateway.add(portalGlow);

const dustCount = 260;
const dustPositions = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = 1.6 + Math.random() * 3.5;
  dustPositions[i*3] = Math.cos(angle) * radius;
  dustPositions[i*3+1] = Math.sin(angle) * radius;
  dustPositions[i*3+2] = (Math.random() - 0.5) * 2.5;
}
const dustGeometry = new THREE.BufferGeometry();
dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: 0x75dfff, size: 0.025, transparent: true, opacity: 0.7 }));
gateway.add(dust);

const grid = new THREE.GridHelper(16, 32, 0x284b83, 0x152447);
grid.position.y = -2.65;
grid.material.transparent = true;
grid.material.opacity = 0.22;
scene.add(grid);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let isPointerDown = false;
let downAt = 0;
let pulse = 0;
const clock = new THREE.Clock();

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ activated, activations, savedAt: new Date().toISOString() }));
    saveText.textContent = 'PROGRESS SAVED LOCALLY';
  } catch {
    saveText.textContent = 'LOCAL SAVE UNAVAILABLE';
  }
}
function activate() {
  activated = !activated;
  if (activated) activations += 1;
  pulse = 1;
  statusText.textContent = activated ? 'GATEWAY FIELD ACTIVE' : 'GATEWAY STANDBY';
  coherenceText.textContent = activated ? '87.4%' : '00.0%';
  persist();
}
statusText.textContent = activated ? 'GATEWAY FIELD ACTIVE' : 'GATEWAY STANDBY';
coherenceText.textContent = activated ? '87.4%' : '00.0%';
if (saved.savedAt) saveText.textContent = 'RESTORED FROM LOCAL SAVE';

document.querySelector('#enterButton').addEventListener('click', () => {
  if (!activated) activate();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.65;
});
document.querySelector('#resetButton').addEventListener('click', () => {
  activated = false;
  activations = 0;
  controls.autoRotate = false;
  statusText.textContent = 'GATEWAY STANDBY';
  coherenceText.textContent = '00.0%';
  persist();
});
renderer.domElement.addEventListener('pointerdown', () => {
  isPointerDown = true;
  downAt = performance.now();
});
renderer.domElement.addEventListener('pointerup', (event) => {
  if (!isPointerDown) return;
  isPointerDown = false;
  if (performance.now() - downAt > 350) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(gateway.children, true);
  if (hits.length) activate();
});
document.querySelector('#soundToggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const enabled = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(enabled));
  button.textContent = enabled ? 'SOUND READY' : 'SOUND OFF';
  // Audio intentionally remains unimplemented in this first visual prototype.
});

function resize() {
  const width = Math.max(1, mount.clientWidth);
  const height = Math.max(1, mount.clientHeight);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}
const observer = new ResizeObserver(resize);
observer.observe(mount);
resize();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  controls.update();
  gateway.rotation.y = Math.sin(t * 0.16) * 0.13;
  gateway.rotation.z = Math.sin(t * 0.11) * 0.035;
  innerRing.rotation.z = t * 0.18;
  dust.rotation.z = -t * 0.025;
  stars.rotation.y = t * 0.003;
  nodes.forEach((node, i) => {
    node.rotation.x = t * (0.35 + i * 0.08);
    node.scale.setScalar(1 + Math.sin(t * 1.7 + i) * 0.07 + pulse * 0.2);
  });
  pulse *= 0.94;
  portalGlow.material.opacity = (activated ? 0.2 : 0.07) + Math.sin(t * 1.8) * 0.025;
  edgeMaterial.emissiveIntensity = activated ? 3.2 + Math.sin(t * 3) * 0.5 : 1.4 + Math.sin(t * 1.5) * 0.25;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('beforeunload', persist);
