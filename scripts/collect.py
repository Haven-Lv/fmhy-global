from html.parser import HTMLParser
from pathlib import Path
import json
import re

out = {}


class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []

    def handle_starttag(self, tag, attrs):
        if tag not in (
            "area",
            "base",
            "br",
            "col",
            "embed",
            "hr",
            "img",
            "input",
            "link",
            "meta",
            "param",
            "source",
            "track",
            "wbr",
        ):
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in self.stack:
            while self.stack.pop() != tag:
                pass

    def handle_data(self, s):
        if "body" not in self.stack or any(
            t in self.stack
            for t in (
                "script",
                "style",
                "svg",
                "pre",
                "code",
                "kbd",
                "noscript",
                "select",
            )
        ):
            return
        if "a" in self.stack and "main" in self.stack and "li" in self.stack:
            return
        s = " ".join(s.replace("\u200b", "").replace("\u2060", "").split())
        s = re.sub("^[^a-zA-Z0-9]+", "", s).strip(" /,(-|")
        if not re.search("[a-zA-Z]{2}", s) or "://" in s or len(s) > 900:
            return
        out[s] = 1


base = Path("../upstream/docs/.vitepress/dist")
locale_dirs = {"zh", "ja", "ko", "es", "fr", "de"}
paths = sorted(
    (
        p.relative_to(base).as_posix()[:-5]
        for p in base.rglob("*.html")
        if p.name not in {"404.html", "sandbox.html"}
        and p.relative_to(base).parts[0] not in locale_dirs
    ),
    key=lambda name: (name.startswith("posts/"), name),
)
for name in paths:
    p = base / (name + ".html")

    if p.exists():
        Text().feed(p.read_text(encoding="utf8"))
for s in [
    "Search",
    "Search documentation",
    "Search docs",
    "Close search",
    "On this page",
    "Menu",
    "Back to top",
    "Return to top",
    "Previous page",
    "Next page",
    "Last updated",
    "Light",
    "Dark",
    "Appearance and themes",
    "No results for",
    "Show all sections",
    "All sections",
    "Reset search",
    "Recent searches",
    "to select",
    "to navigate",
    "to close",
    "Navigate",
    "Select",
    "Close",
    "Switch to Fuzzy Search",
    "Switch to Exact Search",
    "Search link URLs too",
    "No recent searches",
    "Search history",
    "Select a site",
    "Clear history",
    "Remove search",
    "Only search names and text",
    "Show only starred",
    "Show all",
    "New",
    "Original repository",
    "Unofficial translation",
]:
    out[s] = 1
Path("../extra.json").write_text(
    json.dumps(list(out), ensure_ascii=False), encoding="utf8"
)
print(len(out), "visible source strings")
