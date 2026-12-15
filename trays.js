/**
 * Trays: five shallow inbox trays in a row, each holding an envelope.
 * The tray under the pointer stands proud and lifts; its neighbours part
 * away from it, staggered outwards on the 700ms lift curve. The middle
 * tray's envelope carries the bright mark at rest and gives it up to the
 * chosen tray. The slider is the stagger, in ms.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, identity
 * carried by geometry, and a hit test on the trays' resting centres, so
 * a tray moving out from under the pointer cannot flip the choice.
 */
const {
  Cam, clamp, facing, fit, open, proj, rings, prism, ringAt, rrect, seg, unproj,
  tdone, tset, tval, tween, disposer, mk, pointer, register, solid, put,
} = HL;

const NAMES = [
  ["gmail", "inbox"], ["yahoo", "spam"], ["outlook", "inbox"], ["proton", "inbox"], ["aol", "spam"],
];
const N = NAMES.length;
const W = 52, D = 64, G = 10, WALL = 10, LIFT = 14;
const REST_Z = [0, 3, 5, 3, 0], REST_I = 2;
const X0 = 0, X1 = N * W + (N - 1) * G, Y0 = 0, Y1 = D;
const IN = 7; // envelope inset from the tray walls

/** How far tray i parts when the chosen tray is `d` places away (rule 03: clamped). */
const part = (d) => (d === 1 ? 10 : d === 2 ? 5 : 2);

/** A ring shifted along x. */
const moved = (ring, dx) => ring.map((p) => ({ ...p, u: p.u + dx }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Camera fitted with the most extreme pose (lifted tray, parted neighbours) inside.
  const C = Cam(45, 0.5, 1.18);
  fit(C, [[X0 - 12, Y0 - 14, 0], [X1 + 22, Y1 + 14, 0], [X0 - 12, Y0 - 14, WALL + 5 + LIFT], [X1 + 22, Y0 - 14, WALL + 5 + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const trays = [];
  for (let i = 0; i < N; i++) {
    const x0 = i * (W + G), x1 = x0 + W;
    const [ring, inner] = rings(x0, Y0, x1, Y1, 6, 2.2);
    const [eRing, eInner] = rings(x0 + IN, Y0 + IN, x1 - IN, Y1 - IN, 3, 1.2);
    const grp = mk("g", {}, svg);
    const traySolid = solid(grp), envSolid = solid(grp);
    const flap = mk("path", { class: "nf" }, grp);
    trays.push({
      ring, inner, eRing, eInner, x0, x1, traySolid, envSolid, flap,
      x: tween(0), z: tween(REST_Z[i]),
    });
  }

  /** Tray i at shift dx and base height z: its walls, and the envelope lying inside. */
  function draw(i, dx, z) {
    const cd = trays[i];
    put(cd.traySolid, prism(P, front, moved(cd.ring, dx), moved(cd.inner, dx), z, z + WALL));
    put(cd.envSolid, prism(P, front, moved(cd.eRing, dx), moved(cd.eInner, dx), z + 2.5, z + 4.5));
    const fx0 = cd.x0 + IN, fx1 = cd.x1 - IN, fy0 = Y0 + IN, cy = (Y0 + Y1) / 2, zt = z + 4.6;
    cd.flap.setAttribute(
      "d",
      seg(P(fx0 + dx, fy0, zt), P((fx0 + fx1) / 2 + dx, cy, zt)) +
        seg(P(fx1 + dx, fy0, zt), P((fx0 + fx1) / 2 + dx, cy, zt)),
    );
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    trays.forEach((cd, i) => {
      draw(i, tval(cd.x, now), tval(cd.z, now));
      if (!tdone(cd.x, now) || !tdone(cd.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  // Hit test against the RESTING centres (rule 01): the nearest centre to the
  // pointer's screen x, inside the row's resting footprint.
  const centres = trays.map((cd) => P((cd.x0 + cd.x1) / 2, (Y0 + Y1) / 2, REST_Z[trays.indexOf(cd)] + WALL)[0]);
  function hit([sx, sy]) {
    const [gx, gy] = unproj(C, sx, sy, 0);
    if (gx < X0 - 8 || gx > X1 + 8 || gy < Y0 - 12 || gy > Y1 + 12) return -1;
    let best = 0;
    trays.forEach((cd, i) => { if (Math.abs(sx - centres[i]) < Math.abs(sx - centres[best])) best = i; });
    return best;
  }

  let act = -1;
  /** Picks tray a (-1 puts them all back). The stagger spreads out from the picked tray, or the one let go. */
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    trays.forEach((cd, i) => {
      const delay = Math.abs(i - from) * stag;
      const dx = a < 0 || i === a ? 0 : (i < a ? -1 : 1) * part(Math.abs(i - a));
      tset(cd.x, dx, now, delay);
      tset(cd.z, REST_Z[i] + (i === a ? LIFT : 0), now, delay);
      const bright = i === a || (a < 0 && i === REST_I);
      cd.traySolid.sil.classList.toggle("hi", i === a);
      cd.envSolid.sil.classList.toggle("hi", bright);
      cd.flap.classList.toggle("hi", i === a);
    });
    read.textContent = a < 0 ? "rest" : `${NAMES[a][0]} · ${NAMES[a][1]}`;
    B.wake();
  }

  // Rest mark: the middle tray's envelope starts bright.
  trays[REST_I].envSolid.sil.classList.add("hi");

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { stag = v; },
    destroy: bag.dispose,
  };
}

hairline({
  name: "trays",
  means: "Five inbox trays in a row: the one under the pointer stands proud, and its neighbours part in turn.",
  rules: [1, 2, 4, 5, 8, 9, 10],
  range: [0, 40, 90],
  tour: [[106, 140], [284, 208], null],
  mount,
});
