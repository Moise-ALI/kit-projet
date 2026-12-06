# Les grands projets

Le kit sert aussi bien un script d'une semaine qu'un système mené par une équipe pendant des années. Ce qui change avec la taille n'est pas la méthode, mais ce qu'on y ajoute. La taille se choisit au cadrage (**petit**, **moyen** ou **grand**) et se note dans `cadrage.md` ; les commandes s'en servent pour proposer ce qui est utile, et vous gardez la main.

| | Petit | Moyen | Grand |
|---|---|---|---|
| Cadrage | Rapide possible | Complet, relu par le contradicteur | Complet, relu par le contradicteur |
| Découpage | Un seul bloc | Un seul bloc ou quelques parties | Modules, chacun avec sa fiche |
| Conception avant le plan | Pour un changement d'envergure, s'il y en a | Pour les changements d'envergure | Conception d'ensemble au départ, puis pour les changements d'envergure |
| Travail en parallèle | Non | Parfois | Une tâche par personne et par branche |
| Calendrier | Dates sur les jalons si vous en avez | Dates recommandées, sprints au choix | Dates et sprints recommandés |
| Fin de jalon | `/kit:finish` | `/kit:livrer` proposé | `/kit:livrer` proposé |
| Rôles d'équipe | Relecteur, sécurité (et contradicteur, testeur lors d'une conception) | + contradicteur, testeur | Tous ceux qui ont un objet |

Ce tableau décrit ce que le kit propose par défaut ; rien n'empêche de livrer un petit projet avec `/kit:livrer` ou de concevoir avant une fonctionnalité délicate.

## Les modules

Un grand projet se découpe en **modules** : des sous-systèmes à la responsabilité claire, qu'une personne peut faire évoluer sans connaître tout le reste. Chacun a sa fiche, `documentation/modules/<nom>.md` : ce qu'il fait et ne fait pas, les interfaces qu'il expose, ses dépendances, les données dont il est seul propriétaire, son responsable, ses pièges.

**La fiche du module est la seule source de ses contrats en vigueur.** `architecture.md` garde la carte d'ensemble et les décisions qui valent pour tout le projet ; les documents de conception gardent le raisonnement et l'historique, et renvoient aux fiches. Quand l'IA travaille sur un module, elle lit sa fiche : c'est ce qui garde le contexte léger sur un gros code, et c'est pourquoi la fiche doit rester exacte.

## La conception

Entre le cadrage et la fiche de fonctionnalité, un changement d'envergure passe par `/kit:concevoir <sujet>` : il touche plusieurs modules, crée ou change une interface, migre des données, ou serait difficile à défaire. Le document `documentation/conception/<sujet>.md` étudie au moins deux options, décrit la solution, les contrats entre modules, les données et leur migration, la sécurité, les tests, le déploiement et le retour arrière.

Avant validation, il est critiqué par le contradicteur et le testeur (et la sécurité ou l'exploitation si c'est concerné). Chaque objection reçoit une réponse écrite : corrigé, accepté et pourquoi, ou question ouverte. Il est validé par le responsable du projet ou du module, dont le nom est noté. `/kit:feature` propose une conception de lui-même quand une fonctionnalité le justifie.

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
- les relecteurs sécurité, exploitation, testeur et UX regardent ce qui est nouveau à l'assemblage, par module sur un gros diff, en disant ce qu'ils ont pu lire ;
- la documentation de déploiement et les notes de version sont à jour.

Il rend un avis **prêt / pas prêt** ; vous décidez. Le déploiement lui-même ne se fait par l'IA que si l'autonomie du projet l'autorise explicitement.

## L'équipe d'agents

Le kit ne joue pas une équipe avec des personnages : il convoque des regards indépendants, chacun avec un mandat étroit, un contexte vierge (il n'a pas vu le raisonnement, donc il n'en hérite pas les biais) et le modèle adapté, aux moments où une erreur coûte cher.

| Rôle | Ce qu'il fait | Modèle |
|---|---|---|
| Contradicteur | Attaque le cahier des charges, une conception ou une décision : hypothèses, oublis, complexité, irréversibilité | Opus |
| Sécurité | Cherche les failles, au niveau fixé par les exigences du projet | Opus |
| Relecteur | Règles, architecture, exigences de qualité, lisibilité | Sonnet |
| Testeur | Stratégie de test, cas limites, critères mal prouvés | Sonnet |
| UX et accessibilité | Parcours, textes, WCAG, tailles d'écran, à la lecture du code | Sonnet |
| Exploitation | Déploiement, migrations, surveillance, retour arrière | Sonnet |
| Produit | Besoin, plus petit périmètre utile, priorités, critères vus de l'utilisateur, questions de délimitation | Sonnet |
| Architecte | Place d'un changement dans la structure, décisions et contrats touchés, décision rédigée | Opus |
| Explorateur | Lit beaucoup, rend une synthèse | Haiku |

### Qui décide

Les agents donnent des **avis**, vous décidez. Pour chaque type de décision (cadrage, fiche, conception, choix technique, sprint, clôture, livraison), le kit sait qui consulter, qui peut **bloquer** (la proposition n'est pas « prête » tant que l'objection n'a pas de réponse, mais vous pouvez passer outre par écrit) et qui tranche. Les agents ne se parlent jamais : la session qui exécute la commande les convoque, rassemble leurs avis et vous montre leurs désaccords. Deux tours au plus, puis la décision vous revient. Seule la personne qui décide peut accepter une objection bloquante telle quelle, par écrit. Une demande hors cadrage se règle en révisant le cadrage ; une décision d'architecture contredite, par une nouvelle décision qui la remplace. Avant chaque décision, les **questions de délimitation** qui manquent et qui changent le livrable vous sont posées en une fois : pour qui, quel livrable, ce qui est dedans et dehors, les contraintes, ce qui sera difficile à défaire.

| Décision | Agents consultés (**peut bloquer** en gras) | Pour quels projets |
|---|---|---|
| Cadrage, révision | **contradicteur**, produit | Moyens et grands |
| Fiche de fonctionnalité | produit, **architecte** si une décision d'architecture est touchée | Moyens et grands |
| Conception, choix difficile à défaire | **architecte** (moyens et grands), **contradicteur**, testeur, **sécurité** et **exploitation** selon le sujet | Tous |
| Sprint | produit | Moyens et grands |
| Clôture d'une tâche | **relecteur**, **sécurité** | Tous |
| Livraison | **sécurité**, **exploitation**, testeur, UX | Tous |

Le décideur est le responsable du projet nommé dans le cadrage, ou celui du module concerné.

`/kit:outiller` choisit les rôles utiles selon la taille et le type du projet ; un rôle propre à votre métier (conformité d'un secteur, règles comptables) se crée comme sous-agent du projet.
