---
name: cadrage
description: Cadrer un projet par un entretien guidé — vision, utilisateurs et parcours, périmètre de la première version, données, règles métier, exigences de qualité, choix techniques et d'architecture, risques, jalons — pour produire le cahier des charges dans documentation/cadrage.md, les décisions dans architecture.md et ranger le backlog par jalon. S'adapte au profil (technique ou non) et reprend là où il s'était arrêté. À utiliser au démarrage d'un projet, même quand l'idée est floue, quand l'utilisateur veut une feuille de route, quand le périmètre dérive, ou pour réviser le cadrage à la fin d'un jalon.
argument-hint: [ce qui change, pour une révision]
---

Demande : $ARGUMENTS

Le cadrage appartient à l'utilisateur et aux responsables du projet. Ton rôle : faire émerger le projet par les questions, reformuler net, proposer quand l'utilisateur hésite, signaler les trous et les contradictions. **Ne rien inventer** : une case vide et une question valent mieux qu'une supposition.

Fichiers d'appui, dans ce dossier, à lire au moment où ils servent :
- `entretien.md` : les phases, leurs questions et ce que chacune produit ;
- `types/<type>.md` : les questions propres à un type de projet ;
- `exigences-par-defaut.md` : les exigences de qualité qui s'appliquent d'office selon le type (tests, sécurité selon l'OWASP, accessibilité, adaptation aux écrans…), y compris en mode rapide ;
- `choix-techniques.md` : comment conduire un choix technique et l'écrire en décision.

## 0. Reprendre ou commencer

Si `documentation/cadrage.md` existe et que sa section « État du cadrage » a des phases non cochées : le dire, résumer en trois lignes ce qui est acquis, et reprendre à la première phase non faite. S'il est complet : passer à « Réviser le cadrage ».

Sinon, lire ce qui existe (`context.md`, `questions.md`, `features/`, `pilotage/inbox/`, le code s'il y en a) et noter ce qu'on peut déjà en déduire : autant de questions en moins.

## 1. Régler l'entretien

En une seule série de questions (outil de questions à choix si disponible) :
- **Le type de projet**, plusieurs réponses possibles : application web (`types/application-web.md`), API ou service (`api-service.md`), application mobile (`application-mobile.md`), script ou automatisation (`automatisation.md`), site de contenu (`site-contenu.md`), données ou IA (`donnees-ia.md`), serveur ou infrastructure (`serveur-infra.md`). Pour un autre type, s'inspirer du plus proche.
- **La taille** : **petit** (une personne, quelques semaines, un seul bloc), **moyen** (plusieurs mois ou quelques personnes) ou **grand** (plusieurs sous-systèmes, une équipe, des enjeux forts : données sensibles, production critique, plusieurs années). Un projet grand active le découpage en modules (phase 9), la stratégie de test et de livraison par jalon (phase 10), le travail en parallèle et les rôles d'équipe proposés par `/kit:outiller` ; le dire à l'utilisateur.
- **La profondeur** : **rapide** (les questions essentielles, pour un petit projet ou un prototype) ou **complète** (tout l'entretien, pour un projet qui va durer ou qui implique d'autres personnes). Recommander selon ce qui a été décrit ; un projet moyen ou grand se cadre en profondeur complète.
- **Le profil de la personne qui répond**, s'il n'est pas déjà dans `~/.claude/CLAUDE.md` : développeur expérimenté, développeur débutant, pas développeur.

Le profil règle la manière, pas le fond :
- **pas développeur** : questions en langage courant, par l'usage (« que fait la personne en premier en ouvrant l'application ? ») ; les choix techniques sont présentés comme des recommandations expliquées simplement, avec leur conséquence concrète (coût, délai, ce qui devient difficile ensuite), et l'utilisateur peut dire « choisis pour moi » ;
- **développeur débutant** : vocabulaire technique expliqué au passage, recommandations argumentées, alternatives citées ;
- **développeur expérimenté** : aller droit aux contraintes et aux arbitrages, ne pas expliquer l'évident, demander ses préférences avant de recommander.

## 2. Conduire l'entretien

Suivre les phases de `entretien.md` dans l'ordre, en y ajoutant les questions de `types/<type>.md` à la phase indiquée. En mode rapide, ne poser que les questions marquées ★.

Pour chaque phase :
1. **Annoncer** la phase en une ligne (où on en est, combien il en reste).
2. **Questionner par petits groupes** (3 à 4 questions) :
   - choix fermé (oui/non, une option parmi quelques-unes) → outil de questions à choix, avec la recommandation en premier ;
   - question ouverte → en texte, numérotée ;
   - toujours **proposer une réponse** quand l'existant ou ce qui a déjà été dit en suggère une : l'utilisateur corrige plus vite qu'il ne rédige.
3. **Accepter « je ne sais pas »** : la question part dans `documentation/questions.md` (avec qui pourrait y répondre), et l'entretien continue. Une décision technique qu'on ne sait pas prendre se recommande (voir `choix-techniques.md`) et se marque « à confirmer ».
4. **Relancer quand c'est vague** : « rapide », « simple », « sécurisé », « beaucoup d'utilisateurs » se transforment en chiffres ou en exemples concrets.
5. **Signaler les contradictions** dès qu'elles apparaissent (une exclusion contredit un parcours, un délai contredit un périmètre).
6. **Écrire la phase** dans les fichiers qu'elle alimente (voir `entretien.md`), la montrer en résumé, et cocher la phase dans « État du cadrage ». L'avancement est ainsi sauvegardé : on peut s'arrêter à tout moment.

Sauter une phase qui ne s'applique pas (un script sans interface n'a pas de parcours d'écran) en le disant, et la cocher « sans objet ».

## 3. Découper en jalons

Dernière phase de `entretien.md`. Chaque jalon se termine par quelque chose qu'on peut montrer ou utiliser. Le premier est le plus petit parcours complet de bout en bout, même pauvre ; les suivants l'enrichissent. Placer tôt ce qui lève un risque ou une inconnue. Un jalon de plus de 5-6 fonctionnalités se coupe.

## 4. Conclure

1. Relire `cadrage.md` en entier : aucune section vide sans raison, aucun `<…>`, chaque exigence rattachée à un jalon ou explicitement exclue.
2. **Projet moyen ou grand** : soumettre `cadrage.md` (et `architecture.md`) au sous-agent `kit:contradicteur` avant la validation finale ; présenter ses objections avec une réponse proposée pour chacune, et faire trancher. Ce qui change se reporte dans les fichiers ; ce qui est accepté tel quel se note en décision.
3. Ranger le backlog de `documentation/pilotage/tasks.md` par jalon : une ligne par fonctionnalité, avec son jalon et les exigences qu'elle couvre. Les fiches se créent une à une avec `/kit:feature` au moment de les traiter : pas de fiches en masse.
   Écrire `documentation/pilotage/planning.md` (rythme, dates des jalons, diagramme : voir `skills/sprint/SKILL.md`, « Le diagramme ») si des dates ou des sprints ont été retenus.
4. Résumer : ce qui est décidé, les questions en attente (et à qui les poser), les décisions « à confirmer ».
5. Proposer la suite, dans l'ordre : `/kit:autonomie` si le projet n'a pas encore réglé ce que l'IA peut faire ; `/kit:outiller` pour choisir l'outillage utile au projet ; pour un projet grand, `/kit:concevoir architecture-initiale` pour fixer les contrats entre modules avant d'ouvrir le travail en parallèle ; puis, avec des sprints, `/kit:sprint planifier` pour le premier sprint ; sinon la première fonctionnalité du jalon 1 avec `/kit:feature`.

## Réviser le cadrage

À la fin d'un jalon, ou quand une demande sort du périmètre :
1. Relire `cadrage.md` et dire ce qui a changé depuis (jalon atteint ou non, nouveau besoin, risque levé ou apparu, questions répondues).
2. Une demande hors de « Première version → Contient » ne s'ajoute pas en silence : montrer ce qu'elle déplace ou retarde, et faire trancher. Une exclusion levée se retire de « Ne contient pas ».
3. Une nouvelle exigence prend le numéro suivant ; une exigence abandonnée est barrée avec sa raison, jamais renumérotée (les fiches y renvoient).
4. Projet moyen ou grand, en fin de jalon : demander à `kit:produit` les priorités du jalon suivant (besoin, périmètre, ce qui peut attendre) avant de ranger le backlog ; une demande hors périmètre passe aussi par lui, puis par `kit:contradicteur` qui peut bloquer (`skills/outiller/matrice-decision.md`) ; seule la personne tranche.
5. Mettre à jour les états des jalons et le backlog, et le calendrier de `pilotage/planning.md` (fin visée des jalons suivants, révisée avec ce qu'on a appris du rythme réel) ; noter dans `architecture.md` (Décisions) toute décision qui engage la suite.
6. En fin de jalon, proposer `/kit:outiller` pour revoir l'outillage (retirer ce qui n'a pas servi, reconsidérer les « plus tard »).
