// The chain at the end of the page, for a visitor to make. It lives in the address, so a link to it is a copy of it.
const yours = document.querySelector("#yours"), parentOf = (name) => DATA.forms.find((x) => x.name === name)?.parent ?? name;
const processNamed = (name) => DATA.domains.flatMap((d) => d.processes).find((p) => p.name === name);
let chain = { trigger: "", steps: [] }, at = 0;
const known = (list, names) => (Array.isArray(list) ? list.filter((n, i) => names.includes(n) && list.indexOf(n) === i) : []);
const everyProcess = [...DATA.domains.flatMap((d) => d.processes.map((p) => p.name)), ...DATA.forms.map((x) => x.name)], everyArea = DATA.areas.map((a) => a.name);
function load([trigger, steps] = []) {
  chain = { trigger: String(trigger ?? ""), steps: (Array.isArray(steps) ? steps : []).map(([p, a, config]) => ({ processes: known(p, everyProcess), areas: known(a, everyArea), config: String(config ?? "") })).filter((s) => s.processes.length) };
  at = chain.steps.length;
}
const save = () => history.replaceState(null, "", chain.trigger || chain.steps.length ? "#chain=" + encodeURIComponent(JSON.stringify([chain.trigger, chain.steps.map((s) => [s.processes, s.areas, s.config])])) : location.pathname + location.search);

