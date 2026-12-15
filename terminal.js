/**
 * Terminal: four upright terminal blocks in a row, code lines running down
 * the front-left face of each. The block under the pointer stands proud and
 * lifts; its neighbours part away from it, staggered outwards on the 700ms
 * lift curve. The first block's code carries the bright mark at rest and
 * gives it up to the chosen block. The slider is the stagger, in ms.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, identity
 * carried by geometry, and a hit test on the blocks' resting centres, so
 * a block moving out from under the pointer cannot flip the choice.
 */
const {
  Cam, clamp, facing, fit, open, poly, proj, rings, prism, ringAt, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, register, solid, put,
} = HL;

const N = 4;
const W = 64, D = 72, G = 12, H = 36, LIFT = 14;
const REST_Z = [0, 3, 5, 2];
const X0 = 0, X1 = N * W + (N - 1) * G, Y0 = 0, Y1 = D;

/** How far block i parts when the chosen block is `d` places away (clamped). */
const part = (d) => (d === 1 ? 10 : d === 2 ? 5 : 2);

/** A ring shifted along x. */
const moved = (ring, dx) => ring.map((p) => ({ ...p, u: p.u + dx }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Camera fitted with the most extreme pose (lifted block, parted neighbours) inside.
  const C = Cam(45, 0.5, 1.1);
  fit(C, [[X0 - 14, Y0 - 16, 0], [X1 + 24, Y1 + 16, 0], [X0 - 14, Y0 - 16, H + 5 + LIFT], [X1 + 24, Y0 - 16, H + 5 + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const blocks = [];
  for (let i = 0; i < N; i++) {
    const x0 = i * (W + G), x1 = x0 + W;
    const [ring, inner] = rings(x0, Y0, x1, Y1, 6, 2.2);
    const grp = mk("g", {}, svg);
    const blk = solid(grp);
    const code = mk("path", { class: "nf" }, grp);
    blocks.push({ ring, inner, x0, x1, blk, code, x: tween(0), z: tween(REST_Z[i]) });
  }

  /** Code lines across the front-left face at four heights, cursor block at the foot. */
  function codePath(b, dx, z) {
    let d = "";
    for (const [zz, len] of [[26, 36], [20, 26], [14, 36], [8, 18]]) {
      d += seg(P(b.x0 + 12 + dx, Y1, z + zz), P(b.x0 + 12 + len + dx, Y1, z + zz));
    }
    d += poly([P(b.x0 + 12 + dx, Y1, z + 2), P(b.x0 + 22 + dx, Y1, z + 2), P(b.x0 + 22 + dx, Y1, z + 5), P(b.x0 + 12 + dx, Y1, z + 5)]);
    return d;
  }

  function draw(i, dx, z) {
    const b = blocks[i];
    put(b.blk, prism(P, front, moved(b.ring, dx), moved(b.inner, dx), z, z + H));
    b.code.setAttribute("d", codePath(b, dx, z));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    blocks.forEach((b, i) => {
      draw(i, tval(b.x, now), tval(b.z, now));
      if (!tdone(b.x, now) || !tdone(b.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  // Hit test against the RESTING centres: the nearest centre in screen
  // space, so a tall block's top still picks it (a ground-plane test would
  // land far behind a tall part). Far from every centre is rest.
  const centres = blocks.map((b, i) => P((b.x0 + b.x1) / 2, (Y0 + Y1) / 2, REST_Z[i] + H));
  function hit([sx, sy]) {
    let best = 0, bd = Infinity;
    centres.forEach((c, i) => {
      const d = Math.hypot(sx - c[0], sy - c[1]);
      if (d < bd) { bd = d; best = i; }
    });
    return bd > 95 ? -1 : best;
  }

  let act = -1;
  /** Picks block a (-1 puts them all back). The stagger spreads out from the picked block, or the one let go. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    blocks.forEach((b, i) => {
      const delay = Math.abs(i - from) * stag;
      const dx = a < 0 || i === a ? 0 : (i < a ? -1 : 1) * part(Math.abs(i - a));
      tset(b.x, dx, now, delay);
      tset(b.z, REST_Z[i] + (i === a ? LIFT : 0), now, delay);
      b.blk.sil.classList.toggle("hi", i === a);
      b.code.classList.toggle("hi", i === a || (a < 0 && i === 0));
    });
    read.textContent = a < 0 ? "rest" : `term ${String(a + 1).padStart(2, "0")}`;
    B.wake();
  }

  // Rest mark: the first block's code starts bright.
  blocks[0].code.classList.add("hi");

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "terminal",
  means: "Four terminal blocks in a row: the one under the pointer stands proud, and its neighbours part in turn.",
  rules: [1, 2, 4, 5, 8, 9, 10],
  range: [0, 40, 90],
  tour: [[126, 138], [279, 189], null],
  mount,
});
