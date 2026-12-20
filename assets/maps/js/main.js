import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createMaterials } from './textures.js';
import { createVaultBay, createCourtyardModule, createBackWingModule, createShellModule } from './builders.js';
import { MAP_SECTIONS, CAMERA_VIEWS } from './mapConfig.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x161922);
scene.fog = new THREE.FogExp2(0x161922, 0.012);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.set(...CAMERA_VIEWS[0].pos);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(...CAMERA_VIEWS[0].target);

scene.add(new THREE.AmbientLight(0xffeedd, 0.55));
scene.add(new THREE.HemisphereLight(0xdbeafe, 0x3b3026, 0.45));

const materials = createMaterials();
const roofGroups = [];
const mapRoot = new THREE.Group();

function buildMap(sections) {
  sections.forEach((sec) => {
    let moduleMesh;
    if (sec.type === 'vault-bay') {
      moduleMesh = createVaultBay(sec, materials);
    } else if (sec.type === 'courtyard') {
      moduleMesh = createCourtyardModule(sec, materials);
    } else if (sec.type === 'back-wing') {
      moduleMesh = createBackWingModule(sec, materials);
    } else if (sec.type === 'shell') {
      moduleMesh = createShellModule(sec, materials);
    }

    if (moduleMesh) {
      moduleMesh.name = sec.id;
      moduleMesh.position.x = sec.position[0];
      moduleMesh.position.z = sec.position[2];
      moduleMesh.rotation.y = sec.rotationY || 0;
      mapRoot.add(moduleMesh);

      if (moduleMesh.userData.roofGroup) {
        roofGroups.push(moduleMesh.userData.roofGroup);
      }
    }
  });
  scene.add(mapRoot);
}

buildMap(MAP_SECTIONS);

// سیستم پیاده‌روی اول‌شخص
let walkMode = false;
let yaw = 0;
let pitch = 0;
let footY = 0;
const eyeHeight = 1.50;
const keys = {};
let isDraggingLook = false;
let lastMouse = { x: 0, y: 0 };

const downRay = new THREE.Raycaster();
const wallRay = new THREE.Raycaster();
const euler = new THREE.Euler(0, 0, 0, 'YXZ');

const walkBtn = document.getElementById('toggle-walk');
const hintEl = document.getElementById('hint');
let camAnim = null;

function syncYawPitchFromCamera() {
  const dir = new THREE.Vector3();
  camera.getWorldDirection(dir);
  yaw = Math.atan2(-dir.x, -dir.z);
  pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.95, 0.95));
}

function getFloorHeightAt(x, z, currentFootY) {
  downRay.set(new THREE.Vector3(x, currentFootY + 0.65, z), new THREE.Vector3(0, -1, 0));
  downRay.far = 2.2;
  const hits = downRay.intersectObjects(mapRoot.children, true);
  for (const h of hits) {
    if (h.object.userData.isRoof && h.point.y > currentFootY + 0.5) continue;
    const dy = h.point.y - currentFootY;
    if (dy <= 0.45 && dy >= -1.5) return h.point.y;
  }
  return null;
}

function isBlockedHorizontally(x, y, z, dirVec) {
  wallRay.set(new THREE.Vector3(x, y + 0.9, z), dirVec.clone().normalize());
  wallRay.far = 0.34;
  const hits = wallRay.intersectObjects(mapRoot.children, true);
  return hits.some((h) => !h.object.userData.isRoof);
}

walkBtn.onclick = () => {
  walkMode = !walkMode;
  camAnim = null;
  controls.enabled = !walkMode;

  if (walkMode) {
    walkBtn.classList.add('walk-active');
    walkBtn.textContent = '🔄 بازگشت به نمای مدار (Orbit)';
    hintEl.textContent = 'پیاده‌روی: W A S D یا جهت‌ها | چرخش سر: کلیک و درگ موس | سرعت بیشتر: Shift';

    if (camera.position.y > 5.0) {
      camera.position.set(7.5, 0.96 + eyeHeight, -3.6);
      camera.lookAt(3.5, 1.8, -3.6);
      footY = 0.96;
    } else {
      const detected = getFloorHeightAt(camera.position.x, camera.position.z, camera.position.y - eyeHeight);
      footY = detected !== null ? detected : Math.max(0, camera.position.y - eyeHeight);
      camera.position.y = footY + eyeHeight;
    }
    syncYawPitchFromCamera();
  } else {
    walkBtn.classList.remove('walk-active');
    walkBtn.textContent = '🚶 ورود به حالت پیاده‌روی (WASD)';
    hintEl.textContent = 'حالت مدار: چرخش (کلیک چپ) | جابجایی (کلیک راست) | زوم (اسکرول)';

    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    controls.target.copy(camera.position).addScaledVector(dir, 3.0);
    controls.update();
  }
};

