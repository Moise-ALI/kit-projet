# Règles — lire avant toute modification

## Interdictions absolues

- Coder sans avoir lu `documentation/pilotage/tasks.md` (risque de hors-périmètre).
- Créer une logique en double : vérifier qu'un service ou une fonction ne le fait pas déjà.
- Écrire un secret (mot de passe, clé, jeton) dans le code ou dans `documentation/`.
- <Interdictions propres au projet>

## Obligations

- Respecter les exigences de qualité de `documentation/cadrage.md` (`EQ-`) dans chaque changement : tests, sécurité, accessibilité, adaptation aux écrans selon le type de projet.
- Cocher les étapes dans `documentation/pilotage/tasks.md` au fur et à mesure, pas à la fin.
- Noter toute décision d'architecture non triviale dans `documentation/architecture.md` (Décisions).
- Mettre à jour `documentation/context.md` si un comportement global change.
- Commits, branches et demandes de fusion selon la section « Organisation git » ci-dessous.
- <Obligations propres au projet>

## Organisation git

<Réglée par `/kit:init-projet` (procédure `skills/init-projet/git.md` du kit). Les conventions de commit et de branche sont vérifiées par le hook git `.githooks/commit-msg`, pour tout le monde, une fois activé dans le clone (`git config core.hooksPath .githooks`, voir `dev.md`) ; il ne se contourne pas (`--no-verify`) et ne se modifie qu'à la main.>

- Hébergement : <GitHub / GitLab / autre serveur / aucun>
- Branche principale : <main> — <protégée sur le serveur : pas de push direct, intégration continue exigée avant fusion / non protégée / pas de serveur>
- Manière de travailler : <directement sur la branche principale / une branche par tâche, fusionnée par demande de fusion (relue par : …)>
- Mise à jour d'une branche de tâche : <fusion de la branche principale / rebase>
- Messages de commit : <Conventional Commits — `<type>(<portée>): <description>`, description en <langue>, corps qui dit pourquoi, ligne `Réf :` vers la fiche et les exigences / libres : titre qui dit quoi (≤ 72 caractères), corps qui dit pourquoi, en <langue> (pas « fix », « hotfix »)>
- Noms de branche : <`<type>/<nom-court>` (`feat/export-pdf`, `fix/tri-releves`) / libres>
- Types autorisés : <ceux du kit / ajouts propres au projet : …>
- Intégration continue : <ce qui tourne, à quel moment, exigé ou non avant fusion / aucune : les contrôles `avant_commit` en tiennent lieu>

## Environnements et déploiement

<Réglé par `/kit:init-projet` (question « Déploiement ? » de `skills/init-projet/git.md`) ; mise en place : `skills/outiller/deploiement-continu.md`. Procédure et retour arrière dans `dev.md`.>

- Environnements : <local seulement / recette : où, qui y accède, quelles données / production : où>
- Déploiement : <aucun / manuel, par le script <chemin> / continu : recette à chaque fusion sur la branche principale, production sur une étiquette `v*`>
- Accord avant la production : <qui le donne, et comment : règle de l'environnement sur le serveur de code (prouvée le <date>) / étiquettes `v*` protégées / production lancée à la main par la personne>
- Interruption à chaque déploiement : <aucune / quelques secondes / fenêtre : <jours, heures>, prévenir : <qui>>
- Secrets : <rangés par environnement sur le serveur de code / sur la machine cible ; noms listés dans `dev.md`>
- Retour arrière : <procédure dans `dev.md` ; dernier essai noté là aussi>

## Suivi des tickets

<Réglé par `/kit:tickets`. `documentation/pilotage/tasks.md` reste la seule source de vérité : les tickets en sont le reflet, les tickets ouverts ailleurs y entrent par l'import, après tri.>

- Outil : <aucun / GitHub Issues / GitLab Issues / Linear / Jira / autre> — <dépôt ou projet visé, s'il diffère du dépôt du code>
- Ce qui devient un ticket : <tout le backlog et les bugs / les bugs seulement / ce qui est engagé dans un sprint>
- Correspondances : <jalon → milestone, sprint → label `sprint-<n>`, bug → label `bug`… (voir `skills/tickets/outils.md` du kit)>
- Fermeture à la fusion : <oui (« Closes #<n> ») / non : par la synchronisation (branche visée qui n'est pas celle par défaut, Jira sans smart commits…)>
- Synchronisation : <proposée en fin de /kit:finish et /kit:sprint / à la demande seulement>, toujours depuis la branche principale à jour (par `chore/tickets` si elle est protégée)

## Lisibilité — le projet doit rester maintenable sans IA

Un développeur qui découvre le projet doit pouvoir s'y retrouver seul, avec `documentation/architecture.md` et `documentation/features/`, sans passer par une IA.
- **Noms explicites** (variables, fonctions, fichiers, classes) : ils disent ce que c'est ou ce que ça fait. Pas d'abréviations obscures.
- **Fonctions courtes**, une seule responsabilité ; sortir tôt plutôt qu'empiler les `if` imbriqués.
- **Le simple plutôt que le malin** : pas d'astuce, pas d'abstraction « pour plus tard », pas de dépendance pour dix lignes.
- **Suivre le style du code existant** (organisation, nommage, langue) plutôt que d'en introduire un nouveau.
- **Commentaires sur le pourquoi**, pas sur le quoi : règle métier non évidente, contournement, choix surprenant.
- **Pas de code mort**, de logique en double, ni de TODO sans tâche associée.
- Test de fin : quelqu'un qui ouvre ce fichier pour la première fois comprend-il ce qu'il fait en deux minutes ?

## Source de vérité

<Le fichier ou mécanisme central, et la séquence de commandes obligatoire après modification. C'est le SEUL endroit où cette séquence est écrite.>

## Autonomie de l'IA

<Réglé par `/kit:autonomie` ; avec Claude Code, ces limites sont appliquées par l'outil (`.claude/settings.json`). Toute autre IA les respecte de la même façon.>

- Profil : <encadré / équilibré / autonome>
- Écriture : <dossier du projet seulement>
- Fichiers du projet : <modifiés sur accord / librement>
- Commandes : <sur accord / celles du projet librement : …>
- Git : <lecture seule / commit sur accord, pas de push / commit et push sur accord> — jamais de réécriture de l'historique partagé
- Dépendances : <interdit / sur accord>
- Déploiement : <interdit / recette seulement / production sur accord donné pour chaque déploiement> — jamais l'accord exigé par un environnement

## Garde-fous (règles inviolables)

Les règles qu'aucune session ne doit pouvoir enfreindre sont déclarées dans `documentation/garde-fous.json` : fichiers protégés et commandes interdites, chacun avec sa raison. Avec Claude Code, le plugin kit **refuse** l'action avant qu'elle ait lieu ; toute autre IA et toute personne doivent les respecter de la même façon.

Ce fichier ne se modifie qu'à la main, par une personne : une IA propose la règle, elle ne l'écrit pas.

## Périmètre

Chaque tâche a un périmètre dans `documentation/pilotage/tasks.md`. Une modification hors périmètre qui semble nécessaire :
1. la signaler dans la réponse ;
2. créer une tâche (`/kit:bug` ou `/kit:feature`) ;
3. continuer la tâche en cours sans dévier.
