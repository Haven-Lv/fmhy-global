import {
  readFileSync as read,
  writeFileSync as write,
  cpSync,
  readdirSync,
  mkdirSync,
} from "node:fs";
import { cats, words } from "./catalog.js";
const cache = Object.fromEntries(
  read("../cache.jsonl", "utf8")
    .trim()
    .split(/\r?\n/)
    .map((s) => JSON.parse(s)),
);
const base = {},
  missing = new Set();
for (let key in cats) {
  const path = "dist/data/" + key + ".json";
  const d = JSON.parse(read(path));
  const labels = words(key, d.rows);
  for (const s of labels) if (!Object.hasOwn(cache, s)) missing.add(s);
  d.dict = Object.fromEntries(
    labels.filter((s) => Object.hasOwn(cache, s)).map((s) => [s, cache[s]]),
  );
  write(path, JSON.stringify(d));
  base[key] = d;
}
console.log("Translated", Object.keys(cache).length, "Remaining", missing.size);
write("dist/index.json", JSON.stringify(base));

const site = "release";
const source = "../upstream/docs/.vitepress/dist";
mkdirSync(site, { recursive: true });
cpSync(source, site, { recursive: true });
cpSync("overlay", site, { recursive: true });
cpSync("dist/data", site + "/data", { recursive: true });
cpSync("catalog.js", site + "/catalog.js");
const labels = { ...cache, ...JSON.parse(read("ui.json", "utf8")) };
write(site + "/translations.json", JSON.stringify(labels));
for (const name of readdirSync(site, { recursive: true })) {
  if (!name.endsWith(".html")) continue;
  const p = site + "/" + name;
  let html = read(p, "utf8");
  html = html.replace(
    /<meta name="(?:msvalidate\.01|google-site-verification)"[^>]*>/g,
    "",
  );
  html = html.replace(
    "</body>",
    '<script type="module" src="/language.js"></script></body>',
  );
  write(p, html);
}
