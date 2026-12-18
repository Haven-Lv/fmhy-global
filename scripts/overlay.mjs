import { readFileSync, writeFileSync } from "node:fs";
const root = "../upstream/docs/";
function patch(path, edits) {
  let src = readFileSync(root + path, "utf8").replace(/\r\n/g, "\n");
  for (const [match, to] of edits) {
    if (src.includes(to)) continue;
    if (!src.includes(match))
      throw Error("Unexpected upstream source: " + path + " / " + match);
    src = src.replace(match, to);
  }
  writeFileSync(root + path, src);
}
patch(".vitepress/shared.ts", [
  [
    "{ icon: 'github', link: 'https://github.com/fmhy/edit' }",
    "{ icon: 'github', link: 'https://github.com/Haven-Lv/fmhy-global' }",
  ],
  ["name: 'freemediaheckyeah'", "name: 'FMHY Global'"],
  ["hostname: 'https://fmhy.net'", "hostname: 'https://fmhy-global.pages.dev'"],
  [
    "description: 'The largest collection of free stuff on the internet!'",
    "description: 'FMHY Global · Unofficial multilingual translation of FMHY'",
  ],
]);
patch("index.md", [
  ["title: Welcome", "title: FMHY Global"],
  [
    "description: The largest collection of free stuff on the internet!",
    "description: FMHY Global · Unofficial multilingual translation of FMHY",
  ],
]);
patch(".vitepress/config.mts", [
  ["title: 'FMHY',", "title: 'FMHY Global',"],
  [
    "${feedback} (rev: ${commitRef})",
    '${feedback} (rev: ${commitRef}) · <a href="https://github.com/Haven-Lv/fmhy-global">Unofficial translation</a> · <a href="https://github.com/fmhy/edit">Original repository</a>',
  ],
]);
patch(".vitepress/theme/Layout.vue", [
  [
    "  <Layout>",
    `  <Layout>
    <template #nav-bar-content-after>
      <label class="fmhy-language" title="Language / 语言 / 言語 / 언어 / Idioma / Langue / Sprache">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <path d="M2 5h12M8 2v3M4 8l7 7M12 5Q10 13 3 17M12 21l5-12 5 12M14 17h6"/>
        </svg>
        <select id="fmhy-language" aria-label="Language / 语言 / 言語 / 언어 / Idioma / Langue / Sprache">
          <option value="en">English</option><option value="zh">简体中文</option><option value="ja">日本語</option><option value="ko">한국어</option><option value="es">Español</option><option value="fr">Français</option><option value="de">Deutsch</option>
        </select>
      </label>
    </template>`,
  ],
]);
const layout = root + ".vitepress/theme/Layout.vue";
patch(".vitepress/theme/components/VPLocalSearchBox.vue", [
  [
    "        filterTextValue,",
    "        (window as any).fmhyQuery?.(filterTextValue) ?? filterTextValue,",
  ],
]);
if (!readFileSync(layout, "utf8").includes(".fmhy-language{"))
  writeFileSync(
    layout,
    `
<style>
.fmhy-language{position:relative;display:inline-flex;align-items:center;justify-content:center;width:32px;height:36px;flex-shrink:0;margin-left:6px;color:var(--vp-c-text-1)}
.fmhy-language select{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px}
.fmhy-language:focus-within{outline:2px solid var(--vp-c-brand-1);border-radius:4px}
.fmhy-language:hover{color:var(--vp-c-brand-1)}
</style>
`,
    { flag: "a" },
  );
// The upstream Markdown transformer matches LF-delimited blocks. Normalize
// Windows checkouts before it runs, leaving the upstream files intact.
patch(".vitepress/transformer.ts", [
  ["let _text = text\n", "let _text = text.replace(/\\r\\n/g, '\\n')\n"],
]);
