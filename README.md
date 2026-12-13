# FMHY Global

**[打开多语言站](https://fmhy-global.pages.dev) · [FMHY 官网](https://fmhy.net/) · [原仓库 fmhy/edit](https://github.com/fmhy/edit)**

FMHY Global 是 [FMHY（Free Media Heck Yeah）](https://fmhy.net/) 的非官方多语言翻译版。我们沿用原站的 VitePress 主题、首页、分类顺序、侧栏、页内目录、主题切换和搜索，在右上角加入语言选择器。

选择 **简体中文、English、日本語、한국어** 即可切换当前页面的语言。站点会记住你的选择。选择 English 可查看英文原文，原有页面地址和章节锚点保持不变。

## 来源与致谢

感谢 **[FMHY 团队](https://github.com/fmhy)** 和 **[所有贡献者](https://github.com/fmhy/edit/graphs/contributors)** 长期整理和维护资源、编写指南、校对链接，也感谢 **[taskylizard](https://github.com/taskylizard)** 与主题贡献者开发原站的界面和功能。

- 资源条目、推荐星标、分类与英文文档来自 [fmhy/edit](https://github.com/fmhy/edit)。页面底部保留原始版本链接，导航栏的 GitHub 图标指向原仓库。
- 本项目维护语言选择、翻译词库及同步适配，与 FMHY 官方没有隶属关系。原站的代码和内容归相应权利人所有。构建保留上游版权声明及 [VitePress 主题许可说明](https://github.com/fmhy/edit/blob/main/docs/.vitepress/LICENSE)。
- 发现资源失效或希望补充内容，可按 [FMHY 贡献指南](https://fmhy.net/other/contributing) 反馈。翻译、语言切换和显示问题请提交到 [本项目 Issues](https://github.com/Haven-Lv/fmhy-global/issues)。

## 翻译范围

界面、分类标题和资源简介以机器翻译为主，常用界面词条由本项目校订。站点名称、产品名、代码和网址尽量保留原文。部分长文、历史日志、动态提示及尚无译文的条目会显示英文。遇到涉及安全、使用限制或注册要求的信息，请以原文为准。

## English

FMHY Global is an unofficial translation of [FMHY](https://fmhy.net/) into Simplified Chinese, Japanese and Korean, with the original English available at any time. The language selector keeps you on the same page. The original layout and navigation come from [fmhy/edit](https://github.com/fmhy/edit). Many thanks to the FMHY team, taskylizard and everyone who maintains the wiki and its theme.

## 构建与维护

仓库只维护翻译层。原站源码从上游获取，避免维护第二套主题。本次适配基于 [c9a59359](https://github.com/fmhy/edit/commit/c9a5935956e133e7d6ea7b26c864aba62516bc19)。请使用 Node.js 24、pnpm 10、Python 3.12 和 requests。

1. 将本仓库和独立的 [fmhy/edit](https://github.com/fmhy/edit) 检出到同级目录。上游目录名为 `upstream`。在干净的上游副本内执行 `pnpm install --frozen-lockfile --ignore-scripts`。
2. 回到本仓库，执行 `node extract.mjs` 和 `node overlay.mjs`。后者在上游工作副本中接入语言选择器、站点标识、搜索词匹配和来源链接。
3. 在上游目录中将环境变量 `COMMIT_REF` 设为 `git rev-parse HEAD` 的输出，然后执行 `pnpm docs:build`。
4. 回到本仓库，执行 `python collect.py`。初次生成译文时，通过进程环境变量提供 `MAGPIE_KEY`，执行 `python translate.py`。再将 `INPUT_WORDS` 指向 `../extra.json` 并重新执行翻译脚本。脚本通过本机网关翻译公开文本，复用仓库外的 `../cache.jsonl`。请勿提交密钥或本地账号配置。
5. 执行 `node build.mjs`，以 `release/` 作为部署目录。设置 `CHECK_BUILD=1` 后运行 `node --test test.mjs` 检查主分类词库和同步逻辑。

Cloudflare Pages 和定时 Worker 共用独立的 KV 命名空间。部署前将示例配置复制为 `wrangler.toml` 与 `cron.local.toml`，填入自己的项目名称、站点地址和 KV 标识。用 `wrangler pages deploy release --branch main` 发布，并用 `wrangler deploy --config cron.local.toml` 启用增量翻译。

定时任务每天固定一次上游版本，每 20 分钟处理一个分类。Workers AI 在调用前按时段预留预算，遇到失败会保留上次成功结果。项目预算是估算值，账户内的其他应用也可能共用额度。上游主题、新页面和全文搜索索引的变化需要重新构建。
