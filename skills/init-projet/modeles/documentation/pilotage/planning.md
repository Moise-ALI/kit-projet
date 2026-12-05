# Planning

> **À quoi sert ce fichier** : le « quand » du projet. `cadrage.md` dit ce que contient chaque jalon ; ce fichier dit quand on vise de l'atteindre, quand il a été atteint, et, si le projet travaille en sprints, le rythme et le sprint en cours.
> **Qui le remplit** : `/kit:cadrage` (rythme, dates des jalons), `/kit:sprint` (sprints), `/kit:livrer` (dates réelles).
> **Source unique des dates** : aucune date de jalon ou de sprint n'est écrite ailleurs. Le diagramme se régénère depuis les tableaux, jamais l'inverse.

## Rythme

<!-- Réglé au cadrage. Sans sprints, supprimer les sections « Sprint en cours » et « Sprints passés ». -->
- Sprints : <oui / non>
- Durée d'un sprint : <2 semaines>
- Premier jour d'un sprint : <lundi>
- Disponibilité : <qui travaille sur le projet, à quelle part de son temps (« Léa, 3 jours par semaine »)>
- Jours sans travail prévus : <congés, fermetures… ou « aucun connu »>

## Calendrier des jalons

<!-- Un jalon par ligne, dans l'ordre de cadrage.md. « Fin visée » est une estimation, révisée à chaque revue de sprint ou fin de jalon ; « Fin réelle » s'écrit à la livraison. Une date imposée de l'extérieur se marque « (imposée) ». -->

| Jalon | Début | Fin visée | Fin réelle | État |
|---|---|---|---|---|
| 1 — <nom> | AAAA-MM-JJ | AAAA-MM-JJ | | 🔵 À faire / 🟡 En cours / ✅ Terminé |

```mermaid
gantt
  title Calendrier du projet
  dateFormat YYYY-MM-DD
  section Jalons
  1 — <nom> :j1, AAAA-MM-JJ, AAAA-MM-JJ
```

## Sprint en cours

<!-- Format lu par le plugin à l'ouverture d'une session : garder les intitulés tels quels.
Les tâches engagées dans le sprint sont marquées « sprint: <n> » dans le backlog de tasks.md. -->
- Sprint : <n>
- Du : AAAA-MM-JJ
- Au : AAAA-MM-JJ
- Objectif : <une phrase : ce qu'on pourra montrer à la fin du sprint>

## Sprints passés

<!-- Une ligne par sprint, écrite à la revue. « Fait / prévu » compte les tâches (ou leurs tailles si le projet les estime). -->

| Sprint | Du | Au | Objectif | Atteint ? | Fait / prévu | Rétrospective : l'action retenue |
|---|---|---|---|---|---|---|
