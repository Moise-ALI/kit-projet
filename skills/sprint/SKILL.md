---
name: sprint
description: Travailler en sprints (périodes fixes, deux semaines par défaut) quand le projet l'a choisi — planifier le sprint (objectif, tâches engagées dans le jalon en cours, dates), faire la revue à la fin (fait, pas fait, objectif atteint, calendrier des jalons révisé) et la rétrospective (une action d'amélioration). Tout est écrit dans documentation/pilotage/planning.md et tasks.md, sans outil extérieur. À utiliser quand l'utilisateur parle de sprint, de planifier les deux prochaines semaines, de revue ou de rétro, ou quand la reprise signale un sprint terminé.
argument-hint: [planifier | revue | retro]
---

Demande : $ARGUMENTS

Un sprint donne un **rythme** : une période fixe, un objectif qu'on peut montrer à la fin, puis un temps pour regarder ce qui s'est passé. Le **contenu** reste celui des jalons de `cadrage.md` : un sprint pioche dans le backlog du jalon en cours, il n'ajoute pas de travail. Les dates vivent dans `documentation/pilotage/planning.md` et nulle part ailleurs.

L'IA prépare et propose ; la personne décide de l'objectif, de ce qui entre dans le sprint et de ce qui en sort.

**Où écrire.** Planifier, la revue et l'annulation s'écrivent sur la **branche principale à jour** (`git pull` d'abord), puis se committent et se poussent aussitôt, avec l'accord de la personne (`chore: planifier le sprint <n>`, `chore: revue du sprint <n>`) : chaque branche de tâche a sa copie de `planning.md` et de `tasks.md`, et c'est la branche principale qui fait foi. Si elle est protégée sur le serveur, passer par une branche `chore/sprint-<n>` et une courte demande de fusion, fusionnée avant de commencer le travail du sprint. Une branche de tâche n'écrit rien dans `planning.md` ; elle se met à jour depuis la branche principale pour voir le nouveau sprint.

**Personne seule.** Avec une seule personne sur le projet, revue et rétrospective font une seule étape de cinq minutes : ce qui est fait, l'objectif, la date du jalon, une chose à changer. Rien de ce qui suit n'est une cérémonie à jouer pour elle-même.

## 0. Quel moment ?

Lire `planning.md` (rythme, sprint en cours, sprints passés), `tasks.md`, la section Jalons de `cadrage.md` et les dernières lignes de `history.md`. Puis, sauf si l'argument le dit :
- **pas de `planning.md`, ou « Sprints : non »** → section « Mettre en place » ;
- **pas de sprint en cours, ou le précédent a sa revue** → « Planifier » ;
- **la date de fin du sprint en cours est passée, ou toutes ses tâches sont terminées** → « Revue », puis « Rétrospective » ;
- **la personne veut arrêter le sprint en cours** (priorités changées, absence imprévue) → « Annuler un sprint » ;
- **sprint en cours, pas terminé** → faire le point (jours restants, tâches faites et restantes, objectif tenable ou non) sans rien changer, et le dire.

## Mettre en place

Pour un projet qui n'a pas choisi les sprints au cadrage. Un **petit projet** n'en a généralement pas besoin : le dire, et proposer plutôt des dates cibles sur les jalons (section « Calendrier des jalons » seule). Si la personne veut des sprints, demander en une fois (outil de questions à choix si disponible) : durée (2 semaines recommandé, 1 ou 3 possibles), premier jour, disponibilité des personnes, jours sans travail connus. Créer ou compléter `planning.md` depuis le modèle (`skills/init-projet/modeles/documentation/pilotage/planning.md` du kit), remplir sa section « Rythme » (c'est le seul endroit où il est écrit), puis le **calendrier des jalons** : pour chaque jalon de `cadrage.md`, début et fin visée proposés à partir de la disponibilité, marqués « estimation sans mesure » tant qu'aucun sprint n'a eu lieu (un jalon sans date reste dans le tableau, sans ligne dans le diagramme). Un projet **sans jalons** (pas de `cadrage.md`, ou jalons pas encore découpés) peut avoir des sprints : ils piochent alors dans tout le backlog par priorité ; proposer `/kit:cadrage` quand le besoin de jalons se fait sentir. Puis enchaîner sur « Planifier ».

## Planifier

1. **Le sprint précédent est clos** (revue faite) ; sinon, commencer par sa revue.
2. **Dates** : du premier jour prévu au dernier jour de la durée, en sautant les jours sans travail connus ; les écrire au format AAAA-MM-JJ.
3. **Capacité** : c'est une estimation, pas une mesure ; la dire comme telle. Elle se compte **par jour de disponibilité** (« Disponibilité » du Rythme, moins les absences du sprint) pour rester juste quand la durée, l'équipe ou les congés changent : moyenne du « fait » des trois derniers sprints ÷ leurs jours disponibles × les jours disponibles de ce sprint. Le « fait » compte les tâches et les bugs du sprint (ou leurs tailles si le projet les estime : une ligne de backlog peut être grosse ou petite, et les tailles S/M/L rendent le chiffre bien plus fiable). Avant trois sprints, donner une **fourchette** (« 4 à 6 tâches, confiance faible ») ; au premier, partir prudemment (ce qu'on pense faire, moins un quart). La dire en une ligne avec son calcul.
4. **Objectif** : projet moyen ou grand, demander d'abord à `kit:produit` (un seul tour, `skills/outiller/matrice-decision.md`) l'ordre des tâches candidates du jalon et un objectif montrable ; puis une phrase, tirée du jalon en cours, qui dit ce qu'on pourra **montrer** à la fin (« on peut importer un relevé et voir ses erreurs ») ; pas une liste de tâches. Le proposer, la personne le valide.
5. **Tâches engagées** : dans le backlog de `tasks.md`, celles du jalon en cours qui servent l'objectif (si le jalon en cours est terminé ou presque, celles du jalon suivant, une fois le précédent intégré ; `/kit:livrer` ne porte que sur le jalon qu'il clôt), dans l'ordre de priorité, dépendances respectées, jusqu'à la capacité ; les bugs ouverts de priorité haute passent avant. Ne jamais proposer une tâche déjà en cours sur une autre branche (`/kit:start`, ligne Équipe). Une tâche trop grosse pour tenir dans le sprint se découpe avec `/kit:feature`. Montrer la liste, avec ce qui reste dehors et pourquoi.
6. **Écrire**, après accord :
   - `tasks.md` : ajouter `— sprint: <n>` aux lignes engagées (et `— taille: S|M|L` si le projet estime) ;
   - `planning.md` : section « Sprint en cours » (numéro, dates, objectif, et la ligne « Engagées » : nombre et titres courts des tâches et bugs engagés, qui reste telle quelle jusqu'à la revue : c'est le « prévu »), et le jalon en cours passé à 🟡 avec sa date de début s'il démarre ;
   - régénérer le diagramme de `planning.md` (voir « Le diagramme ») ;
   - avec un gestionnaire de tickets, proposer la synchronisation (`/kit:tickets`) : les tickets engagés reçoivent le sprint, selon les correspondances de `rules.md`.
   - committer et pousser (voir « Où écrire »).
7. Proposer `/kit:feature` sur la première tâche engagée (ou `/kit:continue` si elle a déjà sa fiche et son plan).

**Pendant le sprint**, une demande nouvelle n'entre pas en silence : elle va au backlog, et n'entre dans le sprint en cours que si la personne le décide, en sortant autant de travail qu'elle en ajoute. Un bug bloquant passe avant, et le dire : `/kit:bug` et `/kit:fix` proposent alors de le marquer `sprint: <n>`, pour qu'il compte dans le « fait ». Si toutes les tâches engagées sont faites avant la date de fin, proposer la revue anticipée ou une tâche de plus : la personne choisit, rien n'est bloqué.

## Revue

À la date de fin, ou plus tôt si tout est fait.

1. **Ce qui est fait** : les lignes de `history.md` marquées `(sprint <n>)` (`/kit:finish` et `/kit:fix` les y écrivent ; `history.md` n'est jamais tronqué, contrairement à « Terminées récemment »), comparées à la ligne « Engagées » de « Sprint en cours » ; **ce qui ne l'est pas** : ce qui porte encore `sprint: <n>` dans le backlog, « En cours » ou « Bugs ouverts » de `tasks.md` (sur la branche principale à jour : une tâche finie sur sa branche mais pas encore fusionnée n'est pas faite), et pourquoi en une ligne chacune.
2. **Objectif atteint ?** Oui, en partie, non : en une phrase, avec ce qu'on peut montrer. Proposer de le montrer pour de vrai (lancer l'application, dérouler le parcours) plutôt que de le décrire.
3. **Ce qui n'est pas fait** : pour chaque tâche, la personne choisit : au sprint suivant, retour au backlog, ou abandon (barré avec sa raison). Retirer `sprint: <n>` des lignes concernées.
4. **Calendrier** : avec le « fait » de ce sprint et des précédents, réestimer la **fin visée** du jalon en cours : tâches restantes ÷ capacité par jour disponible, puis reporter sur le calendrier en comptant la disponibilité et les absences connues. Avant trois sprints, donner une fourchette de dates plutôt qu'une date. Si elle glisse, le dire franchement, avec les options : réduire le périmètre du jalon (`/kit:cadrage`), accepter la nouvelle date, ou ajouter de la disponibilité. Une date marquée « (imposée) » qui ne tient plus est une alerte, pas une ligne qu'on corrige en silence.
5. **Écrire** : une ligne dans « Sprints passés », la section « Sprint en cours » vidée, la fin visée révisée dans le calendrier, le diagramme régénéré ; une ligne `| AAAA-MM-JJ | Revue du sprint <n> | <objectif atteint ou non, fait / prévu> |` dans `history.md` ; committer et pousser (voir « Où écrire »).
6. Si le jalon est terminé, le dire et proposer `/kit:livrer` (projet moyen ou grand) ou `/kit:cadrage` (révision avant le jalon suivant).
7. Enchaîner sur la rétrospective.

## Rétrospective

Courte : dix minutes, pas un rapport.

1. Trois questions, en proposant à chaque fois ce que la session et l'historique suggèrent : **qu'est-ce qui a bien marché ?** **qu'est-ce qui a coincé ?** (estimations, interruptions, attentes de réponses, outils, relectures) **quelle seule chose change-t-on au prochain sprint ?**
2. **Une action**, une seule, concrète et vérifiable au sprint suivant (« découper toute tâche de taille L avant de l'engager »). L'écrire dans la ligne du sprint de « Sprints passés » ; c'est suffisant. Seulement si elle doit devenir une règle durable (règle du projet, garde-fou, capteur, proposition pour le kit), la ranger avec `/kit:retour`.
3. À la rétrospective suivante, commencer par : l'action du sprint précédent a-t-elle été tenue, et a-t-elle aidé ?

Puis proposer « Planifier » pour le sprint suivant.

## Annuler un sprint

Quand l'objectif n'a plus de sens (priorités changées, absence imprévue) : la personne le décide. Une ligne dans « Sprints passés » avec « Annulé » dans la colonne « Atteint ? » et la raison ; les tâches non faites perdent `sprint: <n>` et retournent au backlog ; la section « Sprint en cours » est vidée ; une ligne dans `history.md` ; committer et pousser (voir « Où écrire »). Un sprint annulé ne compte pas dans la capacité. Puis proposer « Planifier ».

## Le diagramme

Dans `planning.md`, le bloc ` ```mermaid gantt ` se régénère depuis les tableaux **à la planification, à la revue, à l'annulation et à la livraison** seulement (pas à chaque tâche : moins de conflits entre branches). GitHub, GitLab et la plupart des éditeurs l'affichent comme un calendrier :
- une section `Jalons` : une ligne par jalon **daté**, du début à la fin réelle (ou visée) ; un jalon sans date n'a pas de ligne ; ajouter `done` pour un jalon terminé, `active` pour le jalon en cours ;
- avec des sprints, une section `Sprints` : une ligne par sprint passé et le sprint en cours (`active`).

```
gantt
  title Calendrier du projet
  dateFormat YYYY-MM-DD
  section Jalons
  1 — Import des relevés   :done, j1, 2026-12-07, 2026-12-18
  2 — Tableau de bord      :active, j2, 2026-12-21, 2027-01-29
  section Sprints
  Sprint 1                 :done, s1, 2026-12-07, 2026-12-18
  Sprint 2                 :active, s2, 2026-12-21, 2027-01-08
```

Dans un nom de jalon, remplacer par un tiret `:`, `#` et `;`, et ne jamais écrire `%%` : ils cassent le diagramme. Pas de texte entre `<…>` ni de `AAAA-MM-JJ` dans le bloc : sans dates réelles, pas de diagramme.
