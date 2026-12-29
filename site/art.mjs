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

// What's scarce.
const RESOURCE = {
  Files: '<path d="M8 3h7l4 4v10H8zM15 3v4h4M8 7H5v14h10v-4"/>',
  Computers: '<rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>',
  Attention: '<path d="M2.5 12C5 7.500 8.300 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.800 6.500-9.500 6.500S5 16.500 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
  Context: '<path d="M7 3H4v18h3M17 3h3v18h-3M8.500 8h7M8.500 12h7M8.500 16h4"/>',
  Money: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/>',
  Time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.500 2.500"/>',
};
export const resourceIcon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${RESOURCE[name].replace(/(\.\d)00/g, "$1")}</svg>`;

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
  Assignment: '<circle class="who" cx="50" cy="20" r="10"/><path class="place" d="M39 48h22v16H39zM35 69h30"/>' + wire(68, 20, 118, 40) + wire(72, 58, 118, 40) + box("was", R, Y),
  Layout: box("place", 40, 12, 56, 56, 8) + box("place", 106, 12, 56, 56, 8) + tiles([[50, 22], [68, 22], [50, 44], [116, 22], [134, 44]]),
  Release: tiles([[86, 32], [63, 32], [40, 32]]) + '<path class="should" d="M112 12v56"/>' + wire(118, 40, 138, 40) + box("is", 146, 32, 16, 16, 3),
  "Lot size": box("should", 40, 12, 56, 56, 8) + tiles([[50, 22], [70, 22], [50, 42], [70, 42]]) + wire(104, 40, 128, 40) + box("was", 135, Y),
  Inspection: box("was", L, 2) + wire(80, 19, 119, 19) + box("was", R, 2) + wire(57, 42, 119, 62) + box("is", R, 45) + tick(R + 11, 62, "tick on"),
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
// Both halves of the light and dark switch. The page shows the one it would switch to.
export const themeIcon = () => `<svg class="icon sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.400 1.400M17 17l1.400 1.400M5.6 18.400l1.400-1.400M17 7l1.400-1.400"/></svg><svg class="icon moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/></svg>`.replace(/(\.\d)00/g, "$1");

// Small glyphs for the factory floor, matching Computers and Assignment above.
const GLYPH = {
  agent: '<rect x="1.8" y="2.2" width="10.4" height="7" rx="1.2"/><path d="M0.8 11.8h12.4"/>',
  human: '<circle cx="7" cy="4.2" r="2.3"/><path d="M2.4 12.2a4.6 4.6 0 0 1 9.2 0"/>',
};
const glyph = (kind, x, y) => `<g class="fl-glyph fl-${kind}" transform="translate(${x} ${y})">${GLYPH[kind]}</g>`;

// Schematic mock factory floor: external inputs on the left, internal stations and feedback loops, shipped output on the right.
const FLOOR_NODES = [
  // External inputs & output
  { id: "in-ops", kind: "io", x: 10, y: 66, w: 136, h: 52, title: "Requests & bugs", sub: "from live ops" },
  { id: "in-intent", kind: "io", x: 10, y: 224, w: 136, h: 52, title: "Intent", sub: "Decisions & Specs", who: ["human"] },
  { id: "in-deps", kind: "io", x: 10, y: 334, w: 136, h: 52, title: "Upstream deps", sub: "packages & tools" },
  { id: "out-ship", kind: "io out", x: 922, y: 90, w: 128, h: 56, title: "Shipped product", sub: "ratified release" },
  // Internal shared stores
  { id: "queue", kind: "store", x: 196, y: 66, w: 132, h: 52, title: "Queue", sub: "work, bugs, inbox" },
  { id: "intent", kind: "store", x: 382, y: 224, w: 142, h: 52, title: "Decisions & Specs", sub: "Playbook, UX" },
  { id: "code", kind: "store solid", x: 580, y: 90, w: 142, h: 56, title: "Code & Tests", sub: "and Dependencies" },
  { id: "logs", kind: "store", x: 766, y: 256, w: 114, h: 52, title: "Docs & Audit", sub: "logs, reports" },
];
// Where each area sits on the floor. Builds and releases is the Release station itself, so only what leaves it is drawn.
const FLOOR_AREAS = {
  Queue: "queue", Decisions: "intent", Specs: "intent", Playbook: "intent", "UX/User Flow": "intent",
  "Functional code": "code", Tests: "code", Dependencies: "code", Docs: "logs", Audit: "logs", "Builds and releases": "out-ship",
};

