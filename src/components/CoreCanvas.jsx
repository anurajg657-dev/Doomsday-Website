import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Full-screen 3D "multiverse core". `color` (hex string) and `geo` (0-3) retune it.
export default function CoreCanvas({ color = '#20d66b', geo = 2, dim = false }) {
  const cv = useRef(null);
  const api = useRef({ setCore: () => {} });

  useEffect(() => {
    const canvas = cv.current;
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      canvas.style.display = 'none';
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    camera.position.z = 6;

    const grp = new THREE.Group();
    scene.add(grp);

    const geos = [
      new THREE.IcosahedronGeometry(1.6, 2),
      new THREE.IcosahedronGeometry(1.6, 1),
      new THREE.OctahedronGeometry(1.8, 2),
      new THREE.TorusKnotGeometry(1.1, 0.35, 80, 10),
    ];

    const wireMat = new THREE.MeshBasicMaterial({ color: 0x20d66b, wireframe: true });
    const wire = new THREE.Mesh(geos[2], wireMat);
    grp.add(wire);

    const innerGeo = new THREE.OctahedronGeometry(0.7, 0);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0x7af2a5, wireframe: true });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    grp.add(inner);

    const ringGeos = [];
    const ringMats = [];
    const rings = [0, 1, 2].map((i) => {
      const rg = new THREE.TorusGeometry(2.3 + i * 0.35, 0.012, 8, 120);
      const rm = new THREE.MeshBasicMaterial({ color: 0x36dc7c });
      const r = new THREE.Mesh(rg, rm);
      r.rotation.set(i * 1.1, i * 0.7, 0);
      grp.add(r);
      ringGeos.push(rg);
      ringMats.push(rm);
      return r;
    });

    const N = 1800;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 40;
    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const ptsMat = new THREE.PointsMaterial({ color: 0x36dc7c, size: 0.04, transparent: true, opacity: 0.8 });
    const pts = new THREE.Points(ptsGeo, ptsMat);
    scene.add(pts);

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const renderFrame = () => renderer.render(scene, camera);

    api.current.setCore = (col, g) => {
      wireMat.color.set(col);
      ptsMat.color.set(col);
      ringMats.forEach((m) => m.color.set(col));
      wire.geometry = geos[g] ?? geos[0];
      if (reduceMotion) renderFrame();
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      grp.position.x = w > 900 ? 2.2 : 0;
      if (reduceMotion) renderFrame();
    };

    let mx = 0;
    let my = 0;
    const onPointerMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener('resize', onResize);
    if (!reduceMotion) window.addEventListener('pointermove', onPointerMove);
    onResize();

    const clock = new THREE.Clock();
    let raf = 0;
    if (reduceMotion) {
      renderFrame();
    } else {
      const loop = () => {
        const t = clock.getElapsedTime();
        wire.rotation.y = t * 0.25;
        wire.rotation.x = t * 0.12;
        inner.rotation.y = -t * 0.6;
        rings.forEach((r, i) => {
          r.rotation.z = t * (0.2 + i * 0.1);
        });
        pts.rotation.y = t * 0.01;
        grp.rotation.y += (mx * 0.6 - grp.rotation.y) * 0.04;
        grp.rotation.x += (my * 0.4 - grp.rotation.x) * 0.04;
        grp.position.y = Math.sin(t) * 0.15;
        renderFrame();
        raf = requestAnimationFrame(loop);
      };
      loop();
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      geos.forEach((g) => g.dispose());
      innerGeo.dispose();
      ringGeos.forEach((g) => g.dispose());
      ptsGeo.dispose();
      wireMat.dispose();
      innerMat.dispose();
      ringMats.forEach((m) => m.dispose());
      ptsMat.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    api.current.setCore(color, geo);
  }, [color, geo]);

  return <canvas id="gl" ref={cv} aria-hidden="true" style={{ opacity: dim ? 0.35 : 0.9 }} />;
}
