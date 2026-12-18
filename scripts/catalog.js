export const cats = {
  ai: "Artificial intelligence",
  educational: "Education",
  "developer-tools": "Developer tools",
  reading: "Books and comics",
  video: "Film and television",
  audio: "Music and podcasts",
  gaming: "Games",
  privacy: "Privacy and ad blocking",
  mobile: "Android and iOS",
  "linux-macos": "Linux and macOS",
  downloading: "Downloads",
  torrenting: "Torrents",
  "non-english": "Languages",
  misc: "Miscellaneous",
  "system-tools": "System tools",
  "file-tools": "File tools",
  "internet-tools": "Internet tools",
  "social-media-tools": "Social media tools",
  "text-tools": "Text tools",
  "gaming-tools": "Gaming tools",
  "image-tools": "Image tools",
  "video-tools": "Video tools",
};
const clean = (s) =>
  s
    .replace(/[\u200b\u2060*~`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
export function parse(md, cat) {
  let section = cats[cat],
    rows = [];
  for (const line of md.split("\n")) {
    if (/^#+ /.test(line)) {
      section = clean(
        line.replace(/^#+\s*[►▷]?/, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      );
      continue;
    }
    if (!/^\s*[-*] /.test(line)) continue;
    let matches = [
      ...line.matchAll(
        /\[([^\]]+)\]\((https?:\/\/[^\s()]+(?:\([^()]*\)[^\s()]*)*)\)/gi,
      ),
    ];
    if (!matches.length) continue;
    let links = matches
      .map((m) => [clean(m[1]), m[2]])
      .filter(([n, u]) => n && URL.canParse(u));
    if (!links.length) continue;
    let desc = clean(
      line
        .slice(matches[0].index + matches[0][0].length)
        .split(/ - /)
        .slice(1)
        .join(" - ")
        .split("[")[0]
        .replace(/[\s,/(|*-]+$/, ""),
    );
    if (desc.length > 200 || /https?:|\]|<|>/.test(desc)) desc = "";
    rows.push([section, links, desc, line.includes("⭐") ? 1 : 0]);
  }
  return rows;
}
export const words = (key, rows) =>
  [...new Set([cats[key], ...rows.flatMap((r) => [r[0], r[2]])])].filter(
    Boolean,
  );
