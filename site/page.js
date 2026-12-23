// Draws each chain's cables between its cards, angled as Solenoid's are, with a bead for the agent walking them.
const still = matchMedia("(prefers-reduced-motion: reduce)"), NS = "http://www.w3.org/2000/svg";
const make = (tag, attrs) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
function draw(graph) {
  const svg = graph.querySelector(".cables"), base = graph.getBoundingClientRect();
  const cards = [...graph.querySelectorAll(".step")].map((el) => { const r = el.getBoundingClientRect(); return { el, l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top }; });
  svg.replaceChildren();
  let walk = "";
  for (const { el, ...b } of cards) for (const from of (el.dataset.from ?? "").split(",").filter(Boolean)) {
    const a = cards[from], ya = a.t + 24, yb = b.t + 24;
    let d;
    if (a.r <= b.l && (ya === yb || b.l - a.r < 90)) {
      const mid = (a.r + b.l) / 2, k = Math.min(12, Math.abs(yb - ya) / 2), s = Math.sign(yb - ya);
      d = `M${a.r} ${ya}` + (ya === yb ? "" : `H${mid - k}L${mid} ${ya + s * k}V${yb - s * k}L${mid + k} ${yb}`) + `H${b.l}`;
    }
    else if (Math.abs(a.l - b.l) < 4) d = `M${a.l + 19} ${a.b}V${b.t}`;
    else if (el.classList.contains("end") && b.l - a.l < 60) d = `M${a.l + 19} ${a.b}V${yb - 12}L${a.l + 31} ${yb}H${b.l}`;
    else { const mid = b.t - 24, k = 12, out = Math.min(a.r + 22, base.width + 14), into = Math.max(b.l - 22, -14); d = `M${a.r} ${ya}H${out - k}L${out} ${ya + k}V${mid - k}L${out - k} ${mid}H${into + k}L${into} ${mid + k}V${yb - k}L${into + k} ${yb}H${b.l}`; }
    svg.append(make("path", { d, style: `--live:${getComputedStyle(a.el).getPropertyValue("--live")}` }));
    if (el.querySelector(".out") || el === cards.at(-1).el) walk += (walk ? "L" : "M") + d.slice(1);
  }
  if (walk && !still.matches && !graph.classList.contains("fork")) {
    const bead = make("circle", { r: 7, class: "bead" });
    bead.append(make("animateMotion", { path: walk, dur: `${cards.length * 1.9}s`, repeatCount: "indefinite" }));
    svg.append(bead);
  }
}
const graphs = [...document.querySelectorAll(".graph")], all = () => graphs.forEach(draw);
new ResizeObserver(all).observe(document.body); document.fonts.ready.then(all); all();
