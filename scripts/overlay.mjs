import { readFileSync, writeFileSync } from "node:fs";
import { localeMeta, siteHost } from "../ci/core.mjs";

const root = "../upstream/docs/";
function patch(path, edits) {
  let src = readFileSync(root + path, "utf8").replace(/\r\n/g, "\n");
  for (const [match, to] of edits) {
    if (to === "") {
      src = src.replace(match, "");
      continue;
    }
    if (src.includes(to)) continue;
    if (!src.includes(match))
      throw Error("Unexpected upstream source: " + path + " / " + match);
    src = src.replace(match, to);
  }
  writeFileSync(root + path, src);
}

// 1. shared.ts: site metadata & GitHub link
patch(".vitepress/shared.ts", [
  [
    "{ icon: 'github', link: 'https://github.com/fmhy/edit' }",
    "{ icon: 'github', link: 'https://github.com/Haven-Lv/fmhy-global' }",
  ],
  ["name: 'freemediaheckyeah'", "name: 'FMHY Global'"],
  ["hostname: 'https://fmhy.net'", `hostname: '${siteHost}'`],
  [
    "description: 'The largest collection of free stuff on the internet!'",
    `description: ${JSON.stringify(localeMeta.en.description)}`,
  ],
  [
    "keywords: ['stream', 'movies', 'gaming', 'reading', 'anime'],",
    `keywords: ${JSON.stringify(localeMeta.en.keywords)},`,
  ],
]);

// 2. English root index.md: SEO-friendly multilingual title & description
patch("index.md", [
  [
    "title: Welcome",
    `title: ${JSON.stringify(localeMeta.en.homeTitle)}\ntitleTemplate: false`,
  ],
  [
    "description: The largest collection of free stuff on the internet!",
    `description: ${JSON.stringify(localeMeta.en.description)}`,
  ],
]);

// 3. config.mts: native 7-language VitePress locales (nav/sidebar/outline/footer)
patch(".vitepress/config.mts", [
  [
    "import { replaceNoteLink } from './utils/markdown'",
    `import { replaceNoteLink } from './utils/markdown'
import localizedConfig from './localized-config.json' with { type: 'json' }

const _localizeLink = (lang: string, link?: string) => {
  if (!link || !link.startsWith('/') || link.startsWith('//')) return link
  if (/^\\/(?:zh|ja|ko|es|fr|de)(?:\\/|$)/.test(link)) return link
  return link === '/' ? \`/\${lang}/\` : \`/\${lang}\${link}\`
}
const _translateLabel = (lang: string, text?: string) => {
  if (!text) return text
  const map = (localizedConfig.uiLabels as Record<string, Record<string, string>>)[lang] || {}
  const match = text.match(/^((?:<span[^>]*><\\/span>\\s*|[^a-zA-Z0-9<]+))(.*)$/u)
  const prefix = match ? match[1] : ''
  const core = (match ? match[2] : text).trim()
  if (!core) return text
  const direct = map[core]
  if (direct) return prefix + direct
  const lower = Object.keys(map).find((k) => k.toLowerCase() === core.toLowerCase())
  return lower ? prefix + map[lower] : text
}
const _localizeItems = (lang: string, items: any[]): any[] =>
  items.map((item) => {
    if (!item || typeof item !== 'object') return item
    const next: any = { ...item }
    if (typeof next.text === 'string') next.text = _translateLabel(lang, next.text)
    if (typeof next.link === 'string') next.link = _localizeLink(lang, next.link)
    if (Array.isArray(next.items)) next.items = _localizeItems(lang, next.items)
    return next
  })
const _buildLocales = () => {
  const metaMap = localizedConfig.localeMeta as Record<string, any>
  const out: Record<string, any> = {
    root: {
      label: metaMap.en.label,
      lang: metaMap.en.lang,
      title: metaMap.en.title,
      titleTemplate: metaMap.en.titleTemplate,
      description: metaMap.en.description,
    }
  }
  for (const lang of localizedConfig.locales as string[]) {
    const m = metaMap[lang]
    out[lang] = {
      label: m.label,
      lang: m.lang,
      link: \`/\${lang}/\`,
      title: m.title,
      titleTemplate: m.titleTemplate,
      description: m.description,
      head: [['meta', { name: 'keywords', content: m.keywords.join(', ') }]],
      themeConfig: {
        nav: _localizeItems(lang, nav),
        sidebar: _localizeItems(lang, sidebar as any[]),
        outline: { level: 'deep', label: m.outlineLabel },
        returnToTopLabel: m.returnToTopLabel,
        sidebarMenuLabel: m.sidebarMenuLabel,
        darkModeSwitchLabel: m.darkModeSwitchLabel,
        docFooter: m.docFooter,
      }
    }
  }
  return out
}`,
  ],
  ["title: 'FMHY',", "title: 'FMHY Global',"],
  [
    "titleTemplate: ':title • freemediaheckyeah',",
    "titleTemplate: ':title • FMHY Global',\n  locales: _buildLocales(),",
  ],
  ["['meta', { name: 'og:locale', content: 'en' }],", ""],
  [
    "${feedback} (rev: ${commitRef})",
    '${feedback} (rev: ${commitRef}) · <a href="https://github.com/Haven-Lv/fmhy-global">Unofficial translation</a> · <a href="https://github.com/fmhy/edit">Original repository</a>',
  ],
  [
    "pattern: 'https://github.com/fmhy/edit/edit/main/docs/:path',",
    "pattern: ({ filePath }: { filePath: string }) => `https://github.com/fmhy/edit/edit/main/docs/${filePath.replace(/^(zh|ja|ko|es|fr|de)\\//, '')}`,",
  ],
]);

