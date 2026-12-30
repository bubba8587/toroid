// The mark: a ring wound with the coils of Solenoid's logo, and the wordmark its two loose wires run through.
// The colors (the author's rule, 2026-12-30):
//   the wordmark  black letters, black core and orange coil on light; white letters and orange coil, no core, on dark
//   the ring by itself  coil only: black on light or orange, orange on dark
import { readFileSync } from "node:fs";

// From Solenoid's logo: one whole coil, and the first coil, which breaks halfway into a straight wire.
const COIL = "M6.245,4.848C6.245,7.592 5.609,8.756 5.609,8.756C5.609,8.756 5.45,9.081 5.181,9.341C4.974,9.542 4.701,9.697 4.398,9.697C3.864,9.697 3.583,9.438 3.437,9.177C3.303,8.936 3.293,8.696 3.293,8.696L3.284,8.508L4.007,8.508C4.152,8.205 4.556,7.158 4.556,4.848C4.556,2.063 5.14,1.035 5.202,0.933C5.229,0.88 5.383,0.591 5.626,0.356C5.833,0.155 6.106,0 6.409,0C6.943,0 7.224,0.258 7.37,0.52C7.504,0.76 7.514,1.001 7.514,1.001L7.523,1.189L6.795,1.189C6.649,1.491 6.245,2.539 6.245,4.848Z";
const LEAD = "M0.008,16L-0,4.848C0.006,2.098 0.592,1.034 0.654,0.933C0.681,0.88 0.834,0.591 1.077,0.356C1.285,0.155 1.557,-0 1.861,-0C2.395,-0 2.676,0.258 2.822,0.52C2.955,0.76 2.966,1.001 2.966,1.001L2.974,1.189L2.246,1.189C2.101,1.491 1.697,2.539 1.697,4.848C1.697,4.93 1.694,16 1.694,16L0.008,16Z";
// Atkinson Hyperlegible Next at weight 800, a thousand units to the em.
const LETTERS = JSON.parse(readFileSync(new URL("letters.json", import.meta.url), "utf8"));

const INNER = 19, OUTER = 43, MID = (INNER + OUTER) / 2, HALF = 2.1195; // the core's edges, as thick in the wordmark as the sides of its o, and half a coil's width in the logo
const JOIN = 21; // where the lower wire's top edge meets that coil's
const f4 = (n) => +n.toFixed(4), f = (n) => +n.toFixed(2), put = (d, to) => d.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, x, y) => to(+x, +y).map(f).join(","));
// A coil's tails sit at y 1.189 and 8.508, which land on the core's inner and outer edges.
const core = `<circle class="core" r="${f(MID)}" fill="none" stroke-width="${f(OUTER - INNER)}"/>`;

/** A winding of `coils`, two of them evenly above and below the x axis. Across a coil is measured along the arc at each
 * point's own radius, so the wire is as thick inside the ring as outside. At full size the coils are as wide as makes each
 * one's inner tail point at the next one's outer tail, as in the logo. The small one is drawn to look the same, not to
 * add up: nearly the same coil, so it keeps its lean, with the wire fattened by `fat` until orange and black balance as
 * they do at full size, and shortened by `short` to make room for that. */
function winding({ coils, scale, fat = 0, short = 0 }) {
  const step = (2 * Math.PI) / coils, wire = 1.6867 * scale, copper = `class="copper"${fat ? ` stroke-width="${fat}" stroke-linejoin="round"` : ""}`;
  const radius = (y) => MID + (((y - 4.8485) * (OUTER - INNER)) / 7.319) * (1 - short);
  const coil = (turn) => put(COIL, (x, y) => { const r = radius(y), a = turn + ((x - 5.4035) * scale) / r; return [r * Math.cos(a), -r * Math.sin(a)]; });
  // The broken coil keeps its inner tail where a whole one's would be, then runs level.
  const level = INNER * Math.sin(step / 2 + (HALF * scale) / INNER) - HALF * scale;
  const lead = (end) => put(LEAD, (x, y) => { const h = level + (x - 0.851) * scale; return [y === 16 ? end : Math.sqrt(radius(y) ** 2 - h * h), -h]; });
  const all = Array.from({ length: coils - 1 }, (_, i) => coil(step * (i + 1.5))).join("");
  return {
    closed: `<path ${copper} d="${all}${coil(step / 2)}"/>`,
    open: (end) => `<path ${copper} d="${all}${lead(end)}"/>`,
    level, wire,
    // Under a core, the hidden wire just runs in beneath it.
    behind: (end) => `<path ${copper} d="M30 ${f(level - wire / 2)}H${f(end)}v${f(wire)}H30z"/>`,
    // With no core to come out from behind, it leaves the coil below the broken one instead, so both wires grow out of coils.
    joined: (end) => `<path ${copper} d="M${JOIN} ${f(level - wire / 2)}H${f(end)}v${f(wire)}H${JOIN}z"/>`,
    // Or it is cut along the ring's edge, as if the core were there: the wordmark on dark.
    edge: (end) => { const [a, b] = [level - wire / 2, level + wire / 2], x = (y) => f(Math.sqrt(OUTER ** 2 - y ** 2)); return `<path ${copper} d="M${x(a)} ${f(a)}A${OUTER} ${OUTER} 0 0 1 ${x(b)} ${f(b)}H${f(end)}V${f(a)}z"/>`; },
  };
}
export const FULL = { coils: 15, scale: (2 * Math.PI) / 15 / (HALF * (1 / INNER + 1 / OUTER)) }, SMALL = { coils: 14, scale: 2.45, fat: 1.7, short: 0.05 };
const ALONE = "<style>.ink{fill:#1a1a1a}.core{stroke:#1a1a1a}.copper{fill:#f5590a;}@media(prefers-color-scheme:dark){.ink{fill:#ededed}.core{stroke:#121212}}</style>";
const COIL_ONLY = "<style>.copper{fill:#1a1a1a}.copper[stroke-width]{stroke:#1a1a1a}@media(prefers-color-scheme:dark){.copper{fill:#f5590a}.copper[stroke-width]{stroke:#f5590a}}</style>";

