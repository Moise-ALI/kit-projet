# Premier projet

## Un projet nouveau

1. Créer le dossier du projet et, de préférence, un dépôt git (`git init`).
2. Ouvrir Claude Code dans ce dossier et taper `/kit:init-projet`.
3. Le kit annonce ce qu'il va créer, puis met en place `AGENTS.md`, `CLAUDE.md` et le dossier `documentation/` (voir [Le dossier documentation/](documentation.md)).
4. Il enchaîne sur **le cadrage** (`/kit:cadrage`) : un entretien pour transformer une idée, même floue, en un projet clair.

### Le cadrage

C'est l'étape la plus importante, et celle où l'IA travaille le plus pour vous. Elle pose les questions par petits groupes, propose une réponse quand elle peut en déduire une, et accepte « je ne sais pas » : la question est alors notée dans `documentation/questions.md` au lieu d'être inventée.

On y parle, dans l'ordre :

- du **problème** à résoudre, pour qui, et de ce qui se passe aujourd'hui sans le projet ;
- de ce qui permettra de dire que **c'est réussi** ;
- de ce que **la première version** doit contenir, et surtout de ce qu'elle ne contiendra pas ;
- des **contraintes** : délai, technologies imposées, hébergement, données sensibles ;
- de ce qui **inquiète** ou reste inconnu.

Le résultat est `documentation/cadrage.md`, découpé en **jalons** : chacun se termine par quelque chose qu'on peut montrer ou utiliser. Le premier est le plus petit parcours complet, même pauvre. Le backlog des fonctionnalités se range ensuite par jalon.

Rien n'est écrit sans votre validation. Le cadrage se révise à la fin de chaque jalon, ou quand une demande sort du périmètre.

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

Proposer un commit « Documentation et pilotage du projet » qui ne contient que ces fichiers : le dossier `documentation/` est versionné avec le code, c'est ce qui permet à n'importe qui (vous sur une autre machine, un collègue, une autre IA) de reprendre le projet.

Puis passer au [cycle de travail](cycle.md) : `/kit:feature <nom>` pour la première fonctionnalité du jalon 1.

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
  → deux relecteurs indépendants : 1 point à corriger, corrigé
/kit:finish
  → historique, commit proposé et accepté, prochaine fonctionnalité suggérée
```
