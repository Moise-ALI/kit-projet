# Questions fréquentes

## Personnaliser

**Je veux que l'IA me parle autrement (langue, ton, longueur).**
Modifier `~/.claude/CLAUDE.md`. Ce fichier est à vous : ajoutez-y toute consigne valable dans tous vos projets.

**Je veux ajouter ma propre commande.**
Créer un skill personnel : `~/.claude/skills/<nom>/SKILL.md`. Il est disponible dans tous vos projets et n'est pas touché par les mises à jour du kit.

**Je veux une commande, un agent ou un serveur MCP pour un seul projet.**
`/kit:outiller <ce que vous envisagez>` : il dit d'abord si ça vaut le coup, le crée dans le projet (`.claude/skills/`, `.claude/agents/`, `.mcp.json`), puis le teste sur trois demandes réelles, avec et sans : il n'est gardé que s'il améliore le résultat. Il est noté dans `documentation/outillage.md`.

**Je veux une règle propre à un projet.**
Elle va dans `documentation/rules.md` du projet, partagée avec l'équipe. Si elle doit être impossible à enfreindre, en faire un garde-fou (voir [Les contrôles automatiques](controles.md)).

**Pourquoi ne pas modifier directement les fichiers du kit cloné ?**
La mise à jour suivante (`git pull`) entrerait en conflit avec vos modifications. Tout ce qui est personnel vit dans `~/.claude/`, tout ce qui est propre à un projet vit dans son `documentation/`.

**Mon organisation limite ce qu'une IA peut faire sur mon poste.**
Demander à Claude de régler l'autonomie au niveau du poste (`skills/init-projet/autonomie.md` du kit) : les limites (rester dans le dossier du projet, pas de push, pas d'installation…) s'appliquent alors à tous vos projets, et aucun projet ne peut les lever. Voir [Les contrôles automatiques](controles.md#autonomie-de-lia).

**Je veux donner plus de liberté à l'IA sur un projet.**
Demander à Claude de régler l'autonomie « pour moi seul » sur ce projet (`.claude/settings.local.json`). Ce qui est interdit au niveau du poste ou de l'équipe reste interdit.

## Faire évoluer le kit

**J'ai une idée d'amélioration.**
Dire « propose ça au kit » : l'idée est rédigée pour le mainteneur et, avec votre accord, ouverte en ticket sur le dépôt (`gh issue create`).

**Je veux faire ma propre version du kit.**
Le kit est sous licence MIT : le copier dans un dépôt à vous (bouton « Fork » sur GitHub, ou un nouveau dépôt), le cloner, faire pointer le catalogue dessus (`claude plugin marketplace remove kit-projet`, puis `claude plugin marketplace add <votre clone>`), et noter son chemin dans `~/.claude/CLAUDE.md` (« Dépôt du kit ») : vous devenez mainteneur de votre copie.

## Coût et efficacité

**Le kit consomme-t-il beaucoup de tokens ?**
Il est conçu pour l'inverse : l'IA relit à chaque session quelques fichiers courts au lieu de réexplorer le code, les commandes ne chargent leurs instructions détaillées que lorsqu'on les lance, et `tasks.md` reste court parce que le détail part dans l'archive. Le kit n'a que deux sous-agents : l'explorateur, sur un modèle rapide et économe, et le relecteur critique, sur le plus capable, sauté quand seul du texte de documentation change. La relecture de `/kit:validate` reste la partie la plus coûteuse : elle se réserve à la fin d'une tâche.

**Dois-je tout faire passer par le cycle ?**
Non. Une question, une exploration, un essai se font normalement. Le cycle sert à ce qui finit dans le code du projet. Pour une correction de deux lignes, `/kit:fix` suffit.

## Équipe

**Le dossier documentation/ est-il partagé ?**
Oui, il est versionné avec le code. D'où la règle : rien de privé dedans (ni secret, ni préférence personnelle, ni chemin propre à une machine).

**Deux personnes travaillent sur le même projet.**
Chacune a sa tâche en cours sur sa branche ; `tasks.md` et `history.md` se fusionnent comme du code. En cas de conflit, garder les deux lignes.

**Un collègue n'utilise pas Claude Code.**
Voir [Avec une autre IA](autres-ia.md) : la méthode fonctionne sans le kit.

## Dépannage

**L'IA ignore la méthode et code directement.**
Vérifier que le projet a bien `AGENTS.md` et `CLAUDE.md` à la racine, et que le kit est activé (`claude plugin list`). Lancer `/kit:start` remet la session sur les rails.

**Une action est refusée par un garde-fou alors qu'elle est légitime.**
C'est voulu : seule une personne peut lever un garde-fou. Modifier `documentation/garde-fous.json` à la main, ou faire l'action vous-même.

**Un commit est refusé par un capteur.**
Le message dit quel contrôle a échoué. Corriger (l'IA s'en charge si on le lui demande), ou, si le capteur lui-même est en cause, le modifier à la main dans `capteurs.json`.

**L'historique ne correspond plus à git.**
`/kit:start` le détecte et propose de rattraper les lignes manquantes.
