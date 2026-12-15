# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[多言語版を開く](https://fmhy-global.pages.dev/) · [公式サイト](https://fmhy.net/) · [同期履歴](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [公開中のバージョン](https://fmhy-global.pages.dev/version.json)

FMHY Global は [FMHY（Free Media Heck Yeah）](https://github.com/fmhy/edit) の非公式多言語版です。元のサイトと同じカテゴリーや検索機能、ページ内の目次を使って、目的の情報を探せます。掲載順、おすすめの星印、リンク先も原文のままです。

## 言語を切り替える

上のリンクから、この README の表示言語を選べます。サイトでは右上の**言語アイコン**を使います。簡体字中国語、英語、日本語、韓国語、スペイン語、フランス語、ドイツ語に対応しています。ページ内の同じ箇所で言語を切り替えられ、次回も選んだ言語で表示されます。

原文を確認するには **English** を選んでください。画面上の文言、見出し、説明文は主に機械翻訳で、一部は人の手で校正しています。サイト名、製品名、コード、URL は原則として原文を維持し、未翻訳の箇所は英語で表示します。

## 問題を報告する

- 誤訳や表示の不具合は、ページの URL、言語、原文、修正案を添えて [Issues](https://github.com/Haven-Lv/fmhy-global/issues) でお知らせください。
- リンク切れの報告や新しいサイトの推薦は、全言語版に反映されるよう [FMHY の投稿ガイド](https://fmhy.net/other/contributing) に沿ってお願いします。

## 更新の仕組み

毎日 00:10（UTC）に Cloudflare が GitHub Actions を起動し、01:37（UTC）には GitHub 側でも予備の確認が予定されています。[fmhy/edit](https://github.com/fmhy/edit) を基にサイトをビルドし、[保存済みの訳文](https://github.com/Haven-Lv/fmhy-global/tree/translations) を再利用します。新しい文章は Workers AI で 1 日の予算内で翻訳し、残りは次回に繰り越します。閲覧時や言語の切り替え時に AI は呼び出しません。

ローカルでの確認やデプロイ、予算管理については[運用ガイド（中国語）](../docs/maintenance.md)をご覧ください。

## 謝辞

情報の収集とガイドの更新を続ける [FMHY チーム](https://github.com/fmhy)と[すべての貢献者](https://github.com/fmhy/edit/graphs/contributors)、VitePress テーマを開発した [taskylizard](https://github.com/taskylizard) とテーマの貢献者に感謝します。翻訳と同期の仕組みは FMHY Global が独自に管理しています。

[元のリポジトリ](https://github.com/fmhy/edit) · [著作権表示](../UPSTREAM-NOTICE.txt) · [テーマのライセンス](../APACHE-2.0.txt)
