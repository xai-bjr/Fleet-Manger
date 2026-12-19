import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";

const canvasHost = document.querySelector("#car-canvas");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x06101d, 0.075);

const camera = new THREE.PerspectiveCamera(
  32,
  canvasHost.clientWidth / canvasHost.clientHeight,
  0.1,
  100
);
camera.position.set(5.7, 3.2, 7.4);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(canvasHost.clientWidth, canvasHost.clientHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
canvasHost.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 5;
controls.maxDistance = 10;
controls.maxPolarAngle = Math.PI * 0.62;
controls.minPolarAngle = Math.PI * 0.36;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.65;

const group = new THREE.Group();
scene.add(group);

const bodyMaterial = new THREE.MeshStandardMaterial({
  color: 0x7de5ff,
  metalness: 0.72,
  roughness: 0.28,
});

const darkMaterial = new THREE.MeshStandardMaterial({
  color: 0x0a1625,
  metalness: 0.45,
  roughness: 0.22,
});

const glassMaterial = new THREE.MeshStandardMaterial({
  color: 0x5ca1cc,
  transparent: true,
  opacity: 0.42,
  metalness: 0.1,
  roughness: 0.12,
});

const lightMaterial = new THREE.MeshStandardMaterial({
  color: 0xcff7ff,
  emissive: 0x55d6ff,
  emissiveIntensity: 1.9,
});

const body = new THREE.Mesh(
  new THREE.BoxGeometry(3.8, 0.75, 1.7),
  bodyMaterial
);
body.position.y = 1.1;
group.add(body);

const hood = new THREE.Mesh(
  new THREE.BoxGeometry(1.2, 0.3, 1.5),
  bodyMaterial
);
hood.position.set(1.72, 1.34, 0);
group.add(hood);

const cabin = new THREE.Mesh(
  new THREE.BoxGeometry(2.0, 0.85, 1.45),
  darkMaterial
);
cabin.position.set(-0.1, 1.64, 0);
cabin.scale.z = 0.94;
group.add(cabin);

const windshield = new THREE.Mesh(
  new THREE.BoxGeometry(0.06, 0.56, 1.35),
  glassMaterial
);
windshield.position.set(0.73, 1.69, 0);
windshield.rotation.z = -0.28;
group.add(windshield);

const rearWindow = new THREE.Mesh(
  new THREE.BoxGeometry(0.06, 0.52, 1.32),
  glassMaterial
);
rearWindow.position.set(-0.94, 1.69, 0);
rearWindow.rotation.z = 0.3;
group.add(rearWindow);

const wheelGeometry = new THREE.CylinderGeometry(0.48, 0.48, 0.26, 48);
const wheelMaterial = new THREE.MeshStandardMaterial({
  color: 0x0a1017,
  metalness: 0.28,
  roughness: 0.46,
});

const rimMaterial = new THREE.MeshStandardMaterial({
  color: 0x94abc0,
  metalness: 0.85,
  roughness: 0.2,
});

for (const x of [-1.2, 1.28]) {
  for (const z of [-0.85, 0.85]) {
    const tire = new THREE.Mesh(wheelGeometry, wheelMaterial);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(x, 0.65, z);
    group.add(tire);

    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.23, 0.23, 0.27, 32),
      rimMaterial
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, 0.65, z);
    group.add(rim);
  }
}

for (const x of [1.91, -1.91]) {
  const light = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.19, 0.72),
    lightMaterial
  );
  light.position.set(x, 1.18, 0);
  light.scale.x = x > 0 ? 1 : 0.8;
  group.add(light);
}

const floor = new THREE.Mesh(
  new THREE.CylinderGeometry(3.4, 3.4, 0.06, 96),
  new THREE.MeshBasicMaterial({
    color: 0x071523,
    transparent: true,
    opacity: 0.8,
  })
);
floor.position.y = 0.05;
group.add(floor);

const groundGlow = new THREE.Mesh(
  new THREE.RingGeometry(2.15, 3.0, 96),
  new THREE.MeshBasicMaterial({
    color: 0x4bb7df,
    transparent: true,
    opacity: 0.10,
    side: THREE.DoubleSide,
  })
);
groundGlow.rotation.x = -Math.PI / 2;
groundGlow.position.y = 0.08;
group.add(groundGlow);

const ambient = new THREE.HemisphereLight(0x98ccff, 0x06101d, 1.7);
scene.add(ambient);

const keyLight = new THREE.DirectionalLight(0x8bdcff, 2.2);
keyLight.position.set(4, 7, 5);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x5c83ff, 1.5);
rimLight.position.set(-5, 4, -4);
scene.add(rimLight);

group.rotation.y = -0.5;

function resize() {
  const width = canvasHost.clientWidth;
  const height = canvasHost.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

window.addEventListener("resize", resize);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const t = clock.getElapsedTime();
  groundGlow.material.opacity = 0.08 + Math.sin(t * 1.1) * 0.025;

  controls.update();
  renderer.render(scene, camera);
}

animate();

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
    }
  }
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.querySelectorAll(".count").forEach((el) => {
  const target = Number(el.dataset.target || "0");
  let started = false;

  const countObserver = new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting || started) return;
    started = true;

    const start = performance.now();
    const duration = 900;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toString();

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    obs.disconnect();
  });

  countObserver.observe(el);
});

document.querySelector("#footerYear").textContent = new Date().getFullYear();

// The legacy checklist control was removed from the page. Keep this
// optional so the showcase does not throw when that control is absent.
const checklist = document.querySelector("#repoChecklist");
const copyRepoButton = document.querySelector("#copyRepo");
if (copyRepoButton && checklist) {
  copyRepoButton.addEventListener("click", async (event) => {
    const text = checklist.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      event.currentTarget.textContent = "Copied ✓";
      checklist.classList.add("show");
      window.setTimeout(() => {
        event.currentTarget.textContent = "Copy repo checklist";
      }, 1800);
    } catch {
      checklist.classList.toggle("show");
    }
  });
}
