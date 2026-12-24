// The chain at the end of the page, for a visitor to make. It lives in the address, so a link to it is a copy of it.
const yours = document.querySelector("#yours"), fixedGraphs = graphs.length;
let chain, at; // `at` is what is being edited: the chain it's in (0, or a branch from 1), which list, and where in it
const openChain = (saved) => { chain = unpack(DATA, saved); at = { in: 0, list: "steps", i: chain.steps.length }; };
const save = () => history.replaceState(null, "", chain.trigger || chain.steps.length || chain.branches.length ? "#chain=" + encodeURIComponent(JSON.stringify(pack(chain))) : location.pathname + location.search);
const chainAt = (n) => (n ? chain.branches[n - 1] : chain);

/** An element, with text set as text: a chain can come from a link someone else made. */
function el(tag, attrs = {}, ...inside) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (v === true) e.setAttribute(k, ""); else if (v !== false && v != null) e.setAttribute(k, v);
  e.append(...inside.flat(Infinity).filter((x) => x != null && x !== false));
  return e;
}
const drawn = (html) => document.createRange().createContextualFragment(html); // only ever our own drawings and text
const areaMark = (name) => drawn(DATA.areas.find((a) => a.name === name).icon);
const button = (name, act, { key = name, disabled = false } = {}) => el("button", { type: "button", "data-key": key, disabled, onclick: act }, name);
const chip = (name, on, act, mark) => el("button", { type: "button", class: "chip", "aria-pressed": String(on), "data-key": name, onclick: act }, mark, name);
const toggle = (all, name) => (all.includes(name) ? all.splice(all.indexOf(name), 1) : all.push(name));
const grow = (box) => { box.style.height = 0; box.style.height = `${box.scrollHeight + 2}px`; };
/** A box that grows with what is typed in it. */
const field = (key, label, value, placeholder, set) => el("textarea", { rows: 1, placeholder, "aria-label": label, "data-key": key, oninput: (e) => { set(e.target.value.replace(/\s+/g, " ")); grow(e.target); redraw(); save(); } }, value);
const redraw = () => graphs.slice(fixedGraphs).forEach(draw);

