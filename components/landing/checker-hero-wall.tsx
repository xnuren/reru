"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * Checker hero right panel — a WebGL metallic square-tile wall (Three.js),
 * following the warmup cuboid hero's material recipe: beveled square
 * tiles with a brushed-metal MeshPhysicalMaterial lit by a virtual
 * photo studio (PMREM), reflections sweeping as the environment rotates
 * and the camera drifts. The tile plane is tilted back (group rotation)
 * so it reads as an oblique metal wall receding to the upper right.
 * Pauses off-screen; reduced motion renders one static frame. A centred
 * Chrome-style segmented medallion (DOM, above the canvas, tilted to
 * match the wall) carries the provider icon tiles. The canvas itself
 * is decorative. (MSN has no local logo asset yet — the Microsoft
 * mark stands in.)
 */
const PROVIDERS = [
  { src: "/logos/mail/gmail.svg", label: "Gmail" },
  { src: "/logos/mail/microsoftoutlook.svg", label: "Outlook" },
  { src: "/logos/mail/yahoo.svg", label: "Yahoo" },
  { src: "/logos/mail/aol.svg", label: "AOL" },
  { src: "/logos/providers/microsoft.svg", label: "MSN" },
  { src: "/logos/mail/gmx.svg", label: "GMX" },
] as const;

/** Fine vertical streaks used as the brushed-metal roughness / bump map. */
function makeBrushedTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#8c8c8c";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const len = 20 + Math.random() * 90;
      const shade = 110 + Math.floor(Math.random() * 90);
      ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
      ctx.lineWidth = Math.random() < 0.85 ? 1 : 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (Math.random() - 0.5) * 2, y + len);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 3);
  return texture;
}

/** A small virtual photo studio (softboxes + strip lights) for the metal to reflect. */
function makeStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x030303);
  const geo = new THREE.PlaneGeometry(1, 1);
  const mats: THREE.Material[] = [];
  const panel = (
    w: number,
    h: number,
    intensity: number,
    pos: [number, number, number],
    tint = 0xffffff,
  ) => {
    const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    mat.color.set(tint).multiplyScalar(intensity);
    mats.push(mat);
    const m = new THREE.Mesh(geo, mat);
    m.scale.set(w, h, 1);
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  panel(14, 14, 0.55, [0, 20, 2]); // overhead
  panel(1.2, 34, 7, [-17, 8, 10]); // thin left strip: edge glints
  panel(1.2, 34, 5, [20, 9, 5]); // thin right strip
  panel(26, 1, 5, [0, 16, 17]); // horizontal strip: top bevels
  panel(9, 18, 0.9, [6, -2, 20]); // soft haze on the front faces
  panel(12, 9, 1.4, [-11, -6, 17]); // sheen across the front faces
  panel(24, 1, 3, [0, 14, -19]); // rear rim
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.025);
  pmrem.dispose();
  geo.dispose();
  mats.forEach((m) => m.dispose());
  return target;
}

/** Deterministic PRNG so the tile layout is stable across renders. */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TILE_PALETTE = [0xc9dcff, 0x7aa5ff, 0x2e72ff, 0x0052ff, 0x0043ce, 0x00349e] as const;
function pickTileColor(rand: () => number) {
  const v = rand();
  if (v < 0.1) return TILE_PALETTE[0];
  if (v < 0.3) return TILE_PALETTE[1];
  if (v < 0.55) return TILE_PALETTE[2];
  if (v < 0.82) return TILE_PALETTE[3];
  if (v < 0.92) return TILE_PALETTE[4];
  return TILE_PALETTE[5];
}

/** World-space field the camera fits; tiles bleed past the panel edges. */
const FIELD_W = 19;
const FIELD_H = 13;

