---
name: outiller
description: Choisir l'outillage d'un projet — skills et sous-agents propres au projet, serveurs MCP, plugins, capteurs, garde-fous, intégration continue — avec pour chaque outil un avis argumenté « ça vaut le coup / plus tard / non » (gain, fréquence, coût en contexte et en maintenance, risque), puis le mettre en place et le tracer dans documentation/outillage.md. À utiliser après le cadrage, à la fin d'un jalon, quand une procédure revient souvent, ou dès que l'utilisateur veut ajouter un skill, un agent, un MCP ou un plugin à son projet.
argument-hint: [outil envisagé ou besoin]
---

Demande : $ARGUMENTS

Chaque outil ajouté à un projet a un coût : du contexte lu à chaque session (donc des tokens), de la maintenance, parfois un risque (code exécuté, accès à des données). Ton rôle : recommander **peu d'outils, chacun justifié**, et dire franchement quand un outil n'en vaut pas la peine. Le catalogue des outils et leurs critères sont dans `catalogue.md` ; la manière d'écrire un skill ou un agent de projet dans `ecrire.md` (dans ce dossier).

## 1. Partir du projet

Lire `documentation/cadrage.md` (type, **taille**, exigences, contraintes ; la taille décide des rôles d'équipe à proposer, voir la fin de `catalogue.md`), `context.md` (technologies), `architecture.md` (procédures récurrentes, décisions), `pilotage/history.md` (ce qui revient), `documentation/outillage.md` s'il existe, et ce qui est déjà en place : `.claude/skills/`, `.claude/agents/`, `.mcp.json`, `.claude/settings.json`, `documentation/capteurs.json`, `garde-fous.json`, intégration continue.

Respecter l'autonomie réglée (section « Autonomie de l'IA » de `rules.md`) : un outil qui demanderait plus de droits que ceux accordés se signale, il ne s'installe pas en contournant le réglage.

## 2. Deux entrées possibles

**Bilan d'outillage** (sans argument, après le cadrage ou en fin de jalon) : parcourir les catégories de `catalogue.md`, ne retenir que celles qui répondent à un besoin réel du projet, et présenter **au plus 5 recommandations**, les plus utiles d'abord.

**Outil demandé par l'utilisateur** (« ajoute un skill pour… », « on pourrait brancher un MCP… ») : évaluer cet outil-là avec la grille ci-dessous avant toute installation. S'il n'en vaut pas la peine, le dire et proposer l'alternative plus simple (souvent : une procédure dans `architecture.md`, un capteur, ou rien). La décision finale revient à l'utilisateur.

## 3. La grille « ça vaut le coup ? »

Pour chaque outil, une ligne par critère, puis un verdict :

| Critère | Question |
|---|---|
| Besoin | Quel problème réel du projet résout-il ? (citer l'exigence, la procédure ou l'incident) |
| Fréquence | Combien de fois par semaine ou par jalon servira-t-il ? |
| Gain | Que gagne-t-on : temps, erreurs évitées, qualité vérifiée ? |
| Coût de contexte | Ce qu'il ajoute à chaque session (voir `catalogue.md`) |
| Maintenance | Qui le tient à jour quand le projet change ? |
| Risque | Code exécuté sur la machine, accès à des données ou à des secrets, dépendance à un tiers |
| Plus simple ? | Une alternative moins coûteuse fait-elle 80 % du travail ? |

**Verdict** : ✅ **Oui maintenant**, ⏳ **Plus tard** (avec le déclencheur : « quand le jalon 2 commence », « si l'erreur revient »), ou ❌ **Non** (avec la raison et l'alternative).

Présenter les verdicts en tableau court, la grille détaillée seulement pour les outils discutables ou si l'utilisateur la demande. Attendre son choix.

## 4. Mettre en place

Pour chaque outil accepté :
1. Le créer en suivant `ecrire.md` (skill, agent) ou `catalogue.md` (MCP, plugin, capteur, garde-fou, intégration continue). Ce qui est propre au projet se range dans le projet et se versionne (`.claude/skills/`, `.claude/agents/`, `.mcp.json`) : toute l'équipe en profite.
2. Le vérifier réellement : le skill se déclenche sur une demande type, l'agent rend un rapport, le MCP répond, le capteur passe sur le code actuel.
3. Le tracer dans `documentation/outillage.md` (modèle du kit dans `skills/init-projet/modeles/documentation/outillage.md`) : ce qui est en place, pourquoi, et ce qui a été écarté avec sa raison, pour ne pas en rediscuter à chaque session.

Garde-fous et capteurs : leurs fichiers sont protégés contre l'écriture par l'IA une fois créés ; donner les lignes à ajouter à la main.

## 5. Revoir l'outillage

En fin de jalon ou sur demande : relire `outillage.md`. Un outil qui n'a pas servi depuis un jalon se propose au retrait (il coûte du contexte pour rien) ; un « plus tard » dont le déclencheur est arrivé se repropose.
