---
name: livrer
description: Préparer une livraison (fin de jalon, mise en production, version) — vérifier que tout ce qui est promis est fait et prouvé, faire relire l'ensemble par les relecteurs sécurité, exploitation, testeur et UX, mettre à jour la documentation et les notes de version, puis rendre un avis « prêt / pas prêt ». Ne déploie rien sans accord. À utiliser à la fin d'un jalon, avant une mise en production, ou quand l'utilisateur dit « on livre », « on met en prod », « on sort une version ».
argument-hint: [jalon ou version]
---

Livraison : $ARGUMENTS

Une livraison se juge sur l'ensemble de ce qui part, pas tâche par tâche. Ton rôle : établir les faits, faire relire, et dire franchement si c'est prêt. La décision de livrer revient à l'utilisateur.

## 1. Périmètre

- Jalon livré (`documentation/cadrage.md`) et version visée.
- **Branche livrée** : la branche principale (ou la branche de version que nomme `rules.md`), à jour. Pas de travail non commité dans la copie de travail.
- Ce qui part : `git describe --tags --abbrev=0` pour la dernière livraison, puis la liste des commits et le diff depuis.
- **Tout le jalon est intégré** : chaque fiche des exigences du jalon est ✅ sur la branche livrée, et aucune branche ne porte encore une tâche de ce jalon (vérifier les tâches en cours des autres branches comme `/kit:start`, après `git fetch --prune`). Ce qui est en cours pour un jalon suivant n'empêche pas la livraison, tant que ce n'est pas fusionné à moitié. Sinon, le dire et s'arrêter là.

## 2. Ce qui était promis est-il fait et prouvé ?

- Chaque exigence `EF-` du jalon : sa ou ses fiches sont ✅, et chaque critère d'acceptation a sa preuve datée.
- Les exigences de qualité `EQ-` : vérifiées sur l'ensemble. Une recette d'accessibilité, de tailles d'écran ou de performance se fait sur le **produit qui tourne**, pas en lisant le code : préciser qui l'exécute (une personne, avec les étapes à suivre, ou un outil déclaré dans `capteurs.json` ou `outillage.md`, comme un audit automatique ou un navigateur piloté) et noter la preuve datée. Les relecteurs ne la remplacent pas.
- Bugs ouverts de priorité haute : aucun, ou une décision explicite de livrer quand même.
- Questions en attente dans `questions.md` qui touchent au jalon : tranchées.

## 3. Contrôles

Lancer tous les contrôles `avant_commit` de `capteurs.json`, la suite de tests complète, et la construction de l'application telle qu'elle sera déployée. Tout doit passer.

**Mise en production** (le projet se déploie, `rules.md` → « Environnements et déploiement ») :
- le commit qui sera étiqueté a tourné en recette (ou sur la copie qui en tient lieu), recettes comprises ;
- le retour arrière de `dev.md` a été **essayé** : le commit noté dans « Dernier essai du retour arrière » est encore celui du script et du pipeline (`git log -1 --format=%h -- <script> <pipeline>`), et l'essai a eu lieu au moins une fois avant la première mise en production. Sinon : ❌ pas prêt, avec l'essai à faire (`skills/outiller/deploiement-continu.md` § 7 du kit). Une mention « non essayé, risque accepté » datée et signée par la personne vaut décision : la rappeler dans l'avis, sans bloquer ;
- l'accord avant la production existe vraiment (prouvé, date dans `rules.md`) ;
- les migrations de la livraison restent compatibles avec la version précédente, une sauvegarde est prise avant, et leur durée a été mesurée sur un volume réaliste.

## 4. Relectures, en même temps

Chacun reçoit le périmètre et rien de ton avis. Chaque tâche a déjà été relue par `/kit:validate` : la plus-value ici est **l'assemblage**. Sur un petit diff, donner le diff complet. Sur un gros diff (plusieurs milliers de lignes), ne pas le confier en bloc : découper par module (une relecture par module concerné, avec sa fiche), et concentrer la relecture d'ensemble sur les points d'assemblage (interfaces entre modules, configuration, migrations, dépendances, droits d'accès). Demander à chaque relecteur de dire ce qu'il a lu et ce qu'il n'a pas pu lire.
- **`kit:securite`** (dès qu'il y a du code) : une faille peut naître de l'assemblage de changements sains un par un ;
- **`kit:exploitation`** : déploiement, migrations, configuration, retour arrière ;
- **`kit:testeur`** : couverture du jalon, non-régression ;
- **`kit:ux`** si le projet a une interface.

## 5. Documentation

- `dev.md` : procédure de déploiement et variables d'environnement à jour.
- `architecture.md`, fiches de `modules/` : à jour des décisions et interfaces du jalon.
- **Notes de version** : une entrée en haut du `CHANGELOG.md` à la racine du projet (le créer s'il n'existe pas), écrite pour les utilisateurs : ce qui change pour eux, ce qu'ils doivent faire.

## 6. Avis

Rendre un rapport :

✅ **Prêt** / ❌ **Pas prêt** — en une ligne, puis :
- ce qui est livré (exigences, fiches) ;
- les contrôles et leur résultat ;
- les points des relecteurs, sans les adoucir, les bloquants d'abord ; un bloquant ne se lève que par une correction ou l'acceptation écrite et signée de la personne dans le rapport (`skills/outiller/matrice-decision.md`) ;
- les précautions pour le déploiement.

## 7. Après l'accord de l'utilisateur

Dans les limites de l'autonomie réglée (`rules.md`) :
1. Commit de la documentation et des notes de version, au format de « Organisation git » (`rules.md`) : `docs: préparer la livraison v<version>`. En déploiement continu, ce commit passe en recette (fusion sur la branche principale) **avant** d'être étiqueté : c'est lui qui partira en production. Si la branche principale est protégée sur le serveur, ce commit passe par une branche `docs/livraison-v<version>` et une demande de fusion.
2. Proposer l'étiquette de version (`git tag -a v<version> -m "<résumé>"`), sur la branche principale à jour (après la fusion s'il y en a une) ; la poser avec l'accord.
3. Le déploiement suit la procédure de `dev.md`. En déploiement continu, c'est l'étiquette de version qui le déclenche, et l'accord se donne sur le serveur de code par une personne, jamais par l'IA. Une IA ne déploie en production (ni ne pose l'étiquette qui le déclenche) que si l'autonomie du projet l'autorise explicitement ; sinon, donner les étapes à la personne. Après le déploiement, la vérification de la version en ligne se regarde, les journaux sont suivis le temps prévu par `dev.md`, et un échec déclenche le retour arrière décrit, pas un correctif improvisé en production.
4. Une ligne dans `pilotage/history.md` ; jalon passé à ✅ dans `cadrage.md` et, dans `pilotage/planning.md`, sa **fin réelle** notée et son diagramme régénéré (dans le commit de l'étape 1).
5. Proposer `/kit:cadrage` (révision du cadrage et ouverture du jalon suivant) et `/kit:outiller` (revue de l'outillage).
