---
name: sprint
description: Travailler en sprints (périodes fixes, deux semaines par défaut) quand le projet l'a choisi — planifier le sprint (objectif, tâches engagées dans le jalon en cours, dates), faire la revue à la fin (fait, pas fait, objectif atteint, calendrier des jalons révisé) et la rétrospective (une action d'amélioration). Tout est écrit dans documentation/pilotage/planning.md et tasks.md, sans outil extérieur. À utiliser quand l'utilisateur parle de sprint, de planifier les deux prochaines semaines, de revue ou de rétro, ou quand la reprise signale un sprint terminé.
argument-hint: [planifier | revue | retro]
---

Demande : $ARGUMENTS

Un sprint donne un **rythme** : une période fixe, un objectif qu'on peut montrer à la fin, puis un temps pour regarder ce qui s'est passé. Le **contenu** reste celui des jalons de `cadrage.md` : un sprint pioche dans le backlog du jalon en cours, il n'ajoute pas de travail. Les dates vivent dans `documentation/pilotage/planning.md` et nulle part ailleurs.

L'IA prépare et propose ; la personne décide de l'objectif, de ce qui entre dans le sprint et de ce qui en sort.

## 0. Quel moment ?

Lire `planning.md` (rythme, sprint en cours, sprints passés), `tasks.md`, la section Jalons de `cadrage.md` et les dernières lignes de `history.md`. Puis, sauf si l'argument le dit :
- **pas de `planning.md`, ou « Sprints : non »** → section « Mettre en place » ;
- **pas de sprint en cours, ou le précédent a sa revue** → « Planifier » ;
- **la date de fin du sprint en cours est passée, ou toutes ses tâches sont terminées** → « Revue », puis « Rétrospective » ;
- **sprint en cours, pas terminé** → faire le point (jours restants, tâches faites et restantes, objectif tenable ou non) sans rien changer, et le dire.

## Mettre en place

