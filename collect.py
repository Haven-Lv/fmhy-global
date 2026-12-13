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
paths = [
    "index",
    "ai",
    "beginners-guide",
    "other/FAQ",
    "privacy",
    "developer-tools",
    "audio",
    "reading",
    "mobile",
    "video",
    "educational",
    "linux-macos",
    "gaming",
    "torrenting",
    "misc",
    "downloading",
    "non-english",
    "image-tools",
    "video-tools",
    "text-tools",
    "file-tools",
    "system-tools",
    "gaming-tools",
    "social-media-tools",
    "internet-tools",
]
paths += [
    "other/backups",
    "other/contributing",
    "other/discord",
    "other/selfhosting",
    "other/wallpapers",
    "posts",
    "feedback",
    "unsafe",
    "storage",
    "recently-removed",
    "startpage",
]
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
cache = Path("../cache.jsonl")
db = (
    dict(json.loads(line) for line in cache.read_text(encoding="utf8").splitlines())
    if cache.exists()
    else {}
)
missing = [x for x in out if x not in db]
print(len(out), len(missing), sum(map(len, missing)))

Path("../extra.json").write_text(
    json.dumps(missing, ensure_ascii=False), encoding="utf8"
)
