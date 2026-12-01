---
name: cadrage
description: Cadrer un projet avant ses fonctionnalités — pourquoi, pour qui, critères de réussite, contenu et exclusions de la première version, contraintes, jalons, risques — dans documentation/cadrage.md, puis ranger le backlog par jalon. À utiliser au démarrage d'un projet, quand l'utilisateur veut une feuille de route ou des jalons, quand le périmètre dérive, ou pour réviser le cadrage à la fin d'un jalon.
argument-hint: [ce qui change, pour une révision]
---

Demande : $ARGUMENTS

Le cadrage appartient à l'utilisateur et aux responsables du projet. Ton rôle : poser les bonnes questions, reformuler net, signaler les trous et les contradictions. **Ne rien inventer** pour remplir une section : une case vide et une question valent mieux qu'une supposition.

## Premier cadrage

1. **Lire ce qui existe** : `documentation/context.md`, `questions.md`, les fiches de `features/`, les brouillons de `pilotage/inbox/`, et le code s'il y en a. Noter ce qu'on peut déjà en déduire.
2. **Questionner**, par petits groupes (3-4 questions à la fois), en proposant une réponse quand l'existant en suggère une :
   - le problème à résoudre et pour qui ; ce qui se passe aujourd'hui sans le projet ;
   - à quoi on verra que c'est réussi (résultats observables) ;
   - ce que la première version doit absolument contenir, et **ce qu'elle ne contiendra pas** ;
   - les contraintes : délai, technologies imposées, hébergement, données sensibles, règles de l'organisation ;
   - ce qui inquiète ou reste inconnu.
3. **Découper en jalons** : chaque jalon se termine par quelque chose qu'on peut montrer ou utiliser. Le premier est le plus petit parcours complet de bout en bout, même pauvre ; les suivants l'enrichissent. Placer tôt ce qui lève un risque ou une inconnue. Signaler un jalon trop gros (plus de 5-6 fonctionnalités) et proposer de le couper.
4. **Écrire `documentation/cadrage.md`** depuis le modèle du kit (`skills/init-projet/modeles/documentation/cadrage.md` dans le plugin, s'il n'est pas déjà dans le projet). Le montrer et attendre la validation.
5. **Ranger le backlog** de `documentation/pilotage/tasks.md` par jalon : une ligne par fonctionnalité, avec son jalon. Les fiches se créent une à une avec `/kit:feature`, au moment de les traiter : pas de fiches en masse à l'avance.
6. Proposer de commencer par la première fonctionnalité du jalon 1.

## Réviser le cadrage

À la fin d'un jalon, ou quand une demande sort du périmètre :
1. Relire `cadrage.md` et dire ce qui a changé depuis (jalon atteint ou non, nouveau besoin, risque levé ou apparu).
2. Une demande hors de « Première version → Contient » ne s'ajoute pas en silence : montrer ce qu'elle déplace ou retarde, et faire trancher. Une exclusion levée se retire de « Ne contient pas ».
3. Mettre à jour les états des jalons et le backlog ; noter la décision dans `architecture.md` (Décisions) si elle engage la suite.
