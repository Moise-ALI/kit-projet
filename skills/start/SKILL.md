---
name: start
description: Reprendre un projet piloté par le dossier documentation/ — relit règles, tâches, contexte et historique, vérifie que l'historique suit git, et résume l'état exact. À utiliser en début de session ou quand l'utilisateur demande « où en est-on ? ».
---

Si le projet n'a pas de `documentation/pilotage/` mais a encore un ancien dossier `claude/` : le dire, proposer `/kit:init-projet` (mode migration) et s'arrêter là.

Lis dans cet ordre, sans en sauter :
1. `documentation/rules.md`
2. `documentation/pilotage/tasks.md`
3. `documentation/context.md`, et la section « Jalons » de `documentation/cadrage.md` s'il existe
4. `documentation/pilotage/history.md` (les 5 dernières lignes)

Puis lance `git log --format="%ad %s" --date=short -10`. Si des commits sont plus récents que la dernière ligne de `history.md`, c'est une dérive : signale-la en une ligne et propose de la rattraper (une ligne par tâche, pas par commit).

Lance aussi `git status --short`. Du travail non commité qui ne relève d'aucune tâche en cours se mélangerait au diff de la prochaine : signale-le dans **Alertes** et propose de le commiter à part avant de commencer.

Si `documentation/pilotage/tasks.md` dépasse ~150 lignes, signale-le et propose d'archiver les terminés (voir `/kit:finish`).

Réponds avec exactement :

**Jalon** : [jalon 🟡 de `documentation/cadrage.md` et ce qu'il reste pour l'atteindre — ligne omise si le projet n'a pas de cadrage]
**Tâche en cours** : [titre 🟡, ou « Aucune — voir backlog »]
**Dernière action** : [dernière ligne de history.md]
**Prochaine étape** : [prochaine case non cochée, ou première tâche du backlog]
**Bugs ouverts** : [liste, ou « Aucun »]
**Alertes** : [dérive historique/git, travail non commité hors tâche, tasks.md trop long, questions métier en attente — ou « Aucune »]

Si une tâche est en cours, propose `/kit:continue`.
