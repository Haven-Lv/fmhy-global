import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { locales, loadLocales, applyLocales } from "../ci/core.mjs";
const rows = (file) =>
  Object.fromEntries(
    read(file, "utf8")
      .trim()
      .split(/\r?\n/)
      .map((l) => JSON.parse(l)),
  );
const overrides = loadLocales("locales");
const base = rows("../cache.jsonl");
const eu = rows("../europe.jsonl");
const allKeys = new Set([
  ...Object.keys(base),
  ...Object.values(overrides).flatMap((table) => Object.keys(table)),
]);
const words = [...allKeys].sort();
const dict = {};
const missing = [];
for (const k of words) {
  const row = [
    ...(base[k]?.length === 3 ? base[k] : [null, null, null]),
    ...(eu[k]?.length === 3 ? eu[k] : [null, null, null]),
  ];
  locales.forEach((lang, index) => {
    if (overrides[lang]?.[k]) row[index] = overrides[lang][k];
  });
  if (row.some((v) => !v)) {
    missing.push(k);
    dict[k] = row.map((v) => v || k);
  } else {
    dict[k] = row;
  }
}
applyLocales(dict, overrides);
console.log("Local seed:", words.length - missing.length, "/", words.length);
if (missing.length && !process.env.PREVIEW)
  throw Error("Incomplete translations");
write("release/translations.json", JSON.stringify(dict));
if (!missing.length) {
  mkdirSync("../memory", { recursive: true });
  write("../memory/dictionary.json", JSON.stringify(dict, null, 1) + "\n");
}
