// Draws the line through each chain's stops, with a bead for the agent walking it.
const still = matchMedia("(prefers-reduced-motion: reduce)"), NS = "http://www.w3.org/2000/svg", K = 12;
const make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
function draw(graph) {
  const svg = graph.querySelector(".cables"), base = graph.getBoundingClientRect(), column = getComputedStyle(graph).gridTemplateColumns.split(" ").length === 1;
  const stops = [...graph.querySelectorAll(".step")].map((el) => { const r = el.querySelector(".stop").getBoundingClientRect(); return { el, x: r.left + 9 - base.left, y: r.top + 9 - base.top, top: el.getBoundingClientRect().top - base.top }; });
  svg.replaceChildren();
  let walk = "";
  stops.forEach((b, i) => { for (const from of b.el.dataset.from.split(",").filter(Boolean)) {
    const a = stops[from], into = b.x - 26;
    const off = a.el.classList.contains("trigger") ? 14 : 0; // the trigger's wire leaves its ring at the inner edge
    let d = column ? `M${a.x} ${a.y + off}` : `M${a.x + off} ${a.y}`;
    if (column) d += b.x === a.x ? `V${b.y}` : `V${b.y - K}L${a.x + K} ${b.y}H${b.x}`;
    else if (a.y === b.y) d += i - from === 1 ? `H${b.x}` : `L${a.x + 24} ${a.y - 24}H${b.x - 24}L${b.x} ${b.y}`; // over a dead end
    else if (b.x > a.x) d += `H${into - K}L${into} ${a.y + K}V${b.y - K}L${into + K} ${b.y}H${b.x}`;
    else { const out = base.width + (matchMedia("(max-width: 1150px)").matches ? 8 : 22), edge = stops.some((s) => s.y === a.y && s.x > a.x + 1) ? Math.min(...stops.filter((s) => s.y === a.y && s.x > a.x + 1).map((s) => s.x)) - 26 : out, mid = b.top - 38; d += `H${edge - K}L${edge} ${a.y + K}V${mid - K}L${edge - K} ${mid}H${into + K}L${into} ${mid + K}V${b.y - K}L${into + K} ${b.y}H${b.x}`; }
    svg.append(make("path", { d }));
    if (!b.el.classList.contains("dead")) walk += (walk ? "L" : "M") + d.slice(1);
  } });
  if (walk && !still.matches && !graph.classList.contains("fork")) {
    const bead = make("circle", { r: 8, class: "bead" });
    bead.append(make("animateMotion", { path: walk, dur: `${stops.length * 2}s`, repeatCount: "indefinite" }));
    svg.append(bead);
  }
}
const graphs = [...document.querySelectorAll(".graph")], all = () => graphs.forEach(draw);
new ResizeObserver(all).observe(document.body); document.fonts.ready.then(all); all();
