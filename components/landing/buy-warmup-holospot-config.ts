const TITLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 88" fill="#000">
  <text x="0" y="30" font-family="Segoe UI, system-ui, sans-serif" font-size="26" font-weight="600" letter-spacing="-0.02em">Buy Pre Warmed</text>
  <text x="0" y="64" font-family="Segoe UI, system-ui, sans-serif" font-size="26" font-weight="600" letter-spacing="-0.02em">Up Accounts</text>
</svg>`;

const BUTTON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 48" fill="#000">
  <rect x="2" y="2" width="136" height="44" rx="22" />
  <text x="70" y="31" text-anchor="middle" fill="#fff" font-family="Segoe UI, system-ui, sans-serif" font-size="18" font-weight="700">Buy</text>
</svg>`;

const EMBOSS_DOC = {
  v: 1,
  e: [
    {
      i: "e1",
      t: "f",
      n: "Title",
      p: {
        logo: "asset:title",
        x: 31.5,
        y: 60,
        width: 54,
        height: 22,
        shoulder: 0.1,
        profile: "bevel",
        puff: 0.32,
        foil: "concentric",
        pitch: 860,
        grooveAngle: 110,
        foilCoverage: 1,
        edgeBreakup: 0.23,
        gloss: 0.69,
        sparkleSize: 225,
        foilBump: 0.29,
      },
    },
    {
      i: "e2",
      t: "f",
      n: "Buy",
      p: {
        logo: "asset:button",
        x: 31.5,
        y: 36,
        width: 26,
        height: 9,
        profile: "bevel",
        puff: 0.35,
        foil: "gold",
        gloss: 0.75,
        foilBump: 0.24,
      },
    },
  ],
};

/** holo.spot Copy settings blob (image / foil emboss look). */
export const BUY_WARMUP_HOLO_BLOB = {
  holoDev: 1,
  entity: "image",
  material: "emboss",
  values: {
    "emboss.print": "upload",
    "emboss.paperColour": "#f4f0e8",
    "emboss.stock": "cotton",
    "emboss.textureStrength": 0.55,
    "emboss.thickness": 0.35,
    "display.ev": 0.9,
    "grain.on": true,
    "grain.amount": 0.12,
    "emboss.doc": JSON.stringify(EMBOSS_DOC),
  },
  pose: { rx: 1.5, ry: 27.5, rz: 0, flip: false },
  assets: {
    title: TITLE_SVG,
    button: BUTTON_SVG,
  },
};