// 4. hooks/meta.ts: canonical, full 7-language + x-default hreflang, og:locale, shared OG image
patch(".vitepress/hooks/meta.ts", [
  [
    "  if (Object.keys(pageData.frontmatter).length === 0) return head\n\n  const url = `${hostname}/${pageData.relativePath.replace(/((^|\\/)index)?\\.md$/, '$2')}`",
    `  const _langRe = /^(zh|ja|ko|es|fr|de)\\//
  const _rel = pageData.relativePath.replace(/\\\\/g, '/')
  const _langMatch = _rel.match(_langRe)
  const _lang = _langMatch ? _langMatch[1] : 'en'
  const _baseRel = _rel.replace(_langRe, '')
  const _cleanPath = (p: string) => p.replace(/((^|\\/)index)?\\.md$/, '$2')
  const _basePath = _cleanPath(_baseRel)
  const _pagePath = _cleanPath(_rel)
  const url = \`\${hostname}/\${_pagePath}\`
  const _hreflangs: [string, string][] = [
    ['en', \`\${hostname}/\${_basePath}\`],
    ['zh-Hans', \`\${hostname}/zh/\${_basePath}\`],
    ['ja', \`\${hostname}/ja/\${_basePath}\`],
    ['ko', \`\${hostname}/ko/\${_basePath}\`],
    ['es', \`\${hostname}/es/\${_basePath}\`],
    ['fr', \`\${hostname}/fr/\${_basePath}\`],
    ['de', \`\${hostname}/de/\${_basePath}\`],
    ['x-default', \`\${hostname}/\${_basePath}\`]
  ]
  const _ogLocales: Record<string, string> = {
    en: 'en_US',
    zh: 'zh_CN',
    ja: 'ja_JP',
    ko: 'ko_KR',
    es: 'es_ES',
    fr: 'fr_FR',
    de: 'de_DE'
  }
  head.push(['meta', { property: 'og:locale', content: _ogLocales[_lang] || 'en_US' }])
  for (const [code, href] of _hreflangs) {
    head.push(['link', { rel: 'alternate', hreflang: code, href }])
  }
  if (Object.keys(pageData.frontmatter).length === 0) {
    head.push(['link', { rel: 'canonical', href: url }])
    return head
  }`,
  ],
  [
    "const url = pageData.filePath.replace('index.md', '').replace('.md', '')",
    "const url = pageData.filePath.replace(/\\\\/g, '/').replace(/^(zh|ja|ko|es|fr|de)\\//, '').replace('index.md', '').replace('.md', '')",
  ],
]);

// 5. hooks/opengraph.ts: generate OG images only for English base routes (Inter font has no CJK)
patch(".vitepress/hooks/opengraph.ts", [
  [
    "const pages = await createContentLoader('**/*.md', { excerpt: true }).load()",
    "const pages = (await createContentLoader('**/*.md', { excerpt: true }).load()).filter((p) => !/^\\/(zh|ja|ko|es|fr|de)(?:\\/|$)/.test(p.url))",
  ],
]);

