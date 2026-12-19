"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Button } from "@/components/ui/button";

/** Five glossy brand-blue blocks, each strictly larger than the previous. */
const FOOTPRINT = 16;
const PITCH = 22;
const Z_STEP = 1.1;
const BLOCKS = [12, 21, 30, 39, 48].map((h, i) => ({
  h,
  x: (i - 2) * PITCH,
  z: (2 - i) * Z_STEP,
  w: FOOTPRINT,
}));
/** Mobile (<640px) shows just three large blocks instead of five. */
const MOBILE_BLOCKS = [16, 30, 46].map((h, i) => ({
  h,
  x: (i - 1) * 27,
  z: (1 - i) * 1.4,
  w: 20,
}));
/** How far each block continues below y = 0, so a base is never in frame. */
const DEPTH = 400;

/** Where the composition lands on screen, as fractions of the hero viewport. */
const FRAME = {
  desktop: { left: 0, right: 1, top: 0.24, bottom: 0.88, anchorX: 0.46, anchorY: 0.52 },
  tablet: { left: 0.03, right: 0.97, top: 0.28, bottom: 0.9, anchorX: 0.47, anchorY: 0.55 },
  mobile: { left: 0.07, right: 0.93, top: 0.34, bottom: 0.9, anchorX: 0.47, anchorY: 0.62 },
};
/**
 * Extra zoom over the fitted frame. This camera's fit is already ~1.35x wider
 * than the previous camera's, so x1.1 on top lands at ~1.5x the previous
 * on-screen display size while keeping all five tops in frame.
 */
const DISPLAY_ZOOM = 1.1;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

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
    w: number, h: number, intensity: number,
    pos: [number, number, number], tint = 0xffffff,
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
  panel(14, 14, 0.55, [0, 20, 2]); // overhead, keeps tops blue on the white ground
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