function pickProcess(name) {
  const { steps } = chainAt(at.in);
  if (at.list === "ends") at = { ...at, list: "steps", i: steps.length };
  if (at.i === steps.length) steps.push({ processes: [], areas: [], config: "" });
  toggle(steps[at.i].processes, name);
  if (!steps[at.i].processes.length) steps.splice(at.i, 1);
  render();
}
function shift(by) { const all = chainAt(at.in)[at.list], [s] = all.splice(at.i, 1); at.i += by; all.splice(at.i, 0, s); render(); }
function remove() {
  const { steps, ends } = chainAt(at.in);
  if (chainAt(at.in)[at.list][at.i]) chainAt(at.in)[at.list].splice(at.i, 1);
  else if (at.in && !steps.length && !ends?.length) { chain.branches.splice(at.in - 1, 1); at = { in: 0, list: "steps", i: chain.steps.length }; }
  if (at.list === "ends" && !ends[at.i]) at = { ...at, list: "steps", i: steps.length };
  render();
}
/** The stops of the chain or of one of its branches. */
function stopsOf(n) {
  const { steps, ends = [] } = chainAt(n), first = n ? 0 : 1, stops = [];
  if (!n) stops.push(el("div", { class: "step trigger", "data-from": "" }, el("i", { class: "stop" }, drawn(DATA.ring.replace("#ring", steps.length ? "#source" : "#ring"))), el("div", { class: "name" }, "Trigger:"), field("trigger", "Trigger", chain.trigger, "schedule", (v) => { chain.trigger = v; })));
  let before = n ? "" : 0;
  const stop = (list, i, kind, label, ...body) => {
    const on = at.in === n && at.list === list && at.i === i;
    stops.push(el("div", { class: `step${kind}${on ? " at" : ""}`, "data-from": before }, el("i", { class: "stop" }), el("div", { class: "name" }, el("button", { type: "button", "aria-pressed": String(on), "data-key": `${n}${list}${i}`, onclick: () => { at = { in: n, list, i }; render(); } }, label)), ...body));
  };
  steps.forEach((s, i) => {
    stop("steps", i, ending(s) ? " dead end-stop" : "", s.processes.join(", "), el("div", { class: "places" }, s.areas.map((a) => el("span", {}, areaMark(a), a))), el("p", { class: "config" }, s.config), broken(DATA, steps, i, n ? chain.steps : []).map((b) => el("p", { class: "unmet" }, b)));
    if (!ending(s)) before = i + first;
  });
  stop("steps", steps.length, ends.length ? " next dead" : " next", "Process");
  ends.forEach((e, i) => stop("ends", i, ` end-stop${i < ends.length - 1 ? " dead" : ""}`, e.name || "Ending", el("p", { class: "config" }, e.config)));
  return stops;
}
function graphOf(n) {
  const graph = drawn(`<div class="graph${n ? " branch" : ""}"><svg class="cables" aria-hidden="true"></svg><svg class="cables front" aria-hidden="true"></svg></div>`).firstChild;
  graph.lastChild.before(...stopsOf(n));
  return graph;
}
function render() {
  const key = yours.contains(document.activeElement) ? document.activeElement.dataset.key : null, here = chainAt(at.in), end = at.list === "ends" ? here.ends[at.i] : null, step = end ? null : here.steps[at.i], item = end ?? step;
  const made = [graphOf(0), ...chain.branches.map((_, i) => graphOf(i + 1))];
  const branches = chain.branches.flatMap((b, i) => [el("div", { class: "title" }, field(`name${i}`, "Branch", b.name, "Branch", (v) => { b.name = v; })), made[i + 1]]);
  const group = (name, ...inside) => el("div", { class: "group", role: "group", "aria-label": name }, el("b", { "aria-hidden": "true" }, name), el("div", {}, inside));
  const row = (names) => names.map((n) => chip(n, !!step?.processes.includes(n), () => pickProcess(n)));
  const show = () => { const p = yours.querySelector(".at .config"); if (p) p.textContent = item.config; };
  const config = el("input", { value: item?.config ?? "", disabled: !item, "aria-label": "Config", "data-key": "config", oninput: (e) => { const was = ending(item); item.config = e.target.value; save(); if (!end && ending(item) !== was) render(); else { show(); redraw(); } } });
  const name = end && el("input", { value: end.name, "aria-label": "Ending", placeholder: "Ending", "data-key": "ending", oninput: (e) => { end.name = e.target.value; yours.querySelector(".at button").textContent = end.name || "Ending"; redraw(); save(); } });
  const copy = (label, write) => { const b = button(label, async () => { await navigator.clipboard.writeText(write()); b.textContent = "Copied"; setTimeout(() => (b.textContent = label), 1600); }, { disabled: !chain.steps.length }); return b; };
  const all = here[at.list], emptyBranch = at.in > 0 && !here.steps.length && !here.ends.length;
  const parents = [...new Set((step?.processes ?? []).map((p) => parentOf(DATA, p)))], processes = DATA.domains.flatMap((d) => d.processes);
  const notes = el("div", { class: "notes" }, DATA.forms.filter((x) => step?.processes.includes(x.name)).map((x) => el("div", {}, el("h3", {}, x.name), el("p", {}, x.text))), parents.map((p) => drawn(processes.find((x) => x.name === p).html)));
  const panel = el("div", { class: "panel" }, el("div", { class: "groups" },
    DATA.domains.map((d) => group(d.name, row(d.processes.map((p) => p.name)))), group("Child forms", row(DATA.forms.map((x) => x.name))),
    el("fieldset", { disabled: !step }, group("Areas", DATA.areas.map((a) => chip(a.name, !!step?.areas.includes(a.name), () => { toggle(step.areas, a.name); render(); }, areaMark(a.name))))),
    name && group("Ending", name),
    el("fieldset", { disabled: !item }, group("Config", config, !end && chip("Ends the chain", !!step && ending(step), () => { toggleEnding(step); render(); }))),
    el("div", { class: "acts" }, button("Earlier", () => shift(-1), { disabled: !item || !all[at.i - 1] }), button("Later", () => shift(1), { disabled: !item || !all[at.i + 1] }), button("Remove", remove, { disabled: !item && !emptyBranch }),
      button("Add a branch", () => { chain.branches.push({ name: "", steps: [], ends: [] }); at = { in: chain.branches.length, list: "steps", i: 0 }; render(); }, { disabled: !chain.steps.length }), at.in > 0 && button("Add an ending", () => { here.ends.push({ name: "", config: "" }); at = { ...at, list: "ends", i: here.ends.length - 1 }; render(); yours.querySelector('[data-key="ending"]').focus(); }, { disabled: !here.steps.length })),
    el("div", { class: "acts" }, copy("Copy", () => markdown(chain)), copy("Copy with definitions", () => withDefinitions(DATA, chain)), button("Clear", () => { openChain(); render(); }, { disabled: !chain.steps.length && !chain.trigger && !chain.branches.length }))), notes);
  yours.replaceChildren(made[0], ...branches, panel);
  graphs.splice(fixedGraphs, Infinity, ...made);
  yours.querySelectorAll("textarea").forEach(grow); redraw(); save();
  if (key) yours.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}
/** Opens the chain in the address, if there is one. */
function openLink(behavior) {
  const saved = location.hash.match(/^#chain=(.+)/)?.[1];
  let lists;
  try { lists = JSON.parse(decodeURIComponent(saved ?? "null")); } catch { /* a broken link opens an empty chain */ }
  openChain(lists); render();
  if (saved) yours.closest("section").scrollIntoView({ behavior });
}
document.querySelectorAll(".chain[data-chain]").forEach((c) => c.querySelector("h3").after(el("button", { type: "button", class: "use", onclick: () => { openChain(JSON.parse(c.dataset.chain)); render(); yours.closest("section").scrollIntoView(); } }, "Edit a copy")));
addEventListener("hashchange", () => { if (location.hash.startsWith("#chain=")) openLink("smooth"); });
const target = location.hash;
openLink("instant");
if (target.length > 1 && !target.startsWith("#chain=")) { history.replaceState(null, "", target); document.getElementById(target.slice(1))?.scrollIntoView({ behavior: "instant" }); }
