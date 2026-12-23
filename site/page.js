const F = JSON.parse(document.getElementById("framework").textContent);
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const stage = $(".stage"), hole = $(".hole"), agent = $(".agent"), idle = hole.innerHTML;
const groups = $$(".area"), rows = $$(".areas tbody tr");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const track = +stage.dataset.track, N = F.areas.length;
const defs = {};
for (const d of F.processes.domains) for (const p of d.processes) defs[p.name] = { domain: d.name, text: p.text };
for (const f of F.childForms.forms) defs[f.name] = { domain: defs[f.parent].domain, text: f.text };

const plain = (s) => s.replace(/\*/g, "");
const areasIn = (s) => s.split(", ").map((a) => F.areas.findIndex((x) => x.name === a.replace(/ \(.*\)$/, "")));
let position = 0, walk = 0, playing = null, pinned = null;

function light(areas, domain, title, text) {
  stage.classList.toggle("busy", areas.length < N && areas.length > 0);
  stage.style.setProperty("--live", domain ? `var(--${domain})` : "var(--ink)");
  groups.forEach((g, i) => g.classList.toggle("on", areas.includes(i)));
  rows.forEach((r, i) => r.classList.toggle("on", areas.length < N && areas.includes(i)));
  hole.replaceChildren();
  if (!title) return void (hole.innerHTML = idle);
  const b = document.createElement("b"), p = document.createElement("p");
  b.textContent = title; p.textContent = text; hole.append(b, p);
}
const reset = () => { cancelAnimationFrame(walk); stage.classList.remove("walking"); $$(".steps tr.on").forEach((r) => r.classList.remove("on")); pinned ? pinned() : light([]); };
const showArea = (i) => light([i], null, F.areas[i].name, F.areas[i].owns);
const showProcess = (name) => light(F.areas.map((_, i) => i), defs[name].domain, name, plain(defs[name].text));

function place(deg) { const a = ((deg - 90) * Math.PI) / 180; agent.setAttribute("cx", track * Math.cos(a)); agent.setAttribute("cy", track * Math.sin(a)); }
function go(stops) {
  cancelAnimationFrame(walk);
  stage.classList.add("walking");
  const next = () => {
    if (!stops.length) return;
    const to = (stops.shift() * 360) / N, from = position, by = ((to - from + 540) % 360) - 180, t0 = performance.now(), ms = still.matches ? 0 : 260 + Math.abs(by) * 3;
    const frame = (t) => {
      const k = ms ? Math.min(1, Math.max(0, (t - t0) / ms)) : 1, e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      place((position = from + by * e));
      if (k < 1) walk = requestAnimationFrame(frame); else { position = (to + 360) % 360; next(); }
    };
    walk = requestAnimationFrame(frame);
  };
  next();
}
function step(c, s) {
  const [process, areas, config] = F.chains.chains[c].steps[s], first = process.split(", ")[0];
  $$(".steps tr.on").forEach((r) => r.classList.remove("on"));
  $(`tr[data-step="${c}-${s}"]`).classList.add("on");
  light(areasIn(areas), defs[first].domain, process, config || plain(defs[first].text));
  go(areasIn(areas));
}
function stop() { if (!playing) return; clearTimeout(playing.timer); playing.button.textContent = "Play"; playing = null; }
function play(button, c) {
  const again = playing?.button === button; stop(); if (again) return;
  pinned = null; playing = { button }; button.textContent = "Stop";
  const tick = (s) => {
    if (s === F.chains.chains[c].steps.length) { stop(); return reset(); }
    step(c, s); playing.timer = setTimeout(tick, 3200, s + 1);
  };
  tick(0);
}
function pin(show) { stop(); reset(); pinned = show; show(); }

const preview = (el, show) => { el.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && !playing && show()); el.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && !playing && reset()); };
groups.forEach((g, i) => {
  const show = () => showArea(i); preview(g, show);
  g.addEventListener("click", () => pin(show));
  g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pin(show); } });
});
rows.forEach((r, i) => { const show = () => showArea(i); preview(r, show); $("button", r).addEventListener("click", () => pin(show)); });
$$("[data-process]").forEach((b) => { const show = () => showProcess(b.dataset.process); preview(b, show); b.addEventListener("click", () => pin(show)); });
$$("[data-step] button").forEach((b) => { const [c, s] = b.closest("tr").dataset.step.split("-").map(Number); b.addEventListener("click", () => pin(() => step(c, s))); });
$$(".play").forEach((b, c) => b.addEventListener("click", () => play(b, c)));
addEventListener("keydown", (e) => { if (e.key === "Escape") { stop(); pinned = null; reset(); } });