// 6. hooks/semantic.ts: keep semantic embeddings scoped to English base routes
patch(".vitepress/hooks/semantic.ts", [
  [
    "  const sections = [...indexedSections.entries()]\n    .sort(([a], [b]) => a.localeCompare(b))",
    "  const sections = [...indexedSections.entries()]\n    .filter(([id]) => !/^\\/(zh|ja|ko|es|fr|de)(?:\\/|$)/.test(id))\n    .sort(([a], [b]) => a.localeCompare(b))",
  ],
]);

// 7. transformer/constants.ts: localize injected page header (title/description/h1) per locale
patch(".vitepress/transformer/constants.ts", [
  [
    "import headerData from './headers.json'",
    "import headerData from './headers.json'\nimport localizedHeaders from '../localized-headers.json' with { type: 'json' }",
  ],
  [
    "export function getHeader(id: string) {\n  const title = '<div class=\"fmhy-page-header\"><h1>'\n  const description = '<p>'\n  const feedback = meta.build.api ? '<Feedback />' : ''\n  const data = headers[id]",
    "export function getHeader(id: string, lang?: string) {\n  const title = '<div class=\"fmhy-page-header\"><h1>'\n  const description = '<p>'\n  const feedback = meta.build.api ? '<Feedback />' : ''\n  const data = (lang && (localizedHeaders as Record<string, Header>)[lang]?.[id]) || headers[id]",
  ],
]);

// 8. transformer.ts: detect locale from file path, localize header & internal Reddit wiki links
patch(".vitepress/transformer.ts", [
  [
    "      const _id = basename(id)\n\n      if (\n        id.endsWith('.md') &&\n        !excluded.includes(_id) &&\n        // check if it's a post\n        !id.includes('posts') &&\n        !id.includes('other')\n      ) {\n        const header = getHeader(_id)\n        if (_id === 'recently-removed.md') return header + code\n        const contents = transform(code)\n\n        if (_id === 'beginners-guide.md') {\n          const _contents = transformGuide(contents)\n          return header + _contents\n        }\n        if (_id === 'storage.md') return header + contents\n\n        return header + transformLinks(contents)\n      }",
    `      const _id = basename(id)
      const _normId = id.replace(/\\\\/g, '/')
      const _langMatch = _normId.match(/\\/docs\\/(zh|ja|ko|es|fr|de)\\//)
      const _lang = _langMatch ? _langMatch[1] : undefined

      if (
        id.endsWith('.md') &&
        !excluded.includes(_id) &&
        // check if it's a post
        !_normId.includes('/posts/') &&
        !_normId.endsWith('/posts.md') &&
        !_normId.includes('/other/')
      ) {
        const header = getHeader(_id, _lang)
        if (_id === 'recently-removed.md') return header + code
        const contents = transform(code, _lang)

        if (_id === 'beginners-guide.md') {
          const _contents = transformGuide(contents)
          return header + _contents
        }
        if (_id === 'storage.md') return header + contents

        return header + transformLinks(contents)
      }`,
  ],
  [
    "export function transform(text: string): string {\n  let _text = text\n",
    "export function transform(text: string, lang?: string): string {\n  let _text = text.replace(/\\r\\n/g, '\\n')\n",
  ],
  [
    "  for (const [slug, target] of Object.entries(REDDIT_WIKI_PATHS)) {\n    _text = _text.replaceAll(\n      `https://www.reddit.com/r/FREEMEDIAHECKYEAH/wiki/${slug}`,\n      target\n    )\n  }",
    "  for (const [slug, target] of Object.entries(REDDIT_WIKI_PATHS)) {\n    _text = _text.replaceAll(\n      `https://www.reddit.com/r/FREEMEDIAHECKYEAH/wiki/${slug}`,\n      lang ? `/${lang}${target}` : target\n    )\n  }",
  ],
]);

// 9. markdown/localLinks.ts: keep internal fmhy.net links inside the active locale prefix
patch(".vitepress/markdown/localLinks.ts", [
  [
    "    token.attrSet(\n      'href',\n      base.replace(/\\/$/, '') + (path.startsWith('/') ? path : `/${path}`)\n    )",
    `    const _langMatch = relativePath.match(/^(zh|ja|ko|es|fr|de)\\//)
    const _langPrefix = _langMatch && !/\\.md(?:[?#]|$)/i.test(path) ? \`/\${_langMatch[1]}\` : ''
    const _targetPath = path.startsWith('/') ? path : \`/\${path}\`
    token.attrSet(
      'href',
      base.replace(/\\/$/, '') + _langPrefix + _targetPath
    )`,
  ],
]);

