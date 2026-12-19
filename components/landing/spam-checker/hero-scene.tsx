"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Hero 3D scene — a live particle "envelope" that dissolves into a sphere as you
 * scroll (the Sharplink-style 3D page header, but rendered in real time instead
 * of a pre-baked video). Mouse parallax + slow idle rotation.
 */
const COUNT = 7000;

function envelopePoints(n: number): Float32Array {
  const out = new Float32Array(n * 3);
  const W = 2.6, H = 1.7;
  for (let i = 0; i < n; i++) {
    const r = Math.random();
    let x = 0, y = 0, z = (Math.random() - 0.5) * 0.12;
    if (r < 0.34) {
      // outline
      const side = Math.floor(Math.random() * 4);
      const t = Math.random();
      if (side === 0) { x = (t - 0.5) * W; y = H / 2; }
      else if (side === 1) { x = (t - 0.5) * W; y = -H / 2; }
      else if (side === 2) { x = -W / 2; y = (t - 0.5) * H; }
      else { x = W / 2; y = (t - 0.5) * H; }
    } else if (r < 0.62) {
      // flap: two lines from top corners to centre
      const t = Math.random();
      const left = Math.random() < 0.5;
      x = (left ? -W / 2 : W / 2) * (1 - t);
      y = H / 2 - t * (H * 0.58);
      z += 0.05;
    } else if (r < 0.78) {
      // lower folds
      const t = Math.random();
      const left = Math.random() < 0.5;
      x = (left ? -W / 2 : W / 2) * (1 - t * 0.9);
      y = -H / 2 + t * (H * 0.5);
    } else {
      // dotted fill
      x = (Math.random() - 0.5) * W;
      y = (Math.random() - 0.5) * H;
    }
    out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z;
  }
  return out;
}

function spherePoints(n: number, radius: number): Float32Array {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    out[i * 3] = Math.cos(th) * rad * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = Math.sin(th) * rad * radius;
  }
  return out;
}

export function HeroScene({ className = "" }: { className?: string }) {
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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    const a = envelopePoints(COUNT);
    const b = spherePoints(COUNT, 1.55);
    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) seeds[i] = Math.random();

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(a, 3));
    geo.setAttribute("aTarget", new THREE.BufferAttribute(b, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMorph: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: 2.2 * renderer.getPixelRatio() },
        uA: { value: new THREE.Color("#7AA5FF") },
        uB: { value: new THREE.Color("#0052FF") },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aTarget; attribute float aSeed;
        uniform float uMorph, uTime, uSize;
        varying float vMix;
        void main(){
          float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.25 - aSeed * 0.25, 0.0, 1.0));
          vec3 p = mix(position, aTarget, m);
          // drift while morphing + gentle breathing
          float w = sin(uTime * 0.8 + aSeed * 40.0) * 0.012;
          p += normalize(p + 0.001) * (w + sin(m * 3.14159) * (aSeed - 0.5) * 0.7);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (1.0 + aSeed * 0.8) * (4.2 / -mv.z);
          vMix = aSeed;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uA, uB; varying float vMix;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;
          float alpha = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4(mix(uA, uB, vMix), alpha * 0.9);
        }`,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // faint orbit rings
    const ringMat = new THREE.LineBasicMaterial({ color: 0x0052ff, transparent: true, opacity: 0.18 });
    const rings = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 128; s++) {
        const t = (s / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(t) * (2.1 + i * 0.35), Math.sin(t) * (2.1 + i * 0.35), 0));
      }
      const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat);
      line.rotation.set(1.1 + i * 0.5, i * 0.7, 0);
      rings.add(line);
    }
    scene.add(rings);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // shift subject right on wide screens so the copy sits left
      camera.setViewOffset(w, h, w > 900 ? -w * 0.16 : 0, 0, w, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    const clock = new THREE.Clock();
    let morph = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      // scroll progress across the hero (0 → 1)
      const prog = Math.min(1, Math.max(0, window.scrollY / (el.clientHeight * 0.85)));
      const intro = reduce ? 0 : Math.min(1, t / 2.2); // envelope assembles first
      const target = prog;
      morph += (target - morph) * 0.08;
      mat.uniforms.uMorph.value = morph;
      mat.uniforms.uTime.value = reduce ? 0 : t;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const spin = reduce ? 0 : t * 0.12;
      points.rotation.y = spin * (0.4 + morph) + mouse.x * 0.35;
      points.rotation.x = -mouse.y * 0.2 + morph * 0.3;
      points.scale.setScalar(0.6 + intro * 0.4);
      rings.rotation.z = reduce ? 0 : t * 0.05;
      rings.rotation.y = mouse.x * 0.2;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose(); mat.dispose(); ringMat.dispose();
      rings.children.forEach((c) => (c as THREE.LineLoop).geometry.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`} />;
}
