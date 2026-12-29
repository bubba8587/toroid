// Draws each chain's two wires, which leave the trigger's ring as they leave the one in the wordmark: one runs in front of
// the stops and one behind them. A bead walks along them for the agent.
const still = matchMedia("(prefers-reduced-motion: reduce)"), NS = "http://www.w3.org/2000/svg", K = 12;
const make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
const line = (points) => "M" + points.map((p) => p.map((n) => +n.toFixed(2)).join(" ")).join("L");
const sameRow = (a, b) => Math.abs(a.y - b.y) < 1;
/** The line `by` to the left of the way `points` run, with its corners kept parallel. */
function beside(points, by) {
  const clean = points.filter((p, i) => !i || Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) > 1e-4);
  if (clean.length < 2) return clean;
  const ways = clean.slice(1).map(([x, y], i) => { const dx = x - clean[i][0], dy = y - clean[i][1], l = Math.hypot(dx, dy); return [dy / l, -dx / l]; });
  return clean.map(([x, y], i) => { const a = ways[i - 1] ?? ways[i], b = ways[i] ?? a, d = 1 + a[0] * b[0] + a[1] * b[1], k = d > 1e-4 ? by / d : by; return [x + (a[0] + b[0]) * k, y + (a[1] + b[1]) * k]; });
}
/** Moves an end of a line `by` along it. */
function trim(points, by, end) {
  const i = end ? points.length - 1 : 0, [x, y] = points[i], [u, v] = points[end ? i - 1 : 1], l = Math.hypot(u - x, v - y);
  if (l > by + 1e-4) points[i] = [x + ((u - x) * by) / l, y + ((v - y) * by) / l];
}
function draw(graph) {
  if (!graph.clientWidth) return; // inside a closed row
  const [back, front] = graph.querySelectorAll(".cables"), cols = getComputedStyle(graph).gridTemplateColumns.split(" ").length, column = cols === 1;
  const stepEls = [...graph.querySelectorAll(".step")], endings = stepEls.filter((el) => el.classList.contains("ending"));
  if (endings.length > 1) {
    const col = column ? "" : String((stepEls.indexOf(endings[0]) % cols) + 1);
    endings.forEach((el, i) => { el.style.gridColumn = i ? col : ""; });
  } else endings.forEach((el) => { el.style.gridColumn = ""; });
  const base = graph.getBoundingClientRect();
  const stops = stepEls.map((el) => { const r = el.querySelector(".stop").getBoundingClientRect(); return { el, x: r.left + 9 - base.left, y: r.top + 9 - base.top, top: el.getBoundingClientRect().top - base.top }; });
  const size = graph.closest(".chain").querySelector(".source").clientWidth, from = (el) => el.dataset.from.split(",").filter(Boolean), left = new Set(stops.flatMap((s) => from(s.el)).map(Number));
  back.replaceChildren();
  front.querySelectorAll("path").forEach((p) => p.remove());
  const bead = front.querySelector(".bead"), putFront = (el) => (bead ? front.insertBefore(el, bead) : front.append(el));
  const walk = [];
  stops.forEach((b, i) => { for (const n of from(b.el)) {
    const a = stops[n], into = b.x - 26, points = [[a.x, a.y]], to = (...p) => points.push(...p);
    if (column) { if (Math.abs(b.x - a.x) > 1) to([a.x, b.y - K], [a.x + K, b.y]); }
    else if (sameRow(a, b)) { if (i - n > 1) to([a.x + 24, a.y - 24], [b.x - 24, a.y - 24]); } // over a dead end
    else if (b.x > a.x + 1) to([into - K, a.y], [into, a.y + K], [into, b.y - K], [into + K, b.y]);
    else { const past = stops.filter((s) => sameRow(s, a) && s.x > a.x + 1).map((s) => s.x), edge = past.length ? Math.min(...past) - 26 : base.width + (matchMedia("(max-width: 1150px)").matches ? 8 : 22), mid = b.top - 38; to([edge - K, a.y], [edge, a.y + K], [edge, mid - K], [edge - K, mid], [into + K, mid], [into, mid + K], [into, b.y - K], [into + K, b.y]); }
    to([b.x, b.y]);
    if (a.el.classList.contains("trigger")) trim(points, size * .49, false); else if (+n === 0) trim(points, 9, false);
    if (!b.el.classList.contains("dead")) walk.push(...points);
    if (!left.has(i)) trim(points, 10, true);
    for (const [svg, side] of [[back, -1], [front, 1]]) {
      const p = make("path", { d: line(beside(points, side * LEADS.level * size)), "stroke-width": LEADS.wire * size });
      if (svg === front) putFront(p); else svg.append(p);
    }
  } });
  const walkPath = walk.length && !still.matches && !graph.matches(".fork") ? line(walk) : "", dur = `${stops.length * 2}s`;
  if (!walkPath) bead?.remove();
  else if (!bead || bead.dataset.path !== walkPath || bead.dataset.dur !== dur) {
    bead?.remove();
    const dot = make("circle", { r: 8, class: "bead", "data-path": walkPath, "data-dur": dur });
    dot.append(make("animateMotion", { path: walkPath, dur, repeatCount: "indefinite" }));
    front.append(dot);
  }
}
const graphs = [...document.querySelectorAll(".graph")], all = () => graphs.forEach(draw);
new ResizeObserver(all).observe(document.body); still.addEventListener("change", all); document.fonts.ready.then(all); all();

