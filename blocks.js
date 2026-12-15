/**
 * Blocks: four isometric blocks in a row, one for each desk of the
 * products — inbox trays with an envelope on top, a terminal with code
 * lines down its front, a stack of documents ruled on top, and a tower
 * with lit windows. The block under the pointer stands proud and lifts;
 * its neighbours part away from it, staggered outwards on the 700ms lift
 * curve. The trays' envelope carries the bright mark at rest and gives
 * it up to the chosen block. The slider is the stagger, in ms.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, identity
 * carried by geometry, and a hit test on the blocks' resting centres, so
 * a block moving out from under the pointer cannot flip the choice.
 */
const {
  Cam, clamp, facing, fit, open, poly, proj, rings, prism, ringAt, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, register, solid, put,
} = HL;

const NAMES = [
  ["trays", "validate"], ["terminal", "api"], ["docs", "guides"], ["tower", "company"],
];
const N = NAMES.length;
const W = 56, D = 64, G = 12, LIFT = 14;
const HEIGHTS = [12, 12, 12, 34];
const REST_Z = [0, 3, 5, 2], REST_I = 0;
const X0 = 0, X1 = N * W + (N - 1) * G, Y0 = 0, Y1 = D;

/** How far block i parts when the chosen block is `d` places away (rule 03: clamped). */
const part = (d) => (d === 1 ? 10 : d === 2 ? 5 : 2);

/** A ring shifted along x. */
const moved = (ring, dx) => ring.map((p) => ({ ...p, u: p.u + dx }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Camera fitted with the most extreme pose (lifted tower, parted blocks) inside.
  const C = Cam(45, 0.5, 1.3);
  fit(C, [[X0 - 14, Y0 - 16, 0], [X1 + 24, Y1 + 16, 0], [X0 - 14, Y0 - 16, 62], [X1 + 24, Y0 - 16, 62]], 200, 166);
  const P = proj(C), front = facing(C);

  const blocks = [];
  for (let i = 0; i < N; i++) {
    const x0 = i * (W + G), x1 = x0 + W;
    const [ring, inner] = rings(x0, Y0, x1, Y1, 6, 2.2);
    const grp = mk("g", {}, svg);
    const blk = solid(grp);
    const detail = mk("path", { class: "nf" }, grp);
    blocks.push({ ring, inner, x0, x1, h: HEIGHTS[i], blk, detail, x: tween(0), z: tween(REST_Z[i]) });
  }

  /** The detail that says what block i is, drawn in its current pose. */
  function detailPath(i, dx, z) {
    const b = blocks[i], zt = z + b.h;
    if (i === 0) {
      // envelope lying on the top block: a smaller diamond and its flap
      const env = [
        P(b.x0 + 14 + dx, 14, zt + 0.2), P(b.x1 - 14 + dx, 14, zt + 0.2),
        P(b.x1 - 14 + dx, D - 14, zt + 0.2), P(b.x0 + 14 + dx, D - 14, zt + 0.2),
      ];
      return poly(env) + seg(P(b.x0 + 14 + dx, 14, zt + 0.3), P((b.x0 + b.x1) / 2 + dx, 32, zt + 0.3)) +
        seg(P(b.x1 - 14 + dx, 14, zt + 0.3), P((b.x0 + b.x1) / 2 + dx, 32, zt + 0.3));
    }
    if (i === 1) {
      // code lines across the front-left face, and a bright cursor block
      let d = "";
      for (const [zz, len] of [[8.5, 32], [6, 32], [3.5, 20]]) {
        d += seg(P(b.x0 + 12 + dx, Y1, z + zz), P(b.x0 + 12 + len + dx, Y1, z + zz));
      }
      d += poly([P(b.x0 + 12 + dx, Y1, z + 1), P(b.x0 + 22 + dx, Y1, z + 1), P(b.x0 + 22 + dx, Y1, z + 4), P(b.x0 + 12 + dx, Y1, z + 4)]);
      return d;
    }
    if (i === 2) {
      // ruled lines across the top sheet
      let d = "";
      for (const fx of [0.3, 0.55, 0.78]) {
        d += seg(P(b.x0 + W * fx + dx, 8, zt + 0.2), P(b.x0 + W * fx + dx, D - 8, zt + 0.2));
      }
      return d;
    }
    // lit windows down the tower's front-right face
    let d = "";
    for (const [ya, yb] of [[14, 26], [38, 50]]) {
      for (const [za, zb] of [[8, 13], [17, 22], [26, 31]]) {
        d += poly([P(b.x1 + dx, ya, z + za), P(b.x1 + dx, yb, z + za), P(b.x1 + dx, yb, z + zb), P(b.x1 + dx, ya, z + zb)]);
      }
    }
    return d;
  }

  function draw(i, dx, z) {
    const b = blocks[i];
    put(b.blk, prism(P, front, moved(b.ring, dx), moved(b.inner, dx), z, z + b.h));
    b.detail.setAttribute("d", detailPath(i, dx, z));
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

  // Hit test against the RESTING centres (rule 01): nearest centre to the
  // pointer's screen x, inside the row's resting footprint.
  const centres = blocks.map((b, i) => P((b.x0 + b.x1) / 2, (Y0 + Y1) / 2, REST_Z[i] + b.h)[0]);
  function hit([sx, sy]) {
    const [gx, gy] = unproj(C, sx, sy, 0);
    if (gx < X0 - 8 || gx > X1 + 8 || gy < Y0 - 12 || gy > Y1 + 12) return -1;
    let best = 0;
    blocks.forEach((b, i) => { if (Math.abs(sx - centres[i]) < Math.abs(sx - centres[best])) best = i; });
    return best;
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
      b.detail.classList.toggle("hi", i === a || (a < 0 && i === REST_I));
    });
    read.textContent = a < 0 ? "rest" : `${NAMES[a][0]} · ${NAMES[a][1]}`;
    B.wake();
  }

  // Rest mark: the trays' envelope starts bright.
  blocks[REST_I].detail.classList.add("hi");

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "blocks",
  means: "Four blocks in a row — trays, terminal, documents and a tower. The one under the pointer stands proud, and its neighbours part in turn.",
  rules: [1, 2, 4, 5, 8, 9, 10],
  range: [0, 40, 90],
  tour: [[58, 138], [183, 194], null],
  mount,
});
