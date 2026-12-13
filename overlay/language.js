/* Translation layer only. VitePress owns routing, layout and resource links. */
const locales = ["zh", "ja", "ko"];
const pick = () => document.getElementById("fmhy-language");
const fallback = navigator.language.split("-")[0];
let language =
  localStorage.getItem("fmhy-global-language") ||
  localStorage.getItem("language") ||
  fallback;
if (!locales.includes(language)) language = "en";
const originals = new WeakMap();
const translated = new WeakMap();
const keys = new Map();
const reverse = new Map();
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
  if (!root.isConnected) return;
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
    !node.parentElement ||
    !/[a-zA-Z\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(node.data) ||
    node.parentElement.closest(ignored)
  )
    return;
  if (!originals.has(node) || node.data !== translated.get(node))
    originals.set(node, node.data);
  let output = localize(originals.get(node));
  if (
    language !== "en" &&
    node.parentElement.closest(".custom-block") &&
    node.parentElement.closest("p")?.querySelector("strong")?.textContent
  ) {
    const i = locales.indexOf(language),
      raw = originals.get(node).trim();
    if (
      raw === "It's" &&
      node.nextSibling?.nodeName === "STRONG" &&
      (
        originals.get(node.nextSibling.nextSibling) ||
        node.nextSibling.nextSibling?.textContent
      )?.includes("cloud-based AIs")
    )
      output = [
        "请",
        "個人情報や機密情報は、クラウド AI に",
        "개인 정보나 기밀 정보는 클라우드 AI에 ",
      ][i];
    if (
      raw === "never" &&
      (
        originals.get(node.parentElement.nextSibling) ||
        node.parentElement.nextSibling?.textContent
      )?.includes("cloud-based AIs")
    )
      output = ["不要", "決して", "절대 "][i];
    if (
      raw.startsWith(
        "a good idea to upload anything personal or confidential to cloud-based AIs",
      )
    )
      output = [
        "向云端 AI 上传个人信息或机密内容。许多服务会收集你的提示词，或将其用于训练模型。重视隐私时，建议在本地运行大语言模型。未注明必须注册的网站通常可免登录使用，但使用限制更多，可选模型也更少。",
        "アップロードしないでください。多くのサービスは入力内容を収集したり、モデルの学習に使ったりします。プライバシーを重視する場合は LLM をローカルで実行してください。登録必須と明記されていないサイトはログインなしでも使えますが、利用制限が厳しく、選べるモデルも少なくなります。",
        "업로드하지 마세요. 많은 서비스가 프롬프트를 수집하거나 모델 학습에 사용합니다. 개인정보 보호가 중요하다면 LLM을 로컬에서 실행하세요. 가입이 필수가 아닌 사이트는 로그인 없이도 이용할 수 있지만 사용 제한이 더 많고 선택할 수 있는 모델도 적습니다.",
      ][i];
  }
  translated.set(node, output);
  if (node.data !== output) node.data = output;
}
function refresh() {
  if (pick()) pick().value = language;
  document.documentElement.lang = language === "zh" ? "zh-Hans" : language;
  walk(document.body);
}
function extend(newDict) {
  for (const [k, t] of Object.entries(newDict)) {
    dict[k] = t;
    keys.set(k.toLowerCase(), k);
    for (const label of t) if (!reverse.has(label)) reverse.set(label, k);
  }
}
window.fmhyQuery = (q) => (language === "en" ? q : reverse.get(q.trim()) || q);
const observer = new MutationObserver((records) => {
  if (pick() && pick().value !== language) pick().value = language;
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
  language = e.target.value;
  localStorage.setItem("fmhy-global-language", language);
  refresh();
});
// A cached dictionary can load faster than the route bundle on reload.
// Keep the server-rendered English DOM intact until Vue has hydrated it.
async function init() {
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
  fetch("/updates")
    .then((r) => r.json())
    .then((changes) => {
      if (!Object.keys(changes).length) return;
      for (const page of Object.values(changes))
        if (page.dict) extend(page.dict);
      refresh();
      import("./live.js").then(({ install }) => install(changes, refresh));
    })
    .catch(() => {});
}
init().catch(console.error);
