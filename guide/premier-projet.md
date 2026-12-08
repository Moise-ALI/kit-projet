# Premier projet

## Un projet nouveau

1. Créer le dossier du projet et, de préférence, un dépôt git (`git init`).
2. Ouvrir Claude Code dans ce dossier et taper `/kit:init-projet`.
3. Le kit annonce ce qu'il va créer, puis met en place `AGENTS.md`, `CLAUDE.md` et le dossier `documentation/` (voir [Le dossier documentation/](documentation.md)).
4. Il enchaîne sur **le cadrage** (`/kit:cadrage`) : un entretien pour transformer une idée, même floue, en un projet clair.

### Le cadrage

C'est l'étape la plus importante, et celle où l'IA travaille le plus pour vous : un entretien qui transforme une idée, même floue, en cahier des charges.

**Au départ**, trois réglages : le type de projet (application web, API, mobile, script, site, données ou IA, serveur), la profondeur (**rapide** pour un petit projet ou un prototype, **complète** pour un projet qui va durer ou implique d'autres personnes), et votre profil. Le profil change la manière, pas le fond : à une personne non technique, l'IA parle d'usage et recommande les choix techniques en expliquant leurs conséquences concrètes ; à un développeur expérimenté, elle va droit aux arbitrages.

**Ensuite, dix phases**, dans l'ordre : vision, utilisateurs et parcours, réussite, périmètre de la première version, données, règles métier, exigences de qualité (sécurité, performance, compatibilité…), contraintes, choix techniques, risques et jalons. Le type de projet ajoute ses propres questions (hors connexion pour le mobile, reprise sur erreur pour un script, référencement pour un site…).

**Comment ça se passe :**

- les questions arrivent par petits groupes, à choix quand c'est possible, avec une réponse proposée que vous corrigez ;
- « je ne sais pas » est une réponse valable : la question est notée dans `documentation/questions.md` avec la personne qui pourrait y répondre, et l'entretien continue ;
- les réponses vagues (« rapide », « sécurisé ») sont transformées en chiffres ou en exemples ;
- chaque phase est écrite dès qu'elle est finie : vous pouvez vous arrêter et reprendre plus tard, `/kit:cadrage` repart où il en était.

**Le résultat :**

- `documentation/cadrage.md`, le cahier des charges : exigences fonctionnelles (`EF-01`…), règles métier (`RM-01`…), exigences de qualité (`EQ-01`…, dont celles qui s'appliquent d'office selon le type : tests, sécurité selon l'OWASP, accessibilité, adaptation aux écrans), première version et exclusions, jalons, risques, glossaire ;
- `documentation/architecture.md` : chaque choix technique noté en décision (`D-001`…) avec sa raison et les options écartées ;
- le backlog rangé par **jalon** : chacun se termine par quelque chose qu'on peut montrer ou utiliser, le premier étant le plus petit parcours complet ;
- si vous le choisissez, `documentation/pilotage/planning.md` : la date visée de chaque jalon et le rythme de travail, en sprints ou non (voir [Calendrier et sprints](planning.md)).

Les numéros relient tout : une fiche de fonctionnalité dit quelles exigences elle couvre, et ses critères d'acceptation reprennent les règles métier concernées. Rien n'est écrit sans votre validation. Le cadrage se révise à la fin de chaque jalon, ou quand une demande sort du périmètre.

### L'autonomie de l'IA

À la fin du cadrage, `/kit:autonomie` règle ce que l'IA a le droit de faire dans ce projet : où elle peut écrire, quelles commandes elle lance seule, ce qu'elle peut faire avec git. Voir [Les contrôles automatiques](controles.md#autonomie-de-lia).

## Un projet existant

Même commande, `/kit:init-projet`, dans le dossier du projet. Le kit analyse d'abord l'existant (structure, dépendances, configuration, historique git), puis :

- remplit `context.md`, `architecture.md` et `dev.md` avec ce qu'il a compris, y compris les décisions déjà visibles dans le code ;
- crée une fiche par grande fonctionnalité existante ;
- reconstitue `history.md` à partir de l'historique git ;
- propose des **capteurs** adaptés aux technologies du projet (voir [Les contrôles automatiques](controles.md)) ;
- liste ce qu'il n'a pas pu deviner et vous pose les questions.

Le cadrage n'est pas rempli par déduction : il est proposé ensuite, et vaut la peine dès que le projet a encore une feuille de route.

Si le projet a déjà un dossier `documentation/` sans rapport avec le kit (documentation utilisateur, par exemple), rien n'est écrasé : le kit propose d'ajouter ses fichiers à côté.

## Ensuite

Proposer un commit qui ne contient que ces fichiers (« docs: mettre en place le pilotage du projet » si le projet a choisi Conventional Commits) : le dossier `documentation/` est versionné avec le code, c'est ce qui permet à n'importe qui (vous sur une autre machine, un collègue, une autre IA) de reprendre le projet.

Puis passer au [cycle de travail](cycle.md) : `/kit:feature <nom>` pour la première fonctionnalité du jalon 1, ou `/kit:sprint` d'abord si le projet travaille en sprints.

## Exemple de première session

```
/kit:init-projet
  → structure créée, puis cadrage : 4 séries de questions, cadrage.md validé,
    3 jalons, 9 fonctionnalités rangées dans le backlog
/kit:feature inscription
  → fiche créée, 3 questions posées, réponses données, plan en 5 étapes validé
/kit:continue
  → étapes 1 à 5 réalisées et vérifiées, chacune cochée au fur et à mesure
/kit:validate
  → relecteur critique indépendant : 1 point à corriger, corrigé
/kit:finish
  → historique, commit proposé et accepté, prochaine fonctionnalité suggérée
```