/** An element, with text set as text: a chain can come from a link someone else made. */
function el(tag, attrs = {}, ...inside) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (v === true) e.setAttribute(k, ""); else if (v !== false && v != null) e.setAttribute(k, v);
  e.append(...inside.flat().filter((x) => x != null));
  return e;
}
const drawn = (html) => document.createRange().createContextualFragment(html); // only ever our own drawings and text
const areaMark = (name) => drawn(DATA.areas.find((a) => a.name === name).icon);
/** The bounds a step breaks: a Decide with no Search before it, a Prove with no Observe or Search. */
function broken(i) {
  const before = chain.steps.slice(0, i).flatMap((s) => s.processes.map(parentOf));
  return [...new Set(chain.steps[i].processes.map(parentOf))].filter((p) => DATA.needs[p]?.after.some((n) => !before.includes(n))).map((p) => DATA.needs[p].bound);
}
const chip = (name, on, act, mark) => el("button", { type: "button", class: "chip", "aria-pressed": String(on), "data-key": name, onclick: act }, mark ?? null, name);
const toggle = (list, name) => (list.includes(name) ? list.splice(list.indexOf(name), 1) : list.push(name));
function pickProcess(name) {
  if (at === chain.steps.length) chain.steps.push({ processes: [], areas: [], config: "" });
  toggle(chain.steps[at].processes, name);
  if (!chain.steps[at].processes.length) chain.steps.splice(at, 1);
  render();
}
const grow = (box) => { box.style.height = 0; box.style.height = `${box.scrollHeight + 2}px`; };
const ENDS = /\.?\s*ends the chain\.?/i, ending = (s) => ENDS.test(s.config);
/** Whether a step ends the chain is part of its config, in the words the examples use. */
const endIt = (s) => { s.config = ending(s) ? s.config.replace(ENDS, "") : (s.config ? s.config.replace(/\.?\s*$/, ". ") : "") + "Ends the chain"; };
function shift(by) { const [s] = chain.steps.splice(at, 1); at += by; chain.steps.splice(at, 0, s); render(); }
function render() {
  const key = yours.contains(document.activeElement) ? document.activeElement.dataset.key : null, { steps } = chain, step = steps[at];
  const trigger = el("textarea", { rows: 1, placeholder: "schedule", "aria-label": "Trigger", "data-key": "trigger", oninput: (e) => { chain.trigger = e.target.value.replace(/\s+/g, " "); grow(e.target); draw(graph); save(); } }, chain.trigger);
  const stops = [el("div", { class: "step trigger", "data-from": "" }, el("i", { class: "stop" }, drawn(DATA.ring.replace("#ring", steps.length ? "#source" : "#ring"))), el("h5", {}, "Trigger:"), trigger)];
  let before = 0;
  [...steps, null].forEach((s, i) => {
    const pick = (label) => el("h5", {}, el("button", { type: "button", "aria-pressed": String(i === at), "data-key": `stop${i}`, "aria-label": s ? null : `Process ${i + 1}`, onclick: () => { at = i; render(); } }, label));
    stops.push(el("div", { class: `step${s ? (ending(s) ? " dead end-stop" : "") : " next"}${i === at ? " at" : ""}`, "data-from": before }, el("i", { class: "stop" }), pick(s ? s.processes.join(", ") : "Process"),
      s && el("div", { class: "places" }, s.areas.map((a) => el("span", {}, areaMark(a), a))), s && el("p", { class: "config" }, s.config), s && broken(i).map((b) => el("p", { class: "unmet" }, b))));
    if (s && !ending(s)) before = i + 1;
  });
  const graph = drawn('<div class="graph"><svg class="cables" aria-hidden="true"></svg><svg class="cables front" aria-hidden="true"></svg></div>').firstChild;
  graph.lastChild.before(...stops);
  const group = (name, chips) => el("div", { class: "group", role: "group", "aria-label": name }, el("b", {}, name), el("div", {}, chips));
  const row = (names) => names.map((n) => chip(n, !!step?.processes.includes(n), () => pickProcess(n)));
  const config = el("input", { id: "config", value: step?.config ?? "", disabled: !step, "data-key": "config", oninput: (e) => { const was = ending(step); step.config = e.target.value; save(); if (ending(step) !== was) render(); else graph.querySelector(".at .config").textContent = step.config; draw(graph); } });
  const shown = [...new Set((step?.processes ?? []).map(parentOf))].map(processNamed), forms = DATA.forms.filter((x) => step?.processes.includes(x.name));
  const notes = el("div", { class: "notes" }, forms.map((x) => drawn(`<div><h5>${x.name}</h5><p>${x.text}</p></div>`)), shown.map((p) => drawn(p.html)));
  const copy = el("button", { type: "button", "data-key": "copy", disabled: !steps.length, onclick: async () => { await navigator.clipboard.writeText(markdown()); copy.textContent = "Copied"; setTimeout(() => (copy.textContent = "Copy"), 1600); } }, "Copy");
  const panel = el("div", { class: "panel" }, el("div", { class: "groups" }, DATA.domains.map((d) => group(d.name, row(d.processes.map((p) => p.name)))), group("Child forms", row(DATA.forms.map((x) => x.name))),
    el("fieldset", { disabled: !step }, group("Areas", everyArea.map((a) => chip(a, !!step?.areas.includes(a), () => { toggle(step.areas, a); render(); }, areaMark(a)))), el("div", { class: "group" }, el("label", { for: "config" }, "Config"), el("div", {}, config, chip("Ends the chain", !!step && ending(step), () => { endIt(step); render(); })))),
    el("div", { class: "acts" }, copy, ...[["Earlier", -1], ["Later", 1]].map(([name, by]) => el("button", { type: "button", "data-key": name, disabled: !step || !steps[at + by], onclick: () => shift(by) }, name)), el("button", { type: "button", "data-key": "remove", disabled: !step, onclick: () => { steps.splice(at, 1); render(); } }, "Remove"), el("button", { type: "button", "data-key": "clear", disabled: !steps.length && !chain.trigger, onclick: () => { load(); render(); } }, "Clear"))), notes);
  yours.replaceChildren(graph, panel);
  graphs[graphs.length - 1] = graph;
  grow(trigger); draw(graph); save();
  if (key) yours.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}
const cell = (s) => s.replace(/\|/g, "\\|");
const markdown = () => [`**Trigger:** ${chain.trigger || "schedule"}`, "", "| Process | Areas | Config |", "|---|---|---|", ...chain.steps.map((s) => `| ${s.processes.join(", ")} | ${s.areas.join(", ")} | ${cell(s.config)} |`)].join("\n") + "\n";
graphs.push(null);
try { load(JSON.parse(decodeURIComponent(location.hash.match(/^#chain=(.+)/)?.[1] ?? "[]"))); } catch { load(); }
const linked = location.hash.startsWith("#chain=");
document.querySelectorAll(".chain[data-chain]").forEach((c) => c.querySelector("h3").append(el("button", { type: "button", class: "use", onclick: () => { load(JSON.parse(c.dataset.chain)); render(); yours.closest("section").scrollIntoView(); } }, "Edit a copy")));
render();
if (linked) yours.closest("section").scrollIntoView({ behavior: "instant" });
