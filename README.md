# FMHY Global

**简体中文** · [English](docs/README.en.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md) · [Español](docs/README.es.md) · [Français](docs/README.fr.md) · [Deutsch](docs/README.de.md)

[打开中文站](https://fmhy-global.pages.dev/zh/) · [FMHY 官网](https://fmhy.net/)

FMHY Global 是 [FMHY（Free Media Heck Yeah）](https://github.com/fmhy/edit)的非官方七语翻译版，完整保留原站的 VitePress 布局、分类结构、页内目录、推荐星标和外部链接。每种语言均提供独立的静态页面路径与本地搜索索引，随时可切回英文对照原文。

![FMHY Global 中文界面预览](docs/preview-zh.png)

## 语言与使用说明

顶部的语言链接用于切换本 README。在网站中，7 种语言分别对应独立路径（如 `/zh/`、`/ja/`、`/ko/` 等，英文位于根路径 `/`），点击右上角的**语言图标**即可在当前页面和章节位置之间切换，切换后保留所在章节锚点。

- **查看原文**：切换到 **English** 即可跳转到对应页面的上游英文原文。
- **翻译范围**：界面、标题和资源简介主要由机器翻译，部分高频词条经过人工校订；网站名、产品名、代码和网址通常保留原文，尚未翻译的新增内容会暂时显示英文。
- **站内搜索**：每种语言均配有独立的本地搜索索引，可直接搜索当前语言关键词或网站英文原名。

## 发现问题与参与校订

- **译文不准确或页面显示异常**：请在 [GitHub Issues](https://github.com/Haven-Lv/fmhy-global/issues) 中附上页面链接、所选语言、原文和建议译法；也可以直接向[中文校对词表](locales/zh.json)提交 Pull Request。
- **链接失效或推荐新资源**：请按 [FMHY 贡献指南](https://fmhy.net/other/contributing)向原站反馈，上游更新后会同步到所有语言版本。

## 网站如何更新

系统每天定时自动触发 GitHub Actions，并设有备用检查任务。工作流从 [fmhy/edit](https://github.com/fmhy/edit) 构建站点，复用[已有译文](https://github.com/Haven-Lv/fmhy-global/tree/translations)，再由 Workers AI 在每日预算内增量补译新增文本，未完成的部分留到下一次更新。站点为纯静态部署，浏览页面和切换语言都不会调用 AI。

查看当前同步状态：[同步记录](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [线上版本](https://fmhy-global.pages.dev/version.json)

如需了解定时时间表、额度控制、本地预览与自托管步骤，请参阅[部署与维护指南](docs/maintenance.md)。

## 来源与致谢

感谢 [FMHY 团队](https://github.com/fmhy)与[所有贡献者](https://github.com/fmhy/edit/graphs/contributors)持续整理资源、撰写指南和维护链接，也感谢 [taskylizard](https://github.com/taskylizard) 和主题贡献者开发原站的 VitePress 主题。本项目仅独立维护翻译与同步层，与 FMHY 官方没有隶属关系。

[原始仓库](https://github.com/fmhy/edit) · [上游版权声明](UPSTREAM-NOTICE.txt) · [主题许可协议](APACHE-2.0.txt)
