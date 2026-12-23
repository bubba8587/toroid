// Draws the toroid: one winding per area around a powdered-iron core, seen from above.
const R = 350, r = 212, TURNS = 6;
export const TRACK = (R + r) / 2;
const at = (radius, deg) => { const a = ((deg - 90) * Math.PI) / 180; return [+(radius * Math.cos(a)).toFixed(1), +(radius * Math.sin(a)).toFixed(1)]; };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function ring(areas, { page = true } = {}) {
  const n = areas.length, span = 360 / n, pitch = span / (TURNS + 1.1), w = R - r;
  const windings = areas.map((a, i) => {
    const mid = i * span;
    const turns = Array.from({ length: TURNS }, (_, t) => {
      const d = mid + (t - (TURNS - 1) / 2) * pitch;
      return `M${at(r - 7, d - pitch * 0.32).join(" ")}L${at(R + 7, d + pitch * 0.32).join(" ")}`;
    }).join("");
    const [x, y] = at(R + 34, mid), side = at(1, mid)[0];
    const anchor = Math.abs(side) < 0.12 ? "middle" : side > 0 ? "start" : "end", dy = y > 220 ? 16 : y < -220 ? 0 : 9;
    const [p, q, s, t] = [at(r - 12, mid - span / 2), at(R + 14, mid - span / 2), at(R + 14, mid + span / 2), at(r - 12, mid + span / 2)];
    const body = `<path class="hit" d="M${p}L${q}A${R + 14} ${R + 14} 0 0 1 ${s}L${t}A${r - 12} ${r - 12} 0 0 0 ${p}Z"/>` +
      ["base", "body", "shine"].map((c) => `<path class="wire ${c}" d="${turns}"/>`).join("") +
      `<text class="label" x="${x}" y="${y + dy}" text-anchor="${anchor}">${esc(a.name)}</text>`;
    return page ? `<a class="area" href="#area-${i + 1}">${body}</a>` : `<g class="area">${body}</g>`;
  }).join("\n");
  return `<svg class="ring" viewBox="-560 -428 1120 856" xmlns="http://www.w3.org/2000/svg">
<circle class="shadow" r="${TRACK}" cy="14" stroke-width="${w + 10}"/>
<circle class="core" r="${TRACK}" stroke-width="${w}"/>
<circle class="core-edge" r="${R - 5}"/><circle class="core-edge" r="${r + 5}"/>
${windings}
${page ? `<circle class="agent" r="17" cx="0" cy="${-TRACK}"/>` : ""}</svg>`;
}
