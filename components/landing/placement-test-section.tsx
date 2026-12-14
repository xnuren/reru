"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const SEED_EMAIL = "inbox@reru.io";

type Provider = {
  name: string;
  /** Raster/SVG file for brands that ship their own asset. */
  src?: string;
  /** Brand color + SVG path for inline marks. */
  color?: string;
  path?: string;
};

const PROVIDERS: readonly Provider[] = [
  { name: "Gmail", src: "/logos/idrA5FDGTH_1795435084202.svg" },
  {
    name: "Outlook",
    color: "#0A66C2",
    path: "M7.88 12.04q0 .45-.11.87-.1.41-.33.74-.22.33-.58.52-.37.2-.87.2t-.85-.2q-.35-.21-.57-.55-.22-.33-.33-.75-.1-.42-.1-.86t.1-.87q.1-.43.34-.76.22-.34.59-.54.36-.2.87-.2t.86.2q.35.21.57.55.22.34.31.77.1.43.1.88zM24 12v9.38q0 .46-.33.8-.33.32-.8.32H7.13q-.46 0-.8-.33-.32-.33-.32-.8V18H1q-.41 0-.7-.3-.3-.29-.3-.7V7q0-.41.3-.7Q.58 6 1 6h6.5V2.55q0-.44.3-.75.3-.3.75-.3h12.9q.44 0 .75.3.3.3.3.75V10.85l1.24.72h.01q.1.07.18.18.07.12.07.25zm-6-8.25v3h3v-3zm0 4.5v3h3v-3zm0 4.5v1.83l3.05-1.83zm-5.25-9v3h3.75v-3zm0 4.5v3h3.75v-3zm0 4.5v2.03l2.41 1.5 1.34-.8v-2.73zM9 3.75V6h2l.13.01.12.04v-2.3zM5.98 15.98q.9 0 1.6-.3.7-.32 1.19-.86.48-.55.73-1.28.25-.74.25-1.61 0-.83-.25-1.55-.24-.71-.71-1.24t-1.15-.83q-.68-.3-1.55-.3-.92 0-1.64.3-.71.3-1.2.85-.5.54-.75 1.3-.25.74-.25 1.63 0 .85.26 1.56.26.72.74 1.23.48.52 1.17.81.69.3 1.56.3zM7.5 21h12.39L12 16.08V17q0 .41-.3.7-.29.3-.7.3H7.5zm15-.13v-7.24l-5.9 3.54Z",
  },
  {
    name: "Yahoo",
    color: "#5F01D1",
    path: "M18.86 1.56L14.27 11.87H19.4L24 1.56H18.86M0 6.71L5.15 18.27L3.3 22.44H7.83L14.69 6.71H10.19L7.39 13.44L4.62 6.71H0M15.62 12.87C13.95 12.87 12.71 14.12 12.71 15.58C12.71 17 13.91 18.19 15.5 18.19C17.18 18.19 18.43 16.96 18.43 15.5C18.43 14.03 17.23 12.87 15.62 12.87Z",
  },
  {
    name: "Proton",
    color: "#6D4AFF",
    path: "M2.474 17.75V24h4.401v-5.979c0-.582.232-1.14.645-1.551a2.204 2.204 0 0 1 1.556-.643h4.513a7.955 7.955 0 0 0 5.612-2.318 7.907 7.907 0 0 0 2.325-5.595 7.91 7.91 0 0 0-2.325-5.596A7.958 7.958 0 0 0 13.587 0H2.474v7.812h4.401V4.129h6.416c.995 0 1.951.394 2.656 1.097.704.7 1.1 1.653 1.101 2.646a3.742 3.742 0 0 1-1.101 2.648 3.766 3.766 0 0 1-2.656 1.097H8.627a6.158 6.158 0 0 0-4.352 1.795 6.133 6.133 0 0 0-1.801 4.338Z",
  },
  {
    name: "Apple",
    color: "#F5F5F5",
    path: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
  },
  {
    name: "Web.de",
    color: "#FFD400",
    path: "M3 0C1.35 0 0 1.35 0 3v18c0 1.65 1.35 3 3 3h18c1.65 0 3-1.35 3-3V3c0-1.65-1.35-3-3-3Zm9.732 2.19c.047 0 .086.046.118.11.063.126.097.333.108.466.064.82.318-.013.434.082.088.091.395.593.35.903-.081.545-1.477.504-1.653.489-.15-.014-.574-.073-.716-.328-.136-.246.133-.78.333-.985.01-.01.157-.159.284-.207.016-.006.023-.01.043-.015.009-.003.014.003.01.026-.029.144-.035.64.177.626.195-.012.23-.764.308-.959a.466.466 0 0 1 .127-.181.166.166 0 0 1 .077-.027zm-.86 2.411c2.35-.02 4.401.205 5.725.418 0 0 .803.102.971.393.094.159.094.38.038.524-.039.1-.185.015-.154.206.315-.061.923.038 1.09.341.219.399-.096.366-.256.552-.111.13-.014.384-.229.486-.236.112-.797-.132-1.063-.16a24.962 24.962 0 0 1-.894-.107c-1.133-.16-2.373-.112-3.526-.068-1.095.042-2.21.06-3.296.24-.978.163-2.085.22-3.052.557-.356.127-1.574.648-1.537-.135.015-.329.426-.371.682-.447.184-.054.392-.054.472-.151.143-.172-.612-.003-.796.029-.186.033-.442.162-.635.09-.509-.188-.26-.64.108-.765.3-.1.526-.183.905-.246 4.534-.538 6.462-.54 11.511-.331-.051-.396-2.216-.468-2.61-.552-.637-.151-5.585-.224-7.072.154-.301.077-1.352.247-1.948.37-.31.064-.435-.238-.402-.496.034-.182.03-.184.307-.297.627-.253 1.7-.33 2.312-.401a31.328 31.328 0 0 1 3.35-.204Zm5.419 3.408c.241.022.292.214.423.41.208.314.258.48.294.859.046.404.059 2 .043 2.618.003.346.122 1.34.008 1.88.798.097 1.512.213 2.132.348 0-.004 1.236.238 1.499.597a.529.529 0 0 1 .119.27.649.649 0 0 1 .003.156.802.802 0 0 1-.06.184.325.325 0 0 1-.166.136.586.586 0 0 1-.122.037c-.022.004-.149.03-.269.002-.048-.012-.1-.02-.156-.037a1.894 1.894 0 0 1-.356-.154c-.783-.449-2.047-.62-2.865-.782-1.884-.356-10.438-.717-13.427.475-.603.238-.943.388-1.56.326-.027-.003-.283-.024-.325-.038a.453.453 0 0 1-.306-.325 1.226 1.226 0 0 1-.017-.168.322.322 0 0 1 .043-.146c.08-.124.099-.174.438-.327.553-.248 1.366-.283 2.285-.426.378-.058.713-.107 1.045-.151-.008-.017-.005-.035-.01-.05-.062-.335-.097-.887-.074-1.129.078-.874.264-2.222.391-3.08.037-.246-.018-.465.195-.635.335-.27.498-.149.69.03.337.31.434.332.37.884-.266 2.29-.404 3.51-.308 3.806l.008.027c.572-.056 1.16-.098 1.926-.141a56.19 56.19 0 0 1 1.046-.035c-.247-.134-.483-.345-.563-.557a3.713 3.713 0 0 1-.199-1.164c-.003-.425.059-2.194.078-2.756.005-.148-.008-.415.128-.522.117-.092.554-.147.643-.167.825-.184.572.655.506 1.131-.06.43-.11 2.074-.092 2.606.01.248.037.496.08.74.024.13.106.404.165.522.022.044.053.102.05.147.195-.003 2.52.046 2.607.049-.107-.26-.047-.597-.067-.866-.016-1.285-.3-4.211-.073-4.416.23-.236.48-.173.68.033.162.167.349.293.415.511.097.28.018 2.596.121 3.412.076.51.233.978-.22 1.33l-.037.03c.947.042 1.83.101 2.643.179.005-.16.019-.35.016-.498.034-.303-.118-3.786-.174-3.897l-.135-.536c-.053-.264.062-.7.375-.73a.615.615 0 0 1 .116-.002zM3.124 17.562h.794l.405 2.722.595-2.722h.773l.585 2.732.45-2.732h.744l-.734 3.571h-.92l-.54-2.416-.533 2.416h-.92Zm4.823 0h2.233v.6H8.701v.883h1.304v.6H8.701v.889h1.529v.6H7.947Zm2.869 0h1.194c.794 0 1.179.325 1.179.924 0 .595-.48.799-.48.799s.674.085.674.85c0 .6-.399.998-1.238.998h-1.33zm4.473 0h.964c1.228 0 1.782.66 1.782 1.753 0 1.119-.629 1.818-1.857 1.818h-.89zm3.313 0h2.232v.6h-1.478v.883h1.304v.6h-1.304v.889h1.528v.6h-2.282zm-7.032.56v.944h.325c.37 0 .55-.16.55-.48 0-.315-.18-.465-.625-.465zm4.473.04v2.372h.21c.694 0 1.019-.38 1.019-1.169 0-.793-.335-1.203-1.024-1.203zM11.57 19.61v.965h.415c.445 0 .639-.175.639-.495s-.21-.47-.595-.47zm2.692.82c.22 0 .38.14.38.37a.37.37 0 0 1-.39.383c-.254 0-.384-.164-.385-.374 0-.235.165-.379.395-.379z",
  },
  { name: "Comcast", src: "/logos/Symbol%20(1).svg" },
];

