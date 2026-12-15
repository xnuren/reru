/**
 * Docs: four documents stacked in a pile, each fanned slightly off the one
 * below, ruled lines on every top sheet. The pointer picks a layer by its
 * height on screen; that sheet steps out and lifts while the others shift
 * away, staggered from it on the 700ms lift curve. The top sheet's ruling
 * carries the bright mark at rest. The slider is the stagger, in ms.
 *
 * The pattern: discrete items in a stack. Tweens, a stagger by distance,
 * identity carried by geometry, and a hit test on the sheets' resting
 * centres, so a sheet moving out from under the pointer cannot flip it.
 */
const {
  Cam, clamp, facing, fit, poly, proj, rings, prism, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, register, solid, put,
} = HL;

const N = 4;
const X0 = 60, X1 = 210, Y0 = 70, Y1 = 162, H = 7, STEP = 11, LIFT = 10;
const OFF = [[-8, 6], [6, -4], [-4, 8], [8, -6]];
const OUT = 14; // how far the picked sheet steps out along x

/** How far sheet i shifts when the chosen sheet is `d` places away (clamped). */
const part = (d) => (d === 1 ? 5 : d === 2 ? 2 : 0);

/** A ring shifted along x and y. */
const moved = (ring, dx, dy) => ring.map((p) => ({ ...p, u: p.u + dx, v: p.v + dy }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Camera fitted with the most extreme pose (top sheet stepped out and lifted) inside.
  const C = Cam(45, 0.5, 1.3);
  fit(C, [[X0 - 24, Y0 - 20, 0], [X1 + 30, Y1 + 20, 0], [X0 - 24, Y0 - 20, 58], [X1 + 30, Y0 - 20, 58]], 200, 166);
  const P = proj(C), front = facing(C);

  const sheets = [];
  for (let i = 0; i < N; i++) {
    const [ring, inner] = rings(X0, Y0, X1, Y1, 5, 1.8);
    const grp = mk("g", {}, svg);
    const sheet = solid(grp);
    const lines = mk("path", { class: "nf" }, grp);
    sheets.push({
      ring, inner, sheet, lines,
      base: i * STEP, ox: OFF[i][0], oy: OFF[i][1],
      x: tween(OFF[i][0]), z: tween(i * STEP),
    });
  }

  /** Ruled lines across sheet i's top face in its current pose. */
  function linesPath(i, dx, dy, z) {
    const zt = z + H + 0.2;
    let d = "";
    for (const fx of [0.32, 0.55]) {
      d += seg(P(X0 + 150 * fx + dx, Y0 + 12 + dy, zt), P(X0 + 150 * fx + dx, Y1 - 12 + dy, zt));
    }
    return d;
  }

  function draw(i, dx, dy, z) {
    const s = sheets[i];
    put(s.sheet, prism(P, front, moved(s.ring, dx, dy), moved(s.inner, dx, dy), z, z + H));
    s.lines.setAttribute("d", linesPath(i, dx, dy, z));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    sheets.forEach((s, i) => {
      draw(i, tval(s.x, now), s.oy, tval(s.z, now));
      if (!tdone(s.x, now) || !tdone(s.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  // Hit test against the RESTING centres: nearest centre in screen space,
  // so a lifted sheet's top still picks it. Far from every centre is rest.
  const centres = sheets.map((s, i) => P((X0 + X1) / 2 + s.ox, (Y0 + Y1) / 2 + s.oy, s.base + H));
  function hit([sx, sy]) {
    let best = 0, bd = Infinity;
    centres.forEach((c, i) => {
      const d = Math.hypot(sx - c[0], sy - c[1]);
      if (d < bd) { bd = d; best = i; }
    });
    return bd > 95 ? -1 : best;
  }

  let act = -1;
  /** Picks sheet a (-1 puts them all back). The stagger spreads out from the picked sheet, or the one let go. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    sheets.forEach((s, i) => {
      const delay = Math.abs(i - from) * stag;
      const dx = a < 0
        ? s.ox
        : i === a
          ? s.ox + OUT
          : s.ox + (i < a ? -1 : 1) * part(Math.abs(i - a));
      tset(s.x, dx, now, delay);
      // The bottom sheet steps out sideways instead of lifting through the pile.
      tset(s.z, s.base + (i === a && i > 0 ? LIFT : 0), now, delay);
      s.sheet.sil.classList.toggle("hi", i === a);
      s.lines.classList.toggle("hi", i === a || (a < 0 && i === N - 1));
    });
    read.textContent = a < 0 ? "rest" : `doc ${String(a + 1).padStart(2, "0")}`;
    B.wake();
  }

  // Rest mark: the top sheet's ruling starts bright.
  sheets[N - 1].lines.classList.add("hi");

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "docs",
  means: "Four documents in a pile: the one under the pointer steps out, and its neighbours shift away in turn.",
  rules: [1, 2, 4, 5, 8, 9, 10],
  range: [0, 40, 90],
  tour: [[126, 166], [220, 159], null],
  mount,
});
