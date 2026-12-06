# Les tickets

Le kit suit le travail dans `documentation/pilotage/tasks.md` : lisible sans outil, versionné avec le code, utilisable par n'importe quelle IA. Pour beaucoup de projets, c'est suffisant. Quand d'autres personnes suivent le projet **hors du dépôt** (équipe, responsables, utilisateurs qui signalent des bugs), `/kit:tickets` relie `tasks.md` à leur outil : GitHub Issues, GitLab, Linear, Jira.

## Une seule vérité

| | Qui décide |
|---|---|
| Titre, état, jalon, sprint, priorité | `tasks.md` ; le ticket recopie |
| Un ticket ouvert par quelqu'un d'autre | il entre dans `tasks.md` par l'import, **après votre tri** ; ensuite `tasks.md` décide |
| Les échanges (commentaires, captures) | restent sur le ticket, cité par son numéro |

Deux outils modifiables chacun de leur côté finissent toujours par se contredire : c'est pour cela qu'un seul décide.

## Mettre en place

`/kit:tickets` demande l'outil (ou aucun), ce qui devient un ticket (tout le backlog et les bugs, les bugs seulement, ou ce qui est engagé dans un jalon ou un sprint) et quand synchroniser. Il vérifie d'abord qu'il peut **lire** les tickets, puis note vos choix dans `rules.md`, section « Suivi des tickets ».

Pour GitHub et GitLab, l'outil en ligne de commande (`gh`, `glab`) suffit. Linear et Jira passent par leur serveur MCP officiel, installé avec `/kit:outiller`. Les identifiants ne vont jamais dans le dépôt.

## Synchroniser

1. **Import** : les tickets ouverts que `tasks.md` ne connaît pas vous sont présentés ; vous choisissez pour chacun : bug, tâche du backlog, hors cadrage, ou ignoré (fermé avec un commentaire).
2. **Plan** : tickets à créer, à mettre à jour, à fermer, montrés en tableau. **Rien n'est envoyé avant votre accord.**
3. **Application**, puis chaque ligne de `tasks.md` reçoit sa référence : `— ticket: #12`.

Un ticket n'est jamais supprimé : un abandon se ferme avec sa raison. Avec le travail en parallèle, la synchronisation se fait depuis la branche principale à jour, pour ne jamais créer deux tickets pour la même tâche.

## Partout ailleurs

- La fiche de fonctionnalité et la ligne `Réf :` des commits citent le ticket.
- La demande de fusion écrit `Closes #12` : le ticket se ferme tout seul à la fusion.
- Les jalons deviennent des milestones (avec leur date visée de `planning.md`), les sprints des labels ou des cycles, selon l'outil.
