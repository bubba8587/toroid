// The factory floor: agents along the top, the areas they work on along the bottom, in the order work moves.
// Every line comes from the chains, so the picture can't say anything they don't.
import { areaGlyph, processArt } from "./art.mjs";

const GLYPH = {
  agent: '<rect x="1.8" y="2.2" width="10.4" height="7" rx="1.2"/><path d="M0.8 11.8h12.4"/>',
  human: '<circle cx="7" cy="4.2" r="2.3"/><path d="M2.4 12.2a4.6 4.6 0 0 1 9.2 0"/>',
};
// Each agent is [name in setup.json, short name, the areas it is there for, x in its room, width].
export const ROOMS = [
  { name: "Intake", areas: ["Queue"], agents: [["Triage agent", "Triage", ["Queue"], 2, 72]] },
  { name: "Plan", areas: ["Playbook", "Decisions", "Specs", "UX/User Flow"], agents: [["Intent agent, using DTE", "Intent", ["Decisions", "Specs"], 90, 136]] },
  { name: "Build", areas: ["Tools/scripts", "Functional code", "Pure Visuals", "Dependencies"], agents: [
    ["Feature agent", "Feature", ["Functional code"], 0, 102], ["Fix agent, using Decision Tree Engineering (DTE)", "Fix", ["Functional code"], 110, 90], ["Dependencies agent", "Dependencies", ["Dependencies"], 208, 108]] },
  { name: "Check", areas: ["Tests", "Docs", "Audit"], agents: [["Tests agent", "Tests", ["Tests"], 2, 72], ["Docs agent", "Docs", ["Docs"], 82, 72], ["Audit agent", "Audit", ["Audit"], 162, 72]] },
  { name: "Ship", areas: ["Builds and releases"], agents: [["Release agent", "Release", ["Builds and releases"], 2, 72]] },
];
// What comes in from outside and goes back out, under the area it belongs to.
const OUTSIDE = [
  { under: "Queue", title: "Requests & bugs", sub: "from live use", w: 130, side: 1 },
  { under: "Decisions", title: "Your intent", sub: "you Decide & Ratify", w: 146, side: 0, human: true },
  { under: "Dependencies", title: "Upstream", sub: "packages, tax rates", w: 146, side: 0 },
  { under: "Builds and releases", title: "Shipped product", sub: "in live use", w: 130, side: -1, out: true },
];
const TILE = 76, PITCH = 80, PAD = 8, GAP = 14, TOP = 34, AGENT = 48, AGENT_H = 44,  AREA = 176, AREA_H = 72, END = 258, YARD = 300, YARD_H = 46, LOOP = 370;
const LINES = { "UX/User Flow": ["UX/", "User Flow"], "Tools/scripts": ["Tools/", "scripts"], "Functional code": ["Functional", "code"], "Pure Visuals": ["Pure", "Visuals"], "Builds and releases": ["Builds and", "releases"] };

/** Each step of a chain as what it does to which areas. */
export function doings(chain, domainOf) {
  return chain.steps.map(([names, areas, config]) => {
    const domains = names.split(", ").map((n) => domainOf[n]);
    const kind = domains.some((d) => d === "Balance" || d === "Refine") ? "change" : domains.includes("Choose") ? "decide" : "read";
    return { names, areas: areas.split(", ").map((a) => a.replace(/ \(.*\)$/, "")), kind, config, human: /^Human\b/.test(config) };
  });
}

