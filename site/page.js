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
const areasIn = (s) => s.split(", ").filter(Boolean).map((a) => F.areas.findIndex((x) => x.name === a.replace(/ \(.*\)$/, "")));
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
const reset = () => { cancelAnimationFrame(walk); stage.classList.remove("walking"); $$("[data-step].on").forEach((r) => r.classList.remove("on")); pinned ? pinned() : light([]); };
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
const chainOf = (c) => (c === "mine" ? mine : F.chains.chains[c]);
function step(c, s) {
  const [process, areas, config] = chainOf(c).steps[s], first = process.split(", ")[0];
  if (!first) return light([]);
  $$("[data-step].on").forEach((r) => r.classList.remove("on"));
  $(`[data-step="${c}-${s}"]`).classList.add("on");
  light(areasIn(areas), defs[first].domain, process, config || plain(defs[first].text));
  go(areasIn(areas));
}
function stop() { if (!playing) return; clearTimeout(playing.timer); playing.button.textContent = "Play"; playing = null; }
function play(button, c) {
  const again = playing?.button === button; stop(); if (again) return;
  pinned = null; playing = { button }; button.textContent = "Stop";
  const tick = (s) => {
    if (s >= chainOf(c).steps.length) { stop(); return reset(); }
    step(c, s); playing.timer = setTimeout(tick, 3200, s + 1);
  };
  tick(0);
}
function pin(show) { stop(); reset(); pinned = show; show(); }

const preview = (el, show) => { el.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && !playing && show()); el.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && !playing && reset()); };
groups.forEach((g, i) => {
  const show = () => showArea(i); preview(g, show);
  const press = () => (editing === null ? pin(show) : toggle(1, F.areas[i].name));
  g.addEventListener("click", press);
  g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); press(); } });
});
rows.forEach((r, i) => { const show = () => showArea(i); preview(r, show); $("button", r).addEventListener("click", () => pin(show)); });
$$("[data-process]").forEach((b) => { const show = () => showProcess(b.dataset.process); preview(b, show); b.addEventListener("click", () => pin(show)); });
$$(".steps [data-step] button").forEach((b) => { const [c, s] = b.closest("tr").dataset.step.split("-").map(Number); b.addEventListener("click", () => { edit(null); pin(() => step(c, s)); }); });
$$(".chain .play").forEach((b, c) => b.addEventListener("click", () => { edit(null); play(b, c); }));
addEventListener("keydown", (e) => { if (e.key === "Escape") { stop(); pinned = null; edit(null); reset(); } });

