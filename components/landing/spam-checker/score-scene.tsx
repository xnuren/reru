"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Score scene — ten 3D rods (nod to the original rod artwork). They rise and
 * light up to the score as the section scrolls into view.
 */
export function ScoreScene({ score = 8, className = "" }: { score?: number; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(3.4, 2.6, 7.4);
    camera.lookAt(0, 1.1, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x0052ff, 18, 14);
    rim.position.set(-3, 2, 3);
    scene.add(rim);

    const rods: THREE.Mesh[] = [];
    const geo = new THREE.BoxGeometry(0.36, 1, 0.36);
    for (let i = 0; i < 10; i++) {
      const lit = i < score;
      const m = new THREE.MeshStandardMaterial({
        color: lit ? 0x0052ff : 0x2a2f3a,
        emissive: lit ? 0x0a3fd0 : 0x000000,
        emissiveIntensity: lit ? 0.6 : 0,
        roughness: 0.35,
        metalness: 0.4,
      });
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.x = (i - 4.5) * 0.62;
      mesh.scale.y = 0.001;
      scene.add(mesh);
      rods.push(mesh);
    }
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 4),
      new THREE.MeshBasicMaterial({ color: 0x0052ff, transparent: true, opacity: 0.05 }),
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = false;
    let seen = reduce ? 1 : 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);

    const mouse = { x: 0, tx: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible && seen < 1) return;
      if (!visible) return;
      const t = clock.getElapsedTime();
      seen = Math.min(1, seen + 0.012);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      rods.forEach((r, i) => {
        const delay = i * 0.07;
        const p = Math.min(1, Math.max(0, (seen - delay) / (1 - 0.63)));
        const e = 1 - Math.pow(1 - p, 3);
        const height = (1.1 + i * 0.28) * e + (reduce ? 0 : Math.sin(t * 1.4 + i) * 0.03);
        r.scale.y = Math.max(0.001, height);
        r.position.y = r.scale.y / 2;
      });
      scene.rotation.y = -0.25 + mouse.x * 0.18;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      rods.forEach((r) => (r.material as THREE.Material).dispose());
      floor.geometry.dispose();
      (floor.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [score]);

  return <div ref={host} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`} />;
}
