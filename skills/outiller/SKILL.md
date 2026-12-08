---
name: outiller
description: Crée un skill, un sous-agent, un MCP ou un capteur propre au projet quand un besoin revient — vérifie d'abord qu'il en vaut la peine, l'écrit au plus court, prouve sur des cas réels qu'il améliore le résultat, sinon ne le garde pas. À utiliser quand l'utilisateur veut ajouter un outil au projet, ou quand une même procédure revient pour la troisième fois.
argument-hint: <besoin ou outil envisagé>
---

Demande : $ARGUMENTS

Un outil n'entre dans le projet que s'il **prouve** qu'il améliore le résultat. Chaque skill ou agent coûte du contexte à chaque session (sa description), de la maintenance, parfois un risque. Par défaut : rien. Ce que Claude fait déjà bien sans instruction ne devient pas un skill.

## 1. Ça vaut le coup ?

Lire `documentation/outillage.md` s'il existe (ce qui est en place, ce qui a déjà été écarté), puis répondre en une ligne chacun :

| Question | Un « non » arrête ici |
|---|---|
| Besoin | Quel problème réel du projet ? (incident, procédure qui revient, erreur répétée) |
| Fréquence | Au moins chaque semaine, ou une erreur rare mais coûteuse ? |
| Ce que Claude ignore | Qu'apporte-t-il que Claude ne sait pas déjà : conventions du projet, versions, pièges, procédure maison ? Une bonne pratique générale n'en est pas une. |
| Plus simple ? | Une ligne dans `rules.md`, une procédure dans `architecture.md`, un capteur ou un garde-fou feraient-ils 80 % du travail ? |
| Risque | Code exécuté, accès à des données ou à des secrets, dépendance à un tiers ? |

Verdict : ✅ on l'essaie, ⏳ plus tard (avec le déclencheur), ❌ non (avec l'alternative). La personne décide.

Respecter l'autonomie réglée (`rules.md` → « Autonomie de l'IA ») : un outil qui demanderait plus de droits se signale, il ne s'installe pas en contournant le réglage.

## 2. Écrire

- **Skill** ou **sous-agent** : suivre `ecrire.md` (dans ce dossier), dans `.claude/skills/` ou `.claude/agents/` du projet, versionnés.
- **Capteur** (commande lancée après modification ou avant commit) et **garde-fou** (action interdite) : `skills/init-projet/capteurs.md` ; leurs fichiers sont protégés contre l'IA une fois créés : donner les lignes à ajouter à la main.
- **Serveur MCP** : déclaré dans `.mcp.json` ; lire ce qu'il exécute et à quoi il accède avant de l'installer.
- **Intégration continue, déploiement** : `integration-continue.md` et `deploiement-continu.md` (dans ce dossier).

## 3. Prouver avant de garder

Pour un skill ou un agent :
1. Choisir **trois demandes réelles** du projet que l'outil doit améliorer, et ce qu'on attend comme résultat.
2. Les lancer **sans l'outil**, dans une session neuve, et noter ce qui manque.
3. Les relancer **avec l'outil**, dans une session neuve, sans le nommer : vérifier qu'il se déclenche, et comparer le résultat (justesse, erreurs évitées, tokens dépensés).
4. Pas de différence nette : ne pas le garder. Différence, mais un défaut : corriger le texte et relancer.

Le noter dans `documentation/outillage.md` (modèle du kit dans `skills/init-projet/modeles/documentation/outillage.md`) : ce qui est en place, la preuve en une ligne, et ce qui a été écarté avec sa raison, pour ne pas en rediscuter.

## 4. Revoir

En fin de jalon : un outil qui n'a pas servi depuis un jalon se retire (il coûte du contexte pour rien).