function ProviderMark({
  provider,
  className,
  tone = "brand",
}: {
  provider: Provider;
  className: string;
  tone?: "brand" | "white" | "ink";
}) {
  if (provider.src) {
    return (
      <img
        src={provider.src}
        alt=""
        className={`${className} object-contain ${tone === "white" ? "brightness-0 invert" : ""} ${tone === "ink" ? "brightness-0" : ""}`}
      />
    );
  }
  const fill = tone === "white" ? "#fff" : tone === "ink" ? "#171717" : provider.color;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill={fill} d={provider.path} />
    </svg>
  );
}

/* ---------- Copy button pixel morph ---------- */

type Pixel = { x: number; y: number };
type Phase = "idle" | "morph" | "copied";

const PIXEL_H = 18;
const ICON_SIZE = 16;
const ICON_GAP = 6;
const MORPH_MS = 680;
const COPIED_MS = 2000;
const INK = "#171717";
const FONT = "600 14px ui-sans-serif, system-ui, sans-serif";

function sceneWidth() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return 96;
  ctx.font = FONT;
  return Math.ceil(ICON_SIZE + ICON_GAP + ctx.measureText("Copied").width + 2);
}

function drawScene(ctx: CanvasRenderingContext2D, label: "Copy" | "Copied", width: number) {
  ctx.clearRect(0, 0, width, PIXEL_H);
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.save();
  ctx.translate(0, (PIXEL_H - ICON_SIZE) / 2);
  ctx.scale(ICON_SIZE / 24, ICON_SIZE / 24);
  if (label === "Copy") {
    ctx.beginPath();
    ctx.roundRect(8, 8, 14, 14, 2);
    ctx.stroke();
    ctx.stroke(new Path2D("M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"));
  } else {
    ctx.stroke(new Path2D("M20 6 9 17l-5-5"));
  }
  ctx.restore();
  ctx.font = FONT;
  ctx.textBaseline = "middle";
  ctx.fillText(label, ICON_SIZE + ICON_GAP, PIXEL_H / 2 + 0.5);
}

