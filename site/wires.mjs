// The ring and the wordmark with their two wires run on: along a line, round a corner, or into a border.
// `node build.mjs` bakes the ones in PIECES into logo/, on light and on dark. Any other shape is a `wired()` away.
import { LEADS, ringParts, wordmarkParts } from "./mark.mjs";

const BLACK = "#1a1a1a", WHITE = "#ededed", ORANGE = "#f5590a";
const f = (n) => +n.toFixed(2);
/** Where a line turns, both wires cut the corner by this much, as a share of the ring's size. */
const CUT = 0.24;
/** How far from its middle the ring's own wires stop and the drawn ones take over, as a share of its size. */
const EDGE = 0.49;

/** The line `by` to the left of the way `points` run, with its corners kept parallel. The chains' lines in page.js do the same. */
function beside(points, by) {
  const ways = points.slice(1).map(([x, y], i) => { const dx = x - points[i][0], dy = y - points[i][1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; });
  return points.map(([x, y], i) => { const a = ways[i - 1] ?? ways[i], b = ways[i] ?? a, k = by / (1 + a[0] * b[0] + a[1] * b[1]); return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k]; });
}
/** Every turn as two half turns. */
const chamfer = (points, cut) => points.flatMap((p, i) => {
  if (!i || i === points.length - 1) return [p];
  const toward = ([x, y]) => { const l = Math.hypot(x - p[0], y - p[1]); return [p[0] + ((x - p[0]) * cut) / l, p[1] + ((y - p[1]) * cut) / l]; };
  return [toward(points[i - 1]), toward(points[i + 1])];
});
/** Both wires along `points`, which start at the middle of a ring `size` across: the one in front, and the one behind. */
function wires(points, size, color) {
  const [[x, y], [u, v]] = points, l = Math.hypot(u - x, v - y), start = [x + ((u - x) * size * EDGE) / l, y + ((v - y) * size * EDGE) / l];
  const run = chamfer([start, ...points.slice(1)], size * CUT);
  const [front, behind] = [1, -1].map((side) => `<path fill="none" stroke="${color}" stroke-width="${f(LEADS.wire * size)}" d="M${beside(run, side * LEADS.level * size).map((p) => p.map(f).join(" ")).join("L")}"/>`);
  return { front, behind };
}
/** Whole SVG files, so with no classes for a page to color. */
const svg = (w, h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body.replace(/ class="\w+"/g, "")}</svg>`;

/** A ring `size` across whose wires follow `points`, [x, y] pairs from the ring's middle on. The ring turns to face the way
 * they leave. With no `core` it is the ring by itself, in one color; with one, it is drawn as in the wordmark. */
export function wired({ w, h, size, points, color = BLACK, core }) {
  const [[x, y], [u, v]] = points, turn = f((Math.atan2(v - y, u - x) * 180) / Math.PI), { front, behind } = wires(points, size, color), ring = ringParts(94 * EDGE + 1);
  const place = (body) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${turn}) scale(${(size / 94).toFixed(5)})" fill="${color}">${body}</g>`;
  return svg(w, h, behind + place(ring.behind) + (core ? place(ring.core(core)) : "") + place(ring.front) + front);
}
/** The wordmark `height` tall from the T's top to its foot at `at`, its wires following `points` from there on. */
export function wiredWordmark({ w, h, at: [x, y], height, points, dark = false }) {
  const m = wordmarkParts(), k = height / m.height, size = 94 * m.unit * k, middle = [x + m.centre * k, y + (m.top - m.middle) * k];
  const { front, behind } = wires([middle, ...points.map((p) => (typeof p === "function" ? p(middle) : p))], size, ORANGE), ring = ringParts(94 * EDGE + 1);
  const place = (body) => `<g transform="translate(${f(middle[0])} ${f(middle[1])}) scale(${(size / 94).toFixed(5)})" fill="${ORANGE}">${body}</g>`;
  return svg(w, h, `${behind}${place(ring.behind)}<g transform="translate(${f(x)} ${f(y + m.top * k)}) scale(${(k).toFixed(5)})" fill="${dark ? WHITE : BLACK}">${m.letters}</g>${dark ? "" : place(ring.core(BLACK))}${place(ring.front)}${front}`, "Toroid");
}

const W = 1920, H = 1080;
const RING = {
  // short leads, to sit beside a title
  leads: { w: 200, h: 104, size: 96, points: [[52, 52], [200, 52]] },
  // a rule across a page, from either side
  line: { w: W, h: 104, size: 96, points: [[52, 52], [W, 52]] },
  "line-left": { w: W, h: 104, size: 96, points: [[W - 52, 52], [0, 52]] },
  // two sides of a box
  corner: { w: 960, h: 540, size: 96, points: [[52, 52], [920, 52], [920, 540]] },
  // out of the ring, round the page and back into it
  frame: { w: W, h: H, size: 96, points: [[W - 72, 72], [72, 72], [72, H - 72], [W - 72, H - 72], [W - 72, 72 + 47]] },
};
const MARK = {
  line: { w: W, h: 260, at: [40, 50], height: 160, points: [([, y]) => [W, y]] },
  frame: { w: W, h: H, at: [128, 150], height: 150, points: [([, y]) => [W - 72, y], () => [W - 72, H - 72], () => [0, H - 72]] },
};
/** Every baked file, by name. */
export const PIECES = Object.fromEntries([["light", BLACK], ["dark", ORANGE]].flatMap(([on, color]) => [
  ...Object.entries(RING).map(([name, piece]) => [`logo/ring-${name}-on-${on}.svg`, wired({ ...piece, color })]),
  ...Object.entries(MARK).map(([name, piece]) => [`logo/wordmark-${name}-on-${on}.svg`, wiredWordmark({ ...piece, dark: on === "dark" })]),
]).map(([name, s]) => [name, s + "\n"]));
