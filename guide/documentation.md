# Le dossier documentation/

Chaque projet équipé par le kit a, à sa racine :

```
AGENTS.md                  point d'entrée de toute IA : quoi lire, dans quel ordre, la méthode
CLAUDE.md                  importe AGENTS.md et liste les commandes du kit (Claude Code seulement)
documentation/
  README.md                carte du dossier, pour un humain
  cadrage.md               cahier des charges : exigences, règles métier, jalons, risques, glossaire
  context.md               à quoi sert le projet, technologies, données, rôles, pièges
  architecture.md          organisation, rôle de chaque partie, procédures, DÉCISIONS
  dev.md                   installer, lancer, tester (variables : les noms, jamais les valeurs)
  rules.md                 interdits, obligations, source de vérité, périmètre
  questions.md             questions en attente de réponse des responsables
  outillage.md             skills, agents, MCP, plugins du projet et pourquoi (facultatif)
  modules/                 une fiche par module (grands projets)
  conception/              documents de conception des changements d'envergure
  garde-fous.json          règles inviolables (facultatif, modifié à la main)
  capteurs.json            contrôles automatiques (facultatif, modifié à la main)
  features/                une fiche par fonctionnalité
  pilotage/
    tasks.md               tâche en cours, bugs ouverts, backlog — COURT
    history.md             une ligne par tâche, bug ou correctif terminé
    inbox/                 idées en vrac
    archive/               détail des tâches terminées, par année
```

## Trois rôles en un

Ces fichiers sont à la fois **la documentation** du projet pour l'équipe, **la mémoire** de l'IA d'une session à l'autre, et **ses consignes**. D'où leurs règles d'écriture :

- **Lisible sans IA.** Un collègue qui ouvre le dossier doit comprendre le projet. On écrit pour lui ; l'IA s'en accommode très bien.
- **Chaque information à un seul endroit.** Ailleurs, on y renvoie. Deux versions d'une même règle finissent toujours par se contredire.
- **Court là où on relit souvent.** `AGENTS.md` (< 80 lignes) aiguille sans répéter ; `tasks.md` (< 150 lignes) ne garde que l'en-cours. Le détail part dans les fiches et l'archive. Tout ce qui est relu à chaque session coûte du temps et des tokens.
- **Rien de privé.** Le dossier est partagé avec l'équipe : ni secret, ni préférence personnelle, ni chemin propre à une machine.

## Qui écrit quoi, et quand

| Fichier | Écrit par | Mis à jour |
|---|---|---|
| `cadrage.md` | `/kit:cadrage`, avec vous | Au démarrage, puis à chaque fin de jalon ou changement de périmètre |
| `context.md`, `dev.md` | `/kit:init-projet`, puis au fil de l'eau | Quand une technologie, une commande ou un piège change |
| `architecture.md` | `/kit:init-projet`, `/kit:cadrage`, `/kit:finish` | À chaque décision qui engage la suite : quoi, pourquoi, ce qui a été écarté |
| `rules.md` | `/kit:init-projet`, `/kit:retour` | Quand une règle se dégage (souvent après une erreur) |
| `questions.md` | `/kit:cadrage`, `/kit:feature` | Quand une question relève du métier ; on la retire une fois tranchée |
| `outillage.md` | `/kit:outiller` | À chaque ajout ou retrait d'outil ; relu en fin de jalon |
| `features/<nom>.md` | `/kit:feature`, `/kit:continue`, `/kit:finish` | Pendant toute la vie de la fonctionnalité |
| `pilotage/tasks.md` | Toutes les commandes du cycle | En continu, étape par étape |
| `pilotage/history.md` | `/kit:finish`, `/kit:fix` | Une ligne par tâche ou correctif, jamais plus |
| `garde-fous.json`, `capteurs.json` | Vous, à la main (l'IA propose le contenu) | Quand une règle doit devenir automatique |

Vous pouvez modifier n'importe quel fichier à la main : c'est votre documentation. L'IA relira la nouvelle version à la session suivante.

## La fiche de fonctionnalité

C'est le contrat d'une fonctionnalité : description, objectif, fichiers impactés, comportement attendu et cas limites, questions ouvertes, plan en étapes cochables, décisions. Sa partie centrale est la table des **critères d'acceptation** :

| N° | Critère | Preuve | État |
|---|---|---|---|
| 1 | Un relevé vide affiche « Aucune opération » | Test `test_releve_vide` | ✅ prouvé le 2026-11-20 |
| 2 | Un utilisateur sans droit reçoit une erreur 403 | Recette : se connecter en invité, ouvrir /releves | ⬜ à prouver |

Un critère décrit un résultat **observable**, pas une intention (« gérer les erreurs » n'est pas un critère). La fonctionnalité est terminée quand chaque critère a sa preuve exécutée.