export function factoryFloor(agents, { idOf, domainOf, areas, base = "" }) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const byName = new Map(agents.map((a) => [a.name, a])), areaX = {}, placed = [];
  const glyph = (k, x, y) => `<g class="fl-glyph" transform="translate(${x} ${y})">${GLYPH[k]}</g>`;
  const label = (text, x, y, cls = "fl-title") => `<text class="${cls}" x="${x}" y="${y}">${esc(text)}</text>`;
  let x = 4, rooms = "", heads = "", homes = "", tiles = "", stations = "";
  ROOMS.forEach((room, r) => {
    const w = room.areas.length * PITCH - 4 + PAD * 2, next = x + w + GAP;
    rooms += `<rect class="fl-room" x="${x}" y="${TOP}" width="${w}" height="${END - TOP}" rx="4"/>`;
    heads += label(room.name.toUpperCase(), x + 2, 20, "fl-label") + (r < ROOMS.length - 1 ? `<path class="fl-flow" d="M${x + 12 + room.name.length * 7.4} 16H${next - 5}" marker-end="url(#fl-arr)"/>` : "");
    room.areas.forEach((a, i) => {
      const left = x + PAD + i * PITCH, mid = left + TILE / 2, words = LINES[a] ?? [a];
      areaX[a] = mid;
      tiles += `<g class="fl-area" role="button" tabindex="0" aria-pressed="false" data-pick="area-${idOf(a)}" aria-label="${esc(a)}"><rect x="${left}" y="${AREA}" width="${TILE}" height="${AREA_H}" rx="3"/><g class="fl-icon" transform="translate(${mid - 11} ${AREA + 7}) scale(.92)">${areaGlyph(a)}</g>${words.map((t, k) => label(t, mid, AREA + (words.length > 1 ? 47 : 53) + k * 13, t.length > 10 ? "fl-name long" : "fl-name")).join("")}</g>\n`;
    });
    for (const [name, short, home, dx, aw] of room.agents) {
      const left = x + PAD + dx, id = idOf(name), chain = byName.get(name), human = doings(chain, domainOf).some((s) => s.human);
      placed.push({ name, id, chain, mid: left + aw / 2 });
      stations += `<g class="fl-station" role="button" tabindex="0" aria-pressed="false" data-pick="agent-${id}" aria-label="${esc(short)} agent"><rect x="${left}" y="${AGENT}" width="${aw}" height="${AGENT_H}" rx="3"/>${glyph("agent", left + 8, AGENT + 6)}${human ? glyph("human", left + 26, AGENT + 6) : ""}${label(short, left + 8, AGENT + 36)}</g>\n`;
      for (const a of home) {
        const lo = Math.max(left + 8, areaX[a] - 30), hi = Math.min(left + aw - 8, areaX[a] + 30);
        homes += `<path class="fl-home" d="M${+((lo + hi) / 2).toFixed(1)} ${AGENT + AGENT_H}V${AREA}" marker-end="url(#fl-arr)"/>`;
      }
    }
    x = next;
  });
  const width = x - GAP + 4;

  // One line per agent, area and kind of work. Each kind has its own lane, and its own place on every box, so no two kinds ever share a line.
  const LANE = { read: [114, -14], decide: [134, 0], change: [154, 14] };
  const links = placed.flatMap(({ id, chain, mid }) => {
    const seen = new Map();
    doings(chain, domainOf).forEach((s, i) => { for (const a of s.areas) { const key = `${s.kind}|${a}`; seen.set(key, [...(seen.get(key) ?? []), i]); } });
    return [...seen].map(([key, steps]) => {
      const [kind, a] = key.split("|"), t = areaX[a], foot = AGENT + AGENT_H, [lane, dx] = LANE[kind];
      const d = kind === "read" ? `M${t + dx} ${AREA}V${lane}H${mid + dx}V${foot}` : `M${mid + dx} ${foot}V${lane}H${t + dx}V${AREA}`;
      return `<path class="fl-link ${kind}" d="${d}" data-agent="agent-${id}" data-area="area-${idOf(a)}" data-steps="${steps.join(" ")}" data-kind="${kind}"${kind === "decide" ? "" : ' pathLength="1"'} marker-end="url(#fl-arr)"/>`;
    });
  }).join("\n");

  const yard = OUTSIDE.map((o) => {
    const t = areaX[o.under], left = o.side === 1 ? t - TILE / 2 : o.side === -1 ? t + TILE / 2 - o.w : t - o.w / 2;
    return `<g class="fl-out${o.out ? " ship" : ""}"><rect x="${left}" y="${YARD}" width="${o.w}" height="${YARD_H}" rx="3"/>${label(o.title, left + 10, YARD + 19)}${label(o.sub, left + 10, YARD + 35, "fl-sub")}${o.human ? glyph("human", left + o.w - 22, YARD + 8) : ""}<path d="${o.out ? `M${t} ${AREA + AREA_H}V${YARD}` : `M${t} ${YARD}V${AREA + AREA_H}`}" marker-end="url(#fl-arr)"/></g>`;
  }).join("\n");
  const from = areaX["Builds and releases"], to = areaX.Queue;
  const loop = `<path class="fl-loop" d="M${from} ${YARD + YARD_H}V${LOOP}H${to}V${YARD + YARD_H}" marker-end="url(#fl-arr)"/>${label("What happens in live use comes back as requests and bugs", (from + to) / 2, LOOP - 8, "fl-label mid")}`;

  const key = (k) => `<svg viewBox="0 0 14 14" aria-hidden="true">${GLYPH[k]}</svg>`;
  // Every panel is laid out at once in the same spot, so picking things never moves the page.
  const short = (name) => name.replace(/, using .*$/, "");
  const agentPanel = ({ name, id, chain }) => {
    const fact = (k) => chain.facts.find(([f]) => f === k)?.[1], steps = doings(chain, domainOf);
    return `<div class="fl-panel" data-for="agent-${id}"><p class="fl-head"><b>${esc(short(name))}</b> <span class="kind">${chain.kind}</span> <a href="${base}#agent-${id}">Full chain and prompt</a></p><p class="fl-facts">Trigger: ${esc(fact("Trigger"))}${fact("Scope") ? `. Scope: ${esc(fact("Scope"))}` : ""}</p><ol class="fl-steps"><li><button type="button" class="play" hidden>Play</button></li>${steps.map((s, i) => `<li><button type="button" class="${s.kind}" data-step="${i}" aria-pressed="false">${i + 1} ${esc(s.names)}${s.human ? key("human") : ""}</button></li>`).join("")}</ol><div class="fl-stack"><div class="on"><p>Play the chain, or pick a step to see just what it reads, decides or changes.</p></div>${steps.map((s, i) => `<div data-step="${i}"><div class="fl-arts">${s.names.split(", ").map(processArt).join("")}</div><p><b>${esc(s.areas.join(", "))}:</b> ${esc(s.config)}</p></div>`).join("")}</div></div>`;
  };
  const areaPanel = (a) => {
    const by = (test) => placed.filter((p) => doings(p.chain, domainOf).some((s) => test(s.kind) && s.areas.includes(a.name))).map((p) => esc(short(p.name)));
    const changed = by((k) => k === "change"), read = by((k) => k === "read");
    return `<div class="fl-panel" data-for="area-${idOf(a.name)}"><p class="fl-head"><b>${esc(a.name)}</b> <span class="kind">Area</span> <a href="${base ? "" : "./"}#about-${idOf(a.name)}">More about this area</a></p><p class="fl-facts">${esc(a.owns)}</p><p>${changed.length || read.length ? `Changed by: ${changed.join(", ") || "none of these"}. Read by: ${read.join(", ") || "none of these"}.` : "None of these example agents works on it. One of yours could."}</p></div>`;
  };
  return `<div class="loop"><div class="loop-key" aria-hidden="true"><span>${key("agent")}Agent</span><span>${key("human")}Human</span><span><i class="area"></i>Area</span><span><i class="read"></i>Reads</span><span><i class="decide"></i>Decides</span><span><i class="change"></i>Changes</span></div>
<div class="loop-scroll"><svg class="floor" viewBox="0 0 ${width} ${LOOP + 8}" role="group" aria-label="A software factory: agents along the top, the areas they work on along the bottom, from intake to ship"><defs><marker id="fl-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M1 1.5L7 4L1 6.5z" fill="context-stroke"/></marker></defs>
${rooms}${heads}
<g class="fl-homes">${homes}</g>
<g class="fl-links">
${links}
</g>
${tiles}${stations}${yard}
${loop}</svg></div>
<div class="fl-panels"><div class="fl-panel on" data-for=""><p class="fl-head"><b>Agents work on areas</b></p><p>Pick an agent to see what it reads and changes, then go through its chain step by step. Pick an area to see who works on it.</p></div>${placed.map(agentPanel).join("\n")}${areas.map(areaPanel).join("\n")}</div></div>`;
}
