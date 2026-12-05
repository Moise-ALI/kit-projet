# Intégrer une branche de tâche (travail en parallèle)

Quand le projet travaille par branche (`rules.md` → « Organisation git ») ou en parallèle, chaque tâche vit sur sa branche ; la branche principale (`main` ou celle que nomme `rules.md`) est la référence commune. Les fichiers de pilotage étant versionnés, chaque branche en a sa copie : les règles ci-dessous évitent conflits, numéros en double et tâches prises deux fois.

## Au démarrage de la tâche

- Créer la branche, nommée selon la convention du projet (`<type>/<nom-court>` : `feat/export-pdf`, voir `skills/init-projet/git.md`), y déclarer la tâche dans « En cours » de `tasks.md` avec `par:` et `branche:`, puis **committer et pousser cette déclaration aussitôt** (avec l'accord de la personne) : c'est ce qui la rend visible des autres (`/kit:start`, `/kit:livrer`). Sur cette branche, « En cours » ne contient que cette tâche.
- Une conception (`/kit:concevoir`) faite en parallèle suit la même règle, sur une branche `conception/<sujet>`.

## Pendant la tâche

Une nouvelle décision, exigence ou règle prend un **numéro provisoire étiqueté** par le nom court de la branche (sans son type : `feat/export-pdf` → `export-pdf`) : `D-?export-pdf-1`, `D-?export-pdf-2`, `EF-?export-pdf-1`… Chaque renvoi (fiche, conception, code) utilise cette étiquette exacte, pour qu'on sache à l'intégration lequel devient quoi.

## À la clôture

1. **Mettre la branche à jour** avec la branche principale, selon la convention du projet (`rules.md` : rebase ou fusion ; à défaut, fusion de la branche principale dans la branche de la tâche).
2. **Résoudre les conflits des fichiers de pilotage** sans rien perdre :
   - `history.md` et « Terminées récemment » : garder **toutes** les lignes, triées par date, sans doublon ; puis ne garder que les 10 plus récentes dans « Terminées récemment ».
   - « En cours » : la version de la branche principale, **moins** la tâche close.
   - Backlog : la version de la branche principale, en appliquant les seuls changements faits par la tâche.
   - `cadrage.md`, `architecture.md`, fiches de modules : garder les deux apports.
3. **Relancer les tests et les contrôles** : l'assemblage peut casser ce qui marchait séparément.
4. **Proposer la fusion** selon l'organisation et l'autonomie du projet :
   - avec un serveur de code : une demande de fusion (pull request) dont le titre est un commit conventionnel qui résume la tâche et la description le modèle du projet (`.github/pull_request_template.md` ou `.gitlab/merge_request_templates/Default.md`), rempli depuis la fiche, le rapport de `/kit:validate` et les contrôles. La créer avec `gh pr create` ou `glab mr create` si l'outil est installé et que l'autonomie permet de pousser ; sinon donner le titre et la description prêts à coller. Si une intégration continue tourne, attendre son résultat et le rapporter ;
   - sans serveur : la fusion locale, avec l'accord de la personne.

## Après la fusion : numéros définitifs

Les numéros définitifs s'attribuent **après** la fusion, sur la branche principale à jour (`git pull` juste avant), par un commit dédié (`chore: attribuer les numéros définitifs de <tâche>`) ; si les commits directs sur la branche principale sont interdits (`documentation/git.json`), ce commit passe par une branche `chore/numeros-<nom-court>` et une courte demande de fusion : pour chaque étiquette provisoire, dans l'ordre, prendre le numéro suivant libre et remplacer l'étiquette partout. Attribuer avant la fusion laisserait deux branches mises à jour le même jour prendre le même numéro sans conflit visible.

Puis la branche de la tâche peut être supprimée.
