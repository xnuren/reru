"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// Chain proportions
const HALF_LENGTH = 1.6;
const HALF_WIDTH = 1.34;
const BAND = 0.44;
const DEPTH = 0.34;
const PITCH = 1.87; // distance between link centres

// Larger links, fewer of them, as one connected chain
const LINK_SCALE = 0.64;

// Where the scroll-driven highlight sweep sits the moment the section comes
// into view: already half-way through its travel, so it never starts empty.
// The remaining half plays out as you scroll past the section.
const SWEEP_START = 0.5;
// How quickly the highlight flow eases toward the scroll position.
const SCROLL_EASE = 9;

// The curve is followed from the top-left to the middle of the screen, then
// the path ends. The chain is a single continuous, permanently-present line
// of links spanning that whole path — nothing moves, wraps, or fades, so no
// link can ever disappear. Only the glass highlights animate via the shader.
const CURVE_END = 0.94;
const OFFSCREEN = 1.6;

// A rounded-rectangle ring with a soft-edged rectangular cross section
function linkGeometry() {
  const radius = 0.78;
  const w = HALF_WIDTH - BAND / 2;
  const h = HALF_LENGTH - BAND / 2;
  const path: { x: number; y: number; nx: number; ny: number }[] = [];
  const corners = [
    [w - radius, h - radius, 0],
    [-w + radius, h - radius, 1],
    [-w + radius, -h + radius, 2],
    [w - radius, -h + radius, 3],
  ];
  for (const [cx, cy, q] of corners) {
    for (let i = 0; i <= 40; i++) {
      const a = (q + i / 40) * (Math.PI / 2);
      const nx = Math.cos(a);
      const ny = Math.sin(a);
      path.push({ x: cx + nx * radius, y: cy + ny * radius, nx, ny });
    }
  }

  const sides = 64;
  const soft = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.32);
  const positions: number[] = [];
  const indices: number[] = [];
  for (const pt of path) {
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const out = soft(Math.cos(a)) * (BAND / 2);
      positions.push(pt.x + pt.nx * out, pt.y + pt.ny * out, soft(Math.sin(a)) * (DEPTH / 2));
    }
  }
  for (let i = 0; i < path.length; i++) {
    const next = (i + 1) % path.length;
    for (let j = 0; j < sides; j++) {
      const k = (j + 1) % sides;
      const a = i * sides + j;
      const b = next * sides + j;
      const c = next * sides + k;
      const d = i * sides + k;
      indices.push(a, b, d, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPosition = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// The glass shines because it reflects and bends a "studio" of coloured
// light strips. Red, green and blue bend by slightly different amounts,
// which gives the rainbow edges. Links are always drawn at full strength;
// uFade is kept at 1 (the uniform remains for shader compatibility).
const fragmentShader = /* glsl */ `
  uniform float uTurn;
  uniform float uFade;
  varying vec3 vNormal;
  varying vec3 vPosition;

  float strip(vec3 d, vec3 dir, float width, float soft) {
    return smoothstep(1.0 - width - soft, 1.0 - width + soft, dot(d, normalize(dir)));
  }

  vec3 studio(vec3 d) {
    float c = cos(uTurn), s = sin(uTurn);
    d.xz = mat2(c, -s, s, c) * d.xz;
    vec3 col = vec3(0.004, 0.008, 0.035);
    col += vec3(0.02, 0.10, 0.65) * smoothstep(-0.2, 0.9, -d.x);
    col += vec3(0.05, 0.22, 0.95) * strip(d, vec3(0.5, -0.7, -0.3), 0.25, 0.2);
    col += vec3(1.5) * strip(d, vec3(-0.5, 0.6, 0.6), 0.10, 0.05);
    col += vec3(1.1, 1.15, 1.35) * strip(d, vec3(0.8, 0.1, 0.55), 0.09, 0.08);
    col += vec3(0.9, 0.9, 1.0) * strip(d, vec3(-0.1, -0.8, 0.55), 0.07, 0.06);
    col += vec3(1.8, 0.2, 1.3) * strip(d, vec3(0.65, -0.45, 0.6), 0.035, 0.02);
    col += vec3(2.2, 1.4, 0.05) * strip(d, vec3(0.9, 0.3, 0.3), 0.022, 0.012);
    col += vec3(0.05, 1.6, 1.9) * strip(d, vec3(-0.85, 0.25, 0.45), 0.03, 0.015);
    // thin bands that break up the surface like cut glass
    float band = pow(max(0.0, sin(d.y * 9.0 + d.x * 5.0)), 14.0);
    col += vec3(0.25, 0.4, 1.0) * band * 0.7;
    return col;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vPosition - cameraPosition);
    if (dot(n, v) > 0.0) n = -n;

    vec3 reflected = studio(reflect(v, n));
    vec3 through;
    through.r = studio(refract(v, n, 1.0 / 1.38) + n * 0.55).r;
    through.g = studio(refract(v, n, 1.0 / 1.46) + n * 0.55).g;
    through.b = studio(refract(v, n, 1.0 / 1.56) + n * 0.55).b;

    float facing = clamp(dot(-v, n), 0.0, 1.0);
    float fresnel = 0.1 + 0.9 * pow(1.0 - facing, 2.5);
    // slow wave across the chain: some areas go deep and dark, others light up
    float wave = 0.5 + 0.5 * sin(vPosition.x * 2.1 - vPosition.y * 1.3 + n.x * 3.0 + uTurn * 2.0);
    vec3 col = through * vec3(0.7, 0.82, 1.0) * mix(0.12, 1.15, wave) + reflected * (fresnel + 0.35);

    // pearly white sheen on the flat faces
    float flatFace = smoothstep(0.8, 0.93, facing);
    float sweep = smoothstep(-0.1, 1.0, sin(-vPosition.x * 1.25 - vPosition.y * 0.55 + uTurn * 1.5));
    vec3 pearl = mix(vec3(0.62, 0.64, 0.7), vec3(0.72, 0.45, 0.8), pow(wave, 3.0));
    col = mix(col, pearl, flatFace * sweep * 0.95);

    // rainbow flashes, like light splitting inside cut crystal
    float flare = pow(max(0.0, sin(vPosition.x * 3.3 + n.y * 4.0) * sin(vPosition.y * 2.7 + n.x * 5.0 + uTurn * 3.0)), 5.0);
    float hue = vPosition.x * 1.6 + vPosition.y * 2.2 + n.z * 2.0;
    vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (hue + vec3(0.0, 0.33, 0.67)));
    col += rainbow * rainbow * flare * (1.0 - flatFace) * 2.6;
    col += rainbow * pow(1.0 - facing, 3.0) * 0.4;

    gl_FragColor = vec4(col * uFade, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;


type PathPoint = { position: THREE.Vector3; tangent: THREE.Vector3; dist: number };

// Semi-circle blended with a semi-hyperbola: from the top-left down to the
// mid-centre end. u goes from -1 (left) to 0 (centre).
function curvePoint(u: number, halfW: number, halfH: number) {
  const k = Math.cosh(1.55) - 1;
  const root = Math.sqrt(1 - u * u);
  const rise = (1 - root) * 0.42 + ((Math.cosh(1.55 * u) - 1) / k) * 0.58;
  const slope = (u / root) * 0.42 + ((1.55 * Math.sinh(1.55 * u)) / k) * 0.58;
  const span = halfW * 1.02;
  const top = halfH * 0.86;
  return {
    position: new THREE.Vector3(u * span, top * rise, Math.sin((u + 1) * Math.PI) * 0.28),
    tangent: new THREE.Vector3(span, top * slope, 0).normalize(),
  };
}

function buildPath(halfW: number, halfH: number, pitch: number) {
  const samples = 320;
  const points: PathPoint[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = (i / samples - 1) * CURVE_END;
    points.push({ ...curvePoint(u, halfW, halfH), dist: 0 });
  }
  let curveLength = 0;
  for (let i = 1; i < points.length; i++) {
    curveLength += points[i].position.distanceTo(points[i - 1].position);
  }

  // Straight lead-in that starts well outside the screen. It is lengthened so
  // the whole path holds an even number of links at exactly the right spacing.
  // The path ends in the middle of the screen, and links fill every position
  // from the off-screen entry all the way to that end.
  const entry = points[0];
  const minRun = (halfW + OFFSCREEN - Math.abs(entry.position.x)) / entry.tangent.x;
  const total = 2 * Math.ceil((curveLength + minRun) / (2 * pitch)) * pitch;
  points.unshift({
    position: entry.position.clone().addScaledVector(entry.tangent, curveLength - total),
    tangent: entry.tangent.clone(),
    dist: 0,
  });

  for (let i = 1; i < points.length; i++) {
    points[i].dist = points[i - 1].dist + points[i].position.distanceTo(points[i - 1].position);
  }
  return points;
}

function hash(n: number) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function orientLink(link: THREE.Mesh, tangent: THREE.Vector3, index: number) {
  const y = tangent.clone().normalize();
  const zHint = new THREE.Vector3(0, 0, 1);
  const x = new THREE.Vector3().crossVectors(y, zHint);
  if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
  x.normalize();
  const z = new THREE.Vector3().crossVectors(x, y).normalize();
  link.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  // Neighbours stay crossed so the rings thread, while each link sits on its own axis.
  const base = index % 2 === 0 ? -0.15 : Math.PI / 2;
  const twist = (hash(index) - 0.5) * 1.15;
  const tiltX = (hash(index + 19) - 0.5) * 0.72;
  const tiltZ = (hash(index + 43) - 0.5) * 0.58;
  link.rotateY(base + twist);
  link.rotateX(tiltX);
  link.rotateZ(tiltZ);
}

export function ValidateOfferField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Guard against WebGL context creation failures (GPU contention, too many
    // contexts, headless limits): failing gracefully keeps the section intact
    // instead of throwing and blanking the page with an error overlay.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    root.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    const pitch = PITCH * LINK_SCALE * 0.98;

    const geometry = linkGeometry();
    const glass = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uTurn: { value: 0 }, uFade: { value: 1 } },
      side: THREE.DoubleSide,
    });
    const chain = new THREE.Group();
    scene.add(chain);
    const links: THREE.Mesh[] = [];

    const ensureLinks = (count: number) => {
      while (links.length < count) {
        // Each link gets its own material instance for its shading uniforms.
        const link = new THREE.Mesh(geometry, glass.clone());
        link.scale.setScalar(LINK_SCALE);
        chain.add(link);
        links.push(link);
      }
      links.forEach((link, i) => {
        link.visible = i < count;
      });
    };


    let frame = 0;
    let visible = true;
    let halfW = 5;
    let halfH = 2.6;
    let worldPerPixel = 0.008;
    let path: PathPoint[] = [];
    // scrollFlow is where the scroll says the chain should be; flow is where it
    // is drawn. Easing between them smooths out mouse-wheel steps.
    let scrollFlow = 0;
    let flow = 0;
    let seeded = false;
    let lastTime = 0;

    const readScroll = () => {
      if (!path.length) return;
      // Anchor the sweep to scroll progress instead of accumulating raw page
      // scroll, so the value is the same however you arrived here.
      //   0 = the section first peeks in from the bottom edge of the screen,
      //       where the sweep is already SWEEP_START complete;
      //   1 = the page is scrolled all the way to the end, where it finishes.
      // The section is on screen for that whole range, so the remaining half
      // plays out as you scroll past it.
      const section = root.closest("section") ?? root;
      const rect = section.getBoundingClientRect();
      const scrollY = window.scrollY;
      const sectionTop = scrollY + rect.top;
      const viewport = window.innerHeight || 1;
      const maxScroll = Math.max(
        0,
        (document.documentElement?.scrollHeight || 0) - viewport
      );
      const start = sectionTop - viewport;
      const span = Math.max(1, maxScroll - start);
      const progress = THREE.MathUtils.clamp((scrollY - start) / span, 0, 1);
      const length = path[path.length - 1].dist;
      scrollFlow = length * (SWEEP_START + (1 - SWEEP_START) * progress);
    };

    const layout = () => {
      // The chain is a single continuous, permanently-present line of links
      // spanning the whole path from the off-screen top-left entry to the
      // middle end. Positions are fixed: nothing scrolls, wraps, or fades, so
      // no link can ever disappear "in between". Life comes from the animated
      // glass highlights in the shader (uTurn), not from moving geometry.
      const length = path[path.length - 1].dist;
      const count = Math.max(1, Math.round(length / pitch));
      ensureLinks(count);
      const step = length / count;

      for (let i = 0; i < count; i++) {
        const along = i * step;
        let lo = 1;
        let hi = path.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (path[mid].dist < along) lo = mid + 1;
          else hi = mid;
        }
        const a = path[lo - 1];
        const b = path[lo];
        const mix = (along - a.dist) / (b.dist - a.dist || 1);
        const link = links[i];
        link.position.copy(a.position).lerp(b.position, mix);
        orientLink(link, a.tangent.clone().lerp(b.tangent, mix), i);
      }
    };

    const render = (time = 0) => {
      layout();
      // slowly turning the reflections makes the highlights travel
      const turn = Math.sin((reduce ? 0 : time / 1000) * 0.35) * 0.35 + flow * 0.4;
      for (const link of links) {
        (link.material as THREE.ShaderMaterial).uniforms.uTurn.value = turn;
      }
      renderer.render(scene, camera);
    };

    const loop = (time: number) => {
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.1) : 1 / 60;
      lastTime = time;
      flow += (scrollFlow - flow) * (1 - Math.exp(-SCROLL_EASE * dt));
      render(time);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = root;
      if (!w || !h) return;
      const overflowTop = Math.max(0, -root.offsetTop);
      const sectionH = Math.max(1, h - overflowTop);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Match the previous section framing so size and end positions stay the same.
      const sectionAspect = w / sectionH;
      const previousZ = sectionAspect < 1 ? 11 / Math.max(sectionAspect, 0.55) : 11;
      camera.position.z = previousZ * (h / sectionH);
      camera.updateProjectionMatrix();
      const fov = THREE.MathUtils.degToRad(camera.fov);
      halfH = Math.tan(fov / 2) * previousZ;
      halfW = halfH * sectionAspect;
      worldPerPixel = (2 * halfH) / sectionH;
      chain.position.y = -(overflowTop / 2) * worldPerPixel;
      path = buildPath(halfW, halfH, pitch);
      readScroll();
      if (!seeded) {
        seeded = true;
        // Land on the anchored sweep position immediately instead of easing
        // in from zero on first paint.
        flow = scrollFlow;
      }
      render();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    // stop drawing while the section is off screen
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !reduce) {
        // Start from the current position instead of rushing to catch up.
        readScroll();
        flow = scrollFlow;
        lastTime = 0;
        frame = requestAnimationFrame(loop);
      }
    });
    viewObserver.observe(root);
    // With reduced motion the chain stays still.
    if (!reduce) window.addEventListener("scroll", readScroll, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("scroll", readScroll);
      geometry.dispose();
      glass.dispose();
      for (const link of links) (link.material as THREE.ShaderMaterial).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -top-80 bottom-0 overflow-visible bg-transparent"
    />
  );
}