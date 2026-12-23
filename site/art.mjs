// The drawings: the toroid icon, an icon per area, and a diagram per process of what it does to an artifact.
const f1 = (n) => +n.toFixed(1);

/** The toroid: a gold core with copper wound all the way round. */
export function toroid() {
  const turns = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI, b = a + 0.1; return `M${f1(23 * Math.cos(a))} ${f1(23 * Math.sin(a))}L${f1(46 * Math.cos(b))} ${f1(46 * Math.sin(b))}`; }).join("");
  return `<svg class="toroid" viewBox="-50 -50 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Toroid"><circle r="34.5" fill="none" stroke="#f5b914" stroke-width="19"/><path d="${turns}" fill="none" stroke="#74390f" stroke-width="6.4" stroke-linecap="round"/><path d="${turns}" fill="none" stroke="#c96f35" stroke-width="4.2" stroke-linecap="round"/><path d="${turns}" fill="none" stroke="#f3bd95" stroke-width="1" stroke-linecap="round"/></svg>`;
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

// Solid is what is, dashed what should be, dotted what could be; gray is what was there, color what the process made.
const box = (cls, x, y, w = 34, h = w, r = 6) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const wire = (x1, y1, x2, y2) => `<path class="wire" d="M${x1} ${y1}${y1 === y2 ? "" : `L${x1 + 10} ${y1}L${x2 - 10} ${y2}`}H${x2}"/>`;
const end = (x, y) => `<circle class="end" cx="${x}" cy="${y}" r="4"/>`;
const link = (y1 = 40, y2 = 40) => wire(79, y1, 121, y2) + end(79, y1) + end(121, y2);
const frame = (x, y, s) => `<path class="look" d="M${x} ${y + 11}v-11h11M${x + s - 11} ${y}h11v11M${x + s} ${y + s - 11}v11h-11M${x + 11} ${y + s}h-11v-11"/>`;
const L = 40, R = 126, Y = 23;
const nest = (x, cls = "is") => box("should", x - 7, Y - 7, 48, 48, 10) + box(cls, x, Y);
const tick = (x, y) => `<path class="tick" d="M${x} ${y}l5 5 9-10"/>`;
const tiles = (spots, cls) => spots.map(([x, y], i) => box(i === 0 ? "is" : cls, x, y, 15, 15, 3)).join("");
const ART = {
  Observe: box("is", 83, Y) + frame(70, 10, 60),
  Search: box("should", 83, Y) + frame(70, 10, 60),
  Ponder: box("could", 40, 30, 28) + box("could", 84, 12, 38, 38, 7) + box("could", 136, 36, 24, 24, 5),
  Prove: box("is", 28, 4, 30) + box("should", 28, 46, 30) + wire(65, 19, 119, 40) + wire(65, 61, 119, 40) + end(65, 19) + end(65, 61) + end(119, 40) + nest(133),
  Decide: box("could", 44, 1, 22, 22, 5) + box("could", 44, 29, 22, 22, 5) + box("could", 44, 57, 22, 22, 5) + link() + box("should", R + 2, Y),
  Add: link() + box("is", R + 2, Y),
  Prune: box("was", L, Y) + link(),
  Deduplicate: box("was", 40, 2) + box("was", 40, 44) + wire(79, 19, 121, 40) + wire(79, 61, 121, 40) + end(79, 19) + end(79, 61) + end(121, 40) + box("is", R + 2, Y),
  Split: `<path class="was" d="M46 16h28v24H40V22a6 6 0 0 1 6-6z"/><path class="is" d="M40 42h34v16a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z"/>` + wire(81, 28, 121, 19) + wire(81, 53, 121, 61) + end(81, 28) + end(81, 53) + end(121, 19) + end(121, 61) + box("was", 128, 5, 34, 28) + box("is", 128, 47, 34, 28),
  Replace: box("was", L, Y) + link() + `<circle class="is" cx="146" cy="40" r="18"/>`,
  Revise: box("was", L, Y) + link() + box("was", R + 2, Y) + `<path class="is" d="M128 42h34v9a6 6 0 0 1-6 6h-22a6 6 0 0 1-6-6z"/>`,
  Predict: box("could", L, Y) + link() + box("could", R + 2, Y) + tick(138, 40),
  Review: box("was", 40, 23) + `<circle class="who" cx="57" cy="70" r="6"/>` + link() + nest(135) + `<circle class="who live" cx="152" cy="75" r="0"/>` + tick(145, 40).replace("tick", "tick on"),
  Ratify: box("was", L, Y) + link() + box("was", R + 2, Y) + `<circle class="is" cx="161" cy="24" r="12"/>` + tick(154, 24).replace("tick", "tick on"),
  Triage: [14, 33, 52].map((y, i) => box(i === 2 ? "is" : "was", 36, y, 38, 13, 4)).join("") + link() + [14, 33, 52].map((y, i) => box(i === 0 ? "is" : "was", 128, y, 38, 13, 4)).join(""),
  Append: box("was", L, 16, 34, 34) + link(33, 33) + box("was", R + 2, 16) + box("is", R + 2, 53, 34, 14, 4),
  Fork: box("was", L, Y) + wire(79, 40, 121, 19) + wire(79, 40, 121, 61) + end(79, 40) + end(121, 19) + end(121, 61) + box("was", 128, 2) + box("is", 128, 44),
  Upgrade: box("was", L, 34) + link(51, 29) + box("is", R + 2, 12) + `<path class="tick on" d="M138 33l7-8 7 8"/>`,
  Revert: box("was", L, 12) + link(29, 51) + box("is", R + 2, 34) + `<path class="tick on" d="M149 44l-8 7 8 7"/>`,
  Fix: box("should", 34, 16, 48, 48, 10) + box("was", 27, 32) + wire(90, 40, 118, 40) + end(90, 40) + end(118, 40) + nest(135),
  Reorganize: tiles([[30, 8], [58, 20], [36, 44], [62, 54]], "was") + wire(86, 40, 121, 40) + end(86, 40) + end(121, 40) + tiles([[130, 24], [148, 24], [130, 42], [148, 42]], "was"),
  Move: box("place", 28, 12, 56, 56, 9) + box("could", 39, 23) + wire(84, 40, 116, 40) + end(84, 40) + end(116, 40) + box("place", 116, 12, 56, 56, 9) + box("is", 127, 23),
};
export const processArt = (name) => `<svg class="art" viewBox="0 0 200 80" aria-hidden="true">${ART[name]}</svg>`;
