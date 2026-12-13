import { cats } from "./catalog.js";
const $ = (s) => document.querySelector(s),
  el = (tag, text, cls) => {
    const x = document.createElement(tag);
    if (text !== undefined) x.textContent = text;
    if (cls) x.className = cls;
    return x;
  };
const strings = {
  en: [
    "Explore the directory",
    "categories",
    "resources",
    "Search by name or use",
    "Categories",
    "All resources",
    "★ Picks",
    "Saved",
    "Show more",
    "No matches. Try another term or clear the filters.",
    "Source",
    "Independent index · Machine translations · Source",
    "Unsafe sites",
    "Save",
    "Remove",
    "Search results",
    "Loading failed. Reload to try again.",
  ],
  zh: [
    "发现全球资源",
    "个分类",
    "条资源",
    "搜索名称、工具或用途",
    "资源分类",
    "全部资源",
    "★ 推荐",
    "收藏",
    "加载更多",
    "没有匹配的资源，请尝试其他关键词或取消筛选。",
    "原文",
    "独立导航站，译文由 AI 生成。数据来自",
    "风险站点清单",
    "收藏",
    "取消收藏",
    "搜索结果",
    "加载失败，请刷新重试。",
  ],
  ja: [
    "世界のリソースを探す",
    "カテゴリー",
    "件",
    "サイト名や用途で検索",
    "カテゴリー",
    "すべて",
    "★ おすすめ",
    "保存済み",
    "さらに表示",
    "一致する項目がありません。条件を変更してください。",
    "原文",
    "非公式の機械翻訳版。出典",
    "危険なサイト",
    "保存",
    "保存を解除",
    "検索結果",
    "読み込みに失敗しました。再読み込みしてください。",
  ],
  ko: [
    "세계의 자료 둘러보기",
    "개 분류",
    "개 자료",
    "사이트, 도구 또는 설명 검색",
    "분류",
    "모든 자료",
    "★ 추천",
    "저장됨",
    "더 보기",
    "검색 결과가 없습니다. 필터를 변경하세요.",
    "원문",
    "비공식 기계 번역판. 출처",
    "위험한 사이트",
    "저장",
    "저장 취소",
    "검색 결과",
    "불러오지 못했습니다. 새로고침하세요.",
  ],
};
const lang = $("#lang"),
  query = $("#query"),
  mobile = $("#mobile"),
  star = $("#star"),
  saved = $("#saved"),
  more = $("#more");
const pref = localStorage.language || navigator.language.split("-")[0];
lang.value = Object.hasOwn(strings, pref) ? pref : "en";
let bookmarks = new Set(JSON.parse(localStorage.bookmarks || "[]")),
  key = "",
  picks = false,
  favs = false,
  limit = 50,
  records = [],
  dict = {},
  txt,
  idx;
