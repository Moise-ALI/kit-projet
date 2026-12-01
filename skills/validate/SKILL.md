---
name: validate
description: Contrôle de la tâche en cours avant de la clore — confie la relecture du diff à deux sous-agents au contexte vierge, le relecteur (règles du projet, lisibilité) et le relecteur sécurité (failles), puis rend un rapport OK / À vérifier / Problème. À utiliser avant un commit important, avant /kit:finish, ou quand l'utilisateur demande une vérification.
---

1. Rassemble le périmètre : la tâche en cours (`documentation/pilotage/tasks.md`), sa fiche, et le diff (`git diff` + `git diff --cached` ; fichiers non suivis listés par `git status --short`).
2. Lance **en même temps** deux sous-agents, chacun avec : le chemin du projet, le titre de la tâche, la liste des fichiers modifiés. Ne leur donne ni ton raisonnement ni ton avis sur le code : ils doivent le juger tel qu'il est.
   - **`kit:relecteur`** : règles du projet, architecture, doublons, périmètre, correction, lisibilité.
   - **`kit:securite`** : failles. Il est lancé **à chaque fois**, même pour un changement qui semble sans rapport avec la sécurité : c'est justement là qu'on ne regarde pas.
3. Pendant ce temps, vérifie toi-même ce qu'eux ne peuvent pas faire : les contrôles `avant_commit` de `documentation/capteurs.json` passent (les lancer maintenant évite un commit refusé plus tard), les tests passent, l'application démarre, et **chaque critère d'acceptation de la fiche est prouvé** : lancer son test ou dérouler sa recette maintenant, puis noter « ✅ prouvé le <date> » dans la fiche. Un critère sans preuve exécutée reste ⬜ et va dans ❌. Si la suite avait déjà des échecs avant la tâche, compare la **liste** des tests en échec avant/après (`diff` des noms triés), pas le total : un nouvel échec peut se cacher derrière un ancien corrigé.
4. Fusionne en un rapport, sans adoucir ni écarter un point des relecteurs (si tu n'es pas d'accord avec l'un d'eux, garde-le et dis pourquoi) :

✅ **OK** : …
⚠️ **À vérifier** (décision humaine) : …
❌ **Problème** (à corriger avant de clore) : … — les failles d'abord, avec leur gravité

S'il y a des ❌, proposer les corrections ; ne pas lancer `/kit:finish`.
