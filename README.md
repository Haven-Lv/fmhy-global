# FMHY Global

**[打开多语言站](https://fmhy-global.pages.dev) · [FMHY 官网](https://fmhy.net/) · [原仓库 fmhy/edit](https://github.com/fmhy/edit)**

FMHY Global 是 [FMHY（Free Media Heck Yeah）](https://fmhy.net/) 的非官方多语言翻译版。我们沿用原站的 VitePress 主题、首页、分类顺序、侧栏、页内目录、主题切换和搜索，在右上角加入语言选择器。

选择 **简体中文、English、日本語、한국어、Español、Français、Deutsch** 即可切换当前页面的语言。站点会记住你的选择。选择 English 可查看英文原文，原有页面地址和章节锚点保持不变。

## 来源与致谢

感谢 **[FMHY 团队](https://github.com/fmhy)** 和 **[所有贡献者](https://github.com/fmhy/edit/graphs/contributors)** 长期整理和维护资源、编写指南、校对链接，也感谢 **[taskylizard](https://github.com/taskylizard)** 与主题贡献者开发原站的界面和功能。

- 资源条目、推荐星标、分类与英文文档来自 [fmhy/edit](https://github.com/fmhy/edit)。页面底部保留原始版本链接，导航栏的 GitHub 图标指向原仓库。
- 本项目维护语言选择、翻译词库及同步适配，与 FMHY 官方没有隶属关系。原站的代码和内容归相应权利人所有。构建保留上游版权声明及 [VitePress 主题许可说明](https://github.com/fmhy/edit/blob/main/docs/.vitepress/LICENSE)。
- 发现资源失效或希望补充内容，可按 [FMHY 贡献指南](https://fmhy.net/other/contributing) 反馈。翻译、语言切换和显示问题请提交到 [本项目 Issues](https://github.com/Haven-Lv/fmhy-global/issues)。

## 翻译范围

界面、分类标题和资源简介以机器翻译为主，常用界面词条由本项目校订。站点名称、产品名、代码和网址尽量保留原文。部分长文、历史日志、动态提示及尚无译文的条目会显示英文。遇到涉及安全、使用限制或注册要求的信息，请以原文为准。

## English

FMHY Global is an unofficial translation of [FMHY](https://fmhy.net/) into Simplified Chinese, Japanese, Korean, Spanish, French and German, with the original English available at any time. The language selector keeps you on the same page. The original layout and navigation come from [fmhy/edit](https://github.com/fmhy/edit). Many thanks to the FMHY team, taskylizard and everyone who maintains the wiki and its theme.


## 自动更新

[查看运行记录](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [查看翻译缓存](https://github.com/Haven-Lv/fmhy-global/tree/translations) · [线上版本信息](https://fmhy-global.pages.dev/version.json)

- 北京时间 08:10，由 Cloudflare Worker `fmhy-global-sync` 请求 GitHub 启动工作流。09:37，GitHub 自带定时器再次检查。两个时间都是触发时间，实际开始时间取决于平台队列。
- 推送到 `main` 也会触发检查。日常更新通过上游提交、翻译层提交和待译数量去重，同一时间只执行一个工作流。需要重新构建时，可在 Actions 选择 Run workflow 并勾选 force。
- 构建任务检出 [fmhy/edit](https://github.com/fmhy/edit) 的指定版本，临时加入语言选择和翻译适配，再使用上游的 VitePress 构建整站和搜索索引。该任务没有发布凭据。
- 发布任务从独立的 `translations` 分支读取历史词库，调用 Workers AI 补译新文本，保存进度，再通过 Wrangler 将静态文件直接发布到 Cloudflare Pages。完成后核对正式域名的版本号。浏览器只读取静态译文，访问和切换语言均不调用模型。
- 词库按英语原文去重，每个值依次为简体中文、日文、韩文、西班牙文、法文、德文。常用界面词条可在 `ui.json` 和 `ui-europe.json` 校订。首次接入的历史文章可能分多天补译，缺失的译文暂用英文。
- 时间按 UTC 自然日计算，单日预留上限为 72 批，每批按 100 Neurons 估算。请求前先将预留记录推送到词库分支，重复启动也复用当天记录。预留数不是账户实际账单，其他项目共享账户额度。失败或触及限流时检查 Actions 日志与 Cloudflare 用量。
- 自动检测覆盖现有资源分类、文章及主题。若上游调整模板导致插入位置失效，或已知分类的条目骤减超过四分之一，任务会停止发布，等待核查。上次成功部署仍可使用。

## 部署与维护

本仓库维护翻译层，主题与资源来自上游，原许可和致谢保留在仓库与网站内。自托管时请将项目名称、域名、仓库路径等替换为自己的值。

1. GitHub Actions 仓库机密使用 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`。令牌限目标账户的 Pages 编辑和 Workers AI 读取、编辑权限。工作流内置令牌负责更新词库分支。
2. Cloudflare 定时 Worker 的机密 `GITHUB_TOKEN` 只需目标仓库的 Actions 读写权限。使用独立 KV 记录触发结果，配置参考 `cron.example.toml`。令牌到期后需轮换，GitHub 的补查不依赖这个令牌。
3. 本地检出本项目与同级目录 `upstream` 下的 FMHY 原仓库。使用 Node.js 24、pnpm 10、Python 3.12。在本项目运行 `node extract.mjs` 和 `node overlay.mjs`，随后在上游执行 `pnpm install --frozen-lockfile --ignore-scripts`。将 `COMMIT_REF` 指定为上游提交 SHA，然后执行 `pnpm docs:build`。
4. 回到本项目运行 `python collect.py`、`node build.mjs`，把翻译分支的 `dictionary.json` 复制到 `release/translations.json` 即可预览。设置 `CHECK_BUILD=1` 后运行 `node --test test.mjs` 可检查布局和构建产物。
5. 仅在本地补录词库时才需要 Magpie 和 Python requests。通过环境变量设置 `MAGPIE_KEY`、`INPUT_WORDS`（英语文本数组文件）、`GROUP`（asia 或 europe）与 `CACHE_PATH`，执行 `python translate.py`。最多同时发起两个请求，缓存写在仓库外。不要将个人登录凭据、机密或原始运行日志提交到 Git。
