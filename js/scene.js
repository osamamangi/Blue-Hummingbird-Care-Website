import * as THREE from "three";

const canvas = document.querySelector("#bhc-scene");
if (!canvas) throw new Error("missing scene");

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobile = matchMedia("(max-width: 700px)").matches;
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: "low-power" });
renderer.setClearColor(0x000000, 0);
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
camera.position.set(0, 0, 18);

function petalMap(hex) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 160;
  const g = c.getContext("2d");
  g.translate(64, 84);
  g.beginPath();
  g.moveTo(0, 52);
  g.bezierCurveTo(42, 24, 40, -36, 0, -62);
  g.bezierCurveTo(-40, -36, -42, 24, 0, 52);
  g.fillStyle = hex;
  g.globalAlpha = 0.92;
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const geo = new THREE.PlaneGeometry(1.15, 1.7);
const mats = {
  sky: new THREE.MeshBasicMaterial({ map: petalMap("#69C0EF"), transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  blue: new THREE.MeshBasicMaterial({ map: petalMap("#1796DB"), transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  hibiscus: new THREE.MeshBasicMaterial({ map: petalMap("#AB5883"), transparent: true, depthWrite: false, side: THREE.DoubleSide }),
  rose: new THREE.MeshBasicMaterial({ map: petalMap("#C96B8C"), transparent: true, depthWrite: false, side: THREE.DoubleSide })
};
const order = ["sky", "sky", "blue", "hibiscus", "sky", "rose", "blue", "sky"];
const petalCount = mobile ? 12 : 26;
const petals = [];
for (let i = 0; i < petalCount; i += 1) {
  const mesh = new THREE.Mesh(geo, mats[order[i % order.length]]);
  mesh.position.set((Math.random() - 0.42) * 22, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 5);
  mesh.rotation.z = Math.random() * Math.PI;
  mesh.userData = { speed: 0.18 + Math.random() * 0.28, spin: (Math.random() - 0.5) * 0.35, drift: (Math.random() - 0.5) * 0.22 };
  scene.add(mesh);
  petals.push(mesh);
}

const pointCount = mobile ? 36 : 84;
const positions = new Float32Array(pointCount * 3);
const colors = new Float32Array(pointCount * 3);
const sky = new THREE.Color("#69C0EF");
const bright = new THREE.Color("#1796DB");
for (let i = 0; i < pointCount; i += 1) {
  positions[i * 3] = (Math.random() - 0.45) * 24;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  const col = Math.random() > 0.4 ? sky : bright;
  colors.set([col.r, col.g, col.b], i * 3);
}
const pointsGeo = new THREE.BufferGeometry();
pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
scene.add(new THREE.Points(pointsGeo, new THREE.PointsMaterial({ size: mobile ? 0.09 : 0.12, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false })));

const bird = new THREE.Group();
const blueMat = new THREE.MeshBasicMaterial({ color: 0x1796db });
const lightMat = new THREE.MeshBasicMaterial({ color: 0x8fd4f5 });
const deepMat = new THREE.MeshBasicMaterial({ color: 0x1378af });
const beakMat = new THREE.MeshBasicMaterial({ color: 0x0e4f7a });
const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 22, 16), blueMat);
body.scale.set(1.2, 0.7, 0.68);
bird.add(body);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), lightMat);
head.position.set(0.46, 0.2, 0);
bird.add(head);
const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.62, 8), beakMat);
beak.rotation.z = Math.PI / 2;
beak.position.set(1.02, 0.18, 0);
bird.add(beak);
const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
eyeWhite.position.set(0.58, 0.28, 0.16);
bird.add(eyeWhite);
const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), beakMat);
eye.position.set(0.61, 0.28, 0.2);
bird.add(eye);
const wing = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), deepMat);
wing.scale.set(0.28, 1.05, 0.12);
wing.position.set(-0.02, 0.08, 0.22);
bird.add(wing);
const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.5, 5), deepMat);
tail.rotation.z = -Math.PI / 2.3;
tail.position.set(-0.62, -0.02, 0);
bird.add(tail);
bird.position.set(4.6, 2.2, 4);
bird.scale.setScalar(mobile ? 1.35 : 1.85);
scene.add(bird);

const pointer = { x: 0, y: 0 };
const target = { x: 0, y: 0 };
let flap = 0;
addEventListener("pointermove", (event) => {
  target.x = event.clientX / innerWidth - 0.5;
  target.y = event.clientY / innerHeight - 0.5;
}, { passive: true });
addEventListener("pointerdown", () => { flap = 1; }, { passive: true });

function resize() {
  const width = canvas.clientWidth || innerWidth;
  const height = canvas.clientHeight || innerHeight;
  camera.aspect = width / Math.max(height, 1);
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}
resize();
addEventListener("resize", resize);

let running = true;
let last = 0;
function frame(now) {
  if (!running) return;
  requestAnimationFrame(frame);
  if (mobile && now - last < 33) return;
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
  last = now;
  if (reduced) {
    renderer.render(scene, camera);
    running = false;
    return;
  }
  pointer.x += (target.x - pointer.x) * 0.05;
  pointer.y += (target.y - pointer.y) * 0.05;
  const time = now * 0.001;
  for (const petal of petals) {
    petal.position.y += petal.userData.speed * dt;
    petal.position.x += petal.userData.drift * dt + pointer.x * 0.004;
    petal.rotation.z += petal.userData.spin * dt;
    if (petal.position.y > 8.2) petal.position.y = -8.2;
    if (petal.position.x > 12) petal.position.x = -12;
    if (petal.position.x < -12) petal.position.x = 12;
  }
  const coords = pointsGeo.attributes.position.array;
  for (let i = 0; i < pointCount; i += 1) {
    coords[i * 3 + 1] += dt * 0.32;
    coords[i * 3] += pointer.x * 0.003;
    if (coords[i * 3 + 1] > 8.5) coords[i * 3 + 1] = -8.5;
  }
  pointsGeo.attributes.position.needsUpdate = true;
  bird.position.x = 4.6 + pointer.x * 1.4;
  bird.position.y = 2.2 + Math.sin(time * 1.3) * 0.28 - pointer.y * 0.7;
  bird.rotation.z = pointer.x * -0.25 + Math.sin(time * 1.3) * 0.05;
  wing.rotation.z = Math.sin(time * (flap > 0 ? 30 : 14)) * (0.55 + flap * 0.4);
  flap = Math.max(0, flap - dt * 1.4);
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) running = false;
  else if (!reduced) {
    running = true;
    last = 0;
    requestAnimationFrame(frame);
  }
});
