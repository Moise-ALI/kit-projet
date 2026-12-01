---
name: aide
description: Aide sur le kit — répond à une question sur son fonctionnement à partir du guide, ou, sans question, regarde l'état du projet ouvert et dit quelle commande lancer maintenant et pourquoi. À utiliser quand l'utilisateur demande comment marche le kit, quelles commandes existent, par où commencer, « je fais quoi maintenant ? », ou semble perdu dans la méthode.
argument-hint: [question sur le kit]
---

Question : $ARGUMENTS

Le guide du kit est dans le dossier `guide/` à la racine du plugin (deux dossiers au-dessus de ce fichier) : `README.md` (sommaire et principe), `installer.md`, `premier-projet.md`, `cycle.md`, `documentation.md`, `controles.md`, `autres-ia.md`, `faq.md`.

## Avec une question

Lire seulement la page du guide qui y répond (le sommaire de `guide/README.md` aiguille), puis répondre court, avec l'exemple ou la commande utile. Adapter le niveau au profil noté dans `~/.claude/CLAUDE.md`. Si le guide ne répond pas, le dire, répondre d'après les skills du kit, et proposer d'ajouter la réponse au guide via `/kit:retour`.

## Sans question : que faire maintenant ?

Regarder l'état réel du dossier ouvert, sans rien modifier, et recommander **une** commande avec sa raison en une ligne :

| Constat | Recommandation |
|---|---|
| Pas de `documentation/` ni d'`AGENTS.md` | `/kit:init-projet` (projet nouveau ou existant) |
| Ancien dossier `claude/` | `/kit:init-projet`, mode migration |
| `documentation/cadrage.md` avec des phases non cochées dans « État du cadrage » | `/kit:cadrage` (il reprend où il s'était arrêté) |
| `documentation/` sans `cadrage.md`, et le projet a encore une feuille de route | `/kit:cadrage` |
| Section « Autonomie de l'IA » de `documentation/rules.md` absente ou non remplie | `/kit:autonomie` |
| Cadrage terminé mais pas de `documentation/outillage.md` | `/kit:outiller` |
| L'utilisateur veut ajouter un skill, un agent, un MCP ou un plugin | `/kit:outiller <l'outil>` (avis avant installation) |
| Une tâche 🟡 en cours dans `documentation/pilotage/tasks.md` | `/kit:continue` (ou `/kit:validate` si toutes ses étapes sont cochées) |
| Bug ouvert de priorité haute | `/kit:bug` pour le reprendre |
| Toutes les fonctionnalités du jalon en cours sont terminées | `/kit:livrer` |
| La prochaine fonctionnalité touche plusieurs modules ou migre des données | `/kit:concevoir <sujet>` avant `/kit:feature` |
| Rien en cours, backlog non vide | `/kit:feature <première du jalon en cours>` |
| Backlog vide ou jalon atteint | `/kit:cadrage` pour faire le point |

Terminer par la liste des commandes en une ligne chacune (tableau du `README.md` du kit), puis : « Le guide complet est dans le dossier `guide/` du kit. »
