# FMHY Global

[简体中文](../README.md) · **English** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[Open FMHY Global](https://fmhy-global.pages.dev/) · [Original site](https://fmhy.net/) · [Sync history](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [Live version](https://fmhy-global.pages.dev/version.json)

FMHY Global is an unofficial multilingual edition of [FMHY (Free Media Heck Yeah)](https://github.com/fmhy/edit). Browse the same categories, search the site and use the page outline to find resources. Listings keep their original order, recommendation stars and links.

## Switch languages

The links above switch the language of this README. On the website, use the **language icon** at the top right. You can switch between Simplified Chinese, English, Japanese, Korean, Spanish, French and German without leaving the current section. The site remembers your choice.

Choose **English** to check the source text. Most interface labels, headings and descriptions are machine translated, with selected corrections by contributors. Site names, product names, code and URLs usually stay in their original form. Missing translations appear in English.

## Report a problem

- For translation or display issues, [open an issue](https://github.com/Haven-Lv/fmhy-global/issues) with the page URL, language, original text and suggested correction.
- For broken links or new resources, follow the [FMHY contribution guide](https://fmhy.net/other/contributing) so the change reaches every language.

## Updates

Cloudflare triggers GitHub Actions daily at 00:10 UTC. GitHub schedules a backup check for 01:37 UTC. The workflow builds the site from [fmhy/edit](https://github.com/fmhy/edit), reuses [saved translations](https://github.com/Haven-Lv/fmhy-global/tree/translations) and asks Workers AI to translate new text within a daily budget. Leftover entries carry over to the next run. Browsing and switching languages never call the model.

See the [maintenance guide in Chinese](../docs/maintenance.md) for local previews, deployment and budget tracking.

## Credits

Thanks to the [FMHY team](https://github.com/fmhy) and [all contributors](https://github.com/fmhy/edit/graphs/contributors) for curating resources and maintaining the guides, and to [taskylizard](https://github.com/taskylizard) and the theme contributors for the original VitePress theme. FMHY Global independently maintains the translations and sync workflow.

[Original repository](https://github.com/fmhy/edit) · [Upstream notice](../UPSTREAM-NOTICE.txt) · [Theme license](../APACHE-2.0.txt)
