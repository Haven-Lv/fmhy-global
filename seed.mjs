import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
const rows = (file) =>
  Object.fromEntries(
    read(file, "utf8")
      .trim()
      .split(/\r?\n/)
      .map((l) => JSON.parse(l)),
  );
const base = {
  ...rows("../cache.jsonl"),
  ...JSON.parse(read("ui.json", "utf8")),
};
const eu = {
  ...rows("../europe.jsonl"),
  ...JSON.parse(read("ui-europe.json", "utf8")),
};
const words = Object.keys(base).sort();
const missing = words.filter(
  (k) => eu[k]?.length !== 3 || base[k]?.length !== 3,
);
console.log("Local seed:", words.length - missing.length, "/", words.length);
if (missing.length && !process.env.PREVIEW)
  throw Error("Incomplete translations");
const dict = Object.fromEntries(
  words.map((k) => [k, [...base[k], ...(eu[k] || [k, k, k])]]),
);
for (const [k, zh] of Object.entries(JSON.parse(read("zh.json", "utf8"))))
  if (dict[k]) dict[k][0] = zh;
write("release/translations.json", JSON.stringify(dict));
if (!missing.length) {
  mkdirSync("../memory", { recursive: true });
  write("../memory/dictionary.json", JSON.stringify(dict, null, 1) + "\n");
}
