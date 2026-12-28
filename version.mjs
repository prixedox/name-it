// Lists the files of the app and their common hash, for the offline copy. Run before each release: node version.mjs
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const root = new URL(".", import.meta.url);
const read = (f) => readFileSync(new URL(f, root));
export function current() {
  const inside = (dir) => readdirSync(new URL(`${dir}/`, root), { recursive: true }).map((f) => `${dir}/${f}`).filter((f) => /\.\w+$/.test(f));
  const files = ["index.html", "style.css", "app.js", "start.js", "setup.js", "core.js", "demos.js", "demos-more.js", "manifest.webmanifest", ...["data", "fonts", "icons"].flatMap(inside)].sort();
  const hash = createHash("sha256"); for (const f of files) hash.update(f).update(read(f));
  return { version: hash.digest("hex").slice(0, 12), files };
}
export const apply = (sw, { version, files }) => sw.replace(/^const VERSION = .*$/m, `const VERSION = "${version}";`).replace(/^const FILES = .*$/m, `const FILES = ${JSON.stringify(files)};`);
if (process.argv[1] === new URL(import.meta.url).pathname) writeFileSync(new URL("sw.js", root), apply(read("sw.js").toString(), current()));
