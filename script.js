import * as THREE from "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.180.0/three.module.js"

const scene = new THREE.Scene()
const shape = new THREE.BoxGeometry(0.5, 0.5, 0.5)
const colors = ["#E63946", "#c46813", "#F77F00", "#FFB800", "#836c08", "#d18623"];

for (let i = 0; i < 9000; i++) {
    const material = new THREE.MeshBasicMaterial({ color: colors[Math.floor(Math.random() * colors.length)] })
    const mesh = new THREE.Mesh(shape, material)
    mesh.position.set((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 150)
    scene.add(mesh)
}

const sizes = { w: window.innerWidth, h: window.innerHeight };
const camera = new THREE.PerspectiveCamera(75, sizes.w / sizes.h, 0.1, 1000)

scene.add(camera)

const canvas = document.querySelector('.WebGl')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setSize(sizes.w, sizes.h)
renderer.setClearColor("#140101")

const katana = new THREE.Group()

const bladeGeo = new THREE.BoxGeometry(0.02, 1.2, 0.05)
const bladeMat = new THREE.MeshBasicMaterial({ color: "#62a09b" })
const blade = new THREE.Mesh(bladeGeo, bladeMat)
blade.position.y = 0.6; 
katana.add(blade)


const hiltGeo = new THREE.BoxGeometry(0.05, 0.3, 0.07)
const hiltMat = new THREE.MeshBasicMaterial({ color: "#222" })
const hilt = new THREE.Mesh(hiltGeo, hiltMat)
hilt.position.y = -0.1;
katana.add(hilt)


katana.position.set(0.6, -0.5, -1.2)
katana.rotation.x = -Math.PI * 0.35; 
katana.rotation.z = -0.2;            

camera.add(katana)

const clock = new THREE.Clock()

function animate() {
    requestAnimationFrame(animate)
    const elapsedTime = clock.getElapsedTime()
    const loopTime = elapsedTime % 8; 
    
    if (loopTime < 4) {
        
        const progress = loopTime / 4;
        camera.position.z = THREE.MathUtils.lerp(80, 0, progress)
        camera.position.y = 2;
        camera.lookAt(0, 2, -100)

        
        katana.position.y = -0.5 + Math.sin(elapsedTime * 15) * 0.02;
        katana.position.x = 0.6 + Math.cos(elapsedTime * 15) * 0.01;
    } else {
        
        const progress = (loopTime - 4) / 4;
        camera.position.y = THREE.MathUtils.lerp(2, 80, progress)
        camera.position.z = THREE.MathUtils.lerp(0, 0.1, progress)
        camera.lookAt(0, 0, 0)

        
        katana.position.y = -0.5;
    }

    renderer.render(scene, camera)
}

animate()

window.addEventListener('resize', () => {
    sizes.w = window.innerWidth;
    sizes.h = window.innerHeight;
    camera.aspect = sizes.w / sizes.h;
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.w, sizes.h)
})