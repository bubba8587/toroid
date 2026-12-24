// Draws each chain's two wires, which leave the trigger's ring as they leave the one in the wordmark: one runs in front of
// the stops and one behind them. A bead walks along them for the agent.
const still = matchMedia("(prefers-reduced-motion: reduce)"), NS = "http://www.w3.org/2000/svg", K = 12;
const make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
const line = (points) => "M" + points.map((p) => p.map((n) => +n.toFixed(2)).join(" ")).join("L");
/** The line `by` to the left of the way `points` run, with its corners kept parallel. */
function beside(points, by) {
  const ways = points.slice(1).map(([x, y], i) => { const dx = x - points[i][0], dy = y - points[i][1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; });
  return points.map(([x, y], i) => { const a = ways[i - 1] ?? ways[i], b = ways[i] ?? a, k = by / (1 + a[0] * b[0] + a[1] * b[1]); return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k]; });
}
/** Moves an end of a line `by` along it. */
function trim(points, by, end) {
  const i = end ? points.length - 1 : 0, [x, y] = points[i], [u, v] = points[end ? i - 1 : 1], l = Math.hypot(u - x, v - y);
  points[i] = [x + ((u - x) * by) / l, y + ((v - y) * by) / l];
}
function draw(graph) {
  const [back, front] = graph.querySelectorAll(".cables"), base = graph.getBoundingClientRect(), column = getComputedStyle(graph).gridTemplateColumns.split(" ").length === 1;
  const stops = [...graph.querySelectorAll(".step")].map((el) => { const r = el.querySelector(".stop").getBoundingClientRect(); return { el, x: r.left + 9 - base.left, y: r.top + 9 - base.top, top: el.getBoundingClientRect().top - base.top }; });
  const size = document.querySelector(".source").clientWidth, from = (el) => el.dataset.from.split(",").filter(Boolean), left = new Set(stops.filter((s) => !s.el.classList.contains("next")).flatMap((s) => from(s.el)).map(Number));
  back.replaceChildren(); front.replaceChildren();
  const walk = [];
  stops.forEach((b, i) => { for (const n of from(b.el)) {
    if (b.el.matches(".next.dead")) continue; // the endings' wires already run where its dots would
    const a = stops[n], into = b.x - 26, points = [[a.x, a.y]], to = (...p) => points.push(...p);
    if (column) { if (b.x !== a.x) to([a.x, b.y - K], [a.x + K, b.y]); }
    else if (a.y === b.y) { if (i - n > 1) to([a.x + 24, a.y - 24], [b.x - 24, a.y - 24]); } // over a dead end
    else if (b.x > a.x) to([into - K, a.y], [into, a.y + K], [into, b.y - K], [into + K, b.y]);
    else { const past = stops.filter((s) => s.y === a.y && s.x > a.x + 1).map((s) => s.x), edge = past.length ? Math.min(...past) - 26 : base.width + (matchMedia("(max-width: 1150px)").matches ? 8 : 22), mid = b.top - 38; to([edge - K, a.y], [edge, a.y + K], [edge, mid - K], [edge - K, mid], [into + K, mid], [into, mid + K], [into, b.y - K], [into + K, b.y]); }
    to([b.x, b.y]);
    if (b.el.classList.contains("next")) { // not made yet, in the dots of what could be
      trim(points, a.el.classList.contains("trigger") ? size * .62 : 17, false); trim(points, 17, true);
      back.append(make("path", { d: line(points), class: "could" }));
      continue;
    }
    if (a.el.classList.contains("trigger")) trim(points, size * .49, false); else if (+n === 0) trim(points, 9, false);
    if (!b.el.classList.contains("dead")) walk.push(...points);
    if (!left.has(i)) trim(points, 10, true);
    for (const [svg, side] of [[back, -1], [front, 1]]) svg.append(make("path", { d: line(beside(points, side * LEADS.level * size)), "stroke-width": LEADS.wire * size }));
  } });
  if (walk.length && !still.matches && !graph.matches(".fork, .branch")) {
    const bead = make("circle", { r: 8, class: "bead" });
    bead.append(make("animateMotion", { path: line(walk), dur: `${stops.length * 2}s`, repeatCount: "indefinite" }));
    front.append(bead);
  }
}
const graphs = [...document.querySelectorAll(".graph")], all = () => graphs.forEach(draw);
new ResizeObserver(all).observe(document.body); document.fonts.ready.then(all); all();
