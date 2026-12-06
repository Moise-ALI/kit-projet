# Intégrer une branche de tâche (travail en parallèle)

Quand le projet travaille par branche (`rules.md` → « Organisation git ») ou en parallèle, chaque tâche vit sur sa branche ; la branche principale (`main` ou celle que nomme `rules.md`) est la référence commune. Les fichiers de pilotage étant versionnés, chaque branche en a sa copie : les règles ci-dessous évitent conflits, numéros en double et tâches prises deux fois.

## Au démarrage de la tâche

- Créer la branche, nommée selon la convention du projet (`<type>/<nom-court>` : `feat/export-pdf`, voir `skills/init-projet/git.md`), y déclarer la tâche dans « En cours » de `tasks.md` avec `par:` et `branche:`, puis **committer et pousser cette déclaration aussitôt** (avec l'accord de la personne) : c'est ce qui la rend visible des autres (`/kit:start`, `/kit:livrer`). Sur cette branche, « En cours » ne contient que cette tâche.
- Une conception (`/kit:concevoir`) faite en parallèle suit la même règle, sur une branche `conception/<sujet>`.

## Pendant la tâche

Une nouvelle décision, exigence ou règle prend un **numéro provisoire étiqueté** par le nom complet de la branche, `/` remplacés par `-` (`feat/export-pdf` → `feat-export-pdf`) : `D-?feat-export-pdf-1`, `D-?feat-export-pdf-2`, `EF-?feat-export-pdf-1`… Garder le type évite que `conception/export-pdf` et `feat/export-pdf` produisent la même étiquette. Chaque renvoi (fiche, conception, code) utilise cette étiquette exacte, pour qu'on sache à l'intégration lequel devient quoi.

## À la clôture

1. **Mettre la branche à jour** avec la branche principale, selon la convention du projet (`rules.md` : rebase ou fusion ; à défaut, fusion de la branche principale dans la branche de la tâche).
2. **Résoudre les conflits des fichiers de pilotage** sans rien perdre :
   - `history.md` et « Terminées récemment » : garder **toutes** les lignes, triées par date, sans doublon ; puis ne garder que les 10 plus récentes dans « Terminées récemment ».
   - « En cours » : la version de la branche principale, **moins** la tâche close.
   - Backlog : la version de la branche principale, en appliquant les seuls changements faits par la tâche.
   - `planning.md` : la version de la branche principale ; une branche de tâche n'y écrit rien (planification, revue et dates réelles se font sur la branche principale, voir `/kit:sprint`).
   - `cadrage.md`, `architecture.md`, fiches de modules : garder les deux apports.
3. **Relancer les tests et les contrôles** : l'assemblage peut casser ce qui marchait séparément.
4. **Proposer la fusion** selon l'organisation et l'autonomie du projet :
   - avec un serveur de code : une demande de fusion (pull request) dont le titre est un commit conventionnel qui résume la tâche et la description le modèle du projet (`.github/pull_request_template.md` ou `.gitlab/merge_request_templates/Default.md`), rempli depuis la fiche, le rapport de `/kit:validate` et les contrôles. La créer avec `gh pr create` ou `glab mr create` si l'outil est installé et que l'autonomie permet de pousser ; sinon donner le titre et la description prêts à coller. Si une intégration continue tourne, attendre son résultat et le rapporter ;
   - sans serveur : la fusion locale, avec l'accord de la personne.

## Après la fusion : numéros définitifs

Les numéros définitifs s'attribuent **après** la fusion, sur la branche principale à jour, **une attribution à la fois** : deux attributions menées en même temps prendraient le même « numéro suivant libre » sans conflit visible.

1. `git pull` sur la branche principale.
2. **Branche principale protégée sur le serveur** : l'attribution passe par une branche `chore/numeros` et une courte demande de fusion. Avant de la créer, vérifier qu'aucune autre n'est en cours : `git ls-remote --heads origin "chore/numeros*"` ne doit rien renvoyer ; sinon, attendre sa fusion puis reprendre à l'étape 1. Créer la branche et la **pousser aussitôt** : c'est elle qui sert de verrou aux autres.
3. Pour chaque étiquette provisoire présente sur la branche principale (`D-?…`, `EF-?…`), dans l'ordre, prendre le numéro suivant libre et remplacer l'étiquette partout. On peut regrouper les étiquettes de plusieurs tâches fusionnées dans une même attribution : moins de demandes de fusion, même résultat.
4. Commit dédié : `chore: attribuer les numéros définitifs (<tâches>)`. Sans protection, directement sur la branche principale, puis push ; avec protection, demande de fusion, fusionnée avant toute autre attribution.

Puis la branche de la tâche peut être supprimée.
