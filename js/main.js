import * as THREE from 'https://unpkg.com/three@0.152.2/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.152.2/examples/jsm/controls/OrbitControls.js';

const canvas = document.getElementById('three-canvas');
const scene = new THREE.Scene();

const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;

const camera = new THREE.PerspectiveCamera(40, 4/3, 0.1, 100);
camera.position.set(0, 1.2, 4);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false; controls.enableZoom = false; controls.autoRotate = true; controls.autoRotateSpeed = 0.8;

const amb = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(amb);
const dir = new THREE.DirectionalLight(0xffffff, 0.8);
dir.position.set(5,5,5);
dir.castShadow = true;
scene.add(dir);

const env = new THREE.Color(0x071425);
scene.background = null;

// Create three 'icon' meshes with distinct shapes and materials
const geo1 = new THREE.BoxGeometry(1,1,1);
const geo2 = new THREE.SphereGeometry(0.6, 32, 32);
const geo3 = new THREE.TorusKnotGeometry(0.5, 0.15, 120, 20);

const mat1 = new THREE.MeshStandardMaterial({color:0x60a5fa, metalness:0.6, roughness:0.25});
const mat2 = new THREE.MeshStandardMaterial({color:0x34d399, metalness:0.5, roughness:0.2});
const mat3 = new THREE.MeshStandardMaterial({color:0xf472b6, metalness:0.4, roughness:0.15});

const m1 = new THREE.Mesh(geo1, mat1); m1.position.set(-1.3,0,0); m1.castShadow=true; scene.add(m1);
const m2 = new THREE.Mesh(geo2, mat2); m2.position.set(0,0,0); m2.castShadow=true; scene.add(m2);
const m3 = new THREE.Mesh(geo3, mat3); m3.position.set(1.4,0,0); m3.castShadow=true; scene.add(m3);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(12,6), new THREE.ShadowMaterial({opacity:0.12}));
ground.rotation.x = -Math.PI/2; ground.position.y = -1; ground.receiveShadow = true; scene.add(ground);

function resize() {
  const rect = canvas.getBoundingClientRect();
  renderer.setSize(rect.width, rect.height, false);
  camera.aspect = rect.width / rect.height; camera.updateProjectionMatrix();
}

window.addEventListener('resize', resize);
resize();

const autorotateCheckbox = document.getElementById('autorotate');
autorotateCheckbox.addEventListener('change', (e)=> controls.autoRotate = e.target.checked);

function animate(t){
  requestAnimationFrame(animate);
  m1.rotation.y += 0.01; m1.rotation.x += 0.008;
  m2.rotation.y -= 0.009;
  m3.rotation.x += 0.012; m3.rotation.z += 0.007;
  controls.update();
  renderer.render(scene, camera);
}
animate();
