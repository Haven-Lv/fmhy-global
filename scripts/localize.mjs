import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { applyLocales, loadLocales, localeMeta, locales } from "../ci/core.mjs";

const upstreamDocs = "../upstream/docs";
const memoryDictPath = "../memory/dictionary.json";
const localeSet = new Set(locales);

const fixedTerms = new Set([
  "FMHY",
  "FMHY Global",
  "freemediaheckyeah",
  "Discord",
  "GitHub",
  "GitLab",
  "Source Code",
  "Telegram",
  "Subreddit",
  "Reddit",
  "X",
  "Mastodon",
  "BlueSky",
  "Tor",
  ".onion",
  "SearXNG",
  "SafeGuard",
  "AMOLED",
  "Ctrl",
  "K",
  "Windows",
  "Mac",
  "macOS",
  "Linux",
  "Android",
  "iOS",
  "Web",
  "Docker",
]);

const aiCloudPrivacyNote = {
  zh: "请**不要**向云端 AI 上传个人信息或机密内容。许多服务会收集你的提示词，或将其用于训练模型。重视隐私时，建议在本地运行大语言模型。未注明必须注册的网站通常可免登录使用，但使用限制更多，可选模型也更少。",
  ja: "個人情報や機密情報は、クラウド AI に**決して**アップロードしないでください。多くのサービスは入力内容を収集したり、モデルの学習に使ったりします。プライバシーを重視する場合は LLM をローカルで実行してください。登録必須と明記されていないサイトはログインなしでも使えますが、利用制限が厳しく、選べるモデルも少なくなります。",
  ko: "개인 정보나 기밀 정보는 클라우드 AI에 **절대** 업로드하지 마세요. 많은 서비스가 프롬프트를 수집하거나 모델 학습에 사용합니다. 개인정보 보호가 중요하다면 LLM을 로컬에서 실행하세요. 가입이 필수가 아닌 사이트는 로그인 없이도 이용할 수 있지만 사용 제한이 더 많고 선택할 수 있는 모델도 적습니다。",
};

const cleanKey = (s) =>
  s
    .replace(/[\u200b\u2060]/g, "")
    .trim()
    .replace(/\s+/g, " ");

// Mirrors VitePress / @mdit-vue/shared slugify closely so translated headings
// keep the exact English fragment IDs (e.g. #official-model-sites, #audio-tools).
export function slugifyHeading(str) {
  return str
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u200b\u2060]/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/[^\p{L}\p{N}\s_-]+/gu, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

export function createTranslator(dict) {
  const lower = new Map();
  for (const k of Object.keys(dict)) {
    const lk = k.toLowerCase();
    if (!lower.has(lk)) lower.set(lk, k);
  }
  return function tr(langIndex, raw) {
    if (!raw || typeof raw !== "string") return raw;
    const trimmed = cleanKey(raw);
    if (!trimmed || fixedTerms.has(trimmed)) return raw;
    const prefix = trimmed.match(/^[^a-zA-Z0-9]+/u)?.[0] || "";
    const core = trimmed.slice(prefix.length).replace(/[ /,(|\-]+$/, "");
    if (!core || fixedTerms.has(core)) return raw;
    const key = Object.hasOwn(dict, trimmed)
      ? trimmed
      : Object.hasOwn(dict, core)
        ? core
        : lower.get(trimmed.toLowerCase()) || lower.get(core.toLowerCase());
    if (!key) return raw;
    const val = dict[key]?.[langIndex];
    if (!val) return raw;
    const replaced =
      key === trimmed || key.toLowerCase() === trimmed.toLowerCase()
        ? val
        : prefix + val + trimmed.slice(prefix.length + core.length);
    return raw.replace(raw.trim(), () => replaced);
  };
}

function translateInlineSegment(langIndex, seg, tr) {
  const trimmed = seg.trim();
  if (!trimmed || fixedTerms.has(trimmed)) return seg;
  // Preserve markdown links, inline code, HTML tags, and URLs untouched.
  if (
    /^\s*(?:\[[^\]]*\]\([^)]*\)|`[^`]*`|<[^>]+>|https?:\/\/\S+)\s*$/.test(seg)
  ) {
    return seg;
  }
  const direct = tr(langIndex, seg);
  if (direct !== seg) return direct;

  // Try translating plain text between markdown links / inline code / HTML tags.
  const tokenRe = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|<[^>]+>|https?:\/\/\S+)/g;
  if (!tokenRe.test(seg)) {
    // Also try splitting by " / " while preserving platform names and icons.
    if (seg.includes(" / ")) {
      return seg
        .split(" / ")
        .map((part) => translateInlineSegment(langIndex, part, tr))
        .join(" / ");
    }
    return seg;
  }
  tokenRe.lastIndex = 0;
  let out = "";
  let last = 0;
  let m;
  while ((m = tokenRe.exec(seg)) !== null) {
    const before = seg.slice(last, m.index);
    if (before.trim()) {
      out += translateInlineSegment(langIndex, before, tr);
    } else {
      out += before;
    }
    out += m[0];
    last = m.index + m[0].length;
  }
  const tail = seg.slice(last);
  if (tail.trim()) out += translateInlineSegment(langIndex, tail, tr);
  else out += tail;
  return out;
}

function translateBulletLine(langIndex, line, tr) {
  // Match "* ... - description" where the separator " - " is outside links.
  let inBracket = 0;
  let inParen = 0;
  let inCode = false;
  let sepIdx = -1;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "`") inCode = !inCode;
    else if (!inCode) {
      if (ch === "[") inBracket++;
      else if (ch === "]" && inBracket > 0) inBracket--;
      else if (ch === "(" && inBracket === 0) inParen++;
      else if (ch === ")" && inParen > 0) inParen--;
      else if (
        inBracket === 0 &&
        inParen === 0 &&
        line.slice(i, i + 3) === " - "
      ) {
        sepIdx = i;
        break;
      }
    }
  }
  if (sepIdx === -1) return line;
  const head = line.slice(0, sepIdx + 3);
  const desc = line.slice(sepIdx + 3);
  if (!desc.trim()) return line;
  const full = tr(langIndex, desc);
  if (full !== desc) return head + full;
  // Split description on " / " to translate segments without touching [Icon](url) or platform names.
  const parts = desc.split(" / ");
  const translatedParts = parts.map((p) =>
    translateInlineSegment(langIndex, p, tr),
  );
  return head + translatedParts.join(" / ");
}

