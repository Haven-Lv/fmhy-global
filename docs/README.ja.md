# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[多言語版を開く](https://fmhy-global.pages.dev/) · [公式サイト](https://fmhy.net/)

FMHY Global は [FMHY（Free Media Heck Yeah）](https://github.com/fmhy/edit) の非公式 7 言語版です。元の VitePress レイアウト、カテゴリー、ページ内の目次、おすすめの星印、外部リンクをそのまま維持しつつ、同じページ上で 7 言語を切り替えて原文と照らし合わせることができます。

![FMHY Global の画面プレビュー](preview-ja.png)

## 言語切り替えと使い方

上のリンクからこの README の表示言語を選べます。サイトでは初回アクセス時にブラウザの言語へ自動で切り替わり、右上の**言語アイコン**から簡体字中国語、英語、日本語、韓国語、スペイン語、フランス語、ドイツ語をその場で切り替えることもできます。選んだ言語は保存され、切り替え後も現在のページやセクション位置は維持されます。

- **原文を確認する**：**English** に切り替えると元の英語テキストを表示できます。
- **翻訳の範囲**：画面文言、見出し、説明文は主に機械翻訳で、一部の表現は人の手で校正しています。サイト名、製品名、コード、URL は原則として原文を維持し、未翻訳の新規項目は一時的に英語で表示されます。
- **サイト内検索**：検索インデックスは元の英語ページを基に構築されています。英語以外のキーワードは既存の完全一致訳文のみ英語へ変換されるため、見つからない場合は英語名で検索するか左側のカテゴリーから探してください。

## 問題の報告と訳文の修正

- **誤訳や表示の不具合**：ページの URL、言語、原文、修正案を添えて [Issues](https://github.com/Haven-Lv/fmhy-global/issues) からお知らせください。訳文の修正は[日本語の用語集（`locales/ja.json`）](../locales/ja.json)へのプルリクエストでも受け付けています。
- **リンク切れの報告や新規サイトの推薦**：全言語版へ反映されるよう、[FMHY の投稿ガイド](https://fmhy.net/other/contributing)に沿って本家へ報告してください。

## 更新の仕組み

毎日定時の自動処理と予備の確認により GitHub Actions が実行されます。[fmhy/edit](https://github.com/fmhy/edit) からサイトをビルドして[保存済みの訳文](https://github.com/Haven-Lv/fmhy-global/tree/translations)を再利用し、新規テキストを Workers AI で 1 日の予算内に少しずつ翻訳します。残りは次回に繰り越されます。公開サイトは完全な静的配信のため、閲覧や言語切り替え時に AI は呼び出されません。

同期状況：[同期履歴](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [公開中のバージョン](https://fmhy-global.pages.dev/version.json)

スケジュール詳細、予算管理、ローカル確認、セルフホスト手順については[運用ガイド（中国語）](maintenance.md)をご覧ください。

## 謝辞

情報の収集とガイドの更新を続ける [FMHY チーム](https://github.com/fmhy)と[すべての貢献者](https://github.com/fmhy/edit/graphs/contributors)、および元の VitePress テーマを開発した [taskylizard](https://github.com/taskylizard) とテーマ貢献者に感謝します。本プロジェクトは翻訳と同期の仕組みのみを独自に管理しており、FMHY 公式とは無関係です。

[元のリポジトリ](https://github.com/fmhy/edit) · [著作権表示](../UPSTREAM-NOTICE.txt) · [テーマのライセンス](../APACHE-2.0.txt)