/** Double arrow that slides out diagonally on hover — same as the home hero. */
function ArrowUpRightNudge({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex size-4 overflow-hidden ${className}`}>
      <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover/button:translate-x-full group-hover/button:-translate-y-full" />
      <ArrowUpRight className="absolute size-4 -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover/button:translate-x-0 group-hover/button:translate-y-0" />
    </span>
  );
}

/**
 * Full-screen warmup hero: five glossy blue blocks stepping up to the right.
 * On load the blocks rise in sequence; the view follows the pointer, and
 * scrolling lifts the camera. Pinned by a 320vh track (reduced motion:
 * static final state, no pin travel).
 */
export function WarmupCuboidHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    const section = sectionRef.current;
    if (!mount || !section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Renderer / scene ---
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL: the headline and CTA still render.
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.setAttribute("aria-hidden", "true");
    const canvas = renderer.domElement;
    canvas.style.display = "block";
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 1, 1500);

    const envTarget = makeStudioEnvironment(renderer);
    scene.environment = envTarget.texture;
    // Canvas ground is solid black in both themes.
    const groundColor = new THREE.Color(0x000000);
    scene.background = groundColor;

    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-12, 30, 22);
    scene.add(key);

    // --- Glossy brand-blue blocks ---
    const brushed = makeBrushedTexture();
    brushed.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x0052ff,
      metalness: 0.92,
      roughness: 0.38,
      roughnessMap: brushed,
      bumpMap: brushed,
      bumpScale: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });

    let geometries: THREE.BufferGeometry[] = [];
    let blocks: THREE.Mesh[] = [];
    let activeBlocks = BLOCKS;
    // What the camera fits to: the block-top corners.
    let fitPoints: THREE.Vector3[] = [];

    /** (Re)build the block meshes + fit points for the active block set. */
    const buildBlocks = (data: typeof BLOCKS) => {
      blocks.forEach((mesh) => scene.remove(mesh));
      geometries.forEach((g) => g.dispose());
      geometries = [];
      activeBlocks = data;
      fitPoints = [];
      blocks = data.map(({ x, z, h, w }) => {
        const geometry = new RoundedBoxGeometry(w, h + DEPTH, w, 5, 0.38);
        geometry.translate(0, (h - DEPTH) / 2, 0);
        geometries.push(geometry);
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, 0, z);
        mesh.frustumCulled = false;
        scene.add(mesh);
        return mesh;
      });
      data.forEach(({ x, z, h, w }) => {
        for (const dx of [-1, 1])
          for (const dz of [-1, 1])
            fitPoints.push(new THREE.Vector3(x + (dx * w) / 2, h, z + (dz * w) / 2));
      });
    };
    const projected = new THREE.Vector3();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (ev: PointerEvent) => {
      if (reduced || ev.pointerType !== "mouse") return;
      pointer.tx = (ev.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (ev.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // --- Scroll / animation state ---
    const progress = { target: reduced ? 1 : 0, current: reduced ? 1 : 0 };
    const growth = { value: reduced ? 1 : 0 };
    let raf = 0;
    let visible = true;
    let dirty = true;
    let width = 0;
    let height = 0;

    scene.environmentIntensity = 1.15;
    key.intensity = 0.7;

    let wasMobile: boolean | null = null;
    const resize = () => {
      ({ width, height } = mount.getBoundingClientRect());
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height);
      // Swap the block set when crossing the mobile breakpoint:
      // three large blocks on mobile, five on tablet/desktop.
      const isMobile = width < 640;
      if (wasMobile === null || isMobile !== wasMobile) {
        wasMobile = isMobile;
        buildBlocks(isMobile ? MOBILE_BLOCKS : BLOCKS);
      }
      dirty = true;
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    visibilityObserver.observe(section);

    const draw = () => {
      if (width === 0 || height === 0) return;
      const p = progress.current;

      // Intro: blocks rise one after another.
      blocks.forEach((b, c) => {
        const t = clamp01(growth.value * 1.6 - c * 0.12);
        b.position.y = -(activeBlocks[c].h + 75) * Math.pow(1 - t, 3);
        b.visible = t > 0;
      });

      const e = smooth(clamp01(p));
      const az = lerp(0.26, 0.12, e) + pointer.x * 0.045;
      const el = lerp(0.3, 0.44, e) - pointer.y * 0.03;
      const dist = 190;
      camera.clearViewOffset();
      camera.zoom = 1;
      camera.aspect = width / height;
      camera.position.set(
        dist * Math.sin(az) * Math.cos(el),
        20 + dist * Math.sin(el),
        dist * Math.cos(az) * Math.cos(el),
      );
      camera.lookAt(0, 20, 0);
      camera.rotateZ(lerp(0.025, -0.015, e)); // slight Dutch roll, settles on scroll
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();

      // Fit the block tops into the layout box for this screen size.
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const point of fitPoints) {
        projected.copy(point).project(camera);
        minX = Math.min(minX, projected.x);
        maxX = Math.max(maxX, projected.x);
        minY = Math.min(minY, projected.y);
        maxY = Math.max(maxY, projected.y);
      }
      const f = width >= 1024 ? FRAME.desktop : width >= 640 ? FRAME.tablet : FRAME.mobile;
      const top = f.top;
      const fitZoom = Math.min(
        ((f.right - f.left) * 2) / (maxX - minX),
        ((f.bottom - top) * 2) / (maxY - minY),
      );
      const zoom = fitZoom * DISPLAY_ZOOM;
      const cx = (((minX + maxX) / 2) * zoom + 1) / 2;
      const cy = (1 - ((minY + maxY) / 2) * zoom) / 2;
      camera.zoom = zoom;
      camera.setViewOffset(
        width, height,
        (cx - f.anchorX) * width,
        (cy - f.anchorY) * height,
        width, height,
      );

      // Reflections sweep across the metal as you scroll.
      scene.environmentRotation.y = lerp(0, 0.85, e) + pointer.x * 0.12;
      groundColor.set(0x000000);

      if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp01(p * 1.6));

      renderer.render(scene, camera);
    };

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(64, Math.max(0, now - last));
      last = now;
      if (!visible) return;
      // With reduced motion, render only on change.
      if (reduced && !dirty) return;
      // Frame-rate independent smoothing (same feel at 60Hz and 120Hz).
      const k = 1 - Math.pow(0.915, dt / 16.67);
      progress.current += (progress.target - progress.current) * k;
      pointer.x += (pointer.tx - pointer.x) * k;
      pointer.y += (pointer.ty - pointer.y) * k;
      dirty = false;
      draw();
    };
    raf = requestAnimationFrame(loop);

    // --- GSAP: intro growth (after loader) + scroll-driven camera ---
    let disposed = false;
    let scrollTrigger: { kill: () => void } | undefined;
    const tweens: Array<{ kill: () => void }> = [];

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      if (!reduced) {
        scrollTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress.target = self.progress;
          },
        });
        ScrollTrigger.refresh();

        // Grow the blocks once the loading screen has lifted.
        const started = Date.now();
        while (
          document.querySelector('[aria-label="Loading reru.io"]') &&
          Date.now() - started < 5000 &&
          !disposed
        ) {
          await new Promise((resolve) => setTimeout(resolve, 120));
        }
        if (disposed) return;
        tweens.push(
          gsap.to(growth, { value: 1, duration: 1.8, ease: "power3.out" }),
        );
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      scrollTrigger?.kill();
      tweens.forEach((t) => t.kill());
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      geometries.forEach((g) => g.dispose());
      material.dispose();
      brushed.dispose();
      envTarget.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Warmup ramp preview"
      className="relative -mt-[2.2rem] h-[320vh] bg-black motion-reduce:h-svh"
    >
      <div className="pointer-events-none sticky top-0 h-svh">
        <div
          ref={mountRef}
          className="pointer-events-none absolute inset-0"
          role="img"
          aria-label="Glossy blue blocks rising in height from left to right."
        />

        {/* Blocks blur and fade into the black toward the bottom edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[16%] backdrop-blur-[9px] [mask-image:linear-gradient(to_top,black_55%,transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[16%] bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        />

        {/* Headline + actions anchored bottom-left, like the home hero.
            This section is black in both themes, so the primary button uses
            the home hero's dark variant (white segment, blue arrow). */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full md:max-w-[50vw]">
          <div className="border-b border-white/15">
            <div className="overflow-hidden px-6 pt-5 pb-4 sm:px-8 sm:pb-5">
              <h1 className="font-[family-name:var(--font-manrope)] text-3xl font-medium tracking-tight text-white sm:text-4xl sm:leading-[1.08]">
                Warmup Made Simple
              </h1>
            </div>
          </div>
          <div className="relative px-6 py-4 sm:px-8">
            <div className="pointer-events-auto flex flex-wrap items-center gap-2 font-[family-name:var(--font-overused-grotesk)]">
              <Button
                size="sm"
                nativeButton={false}
                render={<Link href="/pricing" />}
                className="group relative h-9 min-w-0 shrink-0 justify-center gap-2 bg-white px-3 font-[family-name:var(--font-overused-grotesk)] text-sm font-normal tracking-tight text-black shadow-none hover:bg-white/90 sm:h-10 sm:px-4 sm:text-base"
              >
                {/* blue bookend at the trailing edge, matching the button after it */}
                <span aria-hidden className="absolute inset-y-0 -right-3 w-1.5 bg-[#0052ff]" />
                Get Started
                <ArrowUpRightNudge className="text-[#0052FF]" />
              </Button>
              <Button
                size="sm"
                nativeButton={false}
                render={<a href="mailto:hello@reru.io" />}
                className="group relative h-9 min-w-0 shrink-0 justify-center gap-2 bg-[#0052ff] px-4 font-[family-name:var(--font-overused-grotesk)] text-sm font-normal tracking-tight text-white shadow-none hover:bg-[#0047db] sm:h-10 sm:px-5 sm:text-base"
              >
                Contact Sales
                {/* blue bookend, detached so it reads as its own accent */}
                <span aria-hidden className="absolute inset-y-0 -right-3 w-1.5 bg-[#0052ff]" />
              </Button>
            </div>
          </div>
        </div>

        <span
          ref={hintRef}
          aria-hidden
          className="pointer-events-none absolute right-5 bottom-6 z-20 flex items-center gap-2 font-mono text-xs text-white/50 sm:right-8 md:right-10"
        >
          Scroll
          <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" />
        </span>
      </div>
    </section>
  );
}
