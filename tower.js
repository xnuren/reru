/**
 * Tower: a small grid of towers on a plinth, windows down their front-right
 * faces. The pointer falls on the ground plane, and each tower takes its
 * height from its distance to it, on its own spring. At rest the grid is
 * uneven heights with the tallest tower's windows bright; the tower under
 * the pointer takes the bright, and towers past half height brighten too.
 * The slider is the radius, in world units.
 *
 * The pattern: a continuous field. Springs, a falloff by distance, a hit
 * test on the ground plane (which never moves), and a rest that is a
 * composition.
 */
const {
  Cam, clamp, facing, fit, poly, prism, proj, rings, unproj, spring, stepS,
  mk, pointer, put, register, disposer, solid,
} = HL;

const COLS = 3, ROWS = 2, W = 56, D = 64, GX = 22, GY = 22;
const HMAX = 64, PB = 5;
const X1 = COLS * W + (COLS - 1) * GX, Y1 = ROWS * D + (ROWS - 1) * GY;
const REST_H = [
  [20, 28],
  [32, 42],
  [24, 26],
];

/** The share of full height at u radii from the pointer: 1 -> .31 at 42% -> .09 at the edge and beyond. */
const falloff = (u) =>
  u <= 0 ? 1 : u <= 0.417 ? 1 - (u / 0.417) * 0.6875 : u <= 1 ? 0.3125 - ((u - 0.417) / 0.583) * 0.2185 : 0.094;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.05);
  fit(C, [[-16, -16, -PB], [X1 + 16, Y1 + 16, -PB], [X1 + 16, -16, -PB], [-16, Y1 + 16, -PB], [0, 0, HMAX]], 200, 166);
  const P = proj(C), front = facing(C);
  let R = value, over = null;

  const g = mk("g", {}, svg), cols = [];
  const [pr, pi] = rings(-10, -10, X1 + 10, Y1 + 10, 9, 2.2);
  put(solid(g), prism(P, front, pr, pi, -PB, 0));

  // Back to front: ascending x + y, so a nearer tower covers a farther one.
  const cells = [];
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) cells.push([i, j]);
  cells.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  for (const [i, j] of cells) {
    const x0 = i * (W + GX), y0 = j * (D + GY);
    const [ring, inner] = rings(x0, y0, x0 + W, y0 + D, 5, 1.6);
    const el = solid(g);
    const win = mk("path", { class: "nf" }, el.g);
    const h0 = REST_H[i][j];
    cols.push({ i, j, x0, y0, h0, ring, inner, sp: spring(h0, { eps: 0.04 }), el, win, drawn: NaN });
  }
  const byCell = new Map(cols.map((c) => [c.i + "," + c.j, c]));
  const peak = cols.reduce((a, b) => (b.h0 > a.h0 ? b : a));
  let want = peak;

  /** Lit windows down the tower's front-right face, at fractions of its current height. */
  function windowsPath(c, h) {
    let d = "";
    for (const [ya, yb] of [[14, 26], [38, 50]]) {
      for (const f of [0.32, 0.58, 0.82]) {
        const za = h * (f - 0.09),
          zb = h * (f + 0.09);
        d += poly([
          P(c.x0 + W, c.y0 + ya, za),
          P(c.x0 + W, c.y0 + yb, za),
          P(c.x0 + W, c.y0 + yb, zb),
          P(c.x0 + W, c.y0 + ya, zb),
        ]);
      }
    }
    return d;
  }

  // A tower whose spring hasn't moved keeps its paths.
  function drawCol(c) {
    const h = Math.max(0.6, c.sp.x);
    if (h === c.drawn) return;
    c.drawn = h;
    put(c.el, prism(P, front, c.ring, c.inner, 0, h));
    c.win.setAttribute("d", windowsPath(c, h));
    c.el.sil.classList.toggle("hi", h > HMAX * 0.5);
    c.win.classList.toggle("hi", c === want && h > HMAX * 0.35);
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const c of cols) {
      if (stepS(c.sp, dt)) m = true;
      drawCol(c);
    }
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    for (const c of cols) {
      if (!over) {
        c.sp.t = c.h0;
        continue;
      }
      const dx = c.x0 + W / 2 - over[0],
        dy = c.y0 + D / 2 - over[1];
      c.sp.t = HMAX * falloff(Math.hypot(dx, dy) / R);
    }
    if (over) {
      const i = clamp(Math.floor(over[0] / (W + GX)), 0, COLS - 1),
        j = clamp(Math.floor(over[1] / (D + GY)), 0, ROWS - 1);
      want = byCell.get(i + "," + j);
      read.textContent = `grid ${i}·${j}`;
    } else {
      want = peak;
      read.textContent = "rest";
    }
    // Resting peak towers keep their lit windows off the pointer; at rest the peak's are lit.
    cols.forEach((c) => c.win.classList.toggle("hi", c === want && (over !== null || c === peak) && c.sp.t > HMAX * 0.35));
    B.wake();
  }

  bag.add(pointer(stage, {
    move: (p) => { over = unproj(C, p[0], p[1], 0); retarget(); },
    leave: () => { over = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { R = v; if (over) retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "tower",
  means: "A grid of towers rises under the pointer, its windows lit, and falls off with distance.",
  rules: [1, 3, 4, 5, 9],
  range: [70, 130, 210],
  tour: [[232, 171], [110, 145], null],
  mount,
});
