import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
  cpSync,
  readdirSync,
  lstatSync,
  existsSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";
import { cats, words } from "./catalog.js";
import {
  loadLocales,
  localeMeta,
  locales,
  rootLanguageRedirectTag,
  siteHost,
} from "../ci/core.mjs";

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
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
for (const p of readdirSync(source, { recursive: true })) {
  if (lstatSync(join(source, p)).isSymbolicLink())
    throw Error("No symlinks in build");
}
cpSync(source, target, { recursive: true });
cpSync("overlay/language.js", target + "/language.js");

const htmlPaths = [];
for (const name of readdirSync(target, { recursive: true })) {
  if (!name.endsWith(".html")) continue;
  const norm = name.replace(/\\/g, "/");
  const p = join(target, name);
  let html = read(p, "utf8");
  html = html.replace(
    /<meta name="(?:msvalidate\.01|google-site-verification|og:locale)"[^>]*>/g,
    "",
  );
  if (norm === "index.html") {
    if (!html.includes("</head>"))
      throw Error("Missing </head> in root index.html");
    html = html.replace("</head>", () => rootLanguageRedirectTag + "</head>");
  }
  html = html.replace(
    "</body>",
    '<script type="module" src="/language.js"></script></body>',
  );
  write(p, html);
  if (!/(^|\/)(404|sandbox)\.html$/.test(norm)) htmlPaths.push(norm);
}

// Build a standards-compliant multilingual sitemap.xml with full bidirectional
// xhtml:link hreflang alternates across all 7 languages + x-default.
const localePrefixRe = new RegExp(`^(${locales.join("|")})/`);
const toUrlPath = (htmlRel) => {
  if (htmlRel === "index.html") return "/";
  if (htmlRel.endsWith("/index.html")) return "/" + htmlRel.slice(0, -"index.html".length);
  return "/" + htmlRel.slice(0, -".html".length);
};
const escapeXml = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const groups = new Map();
for (const rel of htmlPaths) {
  const m = rel.match(localePrefixRe);
  const lang = m ? m[1] : "en";
  const baseRel = m ? rel.slice(m[0].length) : rel;
  if (!groups.has(baseRel)) groups.set(baseRel, new Map());
  groups.get(baseRel).set(lang, siteHost + toUrlPath(rel));
}

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
];
const sortedBases = [...groups.keys()].sort();
for (const baseRel of sortedBases) {
  const variants = groups.get(baseRel);
  const orderedLangs = ["en", ...locales].filter((l) => variants.has(l));
  const defaultHref = variants.get("en") || variants.get(orderedLangs[0]);
  const alternateTags = orderedLangs
    .map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${localeMeta[l].hreflang}" href="${escapeXml(variants.get(l))}" />`,
    )
    .concat(
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(defaultHref)}" />`,
    );
  for (const lang of orderedLangs) {
    xmlLines.push("  <url>");
    xmlLines.push(`    <loc>${escapeXml(variants.get(lang))}</loc>`);
    xmlLines.push(...alternateTags);
    xmlLines.push("  </url>");
  }
}
xmlLines.push("</urlset>");
write(join(target, "sitemap.xml"), xmlLines.join("\n") + "\n");

// Ensure robots.txt advertises the multilingual sitemap URL.
const robotsPath = join(target, "robots.txt");
const robotsSrc = existsSync(robotsPath)
  ? read(robotsPath, "utf8").replace(/\r\n/g, "\n").trimEnd()
  : "User-agent: *\nAllow: /";
const robotsCleaned = robotsSrc.replace(/^Sitemap:.*$/gim, "").trimEnd();
write(robotsPath, `${robotsCleaned}\nSitemap: ${siteHost}/sitemap.xml\n`);

write("dist/input.json", JSON.stringify({ pages, texts: [...texts] }));
console.log("Source texts:", texts.size, "Sitemap URLs:", htmlPaths.length);