Pour un projet qui n'a pas choisi les sprints au cadrage. Un **petit projet** n'en a généralement pas besoin : le dire, et proposer plutôt des dates cibles sur les jalons (section « Calendrier des jalons » seule). Si la personne veut des sprints, demander en une fois (outil de questions à choix si disponible) : durée (2 semaines recommandé, 1 ou 3 possibles), premier jour, disponibilité des personnes, jours sans travail connus. Créer ou compléter `planning.md` depuis le modèle (`skills/init-projet/modeles/documentation/pilotage/planning.md` du kit), remplir sa section « Rythme » (c'est le seul endroit où il est écrit), puis enchaîner sur « Planifier ».

## Planifier

1. **Le sprint précédent est clos** (revue faite) ; sinon, commencer par sa revue.
2. **Dates** : du premier jour prévu au dernier jour de la durée, en sautant les jours sans travail connus ; les écrire au format AAAA-MM-JJ.
3. **Capacité** : la moyenne du « Fait » des trois derniers sprints (en tâches, ou en tailles si le projet les estime) ; au premier sprint, partir prudemment (ce qu'on pense faire, moins un quart). Ajuster aux absences prévues. La dire en une ligne avec son calcul.
4. **Objectif** : une phrase, tirée du jalon en cours, qui dit ce qu'on pourra **montrer** à la fin (« on peut importer un relevé et voir ses erreurs ») ; pas une liste de tâches. Le proposer, la personne le valide.
5. **Tâches engagées** : dans le backlog de `tasks.md`, celles du jalon en cours qui servent l'objectif, dans l'ordre de priorité, dépendances respectées, jusqu'à la capacité ; les bugs ouverts de priorité haute passent avant. Ne jamais proposer une tâche déjà en cours sur une autre branche (`/kit:start`, ligne Équipe). Une tâche trop grosse pour tenir dans le sprint se découpe avec `/kit:feature`. Montrer la liste, avec ce qui reste dehors et pourquoi.
6. **Écrire**, après accord :
   - `tasks.md` : ajouter `— sprint: <n>` aux lignes engagées (et `— taille: S|M|L` si le projet estime) ;
   - `planning.md` : section « Sprint en cours » (numéro, dates, objectif), et le jalon en cours passé à 🟡 avec sa date de début s'il démarre ;
   - régénérer le diagramme de `planning.md` (voir « Le diagramme »).
7. Proposer `/kit:feature` sur la première tâche engagée (ou `/kit:continue` si elle a déjà sa fiche et son plan).

**Pendant le sprint**, une demande nouvelle n'entre pas en silence : elle va au backlog, et n'entre dans le sprint en cours que si la personne le décide, en sortant autant de travail qu'elle en ajoute. Un bug bloquant passe avant, et le dire.

## Revue

À la date de fin, ou plus tôt si tout est fait.

1. **Ce qui est fait** : les tâches du sprint terminées (lignes marquées `(sprint <n>)` dans « Terminées récemment » de `tasks.md`, et `history.md` entre les deux dates) ; ce qui reste porte encore `sprint: <n>` dans le backlog ou « En cours » et les critères d'acceptation prouvés ; **ce qui ne l'est pas**, et pourquoi en une ligne chacune.
2. **Objectif atteint ?** Oui, en partie, non : en une phrase, avec ce qu'on peut montrer. Proposer de le montrer pour de vrai (lancer l'application, dérouler le parcours) plutôt que de le décrire.
3. **Ce qui n'est pas fait** : pour chaque tâche, la personne choisit : au sprint suivant, retour au backlog, ou abandon (barré avec sa raison). Retirer `sprint: <n>` des lignes concernées.
4. **Calendrier** : avec le « fait » de ce sprint et des précédents, réestimer la **fin visée** du jalon en cours (tâches restantes ÷ capacité × durée d'un sprint). Si elle glisse, le dire franchement, avec les options : réduire le périmètre du jalon (`/kit:cadrage`), accepter la nouvelle date, ou ajouter de la disponibilité. Une date marquée « (imposée) » qui ne tient plus est une alerte, pas une ligne qu'on corrige en silence.
5. **Écrire** : une ligne dans « Sprints passés », la section « Sprint en cours » vidée, la fin visée révisée dans le calendrier, le diagramme régénéré ; une ligne `| AAAA-MM-JJ | Revue du sprint <n> | <objectif atteint ou non, fait / prévu> |` dans `history.md`.
6. Si le jalon est terminé, le dire et proposer `/kit:livrer` (projet moyen ou grand) ou `/kit:cadrage` (révision avant le jalon suivant).
7. Enchaîner sur la rétrospective.

## Rétrospective

Courte : dix minutes, pas un rapport.

1. Trois questions, en proposant à chaque fois ce que la session et l'historique suggèrent : **qu'est-ce qui a bien marché ?** **qu'est-ce qui a coincé ?** (estimations, interruptions, attentes de réponses, outils, relectures) **quelle seule chose change-t-on au prochain sprint ?**
2. **Une action**, une seule, concrète et vérifiable au sprint suivant (« découper toute tâche de taille L avant de l'engager »). L'écrire dans la ligne du sprint de « Sprints passés », et la ranger au bon endroit avec `/kit:retour` : règle du projet, garde-fou, capteur, préférence, ou proposition pour le kit.
3. À la rétrospective suivante, commencer par : l'action du sprint précédent a-t-elle été tenue, et a-t-elle aidé ?

Puis proposer « Planifier » pour le sprint suivant.

## Le diagramme

Dans `planning.md`, le bloc ` ```mermaid gantt ` se régénère depuis les tableaux à chaque modification (GitHub, GitLab et la plupart des éditeurs l'affichent comme un calendrier) :
- une section `Jalons` : une ligne par jalon, du début à la fin réelle (ou visée) ; ajouter `done` pour un jalon terminé, `active` pour le jalon en cours ;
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

Un nom de jalon ne contient ni `:` ni `#` (ils cassent le diagramme) : les remplacer par un tiret.