/** The ring by itself, coil only. FULL down to 46 pixels across, where its wire gets thinner than 2 pixels and starts to blur; SMALL
 * below that. The wordmark is always FULL. */
export const icon = (size = FULL) => `<svg viewBox="-51 -51 102 102" xmlns="http://www.w3.org/2000/svg">${COIL_ONLY}${winding(size).closed}</svg>`;

/** The ring once per page, for `ring()` to draw anywhere at any size: coil only by itself, and with its core where wires leave it. */
export const ringDefs = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="ring" viewBox="-47 -47 94 94">${winding(FULL).closed}</symbol><symbol id="source" viewBox="-47 -47 94 94" overflow="visible">${winding(FULL).behind(47)}${core}${winding(FULL).open(47)}</symbol></svg>`;
/** A ring its two wires leave as they do in the wordmark. Whatever they run on into continues them at this height either
 * side of the axis and this width, both as shares of the ring's size. */
export const LEADS = { level: f4(winding(FULL).level / 94), wire: f4(winding(FULL).wire / 94) };
export const source = () => ring("source", "source");
export const ring = (kind, id = "ring") => `<svg class="ring ${kind}" viewBox="0 0 94 94" aria-hidden="true"><use href="#${id}"/></svg>`;

/** One coil of a straight winding: exactly one pitch wide, so it repeats into a coil of any length. */
export const coilTile = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3.284 0 4.239 9.697" preserveAspectRatio="none"><path d="${COIL}"/></svg>`;

/** The wordmark. One wire runs over the letters and one behind them, `tail` units past the last. */
export function wordmark({ alone = false, tail = 110 } = {}) {
  const gap = -30, unit = 6.6, centre = LETTERS.T.w + 213;
  let x = centre + 310, letters = `<path d="${LETTERS.T.d}"/>`;
  for (const c of "roid") { letters += `<path transform="translate(${f(x)})" d="${LETTERS[c].d}"/>`; x += LETTERS[c].w + gap; }
  const end = x - gap + tail, reach = (end - centre) / unit, place = (body) => `<g transform="translate(${f(centre)} -250) scale(${unit})">${body}</g>`;
  const { open, behind } = winding(FULL);
  return `<svg class="wordmark" viewBox="22 -772 ${f(alone ? end - 22 : x - gap - 22)} 872" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Toroid">${alone ? ALONE : ""}` +
    `${place(behind(reach))}<g class="ink">${letters}</g>${place(core + open(reach))}</svg>`;
}

/** The ring at full size, 94 across, its two wires run level to `end`. By itself it has no core, and both leave from coils. */
export const ringWired = (end) => winding(FULL).joined(end) + winding(FULL).open(end);
/** The same in parts for wires.mjs, with the wires' exact height and width. */
export const ringParts = (end) => { const w = winding(FULL); return { front: w.open(end), behind: w.behind(end), joined: w.joined(end), edge: w.edge(end), core: (color) => core.replace('class="core"', `stroke="${color}"`), level: w.level, wire: w.wire }; };
/** The wordmark's letters and where its ring goes, in its own units. */
export function wordmarkParts() {
  const centre = LETTERS.T.w + 213;
  let x = centre + 310, letters = `<path d="${LETTERS.T.d}"/>`;
  for (const c of "roid") { letters += `<path transform="translate(${f(x)})" d="${LETTERS[c].d}"/>`; x += LETTERS[c].w - 30; }
  return { letters, centre, middle: 250, unit: 6.6, top: 668, height: 668 };
}
