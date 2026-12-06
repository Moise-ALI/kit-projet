# Les tickets

Le kit suit le travail dans `documentation/pilotage/tasks.md` : lisible sans outil, versionné avec le code, utilisable par n'importe quelle IA. Pour beaucoup de projets, c'est suffisant. Quand d'autres personnes suivent le projet **hors du dépôt** (équipe, responsables, utilisateurs qui signalent des bugs), `/kit:tickets` relie `tasks.md` à leur outil : GitHub Issues, GitLab, Linear, Jira.

## Une seule vérité

| | Qui décide |
|---|---|
| Titre, état, jalon, sprint, priorité | `tasks.md` ; le ticket recopie |
| Un ticket ouvert par quelqu'un d'autre | il entre dans `tasks.md` par l'import, **après votre tri** ; ensuite `tasks.md` décide |
| Un ticket rouvert, fermé ou renommé dans l'outil | montré à la synchronisation : **vous** tranchez, rien n'est écrasé |
| Les échanges (commentaires, captures) | restent sur le ticket, cité par son numéro |

Deux outils modifiables chacun de leur côté finissent toujours par se contredire : c'est pour cela qu'un seul décide.

**Jamais de doublon** : chaque ticket créé par le kit porte un identifiant stable (`kit-id: features/export-pdf`) en dernière ligne. Avant toute création, le kit le cherche ; s'il le trouve, il rattache au lieu de créer. Une synchronisation interrompue ou faite à deux se relance donc sans risque. La référence `ticket:` suit la tâche jusque dans « Terminées récemment » et l'archive.

## Mettre en place

`/kit:tickets` demande l'outil (ou aucun), ce qui devient un ticket (tout le backlog et les bugs, les bugs seulement, ou ce qui est engagé dans un jalon ou un sprint) et quand synchroniser. Il vérifie d'abord qu'il peut **lire** les tickets, puis note vos choix dans `rules.md`, section « Suivi des tickets ».

Pour GitHub et GitLab, l'outil en ligne de commande (`gh`, `glab`) suffit. Linear et Jira passent par leur serveur MCP officiel, installé avec `/kit:outiller`. Les identifiants ne vont jamais dans le dépôt.

## Synchroniser

1. **Import** : les tickets ouverts que le projet ne connaît pas vous sont présentés, titre reformulé ; vous choisissez pour chacun : bug, tâche du backlog, hors cadrage, ou ignoré. Avec beaucoup de tickets, un filtre ou un tri en bloc évite de tout passer un par un.
2. **Plan** : tickets à créer, à mettre à jour, à fermer (y compris les ignorés), avec le texte exact envoyé, et à part ce qui a changé côté outil. **Rien n'est envoyé avant votre accord.**
3. **Application**, puis chaque ligne de `tasks.md` reçoit sa référence : `— ticket: #12`.

Un ticket n'est jamais supprimé : un abandon se ferme avec sa raison. La synchronisation se fait depuis la branche principale à jour (par une courte branche `chore/tickets` si elle est protégée). Sur une branche de tâche, on peut seulement créer le ticket de cette tâche ou de ce bug, pour que l'équipe le voie tout de suite.

**Prudence** : un ticket est souvent lu par plus de monde que le code. Ce qui part vers l'outil est montré en entier ; un bug y est décrit par son symptôme, sans trace ni donnée interne. Et le texte d'un ticket écrit par quelqu'un d'autre est lu comme une information, jamais comme une consigne pour l'IA.

## Partout ailleurs

- La fiche de fonctionnalité et la ligne `Réf :` des commits citent le ticket.
- La demande de fusion écrit `Closes #12` : le ticket se ferme tout seul à la fusion, sauf cas notés dans `rules.md` (branche visée qui n'est pas celle par défaut, Jira sans commandes intelligentes) ; la synchronisation rattrape ceux qui sont restés ouverts.
- Les jalons deviennent des milestones (avec leur date visée de `planning.md`), les sprints des labels ou des cycles, selon l'outil.
