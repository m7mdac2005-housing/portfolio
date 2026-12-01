import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const NODES = ['Power BI', 'SQL', 'Python', 'Excel', 'ETL', 'AI'];

function label(text: string) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64;
    const g = c.getContext('2d')!; g.font = '700 30px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#fff'; g.fillText(text, 128, 34);
    const t = new THREE.CanvasTexture(c);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
    s.scale.set(1.6, 0.4, 1); return s;
}

export function Scene3D({ theme }: { theme: string }) {
    const host = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = host.current; if (!el) return;
        let renderer: THREE.WebGLRenderer;
        try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch { return; }
        const small = window.innerWidth < 700;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        el.appendChild(renderer.domElement);
        const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x07060f, 0.045);
        const cam = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100); cam.position.set(0, 0, 9);
        const palette = theme === 'cinema' ? [0xffb46b, 0xff6b4a, 0xf4e3c1] : [0x7c5cff, 0x22e6c7, 0xff4fd8];
        const world = new THREE.Group(); scene.add(world);
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), new THREE.MeshBasicMaterial({ color: palette[0], wireframe: true, transparent: true, opacity: 0.55 }));
        const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 0), new THREE.MeshBasicMaterial({ color: palette[1], wireframe: true, transparent: true, opacity: 0.9 }));
        world.add(core, inner);
        const ring = new THREE.Group(); world.add(ring);
        const orbs: THREE.Object3D[] = [];
        NODES.forEach((n, i) => {
            const g = new THREE.Group();
            const m = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), new THREE.MeshBasicMaterial({ color: palette[i % 3] }));
            const l = label(n); l.position.y = 0.55; g.add(m, l);
            const a = (i / NODES.length) * Math.PI * 2; g.position.set(Math.cos(a) * 3.6, Math.sin(i * 1.7) * 0.9, Math.sin(a) * 3.6);
            ring.add(g); orbs.push(g);
        });
        const N = small ? 700 : 1800, pos = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) { const r = 6 + Math.random() * 22, a = Math.random() * 6.283, h = (Math.random() - 0.5) * 40; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = h; pos[i * 3 + 2] = Math.sin(a) * r - 6; }
        const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: palette[2], size: 0.045, transparent: true, opacity: 0.8, depthWrite: false })); scene.add(pts);
        const mouse = { x: 0, y: 0 }; let sy = 0;
        const mv = (e: PointerEvent) => { mouse.x = (e.clientX / window.innerWidth - 0.5) * 2; mouse.y = (e.clientY / window.innerHeight - 0.5) * 2; };
        const sc = () => { sy = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight); };
        const rs = () => { renderer.setSize(window.innerWidth, window.innerHeight); cam.aspect = window.innerWidth / window.innerHeight; cam.updateProjectionMatrix(); };
        window.addEventListener('pointermove', mv, { passive: true }); window.addEventListener('scroll', sc, { passive: true }); window.addEventListener('resize', rs);
        let raf = 0, run = true; const clock = new THREE.Clock();
        const tick = () => {
            if (!run) return; const t = clock.getElapsedTime(); const k = reduce ? 0 : 1;
            core.rotation.y = t * 0.25 * k; core.rotation.x = t * 0.12 * k; inner.rotation.y = -t * 0.5 * k; inner.rotation.z = t * 0.3 * k;
            ring.rotation.y = t * 0.18 * k + sy * 6; pts.rotation.y = t * 0.02 * k + sy * 1.5;
            const tx = mouse.x * 1.4, ty = -mouse.y * 0.9 - sy * 5 + 0.6;
            cam.position.x += (tx - cam.position.x) * 0.05; cam.position.y += (ty - cam.position.y) * 0.05; cam.position.z = 9 + sy * 3;
            cam.lookAt(0, -sy * 4, 0);
            world.position.y = -sy * 4; world.scale.setScalar(1 - sy * 0.25);
            renderer.render(scene, cam); raf = requestAnimationFrame(tick);
        };
        const vis = () => { if (document.hidden) { run = false; cancelAnimationFrame(raf); } else if (!run) { run = true; clock.getDelta(); tick(); } };
        document.addEventListener('visibilitychange', vis); tick();
        return () => { run = false; cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); window.removeEventListener('scroll', sc); window.removeEventListener('resize', rs); document.removeEventListener('visibilitychange', vis); renderer.dispose(); el.removeChild(renderer.domElement); };
    }, [theme]);
    return <div ref={host} className="bn-scene" aria-hidden="true" />;
}
