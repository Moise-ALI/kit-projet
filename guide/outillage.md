# Outiller un projet

Claude Code peut être complété, projet par projet : des **skills** (procédures que l'IA exécute à la demande), des **sous-agents** (assistants spécialisés qui travaillent à part et rendent une conclusion), des **serveurs MCP** (connexions à une base de données, un navigateur, un outil métier), des **plugins**, sans oublier les capteurs, les garde-fous et l'intégration continue.

Chaque outil a un prix : du contexte relu à chaque session (des tokens), de la maintenance, parfois un risque (code exécuté, accès à des données). `/kit:outiller` vous aide à n'ajouter que ce qui sert.

## Quand

Pas de bilan d'outillage par défaut : un outil s'ajoute **quand un besoin revient** (une procédure répétée, une erreur qui se reproduit), avec `/kit:outiller <besoin>`. En fin de jalon, ce qui n'a pas servi se retire.

## Ça vaut le coup, et ça marche ?

Avant d'écrire : quel problème réel, à quelle fréquence, et qu'apporte l'outil que Claude ne sait pas déjà (conventions, versions, pièges du projet) ? Une bonne pratique générale n'est pas une raison : Claude la connaît. Une ligne dans `rules.md` ou un capteur suffisent souvent.

Après l'avoir écrit, l'outil est **prouvé** : trois demandes réelles du projet, lancées sans lui puis avec lui, dans des sessions neuves. Sans différence nette (justesse, erreurs évitées, tokens), il n'est pas gardé.

Quelques repères :

- **Le plus léger d'abord.** Une procédure écrite dans `architecture.md` ne coûte rien tant qu'on ne la lit pas ; elle ne devient un skill que si elle sert souvent.
- **Les capteurs sont presque toujours rentables** : une erreur corrigée dans la minute, aucun coût tant que tout va bien.
- **Une commande installée vaut souvent mieux qu'un serveur MCP** : `gh`, le client de la base de données ou la CLI du cloud ne chargent rien en permanence.
- **Un serveur MCP se justifie par un usage fréquent**, avec un compte aux droits minimum (lecture seule pour une base de données) et des identifiants hors du dépôt.
- **Un plugin se lit avant de s'installer** : ses hooks exécutent du code à chaque action.

## Ce qui est créé

Les outils propres au projet sont rangés dans le projet et versionnés, pour que toute l'équipe en profite :

```
.claude/skills/<nom>/SKILL.md   skills du projet
.claude/agents/<nom>.md         sous-agents du projet
.mcp.json                       serveurs MCP du projet (sans identifiants)
documentation/outillage.md      ce qui est en place, pourquoi, et ce qui a été écarté
```

`outillage.md` évite de rediscuter à chaque session d'un outil déjà écarté, et permet à un nouveau venu de comprendre l'outillage du projet.

## Les sous-agents et leur modèle

Un sous-agent peut tourner sur un modèle moins coûteux que la session principale. Le kit choisit le moins coûteux qui fait le travail sans perte de qualité : un modèle rapide pour chercher et résumer, un modèle intermédiaire pour relire selon une liste de contrôle, le plus capable pour la sécurité, l'architecture ou un bug difficile.