export function CheckerHeroWall() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Renderer / scene ---
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL: the CSS gradient ground + medallion still render.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

    const envTarget = makeStudioEnvironment(renderer);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 1.15;

    const key = new THREE.DirectionalLight(0xffffff, 0.7);
    key.position.set(-12, 30, 22);
    scene.add(key);

    const sweep = new THREE.PointLight(0x9dbdff, 120, 0, 2);
    sweep.position.set(6, 4, 9);
    scene.add(sweep);

    // --- Beveled square tiles on a tilted wall plane, one instanced mesh ---
    const brushed = makeBrushedTexture();
    brushed.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.92,
      roughness: 0.38,
      roughnessMap: brushed,
      bumpMap: brushed,
      bumpScale: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });

    const geometry = new RoundedBoxGeometry(2, 2, 0.45, 3, 0.07);
    const rand = mulberry32(42);
    const placements: { x: number; y: number; z: number; color: number }[] = [];
    const pitch = 2.18;
    for (let col = -4; col <= 4; col++) {
      for (let row = -3; row <= 4; row++) {
        placements.push({
          x: col * pitch,
          y: row * pitch,
          z: (rand() - 0.5) * 0.3,
          color: pickTileColor(rand),
        });
      }
    }
    const tiles = new THREE.InstancedMesh(geometry, material, placements.length);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    placements.forEach((tile, i) => {
      dummy.position.set(tile.x, tile.y, tile.z);
      dummy.updateMatrix();
      tiles.setMatrixAt(i, dummy.matrix);
      tiles.setColorAt(i, color.setHex(tile.color));
    });
    tiles.instanceMatrix.needsUpdate = true;
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
    tiles.frustumCulled = false;

    // Tilt the wall back and yaw it so it recedes to the upper right.
    const wall = new THREE.Group();
    wall.add(tiles);
    wall.rotation.x = -0.42;
    wall.rotation.y = -0.14;
    wall.position.y = -0.6;
    scene.add(wall);

    // --- Sizing: fit the tile field to the panel, bleeding past edges ---
    let width = 0;
    let height = 0;
    let baseDist = 24;
    let dirty = true;
    const resize = () => {
      ({ width, height } = mount.getBoundingClientRect());
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      const fitH = FIELD_H / 2 / Math.tan(halfFov);
      const fitW = FIELD_W / 2 / (Math.tan(halfFov) * camera.aspect);
      baseDist = Math.max(fitH, fitW) * 1.12;
      dirty = true;
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    // --- Pointer parallax (smoothed, panel-local) ---
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (ev: PointerEvent) => {
      if (reduced || ev.pointerType !== "mouse") return;
      const rect = mount.getBoundingClientRect();
      pointer.tx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ty = ((ev.clientY - rect.top) / rect.height) * 2 - 1;
    };
    mount.addEventListener("pointermove", onPointer, { passive: true });

    // --- Pause when the panel is off screen ---
    let visible = true;
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) dirty = true;
      },
      { threshold: 0 },
    );
    visibilityObserver.observe(mount);

    const draw = (now: number) => {
      if (width === 0 || height === 0) return;
      if (reduced) {
        camera.position.set(0, 0, baseDist);
        camera.lookAt(0, 0, 0);
        scene.environmentRotation.y = 0.4;
      } else {
        const t = now / 1000;
        camera.position.set(
          Math.sin(t * 0.25) * 0.9 + pointer.x * 0.8,
          Math.cos(t * 0.19) * 0.55 - pointer.y * 0.5,
          baseDist,
        );
        camera.lookAt(0, 0, 0);
        // Reflections sweep across the metal as the studio rotates.
        scene.environmentRotation.y = t * 0.06 + pointer.x * 0.18;
        sweep.position.set(Math.sin(t * 0.3) * 10, 4, 9);
      }
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      if (!visible) return;
      // With reduced motion, render only on change.
      if (reduced && !dirty) return;
      const k = 1 - Math.pow(0.915, dt / 16.67);
      pointer.x += (pointer.tx - pointer.x) * k;
      pointer.y += (pointer.ty - pointer.y) * k;
      dirty = false;
      draw(now);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      mount.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      material.dispose();
      brushed.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full min-h-[340px] w-full overflow-hidden bg-[linear-gradient(145deg,#0052FF_0%,#00349E_58%,#010B26_100%)] lg:min-h-0">
      <div ref={mountRef} aria-hidden className="absolute inset-0" />

      <div
        className="absolute left-1/2 top-[42%] z-10"
        style={{
          transform: "translate(-50%, -50%) perspective(900px) rotateX(34deg)",
        }}
      >
        <div className="flex size-[248px] items-center justify-center rounded-full bg-[conic-gradient(from_210deg,#7AA5FF_0deg,#7AA5FF_118deg,#0052FF_118deg,#0052FF_238deg,#00349E_238deg,#00349E_360deg)] shadow-[inset_0_2px_18px_rgba(255,255,255,0.35),inset_0_-12px_24px_rgba(1,11,38,0.45)] ring-1 ring-white/30">
          <div className="flex size-[188px] items-center justify-center rounded-full bg-[#010B26]/90 shadow-[inset_0_2px_16px_rgba(255,255,255,0.18)]">
            <ul aria-label="Providers featured in the checker" className="grid grid-cols-3 gap-1.5">
              {PROVIDERS.map((provider) => (
                <li key={provider.label} className="flex size-10 items-center justify-center bg-white">
                  <Image
                    src={provider.src}
                    alt={provider.label}
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5 object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
