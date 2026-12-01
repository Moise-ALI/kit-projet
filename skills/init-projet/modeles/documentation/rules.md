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
- Message de commit qui dit **quoi et pourquoi**, dans la langue choisie pour le projet : <langue> (pas « fix », « hotfix »).
- <Travail en parallèle, s'il y a lieu : branche principale, mise à jour des branches par rebase ou par fusion, demande de fusion relue ou non>
- <Obligations propres au projet>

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

## Garde-fous (règles inviolables)

Les règles qu'aucune session ne doit pouvoir enfreindre sont déclarées dans `documentation/garde-fous.json` : fichiers protégés et commandes interdites, chacun avec sa raison. Avec Claude Code, le plugin kit **refuse** l'action avant qu'elle ait lieu ; toute autre IA et toute personne doivent les respecter de la même façon.

Ce fichier ne se modifie qu'à la main, par une personne : une IA propose la règle, elle ne l'écrit pas.

## Périmètre

Chaque tâche a un périmètre dans `documentation/pilotage/tasks.md`. Une modification hors périmètre qui semble nécessaire :
1. la signaler dans la réponse ;
2. créer une tâche (`/kit:bug` ou `/kit:feature`) ;
3. continuer la tâche en cours sans dévier.
