import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
  cpSync,
  readdirSync,
  lstatSync,
} from "node:fs";
import { join } from "node:path";
import { cats, words } from "./catalog.js";
import { loadLocales } from "../ci/core.mjs";
const json = (p) => JSON.parse(read(p, "utf8"));
const source = "../upstream/docs/.vitepress/dist";
const target = "release";
const pages = {};
const texts = new Set(
  Object.values(loadLocales("locales")).flatMap((table) => Object.keys(table)),
);
for (const key in cats) {
  const page = json("dist/data/" + key + ".json");
  if (page.rows.length < 50) throw Error("Missing resources: " + key);
  pages[key] = page.rows.length;
  for (const t of words(key, page.rows)) texts.add(t);
}
for (const t of json("../extra.json")) texts.add(t);
mkdirSync(target, { recursive: true });
for (const p of readdirSync(source, { recursive: true })) {
  if (lstatSync(join(source, p)).isSymbolicLink())
    throw Error("No symlinks in build");
}
cpSync(source, target, { recursive: true });
cpSync("overlay/language.js", target + "/language.js");
for (const name of readdirSync(target, { recursive: true })) {
  if (!name.endsWith(".html")) continue;
  const p = join(target, name);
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
write("dist/input.json", JSON.stringify({ pages, texts: [...texts] }));
console.log("Source texts:", texts.size);
