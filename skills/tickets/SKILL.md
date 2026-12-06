---
name: tickets
description: Relier le pilotage du projet à un gestionnaire de tickets (GitHub Issues, GitLab, Linear, Jira…) quand le projet en veut un — choisir l'outil, puis synchroniser documentation/pilotage/tasks.md vers les tickets (création, mise à jour, fermeture) et importer les tickets créés ailleurs pour les trier. tasks.md reste la seule source de vérité ; rien n'est envoyé sans que la personne ait vu le plan. À utiliser quand l'utilisateur parle de tickets, d'issues, de Jira ou de Linear, veut que l'équipe suive l'avancement hors du dépôt, ou quand des tickets ont été ouverts par d'autres.
argument-hint: [mettre en place | synchroniser | importer]
---

Demande : $ARGUMENTS

Le kit suit le travail dans `documentation/pilotage/tasks.md` : lisible sans outil, versionné, utilisable par une autre IA. Un gestionnaire de tickets est un **reflet** pour ceux qui suivent le projet ailleurs (équipe, responsables, utilisateurs qui signalent des bugs). La règle qui évite deux vérités contradictoires :

- **`tasks.md` décide** : titre, état, jalon, sprint, priorité. Le ticket les recopie.
- **Le ticket peut naître ailleurs** (un utilisateur signale un bug) : il entre alors dans `tasks.md` par l'import, après tri par la personne ; à partir de là, c'est `tasks.md` qui décide.
- **Les échanges restent sur le ticket** (commentaires, captures) : ils ne sont pas recopiés, le ticket est cité par son numéro.

Aucun envoi sans plan montré et accepté. Jamais de suppression de ticket : un abandon se ferme avec sa raison.

Commandes et correspondances propres à chaque outil : `outils.md` (dans ce dossier).

## 0. Quel moment ?

Lire « Suivi des tickets » dans `documentation/rules.md`, puis, sauf si l'argument le dit :
- **section absente ou « aucun »** → « Mettre en place » ;
- sinon → « Synchroniser » (qui commence par l'import).

## Mettre en place

1. **Un petit projet mené seul n'en a généralement pas besoin** : `tasks.md` suffit. Le dire. Un outil se justifie quand d'autres personnes suivent le projet hors du dépôt, ou quand des tickets arrivent déjà d'ailleurs.
2. Regarder l'existant : hébergement (`rules.md` → Organisation git), tickets déjà ouverts sur le dépôt, outils installés et connectés (`gh auth status`, `glab auth status`, serveurs MCP de Linear ou Jira déjà configurés).
3. Demander en une fois (outil de questions à choix si disponible) :
   - **l'outil** : aucun / GitHub Issues / GitLab Issues / Linear / Jira / autre ; recommander celui du serveur de code s'il en a un, ou celui que l'équipe utilise déjà ;
   - **ce qui devient un ticket** : tout le backlog et les bugs (recommandé avec une équipe) / seulement les bugs (quand des utilisateurs signalent des problèmes) / seulement ce qui est engagé dans un jalon ou un sprint ;
   - **la synchronisation** : proposée en fin de `/kit:feature`, `/kit:finish`, `/kit:bug` et `/kit:sprint` (recommandé), ou seulement à la demande.
4. Vérifier l'accès en **lecture** (lister les tickets ouverts) avant toute écriture. Un outil sans accès s'arrête là : dire ce qu'il faut à la personne (connexion du CLI, serveur MCP, jeton dans une variable d'environnement, jamais dans un fichier du dépôt) et passer par `/kit:outiller` pour un serveur MCP.
5. Écrire la section « Suivi des tickets » de `rules.md` (modèle du kit) : outil, projet ou dépôt visé, ce qui devient un ticket, correspondances retenues (`outils.md`), quand synchroniser. C'est le seul endroit où ces réglages sont écrits.
6. Proposer une première « Synchroniser ».

## Synchroniser

1. **Importer d'abord** : lister les tickets ouverts de l'outil qu'aucune ligne de `tasks.md` ne cite. Pour chacun, proposer une ligne : bug ouvert (`🐛 … — ticket: #12`), ligne de backlog avec un jalon, ou « hors cadrage » (à trancher avec `/kit:cadrage`), ou « ignoré » (doublon, hors sujet ; le ticket se ferme avec un commentaire qui le dit). La personne trie, rien n'entre en silence.
2. **Établir le plan** à partir de `tasks.md` (« En cours », « Bugs ouverts », « Backlog », « Terminées récemment »), selon « ce qui devient un ticket » :
   - ligne sans `ticket:` → **créer** (titre, type, jalon, sprint, lien vers la fiche) ;
   - ligne avec `ticket:` dont le titre, le jalon, le sprint ou la priorité ont changé → **mettre à jour** ;
   - tâche ou bug terminé dont le ticket est ouvert → **fermer**, avec un commentaire : date, commit ou demande de fusion ;
   - ligne abandonnée (barrée) → **fermer** comme « non retenu », avec la raison.
3. **Montrer le plan** en tableau (action, ligne de `tasks.md`, ticket) et attendre l'accord. Respecter l'autonomie du projet : écrire dans un outil extérieur est une action visible par d'autres.
4. **Appliquer**, puis écrire `— ticket: <référence>` sur chaque ligne créée dans `tasks.md`. Une erreur sur un ticket ne bloque pas les autres : la dire à la fin, avec ce qui reste à faire.
5. Proposer le commit de `tasks.md` (`chore: synchroniser les tickets`).

Avec le travail en parallèle, ne synchroniser que depuis la **branche principale à jour** : chaque branche a sa copie de `tasks.md`, et deux synchronisations depuis deux branches créeraient deux tickets pour la même tâche. Sur une branche de tâche, la seule action permise est de citer le ticket de sa tâche.

## Le lien avec le reste du kit

- **Fiches** : la ligne « Ticket » de l'en-tête de la fiche cite le ticket.
- **Commits** : la ligne `Réf :` cite le ticket (`Réf : documentation/features/export-pdf.md, EF-07, #12`).
- **Demandes de fusion** : la section « Références » cite le ticket avec le mot qui le ferme à la fusion quand l'outil en a un (`Closes #12` sur GitHub et GitLab ; voir `outils.md`).
- **Jalons et sprints** : correspondances de `outils.md` (milestone, label, cycle, version) ; les dates viennent de `pilotage/planning.md`, jamais l'inverse.
