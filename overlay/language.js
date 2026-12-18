/* Route-aware language switcher + dynamic UI fallback layer. */
const locales = ["zh", "ja", "ko", "es", "fr", "de"];
const localeRe = /^\/(zh|ja|ko|es|fr|de)(?=\/|$)/;
const pick = () => document.getElementById("fmhy-language");
const detectRouteLanguage = (pathname = location.pathname) => {
  const m = pathname.match(localeRe);
  return m ? m[1] : "en";
};
let language = detectRouteLanguage();
const originals = new WeakMap();
const translated = new WeakMap();
const keys = new Map();
const dict = Object.create(null);
const fixed = new Set([
  "FMHY",
  "FMHY Global",
  "freemediaheckyeah",
  "Discord",
  "GitHub",
  "SearXNG",
  "SafeGuard",
  "AMOLED",
  "Ctrl",
  "K",
]);
const ignored =
  'script,style,textarea,option,select,pre,code,kbd,svg,math,[contenteditable],.vp-doc li a[href^="http"]';
const clean = (s) =>
  s
    .replace(/[\u200b\u2060]/g, "")
    .trim()
    .replace(/\s+/g, " ");

function targetPathFor(nextLang, pathname = location.pathname) {
  const stripped = pathname.replace(localeRe, "") || "/";
  const normalized = stripped.startsWith("/") ? stripped : "/" + stripped;
  if (nextLang === "en") return normalized;
  return normalized === "/" ? "/" + nextLang + "/" : "/" + nextLang + normalized;
}

function localize(value) {
  if (language === "en" || !value) return value;
  const main = clean(value);
  if (!main || fixed.has(main)) return value;
  const count = main.match(/^Showing (\d+) of (\d+\+?) matches$/);
  if (count)
    return [
      `已显示 ${count[1]} 条，共 ${count[2]} 条匹配结果`,
      `${count[2]} 件中 ${count[1]} 件を表示`,
      `검색 결과 ${count[2]}개 중 ${count[1]}개 표시`,
      `Mostrando ${count[1]} de ${count[2]} resultados`,
      `${count[1]} résultats sur ${count[2]}`,
      `${count[1]} von ${count[2]} Treffern`,
    ][locales.indexOf(language)];
  const prefix = main.match(/^[^a-zA-Z0-9]+/u)?.[0] || "";
  const text = main.slice(prefix.length).replace(/[ /,(|\-]+$/, "");
  if (!text || fixed.has(text)) return value;
  const key = Object.hasOwn(dict, main)
    ? main
    : Object.hasOwn(dict, text)
      ? text
      : keys.get(text.toLowerCase());
  const output = key ? dict[key]?.[locales.indexOf(language)] : null;
  if (output == null) return value;
  const replacement =
    key === main
      ? output
      : prefix + output + main.slice(prefix.length + text.length);
  return value.replace(value.trim(), () => replacement);
}

function walk(root) {
  if (!root.isConnected || language === "en") return;
  if (root.nodeType === 3) {
    update(root);
    return;
  }
  if (root.nodeType !== 1) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) update(walker.currentNode);
  for (const input of root.querySelectorAll("input[placeholder]")) {
    if (!input.dataset.originalPlaceholder)
      input.dataset.originalPlaceholder = input.placeholder;
    const text = localize(input.dataset.originalPlaceholder);
    if (text !== input.placeholder) input.placeholder = text;
  }
}

function update(node) {
  if (
    language === "en" ||
    !node.parentElement ||
    !/[a-zA-Z]/.test(node.data) ||
    node.parentElement.closest(ignored)
  )
    return;
  if (!originals.has(node) || node.data !== translated.get(node))
    originals.set(node, node.data);
  const output = localize(originals.get(node));
  translated.set(node, output);
  if (node.data !== output) node.data = output;
}

function syncPicker() {
  language = detectRouteLanguage();
  if (pick() && pick().value !== language) pick().value = language;
}

function refresh() {
  syncPicker();
  if (language !== "en") walk(document.body);
}

function extend(newDict) {
  for (const [k, t] of Object.entries(newDict)) {
    dict[k] = t;
    keys.set(k.toLowerCase(), k);
  }
}

const observer = new MutationObserver((records) => {
  syncPicker();
  if (language === "en") return;
  for (const record of records) {
    if (
      record.type === "characterData" &&
      record.target.data !== translated.get(record.target)
    )
      update(record.target);
    for (const n of record.addedNodes) walk(n);
  }
});

document.addEventListener("change", (e) => {
  if (e.target !== pick()) return;
  const nextLang = e.target.value;
  try {
    localStorage.setItem("fmhy-global-language", nextLang);
  } catch {}
  if (nextLang === detectRouteLanguage()) return;
  const nextUrl = targetPathFor(nextLang) + location.search + location.hash;
  location.assign(nextUrl);
});

window.addEventListener("popstate", syncPicker);

async function init() {
  syncPicker();
  if (language === "en") return;
  const labels = await fetch("/translations.json").then((r) => r.json());
  const root = document.getElementById("app");
  const deadline = performance.now() + 20000;
  while (root && !root.__vue_app__ && performance.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
  extend(labels);
  refresh();
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
  });
}
init().catch(console.error);
