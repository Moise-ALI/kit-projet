---
name: validate
description: Contrôle de la tâche en cours avant de la clore — prouve chaque critère d'acceptation, lance les contrôles et les tests, vérifie les règles du projet, et confie le diff au relecteur critique au contexte vierge (failles d'abord) dès que du code est touché, puis rend un rapport OK / À vérifier / Problème. À utiliser avant un commit important, avant /kit:finish, ou quand l'utilisateur demande une vérification.
---

1. Rassemble le périmètre : la tâche en cours (`documentation/pilotage/tasks.md`), sa fiche, et le diff (`git diff` + `git diff --cached` ; fichiers non suivis listés par `git status --short`).
2. Lance le sous-agent **`kit:critique`** sur le code, avec : le chemin du projet, le titre de la tâche, la liste des fichiers modifiés. Ne lui donne ni ton raisonnement ni ton avis sur le code : il doit le juger tel qu'il est. Il cherche les failles d'abord, puis ce qui casse.
   Il est lancé **dès que le diff touche autre chose que du texte de documentation**, même pour un changement qui semble sans rapport avec la sécurité : c'est justement là qu'on ne regarde pas. Seule exception : un diff dont **tous** les fichiers sont de la prose (`.md`, `.txt`, `.rst`, `.adoc`) ou des images, hors de `.claude/`. Tout le reste compte comme du code : sources, scripts, configuration (`.json`, `.yml`, `.toml`, `.env*`, `Dockerfile`, intégration continue), dépendances, `.mcp.json`, réglages de Claude Code. Dans le doute, le lancer. Quand il n'est pas lancé, le dire dans le rapport (« relecture critique : non lancée, aucun code modifié »).
3. Pendant ce temps, vérifie toi-même :
   - les contrôles `avant_commit` de `documentation/capteurs.json` passent (les lancer maintenant évite un commit refusé plus tard), les tests passent, l'application démarre ;
   - **chaque critère d'acceptation de la fiche est prouvé** : lancer son test ou dérouler sa recette maintenant, puis noter « ✅ prouvé le <date> » dans la fiche. Un critère sans preuve exécutée reste ⬜ et va dans ❌. Si la suite avait déjà des échecs avant la tâche, compare la **liste** des tests en échec avant/après (`diff` des noms triés), pas le total : un nouvel échec peut se cacher derrière un ancien corrigé ;
   - les règles de `rules.md`, le périmètre (aucun fichier hors de la tâche), les exigences de qualité `EQ-` qui concernent la tâche (pour un écran : clavier, étiquettes, contrastes, tailles d'écran), et que `documentation/pilotage/tasks.md` reflète l'avancement réel. Relis ton propre diff comme un inconnu : un humain qui découvre ce fichier le comprend-il en deux minutes ?
4. Fusionne en un rapport, sans adoucir ni écarter un point du relecteur critique (si tu n'es pas d'accord, garde-le et dis pourquoi) :

✅ **OK** : …
⚠️ **À vérifier** (décision humaine) : …
❌ **Problème** (à corriger avant de clore) : … — les failles d'abord, avec leur gravité

S'il y a des ❌, proposer les corrections ; ne pas lancer `/kit:finish`. Un ❌ ne se lève que par une correction, ou par l'acceptation écrite et signée de la personne dans la fiche (`skills/outiller/matrice-decision.md`) ; jamais par toi.
