---
name: start
description: Reprend un projet piloté par documentation/ — relit règles, tâches et historique, vérifie que l'historique suit git, résume l'état et dit quoi faire ensuite. À utiliser en début de session, ou sur « où en est-on ? », « je fais quoi maintenant ? ».
---

Si le projet n'a pas de `documentation/pilotage/` : le dire, proposer `/kit:init-projet` (mode migration s'il a encore un ancien dossier `claude/`) et s'arrêter là.

Lis dans cet ordre, sans en sauter :
1. `documentation/rules.md`
2. `documentation/pilotage/tasks.md`
3. `documentation/context.md` et la section « Jalons » de `documentation/cadrage.md` s'ils existent
4. `documentation/pilotage/history.md` (les 5 dernières lignes)

Puis lance `git log --format="%ad %s" --date=short -10`. Si des commits sont plus récents que la dernière ligne de `history.md`, c'est une dérive : signale-la en une ligne et propose de la rattraper (une ligne par tâche, pas par commit).

Lance aussi `git status --short`. Du travail non commité qui ne relève d'aucune tâche en cours se mélangerait au diff de la prochaine : signale-le dans **Alertes** et propose de le commiter à part avant de commencer (message et branche selon « Organisation git » de `rules.md`).

Travail en parallèle (tâches déclarées avec `branche:`) : chaque branche a sa copie de `tasks.md`. Pour la vue d'ensemble, récupérer d'abord l'état du serveur (`git fetch --prune` ; en cas d'échec, le signaler dans **Alertes** : la vue peut être incomplète), puis lister les branches actives (`git for-each-ref --sort=-committerdate --count=20 refs/heads refs/remotes --format="%(refname:short)"`), lire la section « En cours » de chacune (`git show <branche>:documentation/pilotage/tasks.md`) et en faire la ligne **Équipe**. La « Prochaine étape » ne propose jamais une tâche du backlog déjà en cours sur une autre branche. Sur la branche courante, ne reprendre que la tâche qui y est déclarée, nom de branche comparé en entier.

Si `documentation/pilotage/tasks.md` dépasse ~150 lignes, signale-le et propose d'archiver les terminés (voir `/kit:finish`).

Réponds avec exactement :

**Jalon** : [jalon 🟡 de `documentation/cadrage.md` et ce qu'il reste pour l'atteindre — ligne omise si le projet n'a pas de cadrage]
**Tâche en cours** : [titre 🟡 de la branche courante, ou « Aucune — voir backlog » ; s'il y en a plusieurs, lister les autres avec leur personne et leur branche]
**Dernière action** : [dernière ligne de history.md]
**Prochaine étape** : [prochaine case non cochée, ou première tâche du backlog ; un bug de priorité haute passe avant]
**Bugs ouverts** : [liste, ou « Aucun »]
**Équipe** : [travail en parallèle seulement : une ligne par tâche en cours sur une autre branche — titre, personne, branche, dernière étape cochée ; ligne omise sinon]
**Alertes** : [dérive historique/git, travail non commité hors tâche, tasks.md trop long, questions métier en attente, jalon atteint (proposer `/kit:livrer` s'il se déploie, puis `/kit:cadrage`) — ou « Aucune »]

Termine par **une** commande à lancer, avec sa raison en une ligne : `/kit:continue` si une tâche est en cours (`/kit:validate` si toutes ses étapes sont cochées), `/kit:bug` pour un bug de priorité haute, sinon `/kit:feature <première tâche du backlog>` ; `/kit:cadrage` si le backlog est vide ou qu'il n'y a pas encore de cadrage.
