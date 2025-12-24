console.log("Hello cube");

// Scene Mesh Camera Renderer

// Scene
const scene = new THREE.Scene();

const group = new THREE.Group();
// Mesh
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: "purple" });
const mesh = new THREE.Mesh(geometry, material);
mesh.position.z = 1;
scene.add(mesh);

// MeshTwo
const geometryT = new THREE.BoxGeometry(1,1,1)
const materialT = new THREE.MeshBasicMaterial({color:"green"})
const meshT = new THREE.Mesh(geometryT, materialT);
meshT.position.y = 2;

group.add(mesh, meshT);
group.position.x = 3 ;
scene.add(group);

const axesHelper = new THREE.AxesHelper(4);
scene.add(axesHelper);

// Camera
const aspect = {
  width: window.innerWidth,
  height: window.innerHeight
}

const camera = new THREE.PerspectiveCamera(76, aspect.width/aspect.height)
camera.position.x = 1;
camera.position.y = 1;
camera.position.z = 5; 
scene.add(camera)

// Renderer
const canvas = document.querySelector(".draw"); //select the canvas element
const renderer = new THREE.WebGLRenderer({ canvas }); //add the WebGLRenderer
renderer.setSize(aspect.width, aspect.height) //Renderer size
renderer.render(scene, camera) //display what the camera in the scene captured