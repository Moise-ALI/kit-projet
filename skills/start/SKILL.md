---
name: start
description: Reprendre un projet piloté par le dossier documentation/ — relit règles, tâches, contexte et historique, vérifie que l'historique suit git, et résume l'état exact. À utiliser en début de session ou quand l'utilisateur demande « où en est-on ? ».
---

Si le projet n'a pas de `documentation/pilotage/` mais a encore un ancien dossier `claude/` : le dire, proposer `/kit:init-projet` (mode migration) et s'arrêter là.

Lis dans cet ordre, sans en sauter :
1. `documentation/rules.md`
2. `documentation/pilotage/tasks.md`
3. `documentation/context.md`, la section « Jalons » de `documentation/cadrage.md` et `documentation/pilotage/planning.md` s'ils existent
4. `documentation/pilotage/history.md` (les 5 dernières lignes)

Puis lance `git log --format="%ad %s" --date=short -10`. Si des commits sont plus récents que la dernière ligne de `history.md`, c'est une dérive : signale-la en une ligne et propose de la rattraper (une ligne par tâche, pas par commit).

Lance aussi `git status --short`. Du travail non commité qui ne relève d'aucune tâche en cours se mélangerait au diff de la prochaine : signale-le dans **Alertes** et propose de le commiter à part avant de commencer (message et branche selon « Organisation git » de `rules.md`).

Travail en parallèle (tâches déclarées avec `branche:`) : chaque branche a sa copie de `tasks.md`. Pour la vue d'ensemble, récupérer d'abord l'état du serveur (`git fetch --prune` ; en cas d'échec, le signaler dans **Alertes** : la vue peut être incomplète), puis lister les branches actives (`git for-each-ref --sort=-committerdate --count=20 refs/heads refs/remotes --format="%(refname:short)"`), lire la section « En cours » de chacune (`git show <branche>:documentation/pilotage/tasks.md`) et en faire la ligne **Équipe**. La « Prochaine étape » ne propose jamais une tâche du backlog déjà en cours sur une autre branche. Sur la branche courante, ne reprendre que la tâche qui y est déclarée, nom de branche comparé en entier.

Si `documentation/pilotage/tasks.md` dépasse ~150 lignes, signale-le et propose d'archiver les terminés (voir `/kit:finish`).

Réponds avec exactement :

**Jalon** : [jalon 🟡 de `documentation/cadrage.md`, ce qu'il reste pour l'atteindre, et sa fin visée de `planning.md` s'il y en a une — ligne omise si le projet n'a pas de cadrage]
**Sprint** : [sprints seulement : numéro, objectif, jours restants jusqu'à la date de fin, faites (lignes `(sprint <n>)` de `history.md`) / engagées (ligne « Engagées » de `planning.md`), lus sur la branche principale à jour si le projet travaille par branche — ligne omise sinon]
**Tâche en cours** : [titre 🟡 de la branche courante, ou « Aucune — voir backlog » ; s'il y en a plusieurs, lister les autres avec leur personne et leur branche]
**Dernière action** : [dernière ligne de history.md]
**Prochaine étape** : [prochaine case non cochée, ou première tâche du backlog — avec des sprints, la première tâche engagée dans le sprint en cours]
**Bugs ouverts** : [liste, ou « Aucun »]
**Équipe** : [travail en parallèle seulement : une ligne par tâche en cours sur une autre branche — titre, personne, branche, dernière étape cochée ; ligne omise sinon]
**Alertes** : [dérive historique/git, travail non commité hors tâche, tasks.md trop long, questions métier en attente, sprint dont la date de fin est passée (proposer `/kit:sprint revue`), objectif de sprint qui ne tiendra pas au rythme actuel, jalon dont la fin visée est passée ou dont la date imposée est menacée — ou « Aucune »]

Si une tâche est en cours, propose `/kit:continue`.
