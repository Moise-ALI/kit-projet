# Guide du kit

Ce guide explique ce que le kit apporte et comment s'en servir au quotidien. Il se lit dans l'ordre la première fois ; ensuite, chaque page se consulte seule.

| Page | Pour |
|---|---|
| [Installer](installer.md) | Mettre le kit sur sa machine (Windows, macOS, Linux), le mettre à jour |
| [Premier projet](premier-projet.md) | Démarrer un projet nouveau ou équiper un projet existant, pas à pas |
| [Le cycle de travail](cycle.md) | Les commandes du quotidien : reprendre, planifier, avancer, faire relire, clore |
| [Le dossier documentation/](documentation.md) | À quoi sert chaque fichier, qui l'écrit, quand le mettre à jour |
| [Les contrôles automatiques](controles.md) | Autonomie de l'IA, garde-fous, capteurs, relecteurs, reprise de session |
| [Calendrier et sprints](planning.md) | Dates des jalons, sprints de deux semaines, revue et rétrospective : seulement si vous le choisissez |
| [Les tickets](tickets.md) | Relier le suivi à GitHub Issues, GitLab, Linear ou Jira, sans perdre la source de vérité |
| [Git](git.md) | Branches, messages de commit, demandes de fusion, intégration continue : ce que le kit demande et vérifie |
| [Déployer](deploiement.md) | Recette, production, accord avant la mise en ligne, retour arrière essayé |
| [Outiller un projet](outillage.md) | Skills, sous-agents, MCP, plugins : quoi ajouter, et si ça vaut le coup |
| [Les grands projets](grands-projets.md) | Modules, conception, travail en parallèle, livraison, équipe d'agents |
| [Avec une autre IA](autres-ia.md) | Suivre la méthode avec Codex, Cursor, Copilot… ou sans IA |
| [Questions fréquentes](faq.md) | Personnaliser, proposer une amélioration, coûts, dépannage |

Dans une session Claude Code, `/kit:aide` répond aux questions sur le kit et dit quoi faire ensuite dans le projet ouvert.

## Le kit en deux minutes

**Le problème.** Une IA de code est efficace sur une demande précise, mais elle oublie tout d'une session à l'autre, code avant d'avoir compris le besoin, et laisse derrière elle un projet que personne ne sait reprendre.

**La réponse du kit.** Chaque projet porte sa propre mémoire, dans un dossier `documentation/` versionné avec le code. Ce dossier sert à la fois :

- de **documentation** pour l'équipe : un collègue qui arrive comprend le projet sans IA ;
- de **mémoire** pour l'IA : à chaque session, elle reprend là où on s'était arrêté ;
- de **consignes** : les règles du projet, ses interdits, ses choix techniques et leurs raisons.

Le travail suit un cycle simple : on **cadre** le projet une fois (pourquoi, pour qui, la première version), puis on traite **une fonctionnalité à la fois** : une fiche avec ses critères d'acceptation, un plan validé, le code, une relecture indépendante, puis la clôture qui trace tout.

Des **contrôles automatiques** tiennent le cadre : fichiers et commandes interdits, vérifications lancées après chaque modification, commit refusé si les tests échouent.

**Ce que le kit n'est pas.** Il n'impose aucune technologie et ne remplace pas le jugement de l'équipe : l'IA pose les questions, propose, et attend la validation avant d'agir.
