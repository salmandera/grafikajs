import * as THREE from "https://unpkg.com/three/build/three.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Objek 1 (Kubus/Cube)
const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
cube.position.x = -2;

// Objek 2 (Bola/Sphere)
const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x00ff00 })
);

// Objek 3 (Kerucut/Cone)
const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.6, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x0000ff })
);
cone.position.x = 2;

scene.add(cube, sphere, cone);

const light = new THREE.PointLight(0xffffff, 100);
light.position.set(3, 4, 5);
scene.add(light);

function animate() {
    requestAnimationFrame(animate);
    cube.rotation.y += 0.02;
    sphere.rotation.x += 1.02;
    cone.rotation.z += 0.02;

    renderer.render(scene, camera);
}

animate();