function translateHeadingLine(langIndex, line, tr, usedSlugs) {
  const m = line.match(/^(#{1,6}\s*(?:[►▷]\s*)?)(.+?)(\s*\{#[^}]+\})?\s*$/);
  if (!m) return line;
  const [, prefix, rawTitle, existingAnchor] = m;
  const baseSlug = slugifyHeading(rawTitle);
  let uniqueSlug = baseSlug;
  if (baseSlug && usedSlugs) {
    const count = usedSlugs.get(baseSlug) || 0;
    usedSlugs.set(baseSlug, count + 1);
    if (count > 0) uniqueSlug = `${baseSlug}-${count}`;
  }
  const translated = translateInlineSegment(langIndex, rawTitle, tr);
  if (translated === rawTitle) return line;
  if (existingAnchor) return `${prefix}${translated}${existingAnchor}`;
  if (!uniqueSlug) return `${prefix}${translated}`;
  // Preserve original English heading anchor ID (deduplicated per file) so cross-page and language-switch anchors stay valid.
  const translatedSlug = slugifyHeading(translated);
  return translatedSlug === uniqueSlug
    ? `${prefix}${translated}`
    : `${prefix}${translated} {#${uniqueSlug}}`;
}

function prefixLocalPath(lang, link) {
  if (!link || typeof link !== "string") return link;
  if (!link.startsWith("/") || link.startsWith("//")) return link;
  const first = link.slice(1).split(/[/?#]/)[0];
  if (localeSet.has(first)) return link;
  if (/\.(?:png|jpe?g|svg|webp|ico|rss|xml|json|md)(?:[?#]|$)/i.test(link))
    return link;
  return link === "/" ? `/${lang}/` : `/${lang}${link}`;
}

function yamlQuote(value) {
  return JSON.stringify(String(value));
}

function localizeHomeMarkdown(lang, langIndex, raw, tr) {
  const meta = localeMeta[lang];
  const src = raw.replace(/\r\n/g, "\n");
  const fmMatch = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!fmMatch) return src;
  const [, fm, body] = fmMatch;
  const lines = fm.split("\n");
  const out = [];
  let inDetailsBlock = false;
  let detailsIndent = "";
  let detailsBuf = [];

  const flushDetails = () => {
    if (!inDetailsBlock) return;
    const joined = detailsBuf.map((s) => s.trim()).join(" ");
    const translated = tr(langIndex, joined);
    out.push(`${detailsIndent}${yamlQuote(translated)}`);
    inDetailsBlock = false;
    detailsBuf = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (inDetailsBlock) {
      if (/^\s{6,}\S/.test(line) && !/^\s+\w+:/.test(line)) {
        detailsBuf.push(line);
        continue;
      }
      flushDetails();
    }
    if (/^title:\s*/.test(line)) {
      out.push(`title: ${yamlQuote(meta.homeTitle)}`);
      out.push("titleTemplate: false");
      continue;
    }
    if (/^titleTemplate:\s*/.test(line)) {
      continue;
    }
    if (/^description:\s*/.test(line)) {
      out.push(`description: ${yamlQuote(meta.description)}`);
      continue;
    }
    if (/^(\s*)src:\s*test\.png\s*$/.test(line)) {
      out.push(line.replace("test.png", "/test.png"));
      continue;
    }
    const linkMatch = line.match(/^(\s*link:\s*)(.+?)\s*$/);
    if (linkMatch) {
      out.push(`${linkMatch[1]}${prefixLocalPath(lang, linkMatch[2])}`);
      continue;
    }
    const detailsEmpty = line.match(/^(\s*details:)\s*$/);
    if (detailsEmpty) {
      out.push(line);
      inDetailsBlock = true;
      detailsIndent = detailsEmpty[1].replace("details:", "  ");
      continue;
    }
    const fieldMatch = line.match(
      /^(\s*(?:tagline|text|title|details):\s*)(.+?)\s*$/,
    );
    if (fieldMatch) {
      const [, prefix, val] = fieldMatch;
      const unquoted = val.replace(/^['"]|['"]$/g, "");
      const translated = tr(langIndex, unquoted);
      out.push(
        translated !== unquoted ? `${prefix}${yamlQuote(translated)}` : line,
      );
      continue;
    }
    out.push(line);
  }
  flushDetails();
  return `---\n${out.join("\n")}\n---\n${body}`;
}

export function localizeMarkdown(lang, langIndex, relPath, raw, tr) {
  if (relPath === "index.md") {
    return localizeHomeMarkdown(lang, langIndex, raw, tr);
  }
  const src = raw.replace(/\r\n/g, "\n");
  const lines = src.split("\n");
  const out = [];
  let inFrontmatter = lines[0] === "---";
  let inFence = false;
  let inScriptOrStyle = false;
  let frontmatterDone = !inFrontmatter;
  const usedSlugs = new Map();

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    if (inFrontmatter) {
      if (i === 0) {
        out.push(line);
        continue;
      }
      if (line === "---") {
        inFrontmatter = false;
        frontmatterDone = true;
        out.push(line);
        continue;
      }
      const fmField = line.match(/^(title|description):\s*(.+?)\s*$/);
      if (fmField) {
        const [, key, val] = fmField;
        const unquoted = val.replace(/^['"]|['"]$/g, "");
        const translated = tr(langIndex, unquoted);
        out.push(
          translated !== unquoted
            ? `${key}: ${yamlQuote(translated)}`
            : line,
        );
        continue;
      }
      out.push(line);
      continue;
    }

    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    if (/^\s*<(?:script|style)\b/i.test(line)) {
      inScriptOrStyle = true;
      out.push(
        line.replace(
          /(from\s+['"])(\.\/|\.\.\/)(?=\.vitepress\/)/g,
          (_, p1, p2) => p1 + (p2 === "./" ? "../" : "../../"),
        ),
      );
      if (/<\/(?:script|style)>/i.test(line)) inScriptOrStyle = false;
      continue;
    }
    if (inScriptOrStyle) {
      out.push(
        line.replace(
          /(from\s+['"])(\.\/|\.\.\/)(?=\.vitepress\/)/g,
          (_, p1, p2) => p1 + (p2 === "./" ? "../" : "../../"),
        ),
      );
      if (/<\/(?:script|style)>/i.test(line)) inScriptOrStyle = false;
      continue;
    }

    // Special curated translation for the AI cloud privacy warning (has bold **never**).
    if (
      relPath === "ai.md" &&
      aiCloudPrivacyNote[lang] &&
      line.includes("cloud-based AIs") &&
      line.startsWith("* **Note** - ")
    ) {
      out.push("* **Note** - " + aiCloudPrivacyNote[lang]);
      continue;
    }

    // Preserve note/warning prefixes so upstream transformer turns them into :::tip / :::warning.
    const noteMatch = line.match(
      /^((?:\*\s+)?\*\*(?:Note|Warning)\*\*\s+-\s+|(?:Note|!!!note|!!!info|!!!warning)\s+(?:-\s+)?)(.+)$/,
    );
    if (noteMatch) {
      const [, prefix, body] = noteMatch;
      out.push(prefix + translateInlineSegment(langIndex, body, tr));
      continue;
    }

    // Headings
    if (/^#{1,6}\s/.test(line)) {
      out.push(translateHeadingLine(langIndex, line, tr, usedSlugs));
      continue;
    }

    // Resource list items
    if (/^\s*[*+-]\s+/.test(line)) {
      // Do not touch auto-generated removed-site buttons with inline Vue tooltips.
      if (line.includes("removed-site-name")) {
        out.push(line);
        continue;
      }
      out.push(translateBulletLine(langIndex, line, tr));
      continue;
    }

    // Skip lines that are pure HTML/Vue components, horizontal rules, or bare URLs.
    if (
      !line.trim() ||
      /^\s*(?:\*{3,}|-{3,}|<|https?:\/\/|<!--)/.test(line)
    ) {
      out.push(line);
      continue;
    }

    // Plain prose lines
    if (frontmatterDone) {
      out.push(translateInlineSegment(langIndex, line, tr));
    } else {
      out.push(line);
    }
  }
  return out.join("\n");
}

function collectMarkdownFiles(dir, base = "") {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (
        entry.name.startsWith(".") ||
        entry.name === "public" ||
        localeSet.has(entry.name)
      )
        continue;
      files.push(...collectMarkdownFiles(join(dir, entry.name), rel));
    } else if (entry.name.endsWith(".md")) {
      if (
        rel === "README.md" ||
        rel === "single-page.md" ||
        rel === "sandbox.md"
      )
        continue;
      files.push(rel);
    }
  }
  return files;
}

export function runLocalize() {
  const dict = existsSync(memoryDictPath)
    ? Object.assign(
        Object.create(null),
        JSON.parse(readFileSync(memoryDictPath, "utf8")),
      )
    : Object.create(null);
  const overrides = loadLocales("locales");
  // Ensure override-only keys exist in dict so UI labels always translate even if memory is partial.
  for (const [lang, table] of Object.entries(overrides)) {
    const idx = locales.indexOf(lang);
    for (const [k, v] of Object.entries(table)) {
      if (!dict[k]) dict[k] = [k, k, k, k, k, k];
      dict[k][idx] = v;
    }
  }
  applyLocales(dict, overrides);
  const tr = createTranslator(dict);

  // 1. Generate localized page headers for upstream transformer/constants.ts
  const headersPath = join(
    upstreamDocs,
    ".vitepress/transformer/headers.json",
  );
  const headers = JSON.parse(readFileSync(headersPath, "utf8"));
  const localizedHeaders = {};
  for (let i = 0; i < locales.length; i++) {
    const lang = locales[i];
    localizedHeaders[lang] = {};
    for (const [file, data] of Object.entries(headers)) {
      localizedHeaders[lang][file] = {
        title: tr(i, data.title),
        description: tr(i, data.description),
      };
    }
  }
  writeFileSync(
    join(upstreamDocs, ".vitepress/localized-headers.json"),
    JSON.stringify(localizedHeaders, null, 2) + "\n",
    "utf8",
  );

  // 2. Generate localized label map & metadata for VitePress config.mts (nav/sidebar/locales)
  const uiLabels = {};
  for (let i = 0; i < locales.length; i++) {
    const lang = locales[i];
    uiLabels[lang] = {};
    for (const [k, v] of Object.entries(dict)) {
      if (k.length <= 60 && v[i]) uiLabels[lang][k] = v[i];
    }
  }
  writeFileSync(
    join(upstreamDocs, ".vitepress/localized-config.json"),
    JSON.stringify({ locales, localeMeta, uiLabels }, null, 2) + "\n",
    "utf8",
  );

  // 3. Generate localized Markdown copies for all 6 target languages
  const mdFiles = collectMarkdownFiles(upstreamDocs);
  for (let i = 0; i < locales.length; i++) {
    const lang = locales[i];
    const langRoot = join(upstreamDocs, lang);
    rmSync(langRoot, { recursive: true, force: true });
    for (const rel of mdFiles) {
      const src = readFileSync(join(upstreamDocs, rel), "utf8");
      const localized = localizeMarkdown(lang, i, rel, src, tr);
      const dst = join(langRoot, rel);
      mkdirSync(dirname(dst), { recursive: true });
      writeFileSync(dst, localized, "utf8");
    }
  }
  console.log(
    `Localized ${mdFiles.length} pages x ${locales.length} languages (${mdFiles.length * locales.length} files).`,
  );
}

if (
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/"))
) {
  runLocalize();
}
