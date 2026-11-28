import * as THREE from 'three';
import { createChefMouse } from './mouse.js';

// Kleine 3D-Vorschau der Maus (Titelbildschirm und Maus-Editor).
export function createPreview(container, design, { mood = 'wave', turn = true } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#fff6e5', '#b39b7f', 1.4));
  const key = new THREE.DirectionalLight('#ffffff', 1.6);
  key.position.set(2, 4, 5);
  scene.add(key);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 1.3, 6.2);
  camera.lookAt(0, 1.05, 0);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(1.4, 40), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.12 }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  let mouse = null;
  function setDesign(d) {
    if (mouse) {
      scene.remove(mouse.root);
      mouse.dispose();
    }
    mouse = createChefMouse(d);
    mouse.setMood(mood);
    scene.add(mouse.root);
  }
  setDesign(design);

  let raf = 0;
  let alive = true;
  const start = performance.now();
  let last = start;
  function resize() {
    const w = container.clientWidth || 300;
    const h = container.clientHeight || 300;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  function frame(now) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = (now - start) / 1000;
    if (turn) mouse.root.rotation.y = Math.sin(t * 0.6) * 0.5;
    mouse.update(dt, t, 0, false);
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(frame);

  return {
    setDesign,
    cheer: () => mouse.play('cheer'),
    dispose() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (mouse) mouse.dispose();
      renderer.dispose();
      renderer.forceContextLoss?.();
      renderer.domElement.remove();
    },
  };
}
