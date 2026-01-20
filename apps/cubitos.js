const scene = new THREE.Scene();

// cámara
const camera = new THREE.PerspectiveCamera(
    200,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 6;

// renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// luces
const ambient = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambient);

const point = new THREE.PointLight(0xffffff, 1);
point.position.set(2, 3, 2);
scene.add(point);

// cubos
const geometry = new THREE.BoxGeometry(1, 1, 1);

const cuboA = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x00ff00 }));
const cuboB = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x00ff00 }));
const cuboC = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x00ff00 }));
const cuboD = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x00ff00 }));
const cuboE = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x00ff00 }));
const cuboF = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x00ff00 }));

cuboA.position.x = -1.5;
cuboB.position.x = 0;
cuboC.position.x = 1.5;
cuboD.position.x = -3;
cuboE.position.x = 3;
cuboF.position.x = 4.5;

scene.add(cuboA);
scene.add(cuboB);
scene.add(cuboC);
scene.add(cuboD);
scene.add(cuboE);
scene.add(cuboF);

// ui
let rotar = true;

// color
document.getElementById("cuboColor").addEventListener("change", (e) => {
    const colorHex = e.target.value;
    cuboA.material.color.set(colorHex);
    cuboB.material.color.set(colorHex);
    cuboC.material.color.set(colorHex);
    cuboD.material.color.set(colorHex);
    cuboE.material.color.set(colorHex);
    cuboF.material.color.set(colorHex);
});

// intensidad luz
document.getElementById("pointLight").addEventListener("input", (e) => {
    point.intensity = parseFloat(e.target.value);
});

// botón rotación
document.getElementById("rotate").addEventListener("click", () => {
    rotar = !rotar;
});

// animación
function animate() {
    requestAnimationFrame(animate);

    if (rotar) {
        scene.rotation.y += 0.006;
        cuboA.rotation.x += 0.01;
        cuboB.rotation.x -= 0.01;
        cuboC.rotation.y -= 0.1;
        cuboD.rotation.x += 0.1;
        cuboE.rotation.x -= 0.1;
        cuboF.rotation.y -= 0.01;
    }

    renderer.render(scene, camera);
}

animate();

// responsive
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
