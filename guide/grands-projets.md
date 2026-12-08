# Les grands projets

Le kit sert aussi bien un script d'une semaine qu'un système mené par une équipe pendant des années. Ce qui change avec la taille n'est pas la méthode, mais ce qu'on y ajoute. La taille se choisit au cadrage (**petit**, **moyen** ou **grand**) et se note dans `cadrage.md` ; les commandes s'en servent pour proposer ce qui est utile, et vous gardez la main.

| | Petit | Moyen | Grand |
|---|---|---|---|
| Cadrage | Rapide possible | Complet, relu par le relecteur critique | Complet, relu par le relecteur critique |
| Découpage | Un seul bloc | Un seul bloc ou quelques parties | Modules, chacun avec sa fiche |
| Conception avant le plan | Pour un changement d'envergure, s'il y en a | Pour les changements d'envergure | Conception d'ensemble au départ, puis pour les changements d'envergure |
| Travail en parallèle | Non | Parfois | Une tâche par personne et par branche |
| Calendrier | Dates sur les jalons si vous en avez | Dates recommandées, sprints au choix | Dates et sprints recommandés |
| Fin de jalon | `/kit:finish` | `/kit:livrer` proposé | `/kit:livrer` proposé |

Ce tableau décrit ce que le kit propose par défaut ; rien n'empêche de livrer un petit projet avec `/kit:livrer` ou de concevoir avant une fonctionnalité délicate.

## Les modules

Un grand projet se découpe en **modules** : des sous-systèmes à la responsabilité claire, qu'une personne peut faire évoluer sans connaître tout le reste. Chacun a sa fiche, `documentation/modules/<nom>.md` : ce qu'il fait et ne fait pas, les interfaces qu'il expose, ses dépendances, les données dont il est seul propriétaire, son responsable, ses pièges.

**La fiche du module est la seule source de ses contrats en vigueur.** `architecture.md` garde la carte d'ensemble et les décisions qui valent pour tout le projet ; les documents de conception gardent le raisonnement et l'historique, et renvoient aux fiches. Quand l'IA travaille sur un module, elle lit sa fiche : c'est ce qui garde le contexte léger sur un gros code, et c'est pourquoi la fiche doit rester exacte.

## La conception

Entre le cadrage et la fiche de fonctionnalité, un changement d'envergure passe par `/kit:concevoir <sujet>` : il touche plusieurs modules, crée ou change une interface, migre des données, ou serait difficile à défaire. Le document `documentation/conception/<sujet>.md` étudie au moins deux options, décrit la solution, les contrats entre modules, les données et leur migration, la sécurité, les tests, le déploiement et le retour arrière.

Avant validation, il est critiqué par le relecteur critique. Chaque objection reçoit une réponse écrite : corrigé, accepté et pourquoi, ou question ouverte. Il est validé par le responsable du projet ou du module, dont le nom est noté. `/kit:feature` propose une conception de lui-même quand une fonctionnalité le justifie.

Pour un grand projet, le cadrage se termine par une **conception d'ensemble** (`/kit:concevoir architecture-initiale`) : elle fixe les contrats entre tous les modules avant d'ouvrir le travail en parallèle, pour que deux personnes n'inventent pas chacune leur version d'une même frontière.

## Le travail en parallèle

Chaque tâche vit sur sa branche ; la branche principale reste la référence commune.

- **Démarrer** : créer la branche de la tâche, y déclarer la tâche dans `tasks.md` avec `par:` et `branche:`, puis committer et pousser cette déclaration tout de suite : c'est ce qui la rend visible des autres. Sur cette branche, « En cours » ne contient que cette tâche.
- **Avancer** : à l'ouverture d'une session, la reprise automatique ne montre que la tâche déclarée pour la branche courante (le nom de branche est comparé en entier). `/kit:start` récupère l'état du serveur et reconstitue la **vue d'équipe** en lisant la tâche en cours de chaque branche active ; il ne vous propose jamais une tâche déjà prise ailleurs.
- **Numéros** : une décision ou une exigence créée sur une branche prend un numéro provisoire étiqueté par le nom de la branche (`D-?feat-export-pdf-1`), car deux branches prendraient sinon le même numéro. Une conception menée en parallèle se fait de même sur sa propre branche.
- **Intégrer** : `/kit:finish` met la branche à jour depuis la branche principale, résout les fichiers de pilotage sans rien perdre (toutes les lignes d'historique gardées, la tâche close retirée), relance les tests, puis propose la demande de fusion ou la fusion, selon l'autonomie du projet. Les numéros définitifs s'attribuent **après** la fusion, sur la branche principale à jour, une attribution à la fois, par un commit dédié (par une courte demande de fusion si la branche principale est protégée).

La branche principale, la convention de mise à jour des branches (rebase ou fusion), les noms de branche (`feat/export-pdf`) et le format des commits se notent dans `rules.md`, section « Organisation git » : voir [Git](git.md). Pour mener soi-même deux tâches en même temps, utiliser un `git worktree` par branche, chacun avec sa session Claude Code.

## La livraison

En fin de jalon ou avant une mise en production, `/kit:livrer` vérifie l'ensemble, depuis la branche principale :

- tout le jalon est intégré : ses fiches sont terminées et aucune branche ne porte encore une de ses tâches (le travail déjà commencé pour le jalon suivant ne bloque pas) ;
- chaque exigence du jalon est faite et prouvée, et tous les contrôles passent ;
- les recettes sur le produit qui tourne (accessibilité, tailles d'écran, performance) sont faites par une personne ou un outil désigné, avec une preuve datée : lire le code ne les remplace pas ;
- le relecteur critique regarde ce qui est nouveau à l'assemblage, par module sur un gros diff, en disant ce qu'il a pu lire, et l'IA déroule les vérifications d'exploitation, de tests et d'interface ;
- la documentation de déploiement et les notes de version sont à jour.

Il rend un avis **prêt / pas prêt** ; vous décidez. Le déploiement lui-même ne se fait par l'IA que si l'autonomie du projet l'autorise explicitement.

## Les agents

Le kit ne joue pas une équipe avec des personnages. Il a un seul relecteur indépendant, `kit:critique` (Opus) : contexte vierge, il n'a pas vu le raisonnement et n'en hérite donc pas les biais. Il est lancé là où ce biais est le vrai risque : la sécurité d'un code (`/kit:validate`), et une proposition qu'on va adopter (cadrage d'un projet moyen ou grand, conception, livraison). Un second agent, `kit:explorateur` (Haiku), lit beaucoup pour ne rendre qu'une synthèse et garder le contexte léger.

Les autres regards d'une équipe (besoin, architecture, tests, accessibilité, exploitation) sont des grilles que l'IA déroule elle-même au bon moment : un agent de plus coûterait un contexte complet pour un gain rarement visible.

### Qui décide

Le relecteur donne des **avis**, vous décidez. Une objection **bloquante** empêche de présenter la proposition comme prête tant qu'elle n'a pas de réponse ; vous pouvez passer outre par écrit, et vous seul. Deux tours au plus, puis la décision vous revient. Une demande hors cadrage se règle en révisant le cadrage ; une décision d'architecture contredite, par une nouvelle décision qui la remplace. Avant chaque décision, les **questions de délimitation** qui manquent et qui changent le livrable vous sont posées en une fois : pour qui, quel livrable, ce qui est dedans et dehors, les contraintes, ce qui sera difficile à défaire.

Le décideur est le responsable du projet nommé dans le cadrage, ou celui du module concerné. Un rôle propre à votre métier (conformité d'un secteur, règles comptables) se crée comme sous-agent du projet avec `/kit:outiller`.