// 10. constants.ts: per-locale search metadata isolation & locale-aware search rendering
patch(".vitepress/constants.ts", [
  [
    "  MiniSearch.prototype.toJSON = function () {\n    const json = originalToJSON.call(this)\n    if (json && typeof json === 'object') {\n      ;(json as Record<string, unknown>).customMetadata = globalLinkMetadata\n    }\n    return json\n  }",
    `  MiniSearch.prototype.toJSON = function () {
    const json = originalToJSON.call(this)
    if (json && typeof json === 'object') {
      const ids = Object.values((json as any).documentIds || {}) as string[]
      const firstLocale = ids[0]?.match(/^\\/(zh|ja|ko|es|fr|de)(?:\\/|$)/)?.[1]
      const scoped: typeof globalLinkMetadata = {}
      for (const [k, v] of Object.entries(globalLinkMetadata)) {
        const keyLocale = k.match(/^\\/(zh|ja|ko|es|fr|de)(?:\\/|$)/)?.[1]
        if (firstLocale ? keyLocale === firstLocale : !keyLocale) scoped[k] = v
      }
      ;(json as Record<string, unknown>).customMetadata = scoped
    }
    return json
  }`,
  ],
  [
    "        if (contents.includes('Beginners Guide'))\n          contents = transformGuide(contents)\n\n        contents = transform(contents)",
    `        const _sLang = relativePath.match(/^(zh|ja|ko|es|fr|de)\\//)?.[1]
        if (relativePath.endsWith('beginners-guide.md') || contents.includes('Beginners Guide'))
          contents = transformGuide(contents)

        contents = transform(contents, _sLang)`,
  ],
  [
    "          if (/^\\/(posts|other|recently-removed|unsafe)\\b/.test(documentId)) {\n            boost *= 0.1\n          } else if (/^\\/non-english\\b/.test(documentId)) {",
    "          if (/^\\/(?:(?:zh|ja|ko|es|fr|de)\\/)?(posts|other|recently-removed|unsafe)\\b/.test(documentId)) {\n            boost *= 0.1\n          } else if (/^\\/(?:(?:zh|ja|ko|es|fr|de)\\/)?non-english\\b/.test(documentId)) {",
  ],
]);

// 11. theme/search/tokenize.ts: add CJK bigram tokenization for native Chinese/Japanese/Korean search
patch(".vitepress/theme/search/tokenize.ts", [
  [
    "export const TOKEN_SPLIT_RE =\n  /[\\s#%*,=/:;?[\\]{}()&|<>!\"`~^\\u00A0\\u2013\\u2014\\u2018\\u201C\\u201D\\u2022\\u00B7\\u2026]+/u",
    "export const TOKEN_SPLIT_RE =\n  /[\\s#%*,=/:;?[\\]{}()&|<>!\"`~^\\u00A0\\u2013\\u2014\\u2018\\u201C\\u201D\\u2022\\u00B7\\u2026\\u3000-\\u303F\\uFF00-\\uFFEF]+/u",
  ],
  [
    "  const terms = [...out].filter(isIndexable)\n  return terms.length > 1 ? terms : terms[0] || false",
    `  const cjkRuns = full.match(/[\\u3040-\\u30ff\\u3400-\\u9fff\\uac00-\\ud7af]{2,}/g)
  if (cjkRuns) {
    for (const run of cjkRuns) {
      out.add(run)
      for (let i = 0; i < run.length - 1; i++) out.add(run.slice(i, i + 2))
    }
  }
  const terms = [...out].filter(isIndexable)
  return terms.length > 1 ? terms : terms[0] || false`,
  ],
]);

// 12. Layout.vue: top-right 7-language selector icon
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
if (!readFileSync(layout, "utf8").includes(".fmhy-language{"))
  writeFileSync(
    layout,
    `
<style>
.VPNavBarTranslations,.VPNavScreenTranslations,.VPNavBarExtra .translations{display:none!important}
.fmhy-language{position:relative;display:inline-flex;align-items:center;justify-content:center;width:32px;height:36px;flex-shrink:0;margin-left:6px;color:var(--vp-c-text-1)}
.fmhy-language select{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;font-size:16px}
.fmhy-language:focus-within{outline:2px solid var(--vp-c-brand-1);border-radius:4px}
.fmhy-language:hover{color:var(--vp-c-brand-1)}
</style>
`,
    { flag: "a" },
  );
