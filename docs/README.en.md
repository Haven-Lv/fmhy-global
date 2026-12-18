# FMHY Global

[简体中文](../README.md) · **English** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[Open FMHY Global](https://fmhy-global.pages.dev/) · [Original site](https://fmhy.net/)

FMHY Global is an unofficial 7-language edition of [FMHY (Free Media Heck Yeah)](https://github.com/fmhy/edit). It keeps the original VitePress layout, categories, page outline, recommendation stars, and external links, with dedicated static routes and local search indexes for every language.

![FMHY Global interface preview](preview-en.png)

## Languages and usage

The links above switch the language of this README. On the website, each language has its own static route (`/` for English, `/zh/`, `/ja/`, `/ko/`, `/es/`, `/fr/`, and `/de/`). Click the **language icon** at the top right to jump between language editions while keeping the current page and section anchor.

- **View source text**: Switch to **English** to open the corresponding upstream English page.
- **Translation scope**: Most interface labels, headings, and descriptions are machine translated, with manual corrections for selected terms. Site names, product names, code, and URLs usually stay unchanged, and untranslated new entries temporarily appear in English.
- **Site search**: Each language builds its own local search index, so you can search directly in your chosen language or by English site name.

## Report issues and contribute fixes

- **Translation or display issues**: [Open an issue](https://github.com/Haven-Lv/fmhy-global/issues) with the page URL, language, original text, and suggested correction, or submit a pull request to the per-language glossaries in [`locales/`](../locales/).
- **Broken links or new resources**: Follow the [FMHY contribution guide](https://fmhy.net/other/contributing) upstream so changes reach every language.

## How updates work

Scheduled automation triggers GitHub Actions daily with a backup check. The workflow builds the site from [fmhy/edit](https://github.com/fmhy/edit), reuses [saved translations](https://github.com/Haven-Lv/fmhy-global/tree/translations), and uses Workers AI to translate new entries incrementally within a daily budget. Remaining entries carry over to the next run. The published site is fully static, so browsing and switching languages never call an AI model.

Sync status: [Sync history](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [Live version](https://fmhy-global.pages.dev/version.json)

See the [maintenance guide (Chinese)](maintenance.md) for the exact schedule, budget tracking, local preview, and self-hosting steps.

## Credits

Thanks to the [FMHY team](https://github.com/fmhy) and [all contributors](https://github.com/fmhy/edit/graphs/contributors) for curating resources and maintaining the guides, and to [taskylizard](https://github.com/taskylizard) and the theme contributors for the original VitePress theme. FMHY Global independently maintains only the translation and sync layer, and is not affiliated with the FMHY team.

[Original repository](https://github.com/fmhy/edit) · [Upstream notice](../UPSTREAM-NOTICE.txt) · [Theme license](../APACHE-2.0.txt)
