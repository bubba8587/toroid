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

// The factory floor. Pointing at an agent or area traces it, picking it keeps the trace, a step narrows it to that step,
// and playing goes through the steps in order.
const floor = document.querySelector(".loop");
if (floor) {
  const picks = [...floor.querySelectorAll("[data-pick]")], links = [...floor.querySelectorAll(".fl-link")], panels = [...floor.querySelectorAll(".fl-panel")];
  let picked = "", over = "", step = "", timer = 0;
  function show() {
    const id = over || picked, at = id === picked ? step : "", ends = new Set([id]), kinds = new Map();
    for (const l of links) {
      const on = (l.dataset.agent === id && (!at || l.dataset.steps.split(" ").includes(at))) || l.dataset.area === id;
      l.classList.toggle("on", on);
      if (on) { ends.add(l.dataset.agent).add(l.dataset.area); kinds.set(l.dataset.area, [...(kinds.get(l.dataset.area) ?? []), l.dataset.kind]); }
    }
    // Room for the tallest panel is kept from the first use on, so nothing jumps after that.
    if (id) floor.classList.add("used");
    floor.classList.toggle("tracing", Boolean(id));
    // An area's outline says the most that is done to it.
    for (const p of picks) for (const [i, k] of ["change", "decide", "read"].entries()) { const done = kinds.get(p.dataset.pick) ?? []; p.classList.toggle(`is-${k}`, p.dataset.pick !== id && done.includes(k) && !["change", "decide"].slice(0, i).some((m) => done.includes(m))); }
    for (const p of picks) { p.classList.toggle("on", ends.has(p.dataset.pick)); p.classList.toggle("picked", p.dataset.pick === picked); p.setAttribute("aria-pressed", String(p.dataset.pick === picked)); }
    for (const p of panels) {
      p.classList.toggle("on", p.dataset.for === id);
      for (const b of p.querySelectorAll("[data-step][aria-pressed]")) b.setAttribute("aria-pressed", String(p.dataset.for === id && b.dataset.step === at));
      for (const t of p.querySelectorAll(".fl-stack > div")) t.classList.toggle("on", (t.dataset.step ?? "") === (p.dataset.for === id ? at : ""));
    }
  }
  // Where the floor is wider than the screen, a step brings what it works on into view.
  const scroller = floor.querySelector(".loop-scroll");
  function follow() {
    if (!step || scroller.scrollWidth <= scroller.clientWidth) return;
    const at = floor.querySelector(".fl-area.on").getBoundingClientRect(), view = scroller.getBoundingClientRect();
    scroller.scrollBy({ left: at.left + at.width / 2 - view.left - view.width / 2, behavior: still.matches ? "auto" : "smooth" });
  }
  const plays = [...floor.querySelectorAll(".play")];
  const stop = () => { clearTimeout(timer); timer = 0; for (const b of plays) b.textContent = "Play"; };
  // Each step stays up long enough to read, and waits while the pointer is on something else. The end shows the whole trace.
  function advance() {
    if (over && over !== picked) { timer = setTimeout(advance, 400); return; }
    const texts = [...panels.find((p) => p.dataset.for === picked).querySelectorAll(".fl-stack > [data-step]")], next = step === "" ? 0 : +step + 1;
    if (next === texts.length) { step = ""; stop(); show(); return; }
    step = String(next); show(); follow();
    timer = setTimeout(advance, 1400 + texts[next].textContent.length * 28);
  }
  for (const b of plays) { b.hidden = false; b.addEventListener("click", () => { if (timer) stop(); else { b.textContent = "Pause"; advance(); } }); }
  const pick = (id) => { stop(); picked = picked === id ? "" : id; over = step = ""; show(); };
  for (const p of picks) {
    const id = p.dataset.pick;
    p.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { over = id; show(); } });
    p.addEventListener("pointerleave", () => { over = ""; show(); });
    p.addEventListener("click", () => pick(id));
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(id); } });
  }
  for (const b of floor.querySelectorAll(".fl-steps [data-step]")) b.addEventListener("click", () => { stop(); step = step === b.dataset.step ? "" : b.dataset.step; show(); follow(); });
  // A link to an agent opens its chain, from the floor or from another page.
  const open = () => { const row = document.querySelector(`details${location.hash || "#none"}`); if (row) { row.open = true; all(); row.scrollIntoView({ block: "start" }); } };
  for (const a of floor.querySelectorAll('.fl-head a[href^="#agent-"]')) a.addEventListener("click", (e) => { e.preventDefault(); history.pushState(null, "", a.hash); open(); });
  addEventListener("hashchange", open); open();
}
for (const row of document.querySelectorAll("details.agent")) row.addEventListener("toggle", all);

// Each area opens a longer look over the page. The address follows, so one can be linked to.
const showArea = () => {
  const next = location.hash.startsWith("#about-") ? document.getElementById(location.hash.slice(1)) : null;
  for (const d of document.querySelectorAll("dialog[open]")) if (d !== next) d.close();
  if (next && !next.open) next.showModal();
};
for (const d of document.querySelectorAll("dialog.about-area")) {
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  d.addEventListener("close", () => { if (location.hash === `#${d.id}`) history.replaceState(null, "", location.pathname + location.search); });
  // A link to another area opens that one's longer look instead of leaving this one open over it.
  for (const a of d.querySelectorAll('a[href^="#"]')) a.addEventListener("click", (e) => {
    const other = document.getElementById(`about-${a.hash.slice(1)}`);
    if (other) { e.preventDefault(); history.replaceState(null, "", `#${other.id}`); showArea(); } else d.close();
  });
}
for (const a of document.querySelectorAll('a[href^="#about-"]')) a.addEventListener("click", (e) => { e.preventDefault(); history.replaceState(null, "", a.hash); showArea(); });
addEventListener("hashchange", showArea); showArea();
