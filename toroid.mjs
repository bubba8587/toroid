#!/usr/bin/env node
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, relative, sep } from "node:path";
import { ring } from "./site/ring.mjs";
import { mapPaths } from "./site/map.mjs";
import { agentMarkdown } from "./site/agent.mjs";
import { unmet } from "./site/rules.mjs";
import { STYLE } from "./site/picture.mjs";

const F = JSON.parse(readFileSync(new URL("framework.json", import.meta.url), "utf8"));
const USAGE = `toroid map [folder] [--files] [--svg file]
toroid agent [chain | chain.json]`;

function files(dir) {
  try { return execFileSync("git", ["-C", dir, "ls-files", "-z"], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }).split("\0").filter(Boolean); } catch { /* not a git folder: read it from disk */ }
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (/^(\.git|node_modules|target)$/.test(e.name) ? [] : walk(join(d, e.name))) : [relative(dir, join(d, e.name)).split(sep).join("/")]));
  return walk(dir);
}
function map(args) {
  const at = args.indexOf("--svg"), svg = at >= 0 ? args.splice(at, 2)[1] : null, all = args.includes("--files");
  const dir = args.find((a) => !a.startsWith("--")) ?? ".", own = join(dir, "toroid.json");
  const m = mapPaths(F, files(dir), existsSync(own) ? JSON.parse(readFileSync(own, "utf8")) : {});
  const most = Math.max(1, ...m.areas.map((a) => a.length));
  F.areas.forEach((a, i) => {
    const n = m.areas[i].length;
    console.log(`${a.name.padEnd(20)} ${String(n).padStart(6)}  ${"█".repeat(n ? Math.max(1, Math.round((Math.log2(n + 1) / Math.log2(most + 1)) * 30)) : 0)}`);
    if (all) for (const p of m.areas[i]) console.log(`    ${p}`);
  });
  if (m.rest.length) { console.log(`${"No area".padEnd(20)} ${String(m.rest.length).padStart(6)}`); if (all) for (const p of m.rest) console.log(`    ${p}`); }
  if (svg) writeFileSync(svg, ring(F.areas, { interactive: false, counts: m.areas.map((a) => a.length) }).replace(/(<svg[^>]*>)/, `$1${STYLE}`) + "\n");
}
function agent([which]) {
  if (!which) return console.log(F.chains.chains.map((c) => c.name).join("\n"));
  const c = existsSync(which) ? JSON.parse(readFileSync(which, "utf8")) : F.chains.chains.find((x) => x.name.toLowerCase().startsWith(which.toLowerCase()));
  if (!c) throw new Error(`No chain "${which}". The chains: ${F.chains.chains.map((x) => x.name).join("; ")}`);
  const steps = c.steps.map((s) => s[0].split(", "));
  steps.forEach((_, i) => { for (const [n, bound] of unmet(F, steps, i)) console.error(`${n}: ${bound}`); });
  process.stdout.write(agentMarkdown(F, c));
}
const [command, ...rest] = process.argv.slice(2);
try {
  if (command === "map") map(rest); else if (command === "agent") agent(rest); else { console.log(USAGE); process.exitCode = command ? 1 : 0; }
} catch (e) { console.error(e.message); process.exitCode = 1; }
