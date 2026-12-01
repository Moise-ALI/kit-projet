# Intégrer une branche de tâche (travail en parallèle)

Sur un projet mené en parallèle, chaque tâche vit sur sa branche ; la branche principale (`main` ou celle que nomme `rules.md`) est la référence commune. Les fichiers de pilotage étant versionnés, chaque branche en a sa copie : les règles ci-dessous évitent conflits, numéros en double et tâches prises deux fois.

## Au démarrage de la tâche

- Créer la branche, y déclarer la tâche dans « En cours » de `tasks.md` avec `par:` et `branche:`, puis **committer et pousser cette déclaration aussitôt** (avec l'accord de la personne) : c'est ce qui la rend visible des autres (`/kit:start`, `/kit:livrer`). Sur cette branche, « En cours » ne contient que cette tâche.
- Une conception (`/kit:concevoir`) faite en parallèle suit la même règle, sur une branche `conception-<sujet>`.

## Pendant la tâche

Une nouvelle décision, exigence ou règle prend un **numéro provisoire étiqueté** : `D-?<branche>-1`, `D-?<branche>-2`, `EF-?<branche>-1`… Chaque renvoi (fiche, conception, code) utilise cette étiquette exacte, pour qu'on sache à l'intégration lequel devient quoi.

## À la clôture

1. **Mettre la branche à jour** avec la branche principale, selon la convention du projet (`rules.md` : rebase ou fusion ; à défaut, fusion de la branche principale dans la branche de la tâche).
2. **Résoudre les conflits des fichiers de pilotage** sans rien perdre :
   - `history.md` et « Terminées récemment » : garder **toutes** les lignes, triées par date, sans doublon ; puis ne garder que les 10 plus récentes dans « Terminées récemment ».
   - « En cours » : la version de la branche principale, **moins** la tâche close.
   - Backlog : la version de la branche principale, en appliquant les seuls changements faits par la tâche.
   - `cadrage.md`, `architecture.md`, fiches de modules : garder les deux apports.
3. **Relancer les tests et les contrôles** : l'assemblage peut casser ce qui marchait séparément.
4. **Proposer la fusion** selon l'autonomie du projet : une demande de fusion (pull request) à relire, ou la fusion elle-même avec l'accord de la personne.

## Après la fusion : numéros définitifs

Les numéros définitifs s'attribuent **après** la fusion, sur la branche principale à jour (`git pull` juste avant), par un commit dédié : pour chaque étiquette provisoire, dans l'ordre, prendre le numéro suivant libre et remplacer l'étiquette partout. Attribuer avant la fusion laisserait deux branches mises à jour le même jour prendre le même numéro sans conflit visible.

Puis la branche de la tâche peut être supprimée.
