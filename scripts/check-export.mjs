// Checks the GitHub Pages static export in ./out: expected pages exist and
// every root-relative URL in the HTML carries the basePath exactly once.
// Run after a build with GITHUB_ACTIONS=true (as in CI), which enables the basePath.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const BASE = "/web-ops-portfolio";
const OUT = "out";
const errors = [];

for (const f of ["next.config.js", "next.config.mjs", "next.config.cjs"]) {
  if (existsSync(f)) errors.push(`${f} exists and would override next.config.ts`);
}

const slugs = [...readFileSync("data/caseStudies.ts", "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
if (!slugs.length) errors.push("no case study slugs found in data/caseStudies.ts");
const pages = ["index.html", "partner/index.html", ...slugs.map((s) => `case-studies/${s}/index.html`)];
for (const p of pages) if (!existsSync(join(OUT, p))) errors.push(`missing page: ${p}`);

const htmlFiles = readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith(".html"));
let refs = 0;
for (const file of htmlFiles) {
  const html = readFileSync(join(OUT, file), "utf8");
  for (const [, attr, value] of html.matchAll(/\s(href|src|srcSet|srcset|content)="([^"]*)"/g)) {
    const urls = /srcset/i.test(attr) ? value.split(",").map((s) => s.trim().split(/\s+/)[0]) : [value];
    for (const raw of urls) {
      const url = raw.replaceAll("&amp;", "&");
      if (!url.startsWith("/") || url.startsWith("//")) continue; // external, relative, hash-only
      refs++;
      if (url.startsWith(`${BASE}${BASE}`)) errors.push(`${file}: double basePath: ${url}`);
      else if (url !== BASE && !url.startsWith(`${BASE}/`)) errors.push(`${file}: missing basePath: ${url}`);
      else {
        const path = decodeURI(url.slice(BASE.length).split(/[?#]/)[0]) || "/";
        const target = join(OUT, path, path.endsWith("/") ? "index.html" : "");
        if (!existsSync(target)) errors.push(`${file}: broken link: ${url}`);
      }
    }
  }
}

console.log(`checked ${pages.length} pages, ${htmlFiles.length} html files, ${refs} root-relative refs`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
