import { readFileSync as read, writeFileSync as write, cpSync } from "node:fs";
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
cpSync("web", "dist", { recursive: true });
cpSync("catalog.js", "dist/catalog.js");
let arcs = "";
for (let i = 0; i < 9; i++)
  arcs +=
    '<ellipse rx="' +
    (Math.sin((i * Math.PI) / 18) * 168 + 0.2) +
    '" ry="168"/>';
for (let i = 1; i < 14; i++) {
  let a = (i * Math.PI) / 14;
  arcs +=
    '<ellipse cy="' +
    Math.cos(a) * 165 +
    '" rx="' +
    Math.sin(a) * 168 +
    '" ry="' +
    Math.sin(a) * 24 +
    '"/>';
}
write(
  "dist/world.svg",
  `<svg width="480" height="480" viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg">
<defs><radialGradient id="sea" cx="70%" cy="23%" r="80%"><stop stop-color="#5cd3ff"/><stop offset=".6" stop-color="#3087f9"/><stop offset="1" stop-color="#173dbb"/></radialGradient></defs>
<g transform="translate(240 240) rotate(-25)">
<ellipse rx="252" ry="65" fill="none" stroke="#94e6ff" stroke-width="2"/>
<circle r="168" fill="url(#sea)"/>
<g stroke="#b8efff" opacity=".52" fill="none">${arcs}<circle r="168"/></g>
<path d="M-252 0A252 65 0 0 0 252 0" stroke="white" stroke-width="3" fill="none"/>
<circle cx="-179" cy="46" r="9" fill="#ffce59"/><circle cx="105" cy="59" r="6" fill="white"/>
<path fill="#ffe486" d="M-150 -142l5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/>
</g></svg>`,
);
