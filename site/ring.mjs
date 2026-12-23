// Draws the toroid: one winding per area around a powdered-iron core, seen from above.
const R = 330, r = 196, TURNS = 6, FULL = 10;
export const TRACK = (R + r) / 2;
const rad = (d) => ((d - 90) * Math.PI) / 180;
const at = (radius, deg) => [radius * Math.cos(rad(deg)), radius * Math.sin(rad(deg))].map((n) => +n.toFixed(1));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export const angleOf = (i, n) => (i * 360) / n;

/** The winding of area `i` of `n`, as a path of `count` turns. */
export function winding(i, n, count = TURNS) {
  const pitch = 360 / n / (Math.max(TURNS, count) + 1.1);
  return Array.from({ length: count }, (_, t) => {
    const d = angleOf(i, n) + (t - (count - 1) / 2) * pitch;
    const [x1, y1] = at(r - 7, d - pitch * 0.32), [x2, y2] = at(R + 7, d + pitch * 0.32);
    return `M${x1} ${y1}L${x2} ${y2}`;
  }).join("");
}
/** Turns for an area holding `count` artifacts: none for none, then one more each time the count doubles. */
export const turnsFor = (count) => (count ? Math.min(FULL, 1 + Math.round(Math.log2(count))) : 0);

export function ring(areas, { interactive = true, counts } = {}) {
  const n = areas.length, span = 360 / n;
  const windings = areas.map((a, i) => {
    const mid = angleOf(i, n);
    const turns = winding(i, n, counts ? turnsFor(counts[i]) : TURNS);
    const [lx, ly] = at(R + 34, mid);
    const side = Math.sin(rad(mid + 90));
    const anchor = Math.abs(side) < 0.12 ? "middle" : side > 0 ? "start" : "end";
    const dy = ly > 200 ? 16 : ly < -200 ? 0 : 9;
    const hit = [at(r - 12, mid - span / 2), at(R + 14, mid - span / 2), at(R + 14, mid + span / 2), at(r - 12, mid + span / 2)];
    const attrs = interactive ? ` data-area="${i}" tabindex="0" role="button" aria-label="${esc(a.name)}"` : "";
    return `<g class="area"${attrs}><path class="hit" d="M${hit[0]}L${hit[1]}A${R + 14} ${R + 14} 0 0 1 ${hit[2]}L${hit[3]}A${r - 12} ${r - 12} 0 0 0 ${hit[0]}Z"/>` +
      `<path class="wire base" d="${turns}"/><path class="wire body" d="${turns}"/><path class="wire shine" d="${turns}"/>` +
      `<text class="label" x="${lx}" y="${ly + dy}" text-anchor="${anchor}">${esc(a.name)}</text></g>`;
  }).join("\n");
  const mid = (R + r) / 2, w = R - r;
  return `<svg class="ring" viewBox="-600 -425 1200 850" xmlns="http://www.w3.org/2000/svg"${interactive ? ' role="group" aria-label="13 areas"' : ""}>
<circle class="shadow" r="${mid}" cy="14" stroke-width="${w + 10}"/>
<circle class="core" r="${mid}" stroke-width="${w}"/>
<circle class="core-edge" r="${R - 5}"/><circle class="core-edge" r="${r + 5}"/>
${windings}
${interactive ? `<circle class="agent" r="15" cx="0" cy="${-mid}"/>` : ""}</svg>`;
}
