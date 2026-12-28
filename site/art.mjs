// The drawings: an icon per area, and a diagram per process of what it does to an artifact.

const AREA = {
  "Pure Visuals": '<circle cx="9" cy="9.5" r="5.5"/><circle cx="15" cy="9.5" r="5.5"/><circle cx="12" cy="15" r="5.5"/>',
  "UX/User Flow": '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8.5h18M11 12l7.5 3-3.2 1.3L14 19.5z"/>',
  "Functional code": '<path d="M9 4C5.5 4 7.500 11 4 12c3.500 1 1.500 8 5 8M15 4c3.500 0 1.500 7 5 8-3.500 1-1.500 8-5 8"/>',
  "Tools/scripts": '<path d="M14.500 6.500a4.500 4.500 0 0 1 5.800-1.300l-3 3 .6 2 2 .6 2-2.100a4.500 4.500 0 0 1-6.100 5L8.500 21 4 16.500l7.300-7.300"/>'.replace(/(\d)\.500/g, "$1.5"),
  Dependencies: '<path d="M8 3v5M16 3v5M5 8h14v3a7 7 0 0 1-14 0zM12 18v3"/>',
  Tests: '<path d="M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"/>'.replace(/(\d)\.(\d)00/g, "$1.$2"),
  Playbook: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="15" r="2"/><path d="M14.500 7.500l4 4M18.500 7.500l-4 4M10 13.500c1.500-2.500 3-3 5-3.500"/>'.replace(/(\d)\.500/g, "$1.5"),
  Docs: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>',
  Decisions: '<path d="M12 21.5V8M12 17.5L6.5 14M12 14.5L17.5 11"/><circle cx="12" cy="5.2" r="2.7"/><circle cx="4.6" cy="12.6" r="2.2"/><circle cx="19.4" cy="9.7" r="2.2"/><path d="M8 21.5h8"/>',
  Specs: '<path d="M4 20V4l16 16zM8 16v-3l3 3z"/>',
  Queue: '<path d="M4 6h16M4 11h16M4 16h9M16 18l2 2 4-4"/>',
  "Builds and releases": '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>'.replace(/(\d)\.500/g, "$1.5"),
  Audit: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 7.500v3.500M10.500 13.500v.1"/>'.replace(/(\d)\.500/g, "$1.5"),
};
export const areaIcon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${AREA[name]}</svg>`;

// What a business brings to its factory.
const INPUT = {
  Goals: '<path d="M6 21V4M6 4.5h12l-3 4 3 4H6"/>',
  Demand: '<path d="M4 13l3-8h10l3 8v6H4zM4 13h5a3 3 0 0 0 6 0h5"/>',
  Obligations: '<path d="M12 3l7.5 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6zM8.500 11.500l2.500 2.500 4.500-4.500"/>',
  Authority: '<circle cx="8" cy="15.500" r="4.500"/><path d="M11.200 12.300L20 3.500M16 7.500l3 3"/>',
  Personnel: '<circle cx="8.500" cy="8" r="3.200"/><path d="M3 20c0-4 2.200-6 5.500-6s5.500 2 5.500 6"/><rect x="15" y="5.500" width="6" height="5" rx="1.200"/><path d="M18 5.500V3.500M16.500 14.200c2.800 0 4.500 2 4.500 5.800"/>',
  Equipment: '<rect x="4" y="4.500" width="16" height="11" rx="1.500"/><path d="M2 19.500h20"/>',
  Material: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  Agreements: '<path d="M5 3h14v18l-3.500-2-3.500 2-3.500-2L5 21zM9 8h6M9 12h6"/>',
};
export const inputIcon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${INPUT[name].replace(/(\.\d)00/g, "$1")}</svg>`;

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
// A key for the five shapes used across all process and child-form diagrams.
const SWATCHES = [
  ["is", "What is"],
  ["should", "What should be"],
  ["could", "What could be"],
  ["was", "Existing"],
  ["new", "New"],
];
export const artLegend = () => `<ul class="legend" aria-label="Diagram key">${SWATCHES.map(([cls, label]) => `<li><svg class="swatch" viewBox="0 0 24 24" aria-hidden="true"><rect class="${cls}" x="3" y="3" width="18" height="18" rx="3.5"/></svg>${label}</li>`).join("")}</ul>`;
// A chain not made yet, in the dots of what could be.
export const blankChain = () => `<svg class="blank" viewBox="0 0 1320 90" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><use href="#ring" x="0" y="15" width="60" height="60"/><path class="could" d="M72 45H1302"/>${[1, 2, 3, 4, 5].map((i) => `<circle class="gap" cx="${i * 256 + 14}" cy="45" r="9"/>`).join("")}</svg>`;
