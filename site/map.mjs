// Which area a file belongs to, read from its path. The first pattern that fits wins, and a project's
// own toroid.json ({ "Docs": ["notes/**"] }) is read before any of these.
const SKIP = /(^|\/)(\.git|node_modules|target|dist|out|coverage|\.next|\.venv|venv|__pycache__|\.DS_Store)(\/|$)/;
const GUESS = [
  ["Playbook", /(^|\/)agents\/[^/]+\.md$|(^|\/)(\.claude|\.cursor|\.codex|\.gemini|skills|playbooks?|\.husky)\/|(^|\/)(CLAUDE|AGENTS|GEMINI|CONTRIBUTING|CODE_OF_CONDUCT|GOVERNANCE)(\.\w+)?$|(^|\/)(CODEOWNERS|\.cursorrules|copilot-instructions\.md)$/i],
  ["Decisions", /(^|\/)(decisions?|adrs?|decision-records?)\//i],
  ["Tests", /(^|\/)(tests?|__tests__|__mocks__|e2e|fixtures|testdata|bench(es|marks?)?|cypress|playwright)\/|[._-](test|spec|bench)\.\w+$|_test\.\w+$|(^|\/)test_[^/]+\.py$|(^|\/)(vitest|jest|playwright|cypress)\.config/i],
  ["Audit", /(^|\/)(audits?|security)\/|(^|\/)SECURITY(\.\w+)?$/i],
  ["Queue", /(^|\/)(backlog|queue|todos?|roadmap|issues?)\/|(^|\/)(TODO|BACKLOG|ROADMAP|DEFERRALS|KNOWN_ISSUES)(\.\w+)?$|(^|\/)\.github\/ISSUE_TEMPLATE|[-_](plan|roadmap|backlog)\.md$/i],
  ["Specs", /(^|\/)(specs?|specifications?|rfcs?|schemas?|architecture)\/|(^|\/)(SPEC|DESIGN|ARCHITECTURE)(\.\w+)?$|(openapi|swagger)[^/]*\.(ya?ml|json)$|\.(proto|graphql|schema\.json)$/i],
  ["Dependencies", /(^|\/)(vendor|third[-_]party|deps)\/|(^|\/)(package(-lock)?\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-(lock|workspace)\.yaml|bun\.lockb?|Cargo\.(toml|lock)|go\.(mod|sum)|requirements[^/]*\.txt|pyproject\.toml|poetry\.lock|uv\.lock|Pipfile(\.lock)?|Gemfile(\.lock)?|composer\.(json|lock)|pom\.xml|build\.gradle(\.kts)?|renovate\.json|\.npmrc)$|(^|\/)\.github\/dependabot/i],
  ["Builds and releases", /(^|\/)(\.github|\.gitlab|\.circleci|release-notes?|changelogs?)\/|(^|\/)(CHANGELOG|CHANGES|RELEASES?|NEWS)(\.\w+)?$|release-notes[^/]*$|(^|\/)(Dockerfile[^/]*|docker-compose[^/]*|Makefile|CMakeLists\.txt|Jenkinsfile|vercel\.json|netlify\.toml|\.gitlab-ci\.yml|build\.(rs|mjs|js|ts|sh)|rust-toolchain[^/]*|tsconfig[^/]*\.json|\.nvmrc)$|(^|\/)(vite|webpack|rollup|esbuild|babel|next|turbo|tsup)\.(config\.\w+|json)$/i],
  ["Tools/scripts", /(^|\/)(scripts?|tools?|bin|hack|devtools|generators?)\//i],
  ["Pure Visuals", /(^|\/)(styles?|themes?|icons?|fonts?|images?|img)\/|\.(css|scss|sass|less|styl|svg|png|jpe?g|gif|webp|ico|avif|woff2?|ttf|otf)$/i],
  ["UX/User Flow", /(^|\/)(components?|pages|screens|views|layouts?|locales?|i18n|templates?|public)\/|\.(tsx|jsx|vue|svelte|astro|html?|xib|storyboard|strings)$/i],
  ["Docs", /(^|\/)docs?\/|\.(md|mdx|rst|adoc|txt|pdf)$|(^|\/)(README|LICENSE|LICENCE|NOTICE|AUTHORS)[^/]*$/i],
  ["Functional code", /\.(m?[jt]s|c[jt]s|rs|py|go|rb|java|kts?|swift|c|cc|cpp|cxx|h|hpp|cs|php|scala|clj|cljs|ex|exs|erl|hs|ml|lua|dart|jl|r|sql|wasm|zig|nim|sol|m|mm|sh)$/i],
];
const glob = (g) => new RegExp("^" + g.replace(/[.+^${}()|[\]\\?]/g, "\\$&").replace(/\*\*\/?|\*/g, (m) => (m === "*" ? "[^/]*" : ".*")) + "$");

/** Sorts `paths` into the areas: `{ areas: [[path…]…], rest: [path…] }`. */
export function mapPaths(F, paths, own = {}) {
  const names = F.areas.map((a) => a.name);
  const mineFirst = Object.entries(own).filter(([name, globs]) => names.includes(name) && Array.isArray(globs)).flatMap(([name, globs]) => globs.map((g) => [name, glob(String(g))]));
  const out = { areas: names.map(() => []), rest: [] };
  for (const p of [...paths].sort()) {
    if (SKIP.test(p)) continue;
    const hit = [...mineFirst, ...GUESS].find(([, re]) => re.test(p));
    (hit ? out.areas[names.indexOf(hit[0])] : out.rest).push(p);
  }
  return out;
}
