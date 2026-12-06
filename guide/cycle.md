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

À côté du cycle : `/kit:bug` pour un dysfonctionnement à diagnostiquer, `/kit:fix` pour un petit correctif évident, `/kit:retour` en fin de session. Avec des sprints, `/kit:sprint` encadre le cycle : planification au début, revue et rétrospective à la fin.

Principe constant : **l'IA propose, vous validez.** Aucune ligne de code avant un plan accepté, aucun commit sans votre accord.

## Les commandes

### `/kit:start` — où en est-on ?

Relit les règles, les tâches, le contexte et l'historique, puis répond en six lignes : jalon en cours, tâche en cours, dernière action, prochaine étape, bugs ouverts, alertes. Les alertes signalent notamment un historique qui a décroché de git ou du travail non commité qui se mélangerait à la tâche suivante.

Un résumé court est déjà donné tout seul à l'ouverture d'une session ; `/kit:start` fait le point complet.

### `/kit:feature <nom>` — une nouvelle fonctionnalité

Crée la fiche `documentation/features/<nom>.md` : description, fichiers concernés, cas limites, **critères d'acceptation** (un par comportement attendu, chacun avec sa preuve : un test ou une recette précise). Il vérifie qu'elle entre dans un jalon du cadrage ; sinon, il le dit et propose d'en discuter avant d'aller plus loin.

Sur un projet moyen ou grand, il demande d'abord l'avis de l'agent produit (besoin, plus petit périmètre utile, priorité) et, si la fiche touche une décision d'architecture, de l'agent architecte. Il pose ensuite ses questions, seulement celles qui changent le livrable, attend vos réponses, puis propose un plan en étapes cochables. Rien n'est codé avant votre validation.

Astuce : une idée encore floue peut être déposée en vrac dans `documentation/pilotage/inbox/` (un fichier `.md` libre) ; `/kit:feature <nom>` s'en servira comme brouillon.

### `/kit:continue` — avancer

Réalise l'étape suivante du plan, la vérifie (lancer, tester, regarder la sortie), la coche, et enchaîne tant qu'aucune décision humaine n'est nécessaire. Il reste dans le périmètre de la tâche : un besoin annexe devient une nouvelle tâche, il ne se traite pas au passage.

### `/kit:validate` — faire relire

Deux relecteurs partent d'un contexte vierge, sans connaître le raisonnement de l'IA qui a codé :

- le **relecteur** : règles du projet, architecture, doublons, périmètre, cas limites, lisibilité ;
- le **relecteur sécurité** : accès, injections, secrets, données personnelles, dépendances. Il est lancé à chaque fois, même quand le changement semble sans rapport avec la sécurité.

En parallèle, chaque critère d'acceptation est prouvé (son test lancé, sa recette déroulée). Le rapport classe tout en ✅ OK, ⚠️ À vérifier (votre décision), ❌ Problème (à corriger avant de clore).

### `/kit:finish` — clore

Refuse de clore tant qu'un critère n'est pas prouvé (sauf décision explicite de votre part, tracée). Met à jour les tâches, ajoute une ligne à l'historique, range les détails dans la fiche ou l'archive pour garder `tasks.md` court, note les décisions d'architecture, propose un message de commit, puis la prochaine tâche.

### `/kit:bug <symptôme>` — un dysfonctionnement

Inscrit le bug, le **reproduit** avant toute correction, explique sa cause racine, puis propose un plan qui commence par un test qui échoue. Aucun correctif avant votre validation. Le correctif se termine par `/kit:validate` et `/kit:finish`.

### `/kit:fix <quoi>` — un petit correctif

Pour une correction de quelques lignes dont la cause est évidente : corriger, vérifier, tracer une ligne dans l'historique, proposer un commit. Si la cause n'est pas claire ou que plus de trois fichiers sont touchés, il bascule sur `/kit:bug`.

### `/kit:cadrage` — cadrer, reprendre, réviser

Au démarrage, l'entretien qui produit le cahier des charges (voir [Premier projet](premier-projet.md#le-cadrage)). Interrompu, il reprend à la phase où il s'était arrêté. En fin de jalon, ou quand une demande sort du périmètre : ce qui a changé, ce qu'une nouvelle demande déplace ou retarde. Rien n'est ajouté en silence, et une exigence abandonnée garde son numéro, barrée, avec sa raison.

### `/kit:concevoir <sujet>` — concevoir avant de planifier

Pour un changement d'envergure (plusieurs modules, nouvelle interface, migration, difficile à défaire) : un document de conception avec au moins deux options, critiqué par l'architecte, le contradicteur et le testeur avant validation. `/kit:feature` le propose de lui-même quand c'est justifié. Voir [Les grands projets](grands-projets.md#la-conception).

### `/kit:sprint` — travailler en sprints

Seulement si le projet l'a choisi : planifier deux semaines autour d'un objectif qu'on peut montrer, faire la revue à la fin (et réestimer la date du jalon), puis une courte rétrospective. Voir [Calendrier et sprints](planning.md).

### `/kit:livrer` — livrer un jalon

En fin de jalon ou avant une mise en production : chaque exigence faite et prouvée, tous les contrôles, les relecteurs sur l'ensemble du diff, la documentation de déploiement et les notes de version. Avis prêt / pas prêt ; vous décidez. Voir [Les grands projets](grands-projets.md#la-livraison).

### `/kit:autonomie` — régler la liberté de l'IA

Où elle peut écrire, quelles commandes elle lance seule, ce qu'elle peut faire avec git, pour le poste, pour l'équipe d'un projet ou pour vous seul. Voir [Les contrôles automatiques](controles.md#autonomie-de-lia).

### `/kit:outiller` — choisir l'outillage

Après le cadrage, en fin de jalon, ou quand vous envisagez un skill, un agent, un serveur MCP ou un plugin : un avis argumenté pour chaque outil, puis la mise en place de ceux que vous retenez. Voir [Outiller un projet](outillage.md).

### `/kit:retour` — ce qu'on retient

En fin de session productive : l'IA liste ce qui a été appris (erreur, procédure répétée, préférence, piège) et propose de ranger chaque point au bon endroit : règle du projet, vos préférences personnelles, garde-fou, capteur, ou proposition d'amélioration du kit.

### `/kit:aide` — se repérer

Répond à une question sur le kit, ou, sans question, regarde l'état du projet ouvert et dit quelle commande lancer maintenant.

## Parler normalement marche aussi

Les commandes sont des raccourcis. Dire « on reprend », « j'ai un bug sur l'export », « c'est bon, on clôt » déclenche la même démarche.
