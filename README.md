# FMHY Global

[Browse the directory](https://fmhy-global.pages.dev) · [Original FMHY](https://fmhy.net) · [Source documents](https://github.com/fmhy/edit)

An independent index for exploring FMHY in English, Simplified Chinese, Japanese and Korean. Search across languages, filter starred entries and save links in the current browser. Press `/` to focus search.

本站是独立的多语言索引。名称和相关链接保留原文，分类与资源简介采用机器翻译，缺少译文时显示英文。收藏保存在当前浏览器。使用每组的原文入口查看完整说明、限制和风险提示。

## Scope

The parser reads 22 top-level Markdown catalogues. Each linked list item becomes a record with a heading, ordered HTTP(S) links, a short description when available, and the original star. Counts refer to records, not unique websites. Guides, posts, separate adult indexes, long notes and inline commentary are outside this index. A link is not an endorsement. Always check [original notices](https://fmhy.net/unsafe) before using a resource. This project has no affiliation with FMHY and claims no rights over third-party content.

## Local build

Use Node 24, Python 3.12 with requests, and a sibling checkout of `https://github.com/fmhy/edit.git` named `upstream`. Run the commands from the project root. Keep the upstream working tree clean. Build in a fresh workspace or retain the sibling cache for incremental runs.

1. Run `node extract.mjs` to produce per-category data in `dist/data` and the deduplicated source text in `../words.json`.
2. For the initial translation pass, run Magpie on loopback port 3425 and provide MAGPIE_KEY via the process environment. Run `python translate.py`. This sends public directory descriptions to the configured model via the local gateway. Rerunning skips completed entries in `../cache.jsonl`. Never commit credentials or the cache.
3. Run `node build.mjs` and `node --test test.mjs`. Set CHECK_BUILD=1 to require translations for every extracted text. An incomplete cache produces an English fallback.
4. Preview with `python -m http.server 8029 --bind 127.0.0.1 --directory dist`. Local preview uses static data only.

## Cloudflare deployment

Create a Pages project and a dedicated Workers KV namespace. Copy pages.example.toml to wrangler.toml and cron.example.toml to cron.local.toml. Use the same KV ID in both, change the project names and set ORIGIN to your deployment. Deploy using `wrangler pages deploy dist --branch main`. Verify the seed data before activating `wrangler deploy --config cron.local.toml`. On a fresh re-seed use a fresh namespace for both bindings so old changes cannot override the snapshot.

The scheduled Worker has no public route. Each day it pins one FMHY commit, then visits one category every 20 minutes starting at 00:10 UTC. Unchanged labels reuse the category dictionary. Missing translations run on Workers AI in batches of at most 16 triples. KV stores progress, and the Pages endpoint exposes only completed categories. Malformed responses shrink subsequent batches. Large removals stop the affected update for review. The browser keeps the static snapshot if the optional updates endpoint fails.

At most 72 scheduled time slots per UTC day reserve 100 Neurons each before inference. The estimate assumes current Gemma 4 26B pricing, capped prompt bytes and 2,100 completion tokens. KV reservations are a best-effort guard, not an account-wide billing lock. Keep Workers Free enabled, monitor shared usage and recheck pricing before changing models. Do not expose a manual inference route.
