// The ring follows the reading: the last marked line above the reading line decides what is lit, and
// an agent walks between the areas of the chain step being read.
const $ = (s) => document.querySelector(s), marks = [...document.querySelectorAll("[data-lit]")], groups = [...document.querySelectorAll(".area")];
const stage = $(".stage"), hole = $(".hole"), agent = $(".agent"), bench = $(".bench"), track = +stage.dataset.track, N = groups.length;
const still = matchMedia("(prefers-reduced-motion: reduce)"), narrow = matchMedia("(max-width: 900px)");
let current, position = 0, walk = 0;

function place(deg) { const a = ((deg - 90) * Math.PI) / 180; agent.setAttribute("cx", track * Math.cos(a)); agent.setAttribute("cy", track * Math.sin(a)); }
function go(stops) {
  cancelAnimationFrame(walk);
  if (!stops.length) return;
  const from = position, by = (((stops[0] * 360) / N - from + 540) % 360) - 180, start = performance.now(), ms = still.matches ? 0 : 280 + Math.abs(by) * 3;
  const frame = (t) => {
    const k = ms ? Math.min(1, Math.max(0, (t - start) / ms)) : 1;
    place((position = from + by * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2)));
    if (k < 1) walk = requestAnimationFrame(frame); else go(stops.slice(1));
  };
  walk = requestAnimationFrame(frame);
}
function show(mark) {
  if (mark === current) return;
  current?.classList.remove("reading"); current = mark; mark?.classList.add("reading");
  const { lit = "", color, name, step } = mark?.dataset ?? {}, areas = lit === "all" ? groups.map((_, i) => i) : lit ? lit.split(",").map(Number) : [];
  stage.style.setProperty("--live", color ? `var(--${color})` : "var(--ink)");
  stage.classList.toggle("some", areas.length > 0 && areas.length < N);
  stage.classList.toggle("walking", step !== undefined);
  groups.forEach((g, i) => g.classList.toggle("on", areas.includes(i)));
  hole.textContent = name ?? "";
  if (step !== undefined) go(areas); else cancelAnimationFrame(walk);
}
let queued = false;
function read() {
  queued = false;
  const top = narrow.matches ? bench.getBoundingClientRect().bottom : 0, line = top + (innerHeight - top) * (narrow.matches ? 0.38 : 0.5);
  show(marks.findLast((m) => m.getBoundingClientRect().top <= line));
}
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); read();