// The bar turns orange once the page scrolls.
const bar = document.querySelector(".bar"), scrolled = () => bar.classList.toggle("on", scrollY > 8);
addEventListener("scroll", scrolled, { passive: true }); scrolled();

// Light or dark: the system's choice until someone picks the other, which is kept for their next visit.
const theme = document.querySelector(".theme"), system = matchMedia("(prefers-color-scheme: dark)"), root = document.documentElement;
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : system.matches);
function showTheme() {
  const dark = isDark();
  theme.classList.toggle("dark", dark);
  theme.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
  theme.title = theme.getAttribute("aria-label");
}
theme.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark", same = (next === "dark") === system.matches;
  if (same) delete root.dataset.theme; else root.dataset.theme = next;
  try { if (same) localStorage.removeItem("theme"); else localStorage.setItem("theme", next); } catch {}
  showTheme();
});
system.addEventListener("change", showTheme); theme.hidden = false; showTheme();

// A copy button for each prompt.
for (const button of document.querySelectorAll(".copy")) {
  button.hidden = !navigator.clipboard;
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(button.closest(".prompt-head").parentElement.querySelector("code").textContent);
    button.textContent = "Copied"; setTimeout(() => { button.textContent = "Copy"; }, 1500);
  });
}

// Interactive mock factory floor: trace a station's input/output pipes and open its chain below on click.
const loop = document.querySelector(".loop");
if (loop) {
  const lines = [...loop.querySelectorAll(".loop-status > span")];
  const stations = [...loop.querySelectorAll(".fl-station")];
  const pipes = [...loop.querySelectorAll(".fl-pipe")];
  const nodes = [...loop.querySelectorAll(".fl-node")];
  const panels = Object.fromEntries([...document.querySelectorAll("details.agent[id]")].map((el) => [el.id, el]));
  let active = null, hovered = null;

  function renderFloor() {
    const focused = hovered ?? active;
    loop.classList.toggle("tracing", Boolean(focused));
    for (const s of stations) {
      s.classList.toggle("active", s === active);
      s.classList.toggle("hover", s === hovered);
      s.setAttribute("aria-pressed", String(s === active));
    }
    const id = focused?.dataset.station ?? "";
    const linked = new Set();
    for (const p of pipes) {
      const { from, to } = p.dataset, reads = Boolean(id) && to === id, writes = Boolean(id) && from === id;
      p.classList.toggle("is-read", reads);
      p.classList.toggle("is-write", writes);
      if (reads) linked.add(from);
      if (writes) linked.add(to);
    }
    for (const n of nodes) n.classList.toggle("linked", linked.has(n.dataset.node));
    for (const l of lines) l.classList.toggle("on", (l.dataset.for ?? "") === id);
  }

  function toggleStation(s) {
    const target = panels[s.dataset.target];
    const closing = active === s && target?.open;
    active = closing ? null : s;
    for (const p of Object.values(panels)) p.open = !closing && p === target;
    renderFloor();
    if (!closing && target) { all(); target.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "nearest" }); }
  }

  for (const s of stations) {
    s.addEventListener("mouseenter", () => { hovered = s; renderFloor(); });
    s.addEventListener("mouseleave", () => { hovered = null; renderFloor(); });
    s.addEventListener("focus", () => { hovered = s; renderFloor(); });
    s.addEventListener("blur", () => { hovered = null; renderFloor(); });
    s.addEventListener("click", () => toggleStation(s));
    s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleStation(s); } });
  }
  for (const [id, panel] of Object.entries(panels)) {
    panel.addEventListener("toggle", () => {
      if (panel.open) {
        active = stations.find((s) => s.dataset.target === id) ?? active;
        all();
      } else if (active?.dataset.target === id) active = null;
      renderFloor();
    });
  }
  renderFloor();
}
