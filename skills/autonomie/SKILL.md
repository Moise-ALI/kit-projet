---
name: autonomie
description: Régler ce que l'IA a le droit de faire — rester dans le dossier du projet ou non, modifier les fichiers librement ou sur accord, lancer des commandes, agir sur git (lecture seule, commit, push), installer des dépendances — pour le poste entier, pour l'équipe d'un projet, ou pour soi sur un projet. Écrit les permissions de Claude Code (appliquées par l'outil lui-même) et note le choix dans documentation/rules.md. À utiliser à l'installation d'un projet, quand une organisation impose des limites, ou quand l'utilisateur veut donner plus ou moins de liberté à l'IA.
argument-hint: [poste | projet | moi]
---

Demande : $ARGUMENTS

Ce que l'IA peut faire sur la machine est une décision de la personne, et parfois de son organisation : ne jamais l'élargir sans accord explicite, ni par commodité. Les réglages s'appliquent par Claude Code lui-même ; la correspondance exacte entre les réponses et les réglages est dans `reglages.md` (dans ce dossier).

## 1. À quel niveau ?

| Niveau | Fichier | Quand |
|---|---|---|
| **Poste** : tous les projets de cette machine | `~/.claude/settings.json` | L'organisation ou la personne fixe des limites générales (« jamais de push par l'IA ») |
| **Projet, pour l'équipe** | `.claude/settings.json` du projet, versionné | La règle vaut pour tous ceux qui travaillent sur ce projet |
| **Projet, pour moi seul** | `.claude/settings.local.json`, non versionné | Préférence personnelle sur ce projet |

Les interdictions s'additionnent : une interdiction posée à n'importe quel niveau l'emporte, aucun niveau ne peut lever l'interdiction d'un autre. Un poste encadré par l'organisation reste donc encadré dans tous les projets.

## 2. Les questions

Proposer d'abord un **profil** (outil de questions à choix), puis le détail pour ajuster :

| Question | Encadré | Équilibré (recommandé) | Autonome |
|---|---|---|---|
| Où l'IA peut-elle écrire ? | Dossier du projet seulement | Dossier du projet seulement | Dossier du projet seulement |
| Peut-elle lire hors du projet ? | Non (sauf les fichiers du kit) | Sur accord, jamais les dossiers sensibles | Sur accord, jamais les dossiers sensibles |
| Modifier les fichiers du projet | Sur accord, à chaque fois | Librement | Librement |
| Lancer des commandes | Sur accord, à chaque fois | Celles du projet (tests, analyse) librement, le reste sur accord | Le mode automatique de Claude Code, s'il est disponible |
| Git | Lecture seule (état, historique, différences) | Commit sur accord, pas de push | Commit et push sur accord |
| Installer des dépendances, télécharger | Interdit | Sur accord | Sur accord |
| Déployer (seulement si le projet se déploie) | Interdit | Interdit | Recette seulement ; production sur accord donné pour chaque déploiement |

Toujours interdit, quel que soit le profil : donner l'accord exigé par un environnement de déploiement ; réécrire l'historique partagé (`push --force`, `reset --hard` sur une branche partagée), lire les dossiers d'identifiants (clés SSH, identifiants cloud, trousseaux).

Si l'utilisateur ne sait pas ce que son organisation autorise, recommander **encadré** au niveau poste et l'inviter à vérifier.

## 3. Écrire les réglages

1. Lire le fichier cible s'il existe et **fusionner** : garder ses réglages, ajouter aux listes, ne jamais remplacer une liste entière. Ne jamais retirer une interdiction existante sans que la personne l'ait demandé explicitement.
2. Construire les réglages avec `reglages.md`, adaptés au système (Windows : règles pour PowerShell aussi) et aux commandes réelles du projet (`documentation/dev.md`, `documentation/capteurs.json`).
3. Montrer le résultat en clair (« l'IA pourra… / devra demander pour… / ne pourra jamais… ») puis le JSON, et attendre l'accord.
4. Écrire le fichier. Si Claude Code refuse l'écriture (un réglage déjà actif peut interdire à l'IA de modifier ses propres réglages), donner le contenu à coller à la main et le chemin du fichier.
5. Niveau « moi seul » : vérifier que `.claude/settings.local.json` est dans `.gitignore`, sinon l'y ajouter.

## 4. Documenter

- **Niveau projet (équipe)** : remplir la section « Autonomie de l'IA » de `documentation/rules.md` avec le profil et ses écarts. C'est ce qu'une autre IA ou une personne lira : elle respecte ces règles même sans Claude Code.
- **Niveau poste** : une ligne dans la section « Cette machine » de `~/.claude/CLAUDE.md` (« Autonomie de l'IA sur ce poste : encadré, réglé dans ~/.claude/settings.json »).

## 5. Vérifier

Les réglages s'appliquent à la session suivante (ou après `/reload-plugins`). Proposer une vérification dans cette nouvelle session, sans risque : par exemple `git push --dry-run` doit être refusé si le push est interdit, et une écriture d'essai hors du projet doit être refusée. Dire honnêtement ce qui n'a pas été vérifié.

Limites à signaler : les règles portent sur les commandes telles qu'elles sont écrites ; une commande détournée (script intermédiaire, `git -C <dossier>`) peut leur échapper. Pour une garantie forte, le sandbox de Claude Code (voir `reglages.md`) confine aussi les commandes shell, et les protections côté serveur (branches protégées) restent la vraie barrière pour le push.
