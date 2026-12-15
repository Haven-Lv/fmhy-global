# FMHY Global

**简体中文** · [English](docs/README.en.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Español](docs/README.es.md) · [Français](docs/README.fr.md) · [Deutsch](docs/README.de.md)

[打开多语言站](https://fmhy-global.pages.dev/) · [FMHY 官网](https://fmhy.net/) · [同步记录](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [线上版本](https://fmhy-global.pages.dev/version.json)

FMHY Global 是 [FMHY（Free Media Heck Yeah）](https://github.com/fmhy/edit) 的非官方多语言翻译版。你可以沿用原站的分类、搜索和页内目录查找资源，在同一页对照中文和英文。资源顺序、推荐星标和外部链接均沿用原站。

## 如何切换语言

上方的语言链接用来切换这份 README。浏览网站时，点击右上角的**语言图标**，可在简体中文、英语、日语、韩语、西班牙语、法语和德语之间切换。网站会记住你的选择，当前页面和章节链接保持不变。

选择 **English** 即可查看原文。界面、标题和资源简介主要由机器翻译，部分词条经过人工校订。网站名、产品名、代码和网址通常保留原文。尚未翻译的内容会暂时显示英文。

## 发现问题

- **译文不准确或页面显示异常** · 请在[本项目 Issues](https://github.com/Haven-Lv/fmhy-global/issues) 附上页面链接、所选语言、原文和建议译法。也可以直接提交 [中文校对词表](zh.json) 的修改。
- **链接失效或想推荐新资源** · 请按 [FMHY 贡献指南](https://fmhy.net/other/contributing) 向原站反馈，让所有语言版本都能同步更新。

## 网站如何更新

Cloudflare 每天在北京时间 08:10 触发 GitHub Actions，GitHub 另在 09:37 安排备用检查。工作流从 [fmhy/edit](https://github.com/fmhy/edit) 构建网站，复用[已有译文](https://github.com/Haven-Lv/fmhy-global/tree/translations)，再由 Workers AI 在每日预算内补译新增内容。未完成的部分留到下一次更新。浏览页面和切换语言都不会调用 AI。

[部署与维护指南](docs/maintenance.md)介绍了定时任务、额度记录、本地预览和自托管步骤。

## 来源与致谢

感谢 [FMHY 团队](https://github.com/fmhy)和[所有贡献者](https://github.com/fmhy/edit/graphs/contributors)持续整理资源、撰写指南和维护链接。感谢 [taskylizard](https://github.com/taskylizard) 和主题贡献者开发原站的 VitePress 主题。本项目独立维护翻译与同步功能，与 FMHY 官方没有隶属关系。

[原始仓库](https://github.com/fmhy/edit) · [上游版权声明](UPSTREAM-NOTICE.txt) · [主题许可协议](APACHE-2.0.txt)