// A chain of your own: `mine` has the shape of an example chain, and the address holds it.
const maker = $(".maker"), list = $(".maker ol"), nameBox = $("[name=chain]"), triggerBox = $("[name=trigger]");
const known = [Object.keys(defs), F.areas.map((a) => a.name)];
const names = (s) => s.split(", ").filter(Boolean);
const make = (tag, props = {}, ...kids) => { const el = Object.assign(document.createElement(tag), props); el.append(...kids); return el; };
const only = (s, allowed) => names(String(s ?? "").replace(/ \([^)]*\)/g, "")).filter((n) => allowed.includes(n)).join(", ");
const clean = (c) => ({
  name: String(c?.name ?? ""), facts: [["Trigger", String(c?.facts?.[0]?.[1] ?? "")], ...(Array.isArray(c?.facts) ? c.facts.slice(1, 4).map(([k, v]) => [String(k), String(v)]) : [])],
  steps: (Array.isArray(c?.steps) && c.steps.length ? c.steps.slice(0, 40) : [["", "", ""]]).map((s) => [only(s?.[0], known[0]), only(s?.[1], known[1]), String(s?.[2] ?? "")]),
});
let mine = clean(null), editing = null;
try { const m = location.hash.match(/^#chain=(.+)/); if (m) mine = clean(JSON.parse(decodeURIComponent(m[1]))); } catch { /* an address that doesn't read opens an empty chain */ }

const keep = () => history.replaceState(null, "", "#chain=" + encodeURIComponent(JSON.stringify(mine)));
function edit(i) { if (i === editing && i === null) return; editing = i; draw(); if (i !== null) { stop(); pinned = () => step("mine", i); pinned(); } }
function change() { keep(); draw(); if (editing !== null) { pinned = () => step("mine", editing); pinned(); } }
function toggle(part, name) {
  const s = mine.steps[editing], has = names(s[part]), order = known[part];
  s[part] = (has.includes(name) ? has.filter((n) => n !== name) : [...has, name]).sort((a, b) => order.indexOf(a) - order.indexOf(b)).join(", ");
  const at = document.activeElement?.dataset?.pick; change();
  if (at) $(`[data-pick="${CSS.escape(at)}"]`)?.focus();
}
const chip = (part, name, color) => { const b = make("button", { type: "button", className: "chip", textContent: name }); b.dataset.pick = `${part}:${name}`; b.setAttribute("aria-pressed", names(mine.steps[editing][part]).includes(name)); if (color) b.style.setProperty("--live", `var(--${color})`); b.addEventListener("click", () => toggle(part, name)); return b; };
const press = (text, label, run, off) => { const b = make("button", { type: "button", className: "verb", textContent: text, disabled: !!off }); b.setAttribute("aria-label", label); b.addEventListener("click", run); return b; };
function shift(i, by) { const [s] = mine.steps.splice(i, 1); mine.steps.splice(i + by, 0, s); editing = i + by; change(); }
function draw() {
  nameBox.value = mine.name; triggerBox.value = mine.facts[0][1];
  const processes = mine.steps.map((s) => names(s[0]));
  list.replaceChildren(...mine.steps.map((s, i) => {
    const li = make("li"); li.dataset.step = `mine-${i}`;
    li.style.setProperty("--live", processes[i][0] ? `var(--${defs[processes[i][0]].domain})` : "var(--soft)");
    const head = make("button", { type: "button", className: "head" }, make("b", { textContent: s[0] || "Process" }), make("span", { textContent: s[1] || "Areas" }), make("span", { className: "config", textContent: s[2] }));
    head.setAttribute("aria-expanded", i === editing); head.addEventListener("click", () => edit(i === editing ? null : i));
    li.append(head);
    for (const [n, bound] of unmet(F, processes, i)) li.append(make("p", { className: "unmet" }, make("b", { textContent: `${n}: ` }), bound));
    if (i === editing) {
      const config = make("input", { value: s[2], autocomplete: "off" }); config.setAttribute("aria-label", "Config"); config.setAttribute("placeholder", "Config");
      config.addEventListener("input", () => { s[2] = config.value; keep(); $(".config", li).textContent = s[2]; });
      const hints = processes[i].flatMap((n) => F.processes.domains.flatMap((d) => d.processes).find((p) => p.name === parentOf(F, n)).suggested);
      li.append(make("div", { className: "editor" },
        ...F.processes.domains.map((d) => make("div", { className: "chips" }, ...known[0].filter((n) => defs[n].domain === d.name).map((n) => chip(0, n, d.name)))),
        make("div", { className: "chips places" }, ...known[1].map((n) => chip(1, n))),
        config, ...(hints.length ? [make("div", { className: "suggested-list" }, make("em", { textContent: "Suggested:" }), make("ul", {}, ...[...new Set(hints)].map((h) => make("li", { textContent: h }))))] : []),
        make("div", { className: "verbs" }, press("Move ↑", "Move up", () => shift(i, -1), i === 0), press("Move ↓", "Move down", () => shift(i, 1), i === mine.steps.length - 1), press("Prune", "Prune", () => { mine.steps.splice(i, 1); if (!mine.steps.length) mine.steps.push(["", "", ""]); editing = null; pinned = null; change(); reset(); }))));
    }
    return li;
  }));
}
nameBox.addEventListener("input", () => { mine.name = nameBox.value; keep(); });
triggerBox.addEventListener("input", () => { mine.facts[0][1] = triggerBox.value; keep(); });
$(".add").addEventListener("click", () => { mine.steps.push(["", "", ""]); edit(mine.steps.length - 1); keep(); list.lastElementChild.querySelector(".chip").focus(); });
$(".maker .play").addEventListener("click", (e) => { edit(null); play(e.currentTarget, "mine"); });
$(".copy").addEventListener("click", async (e) => { const b = e.currentTarget; await navigator.clipboard.writeText(chainMarkdown({ ...mine, name: mine.name || "Process chain" })); b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1600); });
$$(".fork").forEach((b, c) => b.addEventListener("click", () => { stop(); pinned = null; editing = null; mine = clean(structuredClone(F.chains.chains[c])); keep(); draw(); reset(); maker.scrollIntoView({ block: "start" }); }));
draw();
