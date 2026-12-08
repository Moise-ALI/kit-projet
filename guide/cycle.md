# Le cycle de travail

```
            /kit:cadrage  (une fois, puis à chaque fin de jalon)
                 │
   ┌──────────►  /kit:start      où en est-on ?
   │             │
   │             /kit:feature    fiche, questions, plan validé
   │             │
   │             /kit:continue   une étape après l'autre, cochée
   │             │
   │             /kit:validate   relecture indépendante, critères prouvés
   │             │
   └──────────── /kit:finish     historique, commit, suite
```

À côté du cycle : `/kit:bug` pour un dysfonctionnement à diagnostiquer, `/kit:fix` pour un petit correctif évident, `/kit:livrer` en fin de jalon si le projet se déploie.

Principe constant : **l'IA propose, vous validez.** Aucune ligne de code avant un plan accepté, aucun commit sans votre accord.

## Les commandes

### `/kit:start` — où en est-on ?

Relit les règles, les tâches, le contexte et l'historique, puis répond en six lignes (jalon en cours, tâche en cours, dernière action, prochaine étape, bugs ouverts, alertes) et dit quelle commande lancer maintenant. Les alertes signalent notamment un historique qui a décroché de git ou du travail non commité qui se mélangerait à la tâche suivante.

Un résumé court est déjà donné tout seul à l'ouverture d'une session ; `/kit:start` fait le point complet.

### `/kit:feature <nom>` — une nouvelle fonctionnalité

Crée la fiche `documentation/features/<nom>.md` : description, fichiers concernés, cas limites, **critères d'acceptation** (un par comportement attendu, chacun avec sa preuve : un test ou une recette précise). Il vérifie qu'elle entre dans un jalon du cadrage ; sinon, il le dit et propose d'en discuter avant d'aller plus loin.

Il vérifie aussi le besoin servi, le plus petit périmètre utile, et si la fiche touche une décision d'architecture. Pour un changement d'envergure (plusieurs modules, nouvelle interface, migration, difficile à défaire), il remplit d'abord la section « Conception » de la fiche, avec au moins deux options, et la fait critiquer par le relecteur critique. Il pose ensuite ses questions, seulement celles qui changent le livrable, attend vos réponses, puis propose un plan en étapes cochables. Rien n'est codé avant votre validation.

Astuce : une idée encore floue peut être déposée en vrac dans `documentation/pilotage/inbox/` (un fichier `.md` libre) ; `/kit:feature <nom>` s'en servira comme brouillon.

### `/kit:continue` — avancer

Réalise l'étape suivante du plan, la vérifie (lancer, tester, regarder la sortie), la coche, et enchaîne tant qu'aucune décision humaine n'est nécessaire. Il reste dans le périmètre de la tâche : un besoin annexe devient une nouvelle tâche, il ne se traite pas au passage.

### `/kit:validate` — faire relire

Le **relecteur critique** part d'un contexte vierge, sans connaître le raisonnement de l'IA qui a codé. Il cherche d'abord les failles (accès, injections, secrets, données personnelles, dépendances), puis ce qui casse (règles du projet, doublons, cas limites). Il est lancé dès que du code change, même quand le changement semble sans rapport avec la sécurité.

En parallèle, l'IA prouve chaque critère d'acceptation (son test lancé, sa recette déroulée) et vérifie les règles et le périmètre. Le rapport classe tout en ✅ OK, ⚠️ À vérifier (votre décision), ❌ Problème (à corriger avant de clore).

### `/kit:finish` — clore

Refuse de clore tant qu'un critère n'est pas prouvé (sauf décision explicite de votre part, tracée). Met à jour les tâches, ajoute une ligne à l'historique, range les détails dans la fiche ou l'archive pour garder `tasks.md` court, note les décisions d'architecture, propose un message de commit, puis la prochaine tâche.

### `/kit:bug <symptôme>` — un dysfonctionnement

Inscrit le bug, le **reproduit** avant toute correction, explique sa cause racine, puis propose un plan qui commence par un test qui échoue. Aucun correctif avant votre validation. Le correctif se termine par `/kit:validate` et `/kit:finish`.

### `/kit:fix <quoi>` — un petit correctif

Pour une correction de quelques lignes dont la cause est évidente : corriger, vérifier, tracer une ligne dans l'historique, proposer un commit. Si la cause n'est pas claire ou que plus de trois fichiers sont touchés, il bascule sur `/kit:bug`.

### `/kit:cadrage` — cadrer, reprendre, réviser

Au démarrage, l'entretien qui produit le cahier des charges (voir [Premier projet](premier-projet.md#le-cadrage)). Interrompu, il reprend à la phase où il s'était arrêté. En fin de jalon, ou quand une demande sort du périmètre : ce qui a changé, ce qu'une nouvelle demande déplace ou retarde. Rien n'est ajouté en silence, et une exigence abandonnée garde son numéro, barrée, avec sa raison.

### `/kit:livrer` — livrer un jalon

En fin de jalon ou avant une mise en production : chaque exigence faite et prouvée, tous les contrôles, le relecteur critique sur l'ensemble du diff, les vérifications d'exploitation, de tests et d'interface, la documentation de déploiement et les notes de version. Avis prêt / pas prêt ; vous décidez. Voir [Les grands projets](grands-projets.md#la-livraison).

### `/kit:outiller` — ajouter un outil au projet

Quand une procédure revient ou que vous envisagez un skill, un agent, un serveur MCP ou un capteur : il vérifie que ça vaut le coup, l'écrit au plus court, puis le **prouve** sur trois demandes réelles, avec et sans. Sans différence nette, il n'est pas gardé. Voir [Outiller un projet](outillage.md).

## Parler normalement marche aussi

Les commandes sont des raccourcis. Dire « on reprend », « j'ai un bug sur l'export », « c'est bon, on clôt » déclenche la même démarche.
