# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md)

[Ouvrir FMHY Global](https://fmhy-global.pages.dev/) · [Site officiel](https://fmhy.net/)

FMHY Global est une édition non officielle en 7 langues de [FMHY (Free Media Heck Yeah)](https://github.com/fmhy/edit). Elle conserve la mise en page VitePress d’origine, les catégories, le sommaire, les étoiles de recommandation et les liens externes, tout en permettant de changer de langue sur place pour consulter le texte anglais à tout moment.

![Aperçu de l’interface FMHY Global](preview-fr.png)

## Langues et utilisation

Les liens ci-dessus changent la langue de ce README. Sur le site, la première visite s’adapte automatiquement à la langue du navigateur. Vous pouvez aussi cliquer sur **l’icône de langue** en haut à droite pour basculer sur place entre le chinois simplifié, l’anglais, le japonais, le coréen, l’espagnol, le français et l’allemand sans quitter la section en cours. Le site mémorise votre choix.

- **Consulter l’original** : Sélectionnez **English** pour afficher le texte source.
- **Portée de la traduction** : Les menus, titres et descriptions sont majoritairement traduits automatiquement, avec des corrections manuelles ponctuelles. Les noms de sites et de produits, le code et les URL restent généralement inchangés, et les nouveaux contenus pas encore traduits apparaissent temporairement en anglais.
- **Recherche sur le site** : L’index de recherche repose sur les pages anglaises d’origine. Une requête dans une autre langue n’est convertie en anglais que si elle correspond exactement à une entrée traduite ; en l’absence de résultat, essayez le nom anglais ou parcourez les catégories latérales.

## Signaler un problème et proposer des corrections

- **Erreur de traduction ou d’affichage** : [Ouvrez un ticket](https://github.com/Haven-Lv/fmhy-global/issues) avec l’URL de la page, la langue, le texte d’origine et la correction proposée, ou soumettez une Pull Request sur le glossaire d’interface ([`ui-europe.json`](../ui-europe.json)).
- **Lien brisé ou nouvelle ressource** : Suivez le [guide de contribution de FMHY](https://fmhy.net/other/contributing) afin que la mise à jour profite à toutes les langues.

## Mises à jour

Une tâche planifiée quotidienne, complétée par une vérification de secours, déclenche GitHub Actions. Le workflow génère le site depuis [fmhy/edit](https://github.com/fmhy/edit), réutilise les [traductions enregistrées](https://github.com/Haven-Lv/fmhy-global/tree/translations) et traduit progressivement les nouveaux textes avec Workers AI dans la limite du budget quotidien. Le reste est reporté à l’exécution suivante. Le site publié est entièrement statique : la navigation et le changement de langue ne sollicitent aucune IA.

État de synchronisation : [Historique des synchronisations](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [Version en ligne](https://fmhy-global.pages.dev/version.json)

Consultez le [guide de maintenance (en chinois)](maintenance.md) pour les horaires précis, le suivi du budget, l’aperçu local et l’auto-hébergement.

## Remerciements

Merci à [l’équipe FMHY](https://github.com/fmhy) et à [toutes les personnes qui contribuent au projet](https://github.com/fmhy/edit/graphs/contributors) pour la sélection des ressources et la mise à jour des guides, ainsi qu’à [taskylizard](https://github.com/taskylizard) et aux personnes ayant conçu le thème VitePress d’origine. Ce projet maintient uniquement la couche de traduction et de synchronisation en toute indépendance, sans affiliation avec FMHY.

[Dépôt d’origine](https://github.com/fmhy/edit) · [Mention de droit d’auteur](../UPSTREAM-NOTICE.txt) · [Licence du thème](../APACHE-2.0.txt)