const sectionUrl = (k, name) => {
  const hash = name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
  return "https://fmhy.net/" + k + "#" + encodeURIComponent(hash);
};
const tr = (s) => (idx < 0 ? s : dict[s]?.[idx] || s);
const link = (name, url) => {
  const a = el("a", name);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
};
let revisions = {};
function load(data) {
  revisions = Object.fromEntries(
    Object.entries(data).map(([k, d]) => [k, d.rev]),
  );
  dict = Object.assign(
    Object.create(null),
    ...Object.values(data).map((d) => d.dict),
  );
  records = [];
  for (const k in cats)
    for (const [section, links, d, featured] of data[k].rows) {
      const index = [
        section,
        d,
        cats[k],
        ...(dict[section] || []),
        ...(dict[d] || []),
        ...(dict[cats[k]] || []),
        ...links.flat(),
      ]
        .join(" ")
        .toLowerCase();
      records.push({ k, section, links, d, featured, index });
    }
  render();
}
function render() {
  const l = lang.value;
  txt = strings[l];
  idx = ["zh", "ja", "ko"].indexOf(l);
  document.documentElement.lang = l === "zh" ? "zh-Hans" : l;
  document.title = "FMHY Global · " + txt[0];
  for (const [id, i] of Object.entries({
    headline: 0,
    category: 4,
    star: 6,
    saved: 7,
    more: 8,
    credit: 11,
    warn: 12,
  }))
    $("#" + id).textContent = txt[i];
  query.placeholder = txt[3];
  query.setAttribute("aria-label", txt[3]);
  mobile.setAttribute("aria-label", txt[4]);
  $("#stats").textContent =
    Object.keys(cats).length +
    " " +
    txt[1] +
    "   /   " +
    records.length.toLocaleString(l) +
    " " +
    txt[2];
  const nav = $("nav");
  nav.replaceChildren();
  mobile.replaceChildren();
  const counts = {};
  for (const r of records) counts[r.k] = (counts[r.k] || 0) + 1;
  for (const k of ["", ...Object.keys(cats)]) {
    const name = k ? tr(cats[k]) : txt[5],
      n = k ? counts[k] : records.length;
    const b = el("button", name, k === key ? "on" : "");
    b.append(el("small", n));
    b.onclick = () => {
      key = k;
      limit = 50;
      render();
      if (document.querySelector("#results").getBoundingClientRect().top < 0)
        $("#results").scrollIntoView();
    };
    nav.append(b);
    mobile.add(new Option(name + " (" + n + ")", k));
  }
  mobile.value = key;
  results();
}
function results() {
  for (const [b, v] of [
    [star, picks],
    [saved, favs],
  ]) {
    b.classList.toggle("on", v);
    b.setAttribute("aria-pressed", v);
  }
  const q = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const found = records.filter(
    (r) =>
      (!key || key === r.k) &&
      (!picks || r.featured) &&
      (!favs || bookmarks.has(r.links[0][1])) &&
      q.every((t) => r.index.includes(t)),
  );
  const list = $("#list");
  list.replaceChildren();
  $("#title").textContent =
    (q.length ? txt[15] : key ? tr(cats[key]) : txt[5]) +
    " (" +
    found.length.toLocaleString() +
    ")";
  if (!found.length) list.append(el("p", txt[9]));
  let previous = "";
  for (const r of found.slice(0, limit)) {
    const { k, section, links, d, featured } = r;
    if (previous !== k + section) {
      const g = el("div", tr(section), "group");
      g.title = section;
      g.append(
        link(tr(cats[k]) + " · " + txt[10] + " ↗", sectionUrl(k, section)),
      );
      if (revisions[k]) g.lastChild.title = revisions[k].slice(0, 8);
      list.append(g);
      previous = k + section;
    }
    const row = el("article"),
      body = el("div");
    if (featured) body.append(el("b", "★"));
    for (const [name, url] of links) body.append(link(name, url));
    if (d) {
      const p = el("p", tr(d));
      p.title = d;
      body.append(p);
    }
    const url = links[0][1],
      b = el("button"),
      has = bookmarks.has(url);
    b.title = txt[has ? 14 : 13];
    b.setAttribute("aria-label", b.title + " " + links[0][0]);
    b.classList.toggle("on", has);
    b.innerHTML =
      '<svg width="19" height="20" viewBox="0 0 20 22"><path d="M4 3H16V19L10 15L4 19Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="' +
      (has ? "currentColor" : "none") +
      '"/></svg>';
    b.onclick = () => {
      if (has) bookmarks.delete(url);
      else bookmarks.add(url);
      localStorage.bookmarks = JSON.stringify([...bookmarks]);
      results();
    };
    row.append(body, b);
    list.append(row);
  }
  more.hidden = limit >= found.length;
}
lang.onchange = () => {
  localStorage.language = lang.value;
  render();
};
query.oninput = () => {
  limit = 50;
  results();
};
star.onclick = () => {
  picks = !picks;
  limit = 50;
  results();
};
saved.onclick = () => {
  favs = !favs;
  limit = 50;
  results();
};
mobile.onchange = () => {
  key = mobile.value;
  limit = 50;
  render();
};
more.onclick = () => {
  limit += 50;
  results();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && e.target !== query) {
    e.preventDefault();
    query.focus();
  }
});
try {
  const base = await (await fetch("/index.json")).json();
  const commits = [...new Set(Object.values(base).map((page) => page.rev))];
  const rev = commits[0];
  if (/^[a-f0-9]{40}$/.test(rev)) {
    const a = link(
      rev.slice(0, 8),
      "https://github.com/fmhy/edit/commit/" + rev,
    );
    $("footer").append(" · ", a);
  }
  load(base);
  fetch("/updates")
    .then((r) => r.json())
    .then((changes) => {
      if (Object.keys(changes).length) {
        load({ ...base, ...changes });
        $("footer a:last-child").hidden = true;
      }
    })
    .catch(() => {});
} catch {
  $("#stats").textContent = strings[lang.value][16];
}
