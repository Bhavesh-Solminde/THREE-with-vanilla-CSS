import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const canvas = document.getElementById("canvas");

//create scene
const scene = new THREE.Scene();
scene.background = new THREE.Color("#1a1a2e");
scene.fog = new THREE.Fog("#1a1a2e", 10, 50);

//camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
scene.add(camera);
camera.position.z = 5;

//object
const geometry = new THREE.DodecahedronGeometry(1, 0);
const material = new THREE.MeshPhysicalMaterial({
  color: "#4ecdc4",
  metalness: 0.7,
  roughness: 0.2,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
  transmission: 0.1,
  transparent: true,
  opacity: 0.9,
});
const dodecahedron = new THREE.Mesh(geometry, material);

const BoxGeometry = new THREE.BoxGeometry(1, 1, 1);
const boxMaterial = new THREE.MeshPhysicalMaterial({
  color: "#ff6b6b",
  metalness: 0.3,
  roughness: 0.4,
  clearcoat: 0.8,
  clearcoatRoughness: 0.2,
});
const box = new THREE.Mesh(BoxGeometry, boxMaterial);
box.position.y = -2.5;
scene.add(dodecahedron);
scene.add(box);

// Add a ground plane
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshPhysicalMaterial({
  color: "#2d2d44",
  metalness: 0.1,
  roughness: 0.8,
});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.position.y = -4;
scene.add(plane);

//lights
// Ambient light for overall illumination
const ambientLight = new THREE.AmbientLight("#b9d5ff", 0.12);
scene.add(ambientLight);

// Main directional light (sun-like)
const directionalLight = new THREE.DirectionalLight("#ffffff", 1);
directionalLight.position.set(-1, 1, 1);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 500;
scene.add(directionalLight);

// Point light for accent
const pointLight = new THREE.PointLight("#ff6b6b", 2, 10);
pointLight.position.set(2, 3, 4);
scene.add(pointLight);

// Spot light for dramatic effect
const spotLight = new THREE.SpotLight("#4ecdc4", 3);
spotLight.position.set(-5, 5, 5);
spotLight.castShadow = true;
spotLight.angle = Math.PI / 6;
spotLight.penumbra = 0.2;
spotLight.decay = 2;
spotLight.distance = 200;
scene.add(spotLight);

//renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;

//add orbital controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = true;

controls.enableZoom = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.5;

// Enable shadows for objects
dodecahedron.castShadow = true;
dodecahedron.receiveShadow = true;
box.castShadow = true;
box.receiveShadow = true;
plane.receiveShadow = true;

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  // Rotate the objects with different speeds and axes
  dodecahedron.rotation.x += 0.008;
  dodecahedron.rotation.y += 0.012;
  dodecahedron.rotation.z += 0.006;

  box.rotation.x += 0.005;
  box.rotation.y += 0.008;

  // Add floating animation to dodecahedron
  dodecahedron.position.y = Math.sin(Date.now() * 0.001) * 0.5;

  // Animate point light position
  const time = Date.now() * 0.001;
  pointLight.position.x = Math.cos(time) * 3;
  pointLight.position.z = Math.sin(time) * 3;

  controls.update();
  renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
