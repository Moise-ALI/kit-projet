---
name: finish
description: Clore la tâche en cours — tâches, historique, fiche, archivage pour garder tasks.md court, message de commit, proposition de la suite. À utiliser quand une tâche ou un bug est terminé et validé.
---

0. **Critères d'acceptation** : si la fiche en a encore un ⬜, ne pas clore ; proposer `/kit:validate`. L'utilisateur peut décider de clore quand même : noter alors le critère non prouvé dans la fiche (Notes / Décisions) et en faire une tâche.
1. **`documentation/pilotage/tasks.md`**
   - Retirer la tâche de 🟡 et ajouter une ligne dans « ✅ Terminées récemment » (date + titre).
   - Marquer résolus les bugs liés.
   - **Garder le fichier court** : tout détail (diagnostic, liste de fichiers, notes) d'une tâche ou d'un bug terminé part dans sa fiche `features/` (section Notes / Décisions) ou, sans fiche, dans `documentation/pilotage/archive/<année>.md`. Ne garder que les 10 dernières lignes « terminées ».
2. **`documentation/pilotage/history.md`** : une ligne `| AAAA-MM-JJ | <action courte> | <résumé 1-2 phrases> |`. Vérifier qu'elle n'existe pas déjà.
3. **Fiche** (si applicable) : statut `✅ Terminé`, décisions importantes notées.
4. **Décisions d'architecture** prises en route → `documentation/architecture.md` (sur une branche de tâche : numéro provisoire étiqueté par le nom de la branche, `/` remplacés par `-` : `D-?feat-export-pdf-<n>`, le définitif s'attribue après la fusion, voir `integrer.md`).
5. **Commit** : proposer un message au format de « Organisation git » dans `rules.md` (Conventional Commits : voir `skills/init-projet/git.md`, avec la ligne `Réf :` vers la fiche et les exigences ; sinon titre qui dit quoi, ≤ 72 caractères, et corps qui dit pourquoi), dans la langue de commit du projet. Ne committer qu'avec l'accord de l'utilisateur. Si le diff mêle la tâche à du travail antérieur non commité dans les mêmes fichiers, séparer en deux commits avec `separer-commits.md` (dans ce dossier).
6. **Intégration** : si la tâche est sur sa propre branche (projet qui travaille par branche, ou travail en parallèle), suivre `integrer.md` (dans ce dossier) : mise à jour depuis la branche principale, résolution des fichiers de pilotage, tests relancés, demande de fusion (modèle du projet, résultat de l'intégration continue) ou fusion selon l'autonomie du projet, puis numéros définitifs sur la branche principale.
7. **Suite** : proposer la prochaine tâche du backlog (jalon en cours d'abord, dépendances respectées), justifiée en une ligne ; en travail parallèle, écarter les tâches déjà en cours sur d'autres branches (lues comme la ligne **Équipe** de `/kit:start`), et n'annoncer la fin d'un jalon que si aucune de ses tâches n'est en cours ailleurs. Si c'était la dernière fonctionnalité d'un jalon de `documentation/cadrage.md`, le dire ; pour un projet moyen ou grand (taille notée dans `cadrage.md`), proposer `/kit:livrer` (vérification d'ensemble, relectures, notes de version) ; puis `/kit:cadrage` pour faire le point avant d'ouvrir le suivant.
8. Si quelque chose de réutilisable a été appris, proposer `/kit:retour`.