window.addEventListener('keydown', (e) => { keys[e.code] = true; });
window.addEventListener('keyup', (e) => { keys[e.code] = false; });

renderer.domElement.addEventListener('mousedown', (e) => {
  if (!walkMode) return;
  isDraggingLook = true;
  lastMouse = { x: e.clientX, y: e.clientY };
});
window.addEventListener('mouseup', () => { isDraggingLook = false; });
window.addEventListener('mousemove', (e) => {
  if (!walkMode || !isDraggingLook) return;
  const dx = e.clientX - lastMouse.x;
  const dy = e.clientY - lastMouse.y;
  lastMouse = { x: e.clientX, y: e.clientY };
  yaw -= dx * 0.004;
  pitch = THREE.MathUtils.clamp(pitch - dy * 0.004, -1.35, 1.35);
});

const navContainer = document.getElementById('nav-buttons');
CAMERA_VIEWS.forEach((view, idx) => {
  const btn = document.createElement('button');
  btn.className = 'btn' + (idx === 0 ? ' active' : '');
  btn.textContent = view.label;
  btn.onclick = () => {
    document.querySelectorAll('#nav-buttons .btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (walkMode) {
      camera.position.set(...view.pos);
      camera.lookAt(...view.target);
      const detected = getFloorHeightAt(camera.position.x, camera.position.z, camera.position.y - eyeHeight);
      footY = detected !== null ? detected : Math.max(0, camera.position.y - eyeHeight);
      syncYawPitchFromCamera();
    } else {
      camAnim = {
        toPos: new THREE.Vector3(...view.pos),
        toTarget: new THREE.Vector3(...view.target)
      };
    }
  };
  navContainer.appendChild(btn);
});

let roofVisible = true;
document.getElementById('toggle-roof').onclick = () => {
  roofVisible = !roofVisible;
  roofGroups.forEach(rg => { rg.visible = roofVisible; });
};

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);

  if (walkMode) {
    euler.set(pitch, yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);

    const speed = (keys['ShiftLeft'] || keys['ShiftRight'] ? 4.8 : 2.5) * dt;
    const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
    const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

    const move = new THREE.Vector3();
    if (keys['KeyW'] || keys['ArrowUp']) move.add(forward);
    if (keys['KeyS'] || keys['ArrowDown']) move.sub(forward);
    if (keys['KeyD'] || keys['ArrowRight']) move.add(right);
    if (keys['KeyA'] || keys['ArrowLeft']) move.sub(right);

    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed);
      if (Math.abs(move.x) > 0.0001) {
        const dirX = new THREE.Vector3(Math.sign(move.x), 0, 0);
        if (!isBlockedHorizontally(camera.position.x, footY, camera.position.z, dirX)) {
          camera.position.x += move.x;
        }
      }
      if (Math.abs(move.z) > 0.0001) {
        const dirZ = new THREE.Vector3(0, 0, Math.sign(move.z));
        if (!isBlockedHorizontally(camera.position.x, footY, camera.position.z, dirZ)) {
          camera.position.z += move.z;
        }
      }
      const nextFloor = getFloorHeightAt(camera.position.x, camera.position.z, footY);
      if (nextFloor !== null) footY += (nextFloor - footY) * 0.3;
    }
    camera.position.y += ((footY + eyeHeight) - camera.position.y) * 0.25;
  } else {
    if (camAnim) {
      camera.position.lerp(camAnim.toPos, 0.08);
      controls.target.lerp(camAnim.toTarget, 0.08);
      if (camera.position.distanceTo(camAnim.toPos) < 0.03) camAnim = null;
    }
    controls.update();
  }

  renderer.render(scene, camera);
}
animate();
