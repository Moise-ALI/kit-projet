# Planning

> **À quoi sert ce fichier** : le « quand » du projet. `cadrage.md` dit ce que contient chaque jalon ; ce fichier dit quand on vise de l'atteindre, quand il a été atteint, et, si le projet travaille en sprints, le rythme et le sprint en cours.
> **Qui le remplit** : `/kit:cadrage` (rythme, dates des jalons), `/kit:sprint` (sprints), `/kit:livrer` (dates réelles).
> **Source unique des dates de jalons et de sprints** (dates visées, réelles, imposées) : elles ne sont écrites nulle part ailleurs. Le diagramme se régénère depuis les tableaux, jamais l'inverse.
> **Branche** : ce fichier s'écrit sur la branche principale (planification, revue, livraison) ; une branche de tâche n'y écrit rien.

## Rythme

<!-- Réglé au cadrage. Sans sprints, supprimer les sections « Sprint en cours » et « Sprints passés ». -->
- Sprints : <oui / non>
- Durée d'un sprint : <2 semaines>
- Premier jour d'un sprint : <lundi>
- Disponibilité : <qui travaille sur le projet, à quelle part de son temps (« Léa, 3 jours par semaine »)>
- Jours sans travail prévus : <congés, fermetures… ou « aucun connu »>

## Calendrier des jalons

<!-- Un jalon par ligne, dans l'ordre de cadrage.md. « Fin visée » est une estimation, révisée à chaque revue de sprint ou fin de jalon ; tant qu'aucun sprint ni jalon ne l'a mesurée, la suivre de « (estimation sans mesure) ». « Fin réelle » s'écrit à la livraison. Une date imposée de l'extérieur se marque « (imposée) », avec sa raison. Un jalon sans date garde sa ligne, cases vides. -->

| Jalon | Début | Fin visée | Fin réelle | État |
|---|---|---|---|---|
| 1 — <nom> | AAAA-MM-JJ | AAAA-MM-JJ | | 🔵 À faire / 🟡 En cours / ✅ Terminé |

<!-- Diagramme : à ajouter dès qu'un jalon a des dates, régénéré depuis les tableaux (voir /kit:sprint, « Le diagramme »). Exemple :
```mermaid
gantt
  title Calendrier du projet
  dateFormat YYYY-MM-DD
  section Jalons
  1 — Import des relevés :active, j1, 2026-12-07, 2026-12-18
```
-->

## Sprint en cours

<!-- Format lu par le plugin à l'ouverture d'une session : garder les intitulés tels quels, dates en AAAA-MM-JJ.
Les tâches engagées sont aussi marquées « sprint: <n> » dans tasks.md ; la ligne « Engagées » ne change plus jusqu'à la revue : c'est le « prévu ». -->
- Sprint : <n>
- Du : AAAA-MM-JJ
- Au : AAAA-MM-JJ
- Objectif : <une phrase : ce qu'on pourra montrer à la fin du sprint>
- Engagées : <nombre> — <titres courts des tâches et bugs engagés>

## Sprints passés

<!-- Une ligne par sprint, écrite à la revue (ou à l'annulation : « Annulé » et la raison dans « Atteint ? »). « Fait / prévu » compte les tâches et bugs (ou leurs tailles si le projet les estime) : fait = lignes « (sprint <n>) » de history.md, prévu = ligne « Engagées ». « Jours dispo » = jours de travail disponibles de toute l'équipe sur le sprint : la capacité se calcule par jour. -->

| Sprint | Du | Au | Jours dispo | Objectif | Atteint ? | Fait / prévu | Rétrospective : l'action retenue |
|---|---|---|---|---|---|---|---|
