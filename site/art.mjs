// The drawings: the toroid icon, an icon per area, and a diagram per process of what it does to an artifact.
const f1 = (n) => +n.toFixed(1);

/** The toroid: an ink core wound in copper, few enough turns to read when small. Standing alone it carries its own ink, light on a dark page, where the core
 * stays black inside a light border. */
export function toroid(alone = false) {
  const turns = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * 2 * Math.PI - 1.3, b = a + 0.2; return `M${f1(23.4 * Math.cos(a))} ${f1(23.4 * Math.sin(a))}L${f1(44.8 * Math.cos(b))} ${f1(44.8 * Math.sin(b))}`; }).join("");
  const style = alone ? "<style>svg{color:#1a1a1a}@media(prefers-color-scheme:dark){svg{color:#ededed}.inlay{stroke:#121212}}</style>" : "";
  return `<svg class="toroid" viewBox="-46 -46 92 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Toroid">${style}<circle r="34" fill="none" stroke="currentColor" stroke-width="18"/><circle class="inlay" r="34" fill="none" stroke="currentColor" stroke-width="9.6"/><path d="${turns}" fill="none" stroke="#ee7a1f" stroke-width="9.5"/></svg>`;
}

const AREA = {
  "Pure Visuals": '<circle cx="9" cy="9.5" r="5.5"/><circle cx="15" cy="9.5" r="5.5"/><circle cx="12" cy="15" r="5.5"/>',
  "UX/User Flow": '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8.5h18M11 12l7.5 3-3.2 1.3L14 19.5z"/>',
  "Functional code": '<path d="M9 4C5.5 4 7.500 11 4 12c3.500 1 1.500 8 5 8M15 4c3.500 0 1.500 7 5 8-3.500 1-1.500 8-5 8"/>',
  "Tools/scripts": '<path d="M14.500 6.500a4.500 4.500 0 0 1 5.800-1.300l-3 3 .6 2 2 .6 2-2.100a4.500 4.500 0 0 1-6.100 5L8.500 21 4 16.500l7.300-7.300"/>'.replace(/(\d)\.500/g, "$1.5"),
  Dependencies: '<path d="M8 3v5M16 3v5M5 8h14v3a7 7 0 0 1-14 0zM12 18v3"/>',
  Tests: '<path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"/>'.replace(/(\d)\.(\d)00/g, "$1.$2"),
  Playbook: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="15" r="2"/><path d="M14.500 7.500l4 4M18.500 7.500l-4 4M10 13.500c1.500-2.500 3-3 5-3.500"/>'.replace(/(\d)\.500/g, "$1.5"),
  Docs: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>',
  Decisions: '<path d="M12 21v-8M12 13L5 6M12 13l7-7M5 11V6h5M14 6h5v5"/>',
  Specs: '<path d="M4 20V4l16 16zM8 16v-3l3 3z"/>',
  Queue: '<path d="M4 6h16M4 11h16M4 16h9M16 18l2 2 4-4"/>',
  "Builds and releases": '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>'.replace(/(\d)\.500/g, "$1.5"),
  Audit: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 7.500v3.500M10.500 13.500v.1"/>'.replace(/(\d)\.500/g, "$1.5"),
};
export const areaIcon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${AREA[name]}</svg>`;

// Solid is what is, dashed what should be, dotted what could be. Gray was already there; amber is new content.
const box = (cls, x, y, w = 34, h = w, r = 5) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const wire = (x1, y1, x2, y2) => `<path class="wire" d="M${x1} ${y1}${y1 === y2 ? "" : `L${x1 + 9} ${y1}L${x2 - 9} ${y2}`}H${x2}"/><circle class="end" cx="${x2}" cy="${y2}" r="3.2"/>`;
const link = (y1 = 40, y2 = 40) => wire(80, y1, 119, y2);
const frame = (x, y, s) => `<path class="wire" d="M${x} ${y + 11}v-11h11M${x + s - 11} ${y}h11v11M${x + s} ${y + s - 11}v11h-11M${x + 11} ${y + s}h-11v-11"/>`;
const L = 40, R = 128, Y = 23;
const nest = (x, cls) => box("should", x - 7, Y - 7, 48, 48, 9) + box(cls, x, Y);
const tick = (x, y, cls = "tick") => `<path class="${cls}" d="M${x} ${y}l5 5 9-10"/>`;
const tiles = (spots) => spots.map(([x, y], i) => box(i ? "was" : "is", x, y, 15, 15, 3)).join("");
const bars = (first) => [14, 33, 52].map((y, i) => box(i === first ? "is" : "was", first ? 36 : 128, y, 38, 13, 3)).join("");
const ART = {
  Observe: box("is", 83, Y) + frame(70, 10, 60),
  Search: box("should", 83, Y) + frame(70, 10, 60),
  Ponder: box("could", 40, 30, 28) + box("could", 84, 12, 38, 38, 6) + box("could", 136, 36, 24, 24, 5),
  Prove: box("is", 28, 4, 30) + box("should", 28, 46, 30) + wire(64, 19, 118, 40) + wire(64, 61, 118, 40) + nest(133, "is"),
  Decide: [1, 29, 57].map((y) => box("could", 44, y, 22, 22, 4)).join("") + link() + box("should made", R, Y),
  Add: wire(66, 40, 119, 40) + box("new", R, Y),
  Prune: box("was", L, Y) + wire(80, 40, 134, 40),
  Deduplicate: box("was", L, 2) + box("was", L, 44) + wire(80, 19, 119, 40) + wire(80, 61, 119, 40) + box("was", R, Y),
  Split: '<path class="was" d="M45 14h24a5 5 0 0 1 5 5v20H40V19a5 5 0 0 1 5-5z"/><path class="is" d="M40 41h34v20a5 5 0 0 1-5 5H45a5 5 0 0 1-5-5z"/>' + wire(80, 27, 119, 19) + wire(80, 53, 119, 61) + box("was", R, 6, 34, 26) + box("is", R, 48, 34, 26),
  Replace: box("was", L, Y) + link() + '<circle class="new" cx="146" cy="40" r="18"/>',
  Revise: box("was", L, Y) + link() + box("was", R, Y) + `<path class="new" d="M${R} 42h34v10a5 5 0 0 1-5 5h-24a5 5 0 0 1-5-5z"/>`,
  Predict: box("could", L, Y) + link() + box("could", R, Y) + tick(R + 11, 40),
  Review: box("is", L, Y) + '<circle class="who" cx="57" cy="70" r="5"/>' + link() + nest(135, "is") + tick(145, 40, "tick on"),
  Ratify: box("was", L, Y) + link() + box("was", R, Y) + `<circle class="new" cx="${R + 34}" cy="24" r="12"/>` + tick(R + 27, 24, "tick ink"),
  Triage: bars(2) + link() + bars(0),
  Append: box("was", L, 14) + link(31, 31) + box("was", R, 14) + box("new", R, 51, 34, 14, 4),
  Fork: box("was", L, Y) + wire(80, 40, 119, 19) + wire(80, 40, 119, 61) + box("was", R, 2) + box("was", R, 44),
  Upgrade: box("was", L, 34) + link(51, 29) + box("new", R, 12) + `<path class="tick ink" d="M${R + 10} 33l7-8 7 8"/>`,
  Revert: box("was", L, 12) + link(29, 51) + box("is", R, 34) + `<path class="tick on" d="M${R + 21} 43l-8 8 8 8"/>`,
  Fix: box("should", 34, 16, 48, 48, 9) + box("was", 25, 34) + wire(90, 40, 119, 40) + nest(135, "new"),
  Reorganize: tiles([[30, 8], [58, 20], [36, 44], [62, 54]]) + wire(86, 40, 120, 40) + tiles([[130, 24], [148, 24], [130, 42], [148, 42]]),
  Move: box("place", 26, 12, 56, 56, 8) + box("could", 37, 23) + wire(86, 40, 112, 40) + box("place", 118, 12, 56, 56, 8) + box("was", 129, 23),
};
// Where each drawing starts, so it lines up with the words under it.
const LEFT = { Observe: 69, Search: 69, Prove: 27, Decide: 43, Add: 65, Triage: 35, Fix: 24, Reorganize: 29, Move: 25 };
export const processArt = (name) => `<svg class="art" viewBox="${LEFT[name] ?? 39} -2 158 84" aria-hidden="true">${ART[name]}</svg>`;
// A chain not made yet, in the dots of what could be.
export const blankChain = () => `<svg class="blank" viewBox="0 0 1320 90" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><circle class="new" cx="14" cy="45" r="9"/><path class="could" d="M30 45H1302"/>${[1, 2, 3, 4, 5].map((i) => `<circle class="gap" cx="${i * 256 + 14}" cy="45" r="9"/>`).join("")}</svg>`;
