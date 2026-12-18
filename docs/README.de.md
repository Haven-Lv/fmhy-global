# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch**

[Deutsche Ausgabe öffnen](https://fmhy-global.pages.dev/de/) · [Originalwebsite](https://fmhy.net/)

FMHY Global ist eine inoffizielle Ausgabe von [FMHY (Free Media Heck Yeah)](https://github.com/fmhy/edit) in 7 Sprachen. Das ursprüngliche VitePress-Layout, Kategorien, Inhaltsverzeichnis, Empfehlungssterne und externe Links bleiben erhalten – mit eigenen statischen Sprachrouten und lokalen Suchindizes für jede Sprache.

![Vorschau der Oberfläche von FMHY Global](preview-de.png)

## Sprachen und Nutzung

Über die Links oben wechselst du die Sprache dieser README. Auf der Website besitzt jede Sprache eine eigene statische Route (`/` für Englisch, `/de/` für Deutsch usw.). Über das **Sprachsymbol** oben rechts wechselst du direkt zwischen den 7 Sprachversionen und bleibst dabei auf derselben Seite und im selben Abschnitt.

- **Originaltext ansehen**: Wähle **English**, um die entsprechende englische Originalseite zu öffnen.
- **Umfang der Übersetzung**: Menüs, Überschriften und Beschreibungen werden überwiegend maschinell übersetzt und stellenweise manuell korrigiert. Namen von Websites und Produkten, Code und URLs bleiben meist unverändert; noch nicht übersetzte neue Einträge erscheinen vorübergehend auf Englisch.
- **Website-Suche**: Jede Sprache erhält einen eigenen lokalen Suchindex, sodass du direkt auf Deutsch oder nach dem englischen Namen suchen kannst.

## Fehler melden und Korrekturen beitragen

- **Übersetzungs- oder Darstellungsfehler**: [Erstelle ein Issue](https://github.com/Haven-Lv/fmhy-global/issues) mit Seiten-URL, Sprache, Originaltext und Korrekturvorschlag oder reiche einen Pull Request für das [deutsche Glossar (`locales/de.json`)](../locales/de.json) ein.
- **Defekte Links oder neue Ressourcen**: Nutze den [Leitfaden für Beiträge zu FMHY](https://fmhy.net/other/contributing), damit die Änderung in allen Sprachversionen ankommt.

## Aktualisierungen

Ein täglicher Zeitplan samt zusätzlicher Sicherheitsprüfung startet GitHub Actions. Der Workflow erstellt die Website aus [fmhy/edit](https://github.com/fmhy/edit), verwendet [gespeicherte Übersetzungen](https://github.com/Haven-Lv/fmhy-global/tree/translations) erneut und übersetzt neue Texte schrittweise mit Workers AI im Rahmen des Tagesbudgets. Offene Einträge folgen beim nächsten Durchlauf. Da die Website vollständig statisch ausgeliefert wird, ruft weder das Lesen noch der Sprachwechsel ein KI-Modell auf.

Synchronisierungsstatus: [Synchronisierungsverlauf](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [Aktuelle Version](https://fmhy-global.pages.dev/version.json)

Details zu Zeitplänen, Budgetkontrolle, lokaler Vorschau und Self-Hosting findest du in der [Wartungsanleitung (Chinesisch)](maintenance.md).

## Danksagung

Vielen Dank an das [FMHY-Team](https://github.com/fmhy) und [alle Mitwirkenden](https://github.com/fmhy/edit/graphs/contributors) für die Auswahl der Ressourcen und die Pflege der Anleitungen sowie an [taskylizard](https://github.com/taskylizard) und alle Beteiligten am ursprünglichen VitePress-Theme. Dieses Projekt pflegt ausschließlich die Übersetzungs- und Synchronisierungsschicht unabhängig vom FMHY-Team.

[Originalrepository](https://github.com/fmhy/edit) · [Urheberrechtshinweis](../UPSTREAM-NOTICE.txt) · [Lizenz des Themes](../APACHE-2.0.txt)
