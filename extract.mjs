import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { cats, parse } from "./catalog.js";
import { execFileSync } from "node:child_process";
let rev = execFileSync("git", ["-C", "../upstream", "rev-parse", "HEAD"], {
  encoding: "utf8",
}).trim();
mkdirSync("dist/data", { recursive: true });
let sections = [],
  descs = [],
  count = 0;
for (let key in cats) {
  let rows = parse(
    readFileSync("../upstream/docs/" + key + ".md", "utf8"),
    key,
  );
  sections.push(cats[key], ...rows.map((r) => r[0]));
  descs.push(...rows.map((r) => r[2]));
  count += rows.length;
  writeFileSync("dist/data/" + key + ".json", JSON.stringify({ rev, rows }));
}
let items = [...new Set([...sections, ...descs].filter(Boolean))];
writeFileSync("../words.json", JSON.stringify(items));
console.log(count, new Set(sections).size, items.length, items.join("").length);
