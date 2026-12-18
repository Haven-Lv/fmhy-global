# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch**

[FMHY Global öffnen](https://fmhy-global.pages.dev/) · [Originalwebsite](https://fmhy.net/)

FMHY Global ist eine inoffizielle Ausgabe von [FMHY (Free Media Heck Yeah)](https://github.com/fmhy/edit) in 7 Sprachen. Das ursprüngliche VitePress-Layout, Kategorien, Inhaltsverzeichnis, Empfehlungssterne und externe Links bleiben erhalten; die Sprache lässt sich direkt auf der aktuellen Seite wechseln, um jederzeit das englische Original gegenzulesen.

![Vorschau der Oberfläche von FMHY Global](preview-de.png)

## Sprachen und Nutzung

Über die Links oben wechselst du die Sprache dieser README. Auf der Website wird beim ersten Besuch automatisch die Browsersprache erkannt. Außerdem kannst du über das **Sprachsymbol** oben rechts direkt zwischen vereinfachtem Chinesisch, Englisch, Japanisch, Koreanisch, Spanisch, Französisch und Deutsch wechseln, ohne Seite oder Abschnitt zu verlassen. Die Website merkt sich deine Auswahl.

- **Originaltext ansehen**: Wähle **English**, um den englischen Quelltext anzuzeigen.
- **Umfang der Übersetzung**: Menüs, Überschriften und Beschreibungen werden überwiegend maschinell übersetzt und stellenweise manuell korrigiert. Namen von Websites und Produkten, Code und URLs bleiben meist unverändert; noch nicht übersetzte neue Einträge erscheinen vorübergehend auf Englisch.
- **Website-Suche**: Der Suchindex basiert auf den englischen Originalseiten. Nicht-englische Suchbegriffe werden nur dann ins Englische übertragen, wenn sie exakt einem gespeicherten übersetzten Eintrag entsprechen. Falls nichts gefunden wird, suche nach dem englischen Namen oder nutze die Kategorien in der Seitenleiste.

## Fehler melden und Korrekturen beitragen

- **Übersetzungs- oder Darstellungsfehler**: [Erstelle ein Issue](https://github.com/Haven-Lv/fmhy-global/issues) mit Seiten-URL, Sprache, Originaltext und Korrekturvorschlag oder reiche einen Pull Request für das Oberflächen-Glossar ([`ui-europe.json`](../ui-europe.json)) ein.
- **Defekte Links oder neue Ressourcen**: Nutze den [Leitfaden für Beiträge zu FMHY](https://fmhy.net/other/contributing), damit die Änderung in allen Sprachversionen ankommt.

## Aktualisierungen

Ein täglicher Zeitplan samt zusätzlicher Sicherheitsprüfung startet GitHub Actions. Der Workflow erstellt die Website aus [fmhy/edit](https://github.com/fmhy/edit), verwendet [gespeicherte Übersetzungen](https://github.com/Haven-Lv/fmhy-global/tree/translations) erneut und übersetzt neue Texte schrittweise mit Workers AI im Rahmen des Tagesbudgets. Offene Einträge folgen beim nächsten Durchlauf. Da die Website vollständig statisch ausgeliefert wird, ruft weder das Lesen noch der Sprachwechsel ein KI-Modell auf.

Synchronisierungsstatus: [Synchronisierungsverlauf](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [Aktuelle Version](https://fmhy-global.pages.dev/version.json)

Details zu Zeitplänen, Budgetkontrolle, lokaler Vorschau und Self-Hosting findest du in der [Wartungsanleitung (Chinesisch)](maintenance.md).

## Danksagung

Vielen Dank an das [FMHY-Team](https://github.com/fmhy) und [alle Mitwirkenden](https://github.com/fmhy/edit/graphs/contributors) für die Auswahl der Ressourcen und die Pflege der Anleitungen sowie an [taskylizard](https://github.com/taskylizard) und alle Beteiligten am ursprünglichen VitePress-Theme. Dieses Projekt pflegt ausschließlich die Übersetzungs- und Synchronisierungsschicht unabhängig vom FMHY-Team.

[Originalrepository](https://github.com/fmhy/edit) · [Urheberrechtshinweis](../UPSTREAM-NOTICE.txt) · [Lizenz des Themes](../APACHE-2.0.txt)
