/* Refresh the upstream lists only when a newer translated revision exists.
   The page skeleton, anchors and interactive components stay with VitePress. */
function lists(doc) {
  const result = new Map();
  let section = "",
    number = 0;
  for (const node of doc.querySelectorAll(".vp-doc > div > :is(h2,h3,h4,ul)")) {
    if (node.tagName !== "UL") {
      section = node.id;
      number = 0;
      continue;
    }
    if (section) result.set(section + "-" + number++, node);
  }
  return result;
}
const tags = new Set([
  "UL",
  "LI",
  "SPAN",
  "A",
  "EM",
  "STRONG",
  "B",
  "I",
  "BR",
  "S",
  "CODE",
  "SMALL",
  "DEL",
  "MARK",
  "SUP",
  "SUB",
]);
function copySafe(node) {
  if (node.nodeType === Node.TEXT_NODE)
    return document.createTextNode(node.data);
  if (node.nodeType === Node.COMMENT_NODE) return document.createComment("");
  if (!tags.has(node.tagName)) throw Error("New upstream component");
  const output = document.createElement(node.localName);
  if (node.tagName === "A") {
    const url = new URL(node.getAttribute("href"), location.origin);
    if (!["http:", "https:"].includes(url.protocol))
      throw Error("Unsupported URL");
    output.href = url.href;
    if (url.origin !== location.origin) {
      output.target = "_blank";
      output.rel = "noopener noreferrer";
    }
  }
  for (const k of ["title", "aria-label", "alt"])
    if (node.hasAttribute(k)) output.setAttribute(k, node.getAttribute(k));
  for (const cls of node.classList)
    if (/^(starred|new-badge|i-[a-z0-9:-]+)$/.test(cls))
      output.classList.add(cls);
  for (const child of node.childNodes) output.append(copySafe(child));
  return output;
}
export function install(changes, refresh) {
  const seen = new WeakSet();
  async function visit() {
    const key = location.pathname.slice(1).replace(/\.html$/, "");
    const page = document.querySelector(".vp-doc._" + CSS.escape(key));
    if (!page || !Object.hasOwn(changes, key) || seen.has(page)) return;
    seen.add(page);
    const res = await fetch("/updates/" + key);
    if (!res.ok || !page.isConnected) return;
    const source = document.createElement("template");
    source.innerHTML = await res.text();
    if (
      !page.isConnected ||
      !source.content.querySelector(
        'a[href="https://github.com/fmhy/edit/commit/' +
          changes[key].rev +
          '"]',
      )
    )
      return;
    const fresh = lists(source.content);
    for (const [id, old] of lists(document)) {
      const next = fresh.get(id);
      if (
        !next ||
        old.querySelector("button,[data-note-id],.critical-badge") ||
        next.querySelector("button,[data-note-id],.critical-badge")
      )
        continue;
      const urls = (n) =>
        Array.from(n.querySelectorAll("a"), (a) => a.getAttribute("href")).join(
          "\n",
        );
      if (urls(old) === urls(next)) continue;
      try {
        old.replaceChildren(...copySafe(next).childNodes);
      } catch {
        /* Preserve unfamiliar upstream markup. */
      }
    }
    refresh();
  }
  const check = () => visit().catch(() => {});
  new MutationObserver(check).observe(document.body, {
    childList: true,
    subtree: true,
  });
  check();
}
