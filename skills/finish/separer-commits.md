# Séparer la tâche du travail antérieur non commité

À utiliser quand le diff mélange, **dans les mêmes fichiers**, la tâche qui se termine et du travail plus ancien jamais commité. Le but : un premier commit « travail antérieur » qui reproduit exactement l'état d'avant la tâche, puis un second qui ne contient que la tâche. Rien ne touche la branche ni l'index tant que le premier commit n'est pas vérifié.

1. **Reconstruire l'état « avant »** dans un dossier temporaire : pour chaque fichier touché par la tâche, partir de la version actuelle et annuler ses propres modifications une à une (remplacement exact, en vérifiant que chaque morceau est trouvé le bon nombre de fois). Un fichier entièrement réécrit par la tâche reprend la version de `HEAD`, ou celle lue avant de la modifier si elle différait déjà de `HEAD`. Les fichiers créés par la tâche sont exclus.
2. **Construire le premier commit dans un index temporaire** :
   ```bash
   export GIT_INDEX_FILE=/chemin/temporaire/index
   git read-tree HEAD && git add -A
   git update-index --cacheinfo 100644,$(git hash-object -w <copie-avant>),<chemin>   # pour chaque fichier mixte
   git rm --cached -q <fichiers créés par la tâche>
   TREE=$(git write-tree); unset GIT_INDEX_FILE
   C1=$(git commit-tree "$TREE" -p HEAD -m provisoire)
   ```
3. **Le tester à part** : `git worktree add --detach /chemin/temporaire/wt "$C1"`. Y **copier** les dépendances installées (un lien symbolique peut faire charger le code du dépôt principal, l'autoloader résolvant le vrai chemin), les fichiers d'environnement non suivis, et recompiler les assets. Lancer la suite : la liste des échecs doit être **identique** à celle d'avant la tâche.
4. **Valider avec l'utilisateur**, puis : nouvelle branche si on est sur la branche par défaut, `git commit-tree "$TREE" -p HEAD -F msg1`, `git reset --soft <ce commit>`, `git add -A`, `git commit -F msg2`. Vérifier que `HEAD~1^{tree}` est bien l'arbre testé et que `git diff --name-only HEAD~1 HEAD` ne liste que la tâche.
5. **Ranger** : `git worktree remove --force` le dossier de test ; vérifier que les essais n'ont pas laissé de données dans la base de test partagée.

Mieux vaut éviter d'en arriver là : `/kit:start`, `/kit:bug` et `/kit:feature` proposent de commiter le travail étranger à la tâche **avant** de commencer.
