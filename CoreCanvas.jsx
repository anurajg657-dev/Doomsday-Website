import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Full-screen 3D "multiverse core". `color` (hex string) and `geo` (0-3) retune it.
export default function CoreCanvas({ color = '#20d66b', geo = 2, dim = false }) {
  const cv = useRef(null);
  const api = useRef({ setCore: () => {} });

  useEffect(() => {
    let R;
    try { R = new THREE.WebGLRenderer({ canvas: cv.current, antialias: true, alpha: true }); }
    catch { cv.current.style.display = 'none'; return; }
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    const S = new THREE.Scene(), C = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    C.position.z = 6;
    const grp = new THREE.Group(); S.add(grp);
    const mat = new THREE.MeshBasicMaterial({ color: 0x20d66b, wireframe: true });
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 2), mat); grp.add(wire);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 0), new THREE.MeshBasicMaterial({ color: 0x7af2a5, wireframe: true })); grp.add(inner);
    const rings = [0, 1, 2].map(i => {
      const r = new THREE.Mesh(new THREE.TorusGeometry(2.3 + i * 0.35, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: 0x36dc7c }));
      r.rotation.set(i * 1.1, i * 0.7, 0); grp.add(r); return r;
    });
    const N = 1800, pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 40;
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pm = new THREE.PointsMaterial({ color: 0x36dc7c, size: 0.04, transparent: true, opacity: 0.8 });
    const pts = new THREE.Points(pg, pm); S.add(pts);
    const geos = [new THREE.IcosahedronGeometry(1.6, 2), new THREE.IcosahedronGeometry(1.6, 1), new THREE.OctahedronGeometry(1.8, 2), new THREE.TorusKnotGeometry(1.1, 0.35, 80, 10)];
    api.current.setCore = (col, g) => {
      mat.color.set(col); pm.color.set(col); rings.forEach(r => r.material.color.set(col)); wire.geometry = geos[g];
    };
    const rs = () => { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); grp.position.x = w > 900 ? 2.2 : 0; };
    let mx = 0, my = 0;
    const mv = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    addEventListener('resize', rs); addEventListener('pointermove', mv); rs();
    const clock = new THREE.Clock(); let raf;
    const loop = () => {
      const t = clock.getElapsedTime();
      wire.rotation.y = t * 0.25; wire.rotation.x = t * 0.12; inner.rotation.y = -t * 0.6;
      rings.forEach((r, i) => (r.rotation.z = t * (0.2 + i * 0.1))); pts.rotation.y = t * 0.01;
      grp.rotation.y += (mx * 0.6 - grp.rotation.y) * 0.04; grp.rotation.x += (my * 0.4 - grp.rotation.x) * 0.04;
      grp.position.y = Math.sin(t) * 0.15;
      R.render(S, C); raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', rs); removeEventListener('pointermove', mv); R.dispose(); };
  }, []);

  useEffect(() => { api.current.setCore(color, geo); }, [color, geo]);

  return <canvas id="gl" ref={cv} style={{ opacity: dim ? 0.35 : 0.9 }} />;
}
