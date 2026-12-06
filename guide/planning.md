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

Pour chaque jalon : date de début, **fin visée**, **fin réelle**. La fin visée part de la disponibilité réelle des personnes (« 3 jours par semaine ») et d'une date imposée s'il y en a une ; c'est une **estimation**, marquée « sans mesure » tant qu'aucun sprint ni jalon ne l'a confrontée au rythme réel, puis donnée en fourchette jusqu'au troisième sprint, et révisée à chaque revue de sprint ou fin de jalon. Une date imposée qui ne tient plus est signalée franchement, avec les options : réduire le périmètre, accepter la nouvelle date, ou ajouter du temps.

Le fichier contient aussi un **diagramme de calendrier** (Mermaid, affiché par GitHub, GitLab et la plupart des éditeurs), régénéré depuis les tableaux à la planification, à la revue et à la livraison :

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
| **Planifier** | Un objectif en une phrase ; les tâches du jalon en cours qui le servent, jusqu'à la capacité des sprints précédents (comptée par jour de disponibilité, pour suivre absences et changements d'équipe) ; les dates. Les tâches engagées sont marquées `sprint: <n>` dans `tasks.md` et listées dans `planning.md` : c'est le « prévu » de la revue. |
| **Pendant** | Une demande nouvelle va au backlog : elle n'entre dans le sprint que si vous le décidez, en sortant autant de travail qu'elle en ajoute ; un bug urgent peut y entrer, et compte alors dans le « fait ». À l'ouverture de chaque session, le plugin rappelle le sprint en cours et les jours restants. |
| **Revue** | À la date de fin : fait, pas fait, objectif atteint ou non (montré pour de vrai, pas décrit). Ce qui n'est pas fait repart au sprint suivant, au backlog ou est abandonné : vous choisissez. La fin visée du jalon est réestimée. |
| **Rétrospective** | Dix minutes, trois questions, **une seule action** d'amélioration pour le sprint suivant, notée dans `planning.md` et vérifiée à la rétrospective d'après (`/kit:retour` seulement si elle devient une règle durable). |
| **Annuler** | Quand l'objectif n'a plus de sens : le sprint est clos avec sa raison, ses tâches retournent au backlog, il ne compte pas dans la capacité. |

Seul sur le projet ? Revue et rétrospective font une seule étape de cinq minutes.

Si la date de fin est passée sans revue, la reprise de session le signale et propose la revue ; une date mal écrite dans `planning.md` est signalée aussi, plutôt qu'ignorée.

**Avec des branches** : planifier, faire la revue et annuler se font sur la branche principale à jour, committés et poussés aussitôt (par une courte demande de fusion si elle est protégée). Une branche de tâche n'écrit rien dans `planning.md` ; ses tâches finies comptent quand elles sont fusionnées.

## Où c'est écrit

| Quoi | Où |
|---|---|
| Contenu des jalons | `documentation/cadrage.md` |
| Dates des jalons, rythme, sprint en cours, sprints passés | `documentation/pilotage/planning.md` (seul endroit des dates de jalons et de sprints ; `cadrage.md` y renvoie pour une date imposée) |
| Tâches engagées dans le sprint | `documentation/pilotage/tasks.md` (`sprint: <n>` sur la ligne du backlog) |
| Tâches et bugs faits dans un sprint, revues | `documentation/pilotage/history.md` (`(sprint <n>)` sur la ligne ; ce fichier n'est jamais tronqué) |
