---
name: fix
description: Petit correctif direct (quelques lignes, cause évidente) sans fiche — corrige, vérifie, trace une ligne dans history.md et propose un commit. Pour un bug à diagnostiquer, utiliser /kit:bug.
argument-hint: <ce qui est à corriger>
---

À corriger : $ARGUMENTS

1. Si la cause n'est pas évidente ou si plus de ~3 fichiers sont touchés : arrêter et proposer `/kit:bug` à la place.
2. Corriger dans le respect de `documentation/rules.md`.
3. Vérifier (lancer, tester, recharger la page) et le dire.
4. Ajouter une ligne dans `documentation/pilotage/history.md` : `| AAAA-MM-JJ | Correctif : <quoi> | <cause + correction en une phrase> |`.
5. Proposer un commit au format de « Organisation git » dans `rules.md` (Conventional Commits : `fix(<portée>): <ce qui est corrigé>`, corps qui dit la cause), dans la langue de commit du projet ; jamais « [FIX] hotfix ». Si le projet travaille par branche, le correctif a sa branche `fix/<nom-court>` et suit l'intégration de `finish/integrer.md`.