function sampleScene(label: "Copy" | "Copied", width: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = PIXEL_H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [] as Pixel[];
  drawScene(ctx, label, width);
  const data = ctx.getImageData(0, 0, width, PIXEL_H).data;
  const points: Pixel[] = [];
  for (let y = 0; y < PIXEL_H; y += 2) {
    for (let x = 0; x < width; x += 2) {
      if (data[(y * width + x) * 4 + 3] > 90) points.push({ x, y });
    }
  }
  return points;
}

function distSq(a: Pixel, b: Pixel) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

function pairPixels(from: Pixel[], to: Pixel[]) {
  const used = new Array<boolean>(from.length).fill(false);
  const pairs: { from: Pixel; to: Pixel; lift: number }[] = [];
  if (from.length === 0 || to.length === 0) return pairs;

  to.forEach((target, index) => {
    const hasFree = used.some((taken) => !taken);
    let best = 0;
    let bestD = Infinity;
    for (let i = 0; i < from.length; i++) {
      if (hasFree && used[i]) continue;
      const d = distSq(from[i], target);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    used[best] = true;
    pairs.push({ from: from[best], to: target, lift: ((index % 7) - 3) * 2.4 });
  });

  from.forEach((source, index) => {
    if (used[index]) return;
    let best = to[0];
    let bestD = Infinity;
    for (const target of to) {
      const d = distSq(source, target);
      if (d < bestD) {
        bestD = d;
        best = target;
      }
    }
    pairs.push({ from: source, to: best, lift: ((index % 5) - 2) * 2.2 });
  });

  return pairs;
}

/* ---------- Section ---------- */

export function PlacementTestSection() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [morphWidth, setMorphWidth] = useState(112);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (phase !== "morph") return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;

    const width = sceneWidth();
    setMorphWidth(width + 36);
    canvas.width = width;
    canvas.height = PIXEL_H;
    const pairs = pairPixels(sampleScene("Copy", width), sampleScene("Copied", width));
    const start = performance.now();
    let frame = 0;

    const paint = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / MORPH_MS));
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      ctx.clearRect(0, 0, width, PIXEL_H);
      ctx.fillStyle = "#fff";
      for (const pair of pairs) {
        const x = pair.from.x + (pair.to.x - pair.from.x) * e;
        const y = pair.from.y + (pair.to.y - pair.from.y) * e + Math.sin(e * Math.PI) * pair.lift;
        ctx.fillRect(x, y, 1.8, 1.8);
      }
      if (t < 1) frame = window.requestAnimationFrame(paint);
      else setPhase("copied");
    };

    frame = window.requestAnimationFrame(paint);
    return () => window.cancelAnimationFrame(frame);
  }, [phase]);

  // Return to the idle state so the address can be copied again.
  useEffect(() => {
    if (phase !== "copied") return undefined;
    const timer = window.setTimeout(() => setPhase("idle"), COPIED_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  async function copyEmail() {
    if (phase !== "idle") return;
    try {
      await navigator.clipboard.writeText(SEED_EMAIL);
    } catch {
      const area = document.createElement("textarea");
      area.value = SEED_EMAIL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setPhase(reduceMotion ? "copied" : "morph");
  }

  const buttonWidth = phase === "idle" ? 96 : morphWidth;

  return (
    <section id="placement" className="w-full overflow-x-clip border-t border-white/10 bg-black">
      <div className="px-[10%] py-16 md:py-20 lg:py-24">
        <div className="mx-auto w-full rounded-md bg-white px-6 py-10 text-center text-neutral-900 sm:px-10 sm:py-14">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl sm:leading-[1.1]">
            Test where your email lands
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-neutral-900/70 sm:text-lg">
            Send an email to this address to see where it lands in a real inbox.
          </p>

          <div className="mx-auto mt-8 flex w-full max-w-xl items-center gap-3 rounded-full border border-neutral-900/15 bg-neutral-900/[0.04] py-1.5 pr-1.5 pl-5 transition-colors focus-within:border-neutral-900/40">
            <p className="min-w-0 flex-1 truncate text-left text-base font-medium text-neutral-900">{SEED_EMAIL}</p>
            <motion.button
              type="button"
              onClick={copyEmail}
              disabled={phase === "morph"}
              animate={{ width: buttonWidth }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
              aria-label={phase === "copied" ? "Email address copied" : "Copy email address"}
              className="inline-flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-900 px-4 text-sm font-semibold text-white outline-none transition-colors hover:bg-neutral-900/90 focus-visible:ring-2 focus-visible:ring-neutral-900/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              {phase === "idle" ? (
                <span className="inline-flex items-center gap-1.5">
                  <Copy className="size-4" aria-hidden />
                  Copy
                </span>
              ) : null}
              {phase === "morph" ? <canvas ref={canvasRef} className="block h-[18px]" aria-hidden /> : null}
              {phase === "copied" ? (
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-4" aria-hidden />
                  Copied
                </span>
              ) : null}
            </motion.button>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {phase === "copied" ? "Email address copied to clipboard" : ""}
          </span>

          <ul
            className="mx-auto mt-3 flex w-full max-w-xl flex-wrap items-center justify-center gap-3"
            aria-label="Supported email providers"
          >
            {PROVIDERS.map((provider) => (
              <li key={provider.name} title={provider.name}>
                <ProviderMark provider={provider} className="size-4" tone="ink" />
                <span className="sr-only">{provider.name}</span>
              </li>
            ))}
          </ul>

          <a
            href="#enterprise"
            className="group mt-6 inline-flex items-center gap-1.5 rounded-sm text-base font-medium text-neutral-900 outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40"
          >
            <span className="underline decoration-neutral-900/40 underline-offset-4 transition-colors group-hover:decoration-neutral-900">
              Need a professional test?
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