const FLOOR_STATIONS = [
  { key: "Triage agent", id: "triage", x: 196, y: 146, w: 132, h: 46, title: "Triage", sub: "INVENTORY", who: ["agent"] },
  { key: "Intent agent, using DTE", id: "intent-ag", x: 196, y: 227, w: 132, h: 46, title: "Intent", sub: "PRODUCTION", who: ["agent"] },
  { key: "Dependencies agent", id: "deps", x: 196, y: 337, w: 132, h: 46, title: "Dependencies", sub: "MAINTENANCE", who: ["agent"] },
  { key: "Feature agent", id: "feature", x: 382, y: 66, w: 142, h: 46, title: "Feature", sub: "PRODUCTION", who: ["agent"] },
  { key: "Fix agent, using Decision Tree Engineering (DTE)", id: "fix", x: 382, y: 128, w: 142, h: 46, title: "Fix", sub: "PRODUCTION", who: ["agent"] },
  { key: "Tests agent", id: "tests", x: 580, y: 184, w: 142, h: 46, title: "Tests", sub: "QUALITY", who: ["agent"] },
  { key: "Docs agent", id: "docs", x: 580, y: 259, w: 142, h: 46, title: "Docs", sub: "INVENTORY", who: ["agent"] },
  { key: "Audit agent", id: "audit", x: 580, y: 344, w: 142, h: 46, title: "Audit", sub: "QUALITY", who: ["agent"] },
  { key: "Release agent", id: "release", x: 766, y: 90, w: 114, h: 56, title: "Release", sub: "HOLD · RATIFY", who: ["agent", "human"], hold: true },
];

// Pipes, as [from, to, path, class]. Every one but the outer loop and the first input has a station at one end.
// "more" pipes only show while their station is traced, so the idle floor stays readable.
// A test holds these to the chains: a station has a pipe for each store its chain reads or changes, and no others.
const FLOOR_PIPES = [
  ["in-ops", "queue", "M146 92H196", "ext"],
  ["out-ship", "in-ops", "M986 90V18H78V66", "ext loop-back"],

  ["queue", "triage", "M252 118V146"],
  ["triage", "queue", "M272 146V118"],
  ["intent", "triage", "M382 232H346V176H328"],

  ["in-intent", "intent-ag", "M146 250H196", "ext"],
  ["queue", "intent-ag", "M196 110H187V236H196"],
  ["intent-ag", "queue", "M196 263H178V100H196", "more"],
  ["intent", "intent-ag", "M382 243H328"],
  ["intent-ag", "intent", "M328 259H382"],

  ["in-deps", "deps", "M146 360H196", "ext"],
  ["queue", "deps", "M196 110H187V346H196", "more"],
  ["deps", "queue", "M196 373H178V100H196", "more"],
  ["intent", "deps", "M430 276V346H328", "more"],
  ["deps", "code", "M328 358H558V130H580"],
  ["code", "deps", "M580 139H567V370H328", "more"],

  ["queue", "feature", "M328 82H382"],
  ["feature", "queue", "M424 66V46H236V66", "more"],
  ["intent", "feature", "M524 233H537V101H524"],
  ["code", "feature", "M620 90V54H453V66", "more"],
  ["feature", "code", "M524 88H550V104H580"],

  ["queue", "fix", "M328 92H366V143H382"],
  ["fix", "queue", "M382 160H352V102H328"],
  ["intent", "fix", "M453 224V174"],
  ["code", "fix", "M580 102H540V140H524", "more"],
  ["fix", "code", "M524 160H549V117H580"],

  ["queue", "tests", "M328 101H350V193H580", "more"],
  ["tests", "queue", "M580 205H338V112H328"],
  ["intent", "tests", "M524 246H549V218H580"],
  ["code", "tests", "M642 146V184"],
  ["tests", "code", "M662 184V146"],

  ["queue", "docs", "M196 110H187V320H620V305", "more"],
  ["docs", "queue", "M644 305V329H178V100H196", "more"],
  ["intent", "docs", "M524 257H549V284H580"],
  ["docs", "intent", "M580 296H537V269H524", "more"],
  ["code", "docs", "M580 139H567V271H580"],
  ["docs", "logs", "M722 273H766"],
  ["logs", "docs", "M766 286H722", "more"],

  ["queue", "audit", "M196 110H187V396H552V367H580", "more"],
  ["audit", "queue", "M580 379H565V414H178V100H196"],
  ["intent", "audit", "M480 276V355H580", "more"],
  ["code", "audit", "M722 132H734V352H722", "more"],
  ["logs", "audit", "M823 308V377H722"],
  ["audit", "logs", "M722 364H746V298H766"],

  ["queue", "release", "M236 66V44H840V90", "more"],
  ["release", "queue", "M823 90V53H262V66"],
  ["intent", "release", "M524 245H744V134H766", "more"],
  ["code", "release", "M722 118H766"],
  ["release", "out-ship", "M880 118H922", "ext ship"],
];

