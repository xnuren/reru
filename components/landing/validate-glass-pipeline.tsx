"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type StageGroup = {
  root: THREE.Group;
  bob: number;
  spin: number;
};

function glassMaterial(
  envMap: THREE.Texture,
  opts: {
    color?: number;
    transmission?: number;
    roughness?: number;
    thickness?: number;
    iridescence?: number;
    metalness?: number;
  } = {}
) {
  return new THREE.MeshPhysicalMaterial({
    color: opts.color ?? 0xb8c8e8,
    metalness: opts.metalness ?? 0.05,
    roughness: opts.roughness ?? 0.12,
    transmission: opts.transmission ?? 0.92,
    thickness: opts.thickness ?? 1.4,
    ior: 1.45,
    iridescence: opts.iridescence ?? 0.85,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [120, 420],
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 1,
    envMap,
    envMapIntensity: 1.35,
    side: THREE.DoubleSide,
  });
}

function glowSphere(radius: number, color: number) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 2.4,
    roughness: 0.25,
    metalness: 0.1,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), mat);
}

/** Layered glass plates — “enter file” */
function makeFileStage(envMap: THREE.Texture): THREE.Group {
  const g = new THREE.Group();
  const glass = glassMaterial(envMap, {
    color: 0x9eb6e8,
    thickness: 0.55,
    transmission: 0.95,
  });

  for (let i = 0; i < 5; i++) {
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.55, 0.07),
      glass.clone()
    );
    plate.position.set((i - 2) * 0.18, 0, (i - 2) * 0.12);
    plate.rotation.y = -0.22;
    plate.rotation.x = 0.08;
    g.add(plate);
  }

  const core = glowSphere(0.16, 0xd8e6ff);
  core.position.set(0.05, 0.1, 0.2);
  g.add(core);
  return g;
}

/** C-shell + sphere — “validate” */
function makeValidateStage(envMap: THREE.Texture): THREE.Group {
  const g = new THREE.Group();
  const glass = glassMaterial(envMap, {
    color: 0xa8bddc,
    thickness: 1.8,
    iridescence: 1,
  });

  const shell = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.22, 24, 64, Math.PI * 1.55),
    glass
  );
  shell.rotation.x = Math.PI / 2;
  shell.rotation.z = 0.35;
  g.add(shell);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.045, 16, 48),
    glassMaterial(envMap, {
      color: 0xc5d4f0,
      thickness: 0.4,
      transmission: 0.9,
    })
  );
  ring.rotation.x = Math.PI / 2.4;
  g.add(ring);

  g.add(glowSphere(0.28, 0xe8f0ff));
  return g;
}

/** Stacked glass slabs — “export” */
function makeExportStage(envMap: THREE.Texture): THREE.Group {
  const g = new THREE.Group();
  const glass = glassMaterial(envMap, {
    color: 0xb0c4e4,
    thickness: 0.9,
    transmission: 0.93,
  });

  const sizes = [1.2, 0.95, 0.72, 0.5];
  sizes.forEach((s, i) => {
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(s, 0.16, s * 0.85),
      glass.clone()
    );
    slab.position.y = -0.55 + i * 0.28;
    slab.rotation.y = i * 0.08;
    g.add(slab);
  });

  const tip = glowSphere(0.14, 0xdde8ff);
  tip.position.y = 0.55;
  g.add(tip);
  return g;
}

function makeConnector(fromX: number, toX: number, y: number, z: number) {
  const g = new THREE.Group();
  const mid = (fromX + toX) / 2;
  const len = Math.abs(toX - fromX) - 1.1;

  const rodMat = new THREE.MeshStandardMaterial({
    color: 0x6a8ec8,
    emissive: 0x3a5a98,
    emissiveIntensity: 0.9,
    metalness: 0.4,
    roughness: 0.35,
    transparent: true,
    opacity: 0.7,
  });
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, Math.max(0.2, len), 10),
    rodMat
  );
  rod.rotation.z = Math.PI / 2;
  rod.position.set(mid, y, z);
  g.add(rod);

  // traveling glow beads along the rail
  for (let i = 0; i < 3; i++) {
    const bead = glowSphere(0.045, 0xb8d0ff);
    bead.userData.phase = i / 3;
    bead.userData.fromX = fromX + 0.55;
    bead.userData.toX = toX - 0.55;
    bead.userData.y = y;
    bead.userData.z = z;
    g.add(bead);
  }
  return g;
}

export function ValidateGlassPipeline({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let raf = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let envRT: THREE.Texture | null = null;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0.55, 8.2);
    camera.lookAt(0, 0.05, 0);

    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const pmrem = new THREE.PMREMGenerator(renderer);
    envRT = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envRT;

    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.1);
    key.position.set(3, 5, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x88aaff, 0.45);
    fill.position.set(-4, 1, -2);
    scene.add(fill);
    const rim = new THREE.PointLight(0xffc8a0, 0.55, 20);
    rim.position.set(0, -1.5, 3);
    scene.add(rim);

    const stages: StageGroup[] = [];
    const file = makeFileStage(envRT);
    file.position.set(-2.85, 0, 0);
    scene.add(file);
    stages.push({ root: file, bob: 0, spin: 0.18 });

    const validate = makeValidateStage(envRT);
    validate.position.set(0, 0.05, 0);
    scene.add(validate);
    stages.push({ root: validate, bob: 1.1, spin: -0.22 });

    const exp = makeExportStage(envRT);
    exp.position.set(2.85, 0, 0);
    scene.add(exp);
    stages.push({ root: exp, bob: 2.2, spin: 0.14 });

    const c1 = makeConnector(-2.85, 0, 0.05, 0);
    const c2 = makeConnector(0, 2.85, 0.05, 0);
    scene.add(c1, c2);
    const connectors = [c1, c2];

    const resize = () => {
      if (!renderer || !host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(host);

    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;
      raf = requestAnimationFrame(tick);
      if (!renderer || !visible) return;

      const t = clock.getElapsedTime();
      const motion = reduceMotion ? 0 : 1;

      stages.forEach((s, i) => {
        s.root.rotation.y = t * s.spin * motion + i * 0.4;
        s.root.position.y =
          (i === 1 ? 0.05 : 0) + Math.sin(t * 0.9 + s.bob) * 0.08 * motion;
      });

      connectors.forEach((conn) => {
        conn.children.forEach((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          const phase = child.userData.phase as number | undefined;
          if (phase == null) return;
          const u = (t * 0.35 * Math.max(motion, 0.15) + phase) % 1;
          const x =
            child.userData.fromX +
            (child.userData.toX - child.userData.fromX) * u;
          child.position.set(x, child.userData.y, child.userData.z);
          child.scale.setScalar(0.7 + Math.sin(u * Math.PI) * 0.55);
        });
      });

      camera.position.x = Math.sin(t * 0.12 * motion) * 0.25;
      camera.lookAt(0, 0.05, 0);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      envRT?.dispose();
      pmrem.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reduceMotion]);

  return (
    <div
      ref={hostRef}
      className={className}
      aria-hidden
      style={{ background: "transparent" }}
    />
  );
}
