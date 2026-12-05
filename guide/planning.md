# Calendrier et sprints

Le cadrage dit **ce que** contient chaque jalon. Le planning dit **quand** : la date visée de chaque jalon, la date à laquelle il a vraiment été atteint, et, si vous le choisissez, un rythme de travail en sprints. Tout est écrit dans un seul fichier versionné, `documentation/pilotage/planning.md` : aucun outil extérieur n'est nécessaire, et la méthode reste la même avec ou sans GitHub.

## Rien n'est imposé

Le cadrage pose deux questions, avec une recommandation selon la taille du projet :

| | Petit | Moyen | Grand |
|---|---|---|---|
| Dates sur les jalons | Si vous en avez | Recommandé | Recommandé |
| Sprints | Non : les jalons suffisent | Au choix | Recommandé |

Sans date ni sprint, il n'y a pas de fichier `planning.md`, et rien ne change dans le cycle de travail. Un projet existant peut s'y mettre à tout moment avec `/kit:sprint`.

## Le calendrier des jalons

Pour chaque jalon : date de début, **fin visée**, **fin réelle**. La fin visée part de la disponibilité réelle des personnes (« 3 jours par semaine ») et d'une date imposée s'il y en a une ; elle est une estimation, révisée à chaque revue de sprint ou fin de jalon. Une date imposée qui ne tient plus est signalée franchement, avec les options : réduire le périmètre, accepter la nouvelle date, ou ajouter du temps.

Le fichier contient aussi un **diagramme de calendrier** (Mermaid, affiché par GitHub, GitLab et la plupart des éditeurs), régénéré depuis les tableaux à chaque mise à jour :

```mermaid
gantt
  title Calendrier du projet
  dateFormat YYYY-MM-DD
  section Jalons
  1 — Import des relevés   :done, j1, 2026-12-07, 2026-12-18
  2 — Tableau de bord      :active, j2, 2026-12-21, 2027-01-29
  section Sprints
  Sprint 1                 :done, s1, 2026-12-07, 2026-12-18
  Sprint 2                 :active, s2, 2026-12-21, 2027-01-08
```

## Les sprints

Un sprint est une période fixe, **deux semaines** par défaut, avec un **objectif qu'on peut montrer** à la fin. Le jalon donne le contenu, le sprint donne le rythme : un sprint pioche dans le backlog du jalon en cours, il n'ajoute pas de travail.

`/kit:sprint` reconnaît tout seul le moment :

| Moment | Ce qui se passe |
|---|---|
| **Planifier** | Un objectif en une phrase ; les tâches du jalon en cours qui le servent, jusqu'à la capacité mesurée sur les sprints précédents ; les dates. Les tâches engagées sont marquées `sprint: <n>` dans `tasks.md`. |
| **Pendant** | Une demande nouvelle va au backlog : elle n'entre dans le sprint que si vous le décidez, en sortant autant de travail qu'elle en ajoute. À l'ouverture de chaque session, le plugin rappelle le sprint en cours et les jours restants. |
| **Revue** | À la date de fin : fait, pas fait, objectif atteint ou non (montré pour de vrai, pas décrit). Ce qui n'est pas fait repart au sprint suivant, au backlog ou est abandonné : vous choisissez. La fin visée du jalon est réestimée. |
| **Rétrospective** | Dix minutes, trois questions, **une seule action** d'amélioration pour le sprint suivant, rangée au bon endroit avec `/kit:retour`, et vérifiée à la rétrospective d'après. |

Si la date de fin est passée sans revue, la reprise de session le signale : on fait la revue avant d'engager du travail.

## Où c'est écrit

| Quoi | Où |
|---|---|
| Contenu des jalons | `documentation/cadrage.md` |
| Dates des jalons, rythme, sprint en cours, sprints passés | `documentation/pilotage/planning.md` (seul endroit où une date est écrite) |
| Tâches engagées dans le sprint | `documentation/pilotage/tasks.md` (`sprint: <n>` sur la ligne du backlog) |
| Revues de sprint | une ligne dans `documentation/pilotage/history.md` |
