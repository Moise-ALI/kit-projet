# Documentation du projet

Ce dossier est versionné avec le code. Il sert à deux lecteurs : une personne qui découvre le projet, et l'assistant IA qui y travaille (voir `AGENTS.md` à la racine).

## Comprendre le projet

| Fichier | Contenu |
|---|---|
| `cadrage.md` | Pourquoi ce projet, pour qui, ce que contient la première version, les jalons |
| `context.md` | À quoi sert le projet, pour qui, comment il fonctionne, ses pièges |
| `architecture.md` | Organisation du code, rôle de chaque partie, décisions prises et pourquoi |
| `dev.md` | Installer, lancer, tester |
| `rules.md` | Ce qui est interdit et obligatoire dans ce projet |
| `garde-fous.json` | Les règles inviolables : fichiers protégés, commandes interdites (modifié à la main uniquement) |
| `capteurs.json` | Les contrôles automatiques : commandes lancées après une modification et avant un commit (modifié à la main uniquement) |
| `features/` | Une fiche par fonctionnalité : besoin, comportement attendu, critères d'acceptation et leurs preuves, décisions |
| `questions.md` | Questions métier en attente de réponse |
| `outillage.md` | Les outils mis en place pour travailler avec une IA (skills, agents, MCP, plugins) et pourquoi |
| `modules/` | Projet découpé en modules : une fiche par module (responsabilité, interfaces, dépendances) |
| `conception/` | Documents de conception des changements d'envergure : options, solution, contrats, critique |

## Suivre le travail

| Fichier | Contenu |
|---|---|
| `pilotage/tasks.md` | Tâche en cours, bugs ouverts, backlog |
| `pilotage/history.md` | Une ligne par tâche terminée |
| `pilotage/planning.md` | Le « quand » : dates visées et réelles des jalons, rythme de travail, sprint en cours et sprints passés, avec un diagramme de calendrier |
| `pilotage/inbox/` | Idées en vrac, avant qu'elles deviennent une fiche |
| `pilotage/archive/` | Détail des tâches et bugs terminés, par année |

Règle : chaque information vit à un seul endroit ; ailleurs, on y renvoie.
