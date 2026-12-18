# 部署与维护

[← 返回中文首页](../README.md)

## 自动更新

[查看运行记录](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [查看翻译缓存](https://github.com/Haven-Lv/fmhy-global/tree/translations) · [线上版本信息](https://fmhy-global.pages.dev/version.json)

- 北京时间 08:10，由 Cloudflare Worker `fmhy-global-sync` 请求 GitHub 启动工作流。09:37，GitHub 自带定时器再次检查。两个时间都是触发时间，实际开始时间取决于平台队列。
- 推送到 `main` 也会触发检查。日常更新通过上游提交、翻译层提交和待译数量去重，同一时间只执行一个工作流。需要重新构建时，可在 Actions 选择 Run workflow 并勾选 force。
- 构建任务只读检出 `translations` 词库分支和 [fmhy/edit](https://github.com/fmhy/edit) 的指定版本，临时注入 VitePress 原生七语配置并静态生成 6 语独立页面目录（`/zh/`、`/ja/`、`/ko/`、`/es/`、`/fr/`、`/de/`）、独立多语搜索索引、带 `hreflang` 互链的 `sitemap.xml` 与 `robots.txt`。该任务没有发布凭据。
- 发布任务从独立的 `translations` 分支读取历史词库，调用 Workers AI 补译新文本，保存进度，再通过 Wrangler 将静态文件直接发布到 Cloudflare Pages。完成后核对正式域名的版本号。浏览器只读取静态译文，访问和切换语言均不调用模型。
- 词库按英语原文去重，每个值依次为简体中文、日文、韩文、西班牙文、法文、德文。人工校订词表统一放在 [locales/](../locales/) 下，每种语言对应独立文件（[zh.json](../locales/zh.json)、[ja.json](../locales/ja.json)、[ko.json](../locales/ko.json)、[es.json](../locales/es.json)、[fr.json](../locales/fr.json)、[de.json](../locales/de.json)），以英文原文为键填写译文。发布时这些修订优先于缓存。首次接入的历史文章可能分多天补译，缺失的译文暂用英文。
- 时间按 UTC 自然日计算，单日预留上限为 72 批，每批按 100 Neurons 估算。请求前先将预留记录推送到词库分支，重复启动也复用当天记录。预留数不是账户实际账单，其他项目共享账户额度。失败或触及限流时检查 Actions 日志与 Cloudflare 用量。
- 自动检测覆盖现有资源分类、文章及主题。若上游调整模板导致插入位置失效，或已知分类的条目骤减超过四分之一，任务会停止发布，等待核查。上次成功部署仍可使用。

## 自托管和本地预览

本仓库维护翻译层，主题与资源来自上游，原许可和致谢保留在仓库与网站内。自托管时请将项目名称、域名、仓库路径等替换为自己的值。

1. GitHub Actions 仓库机密使用 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`。令牌限目标账户的 Pages 编辑和 Workers AI 读取、编辑权限。工作流内置令牌负责更新词库分支。
2. Cloudflare 定时 Worker 的机密 `GITHUB_TOKEN` 只需目标仓库的 Actions 读写权限。使用独立 KV 记录触发结果，配置参考 `cron.example.toml`。令牌到期后需轮换，GitHub 的补查不依赖这个令牌。
3. 本地检出本项目、同级目录 `upstream` 下的 FMHY 原仓库和同级目录 `memory` 下的 `translations` 分支。使用 Node.js 24、pnpm 10、Python 3.12。在本项目根目录运行 `node scripts/extract.mjs` 和 `node scripts/overlay.mjs`，在上游执行 `pnpm install --frozen-lockfile --ignore-scripts`、`node scripts/generate-removed.js`、`node scripts/generate-single-page.js`，回到本项目运行 `node scripts/localize.mjs`，再在上游指定 `COMMIT_REF` 后执行 `pnpm exec vitepress build docs/`。如需绑定自有域名，可通过环境变量 `SITE_HOST` 指定站点域名。
4. 回到本项目根目录运行 `python scripts/collect.py`、`node scripts/build.mjs`，把翻译分支的 `dictionary.json` 复制到 `release/translations.json` 即可预览缓存译文。此步骤不会套用发布时的人工校订。设置 `CHECK_BUILD=1` 后运行 `node --test scripts/test.mjs` 可检查布局和构建产物。
5. 仅在本地补录词库时才需要 Magpie 和 Python requests。通过环境变量设置 `MAGPIE_KEY`、`INPUT_WORDS`（英语文本数组文件）、`GROUP`（asia 或 europe）与 `CACHE_PATH`，执行 `python scripts/translate.py`。最多同时发起两个请求，缓存写在仓库外。不要将个人登录凭据、机密或原始运行日志提交到 Git。