/** What the floor draws for each station against what its chain does, for the test: { "Fix agent": { drawn, done } }, each a sorted list of "from > to". */
export function floorFlows(agents, domainOf) {
  const inside = new Set(["out-ship", ...Object.values(FLOOR_AREAS)]);
  return Object.fromEntries(FLOOR_STATIONS.map((s) => {
    const c = agents.find((a) => a.name === s.key), done = new Set();
    if (/Queue|DTE inbox/.test(c.facts.find(([k]) => k === "Trigger")[1])) done.add(`queue > ${s.id}`);
    for (const [names, areas] of c.steps) for (const area of areas.split(", ")) {
      const store = FLOOR_AREAS[area.replace(/ \(.*\)$/, "")] ?? `(${area} has no place on the floor)`;
      for (const name of names.split(", ")) {
        if (["Observe", "Search"].includes(name) && store !== "out-ship") done.add(`${store} > ${s.id}`);
        if (["Balance", "Refine"].includes(domainOf[name])) done.add(`${s.id} > ${store}`);
      }
    }
    const drawn = FLOOR_PIPES.filter(([a, b]) => (a === s.id && inside.has(b)) || (b === s.id && inside.has(a))).map(([a, b]) => `${a} > ${b}`);
    return [c.name, { drawn: drawn.sort(), done: [...done].sort() }];
  }));
}

export function factoryFloor(agents, idOf) {
  const byName = new Map(agents.map((a) => [a.name, a]));
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const whoIcons = (who, x, y, w, pad = 9) => (who ? who.map((k, i) => glyph(k, x + w - pad - (who.length - i) * 16 + 2, y)).join("") : "");
  const nodes = FLOOR_NODES.map((n) => `<g class="fl-node ${n.kind}" data-node="${n.id}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="3"/>${whoIcons(n.who, n.x, n.y + 10, n.w)}<text class="fl-title" x="${n.x + 10}" y="${n.y + (n.h > 52 ? 25 : 22)}">${esc(n.title)}</text><text class="fl-sub" x="${n.x + 10}" y="${n.y + (n.h > 52 ? 42 : 39)}">${esc(n.sub)}</text></g>`).join("\n");
  const stations = FLOOR_STATIONS.map((s) => {
    const holdBar = s.hold ? `<line class="fl-hold" x1="${s.x + s.w - 6}" y1="${s.y + 5}" x2="${s.x + s.w - 6}" y2="${s.y + s.h - 5}"/>` : "";
    const icons = whoIcons(s.who, s.x, s.y + (s.h > 50 ? 11 : 9), s.w, s.hold ? 12 : 9);
    return `<g class="fl-station" role="button" tabindex="0" aria-pressed="false" data-station="${s.id}" data-target="agent-${idOf(byName.get(s.key).name)}"><rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="3"/>${holdBar}${icons}<text class="fl-title" x="${s.x + 10}" y="${s.y + (s.h > 50 ? 25 : 21)}">${esc(s.title)}</text><text class="fl-sub" x="${s.x + 10}" y="${s.y + (s.h > 50 ? 42 : 37)}">${esc(s.sub)}</text></g>`;
  }).join("\n");
  const pipes = FLOOR_PIPES.map(([from, to, d, cls]) => `<path class="fl-pipe${cls ? ` ${cls}` : ""}" d="${d}" data-from="${from}" data-to="${to}" marker-end="url(#fl-arr)"/>`).join("\n");
  // Every status line is laid out at once in the same spot, so the box is always tall enough and the floor never moves under the pointer.
  const facts = (c) => c.facts.filter(([k]) => k === "Trigger" || k === "Scope").map(([k, v]) => `${k}: ${v}`).join(" · ");
  const status = `<p class="loop-status"><span class="on">Pick a station to trace what it reads and changes, and to open its chain.</span>${FLOOR_STATIONS.map((s) => { const c = byName.get(s.key); return `<span data-for="${s.id}"><b>${esc(c.name.replace(/, using .*$/, ""))}</b> ${esc(facts(c))}</span>`; }).join("")}</p>`;
  const keyIcon = (k) => `<svg class="fl-key-ic" viewBox="0 0 14 14" aria-hidden="true">${GLYPH[k]}</svg>`;
  return `<div class="loop" role="region" aria-label="Mock software factory floor"><div class="loop-head">${status}<div class="loop-key" aria-hidden="true"><span class="r"><i></i>Reads</span><span class="w"><i></i>Changes</span><span>${keyIcon("agent")}Agent</span><span>${keyIcon("human")}Human</span></div></div><div class="loop-scroll"><svg class="floor" viewBox="0 0 1060 434" role="group" aria-label="Mock software factory showing external inputs on the left, internal agent stations and feedback loops, and shipped releases on the right"><defs><marker id="fl-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M1 1.5L7 4L1 6.5z" fill="context-stroke"/></marker></defs><rect class="fl-wall" x="170" y="36" width="726" height="388" rx="4"/><text class="fl-label" x="176" y="30">SOFTWARE FACTORY</text><text class="fl-label fl-mid" x="530" y="13">LIVE OPS FEEDBACK</text><text class="fl-label" x="10" y="54">INPUTS</text><text class="fl-label" x="922" y="78">OUTPUT</text><text class="fl-label" x="204" y="409">AUDIT &amp; IMPROVEMENT LOOP</text><g class="fl-pipes">\n${pipes}\n</g><g class="fl-nodes">\n${nodes}\n</g><g class="fl-stations">\n${stations}\n</g></svg></div></div>`;
}
