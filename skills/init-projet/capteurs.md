# Choisir les capteurs d'un projet

Un capteur est une commande que le plugin lance tout seul, déclarée dans `documentation/capteurs.json` (modèle : `modeles/capteurs.exemple.json`).

- `apres_modification` : lancée après chaque modification d'un fichier qui correspond à `fichiers` (`*`, `**`, `dossier/`). `{fichier}` est remplacé par le chemin du fichier. En cas d'échec, l'erreur est remise à l'assistant, qui corrige aussitôt. **Doit être rapide** (quelques secondes) et ne porter que sur le fichier.
- `avant_commit` : lancée avant tout `git commit` ; un échec **refuse le commit**. C'est la place des contrôles lents ou globaux : analyse statique, tests, audit des dépendances.
- `commande` est une liste d'arguments, lancée sans shell (pas de `|`, `&&`, `*`) : la même écriture marche sous Linux et Windows. `delai_s` : 60 secondes par défaut.

## Méthode

1. **Ne déclarer que ce qui existe** : vérifier que chaque outil est installé et lancer la commande une fois à la main. Un capteur qui échoue sur le code actuel bloquerait tous les commits : le dire, et proposer soit de corriger d'abord, soit de ne pas le déclarer encore.
2. Proposer la liste à l'utilisateur avec, pour chaque capteur, ce qu'il attrape. Un outil utile mais absent (analyse statique, tests) se **propose** comme tâche, il ne s'installe pas d'office.
3. Créer le fichier **en une fois** avec son accord : il lance des commandes sur la machine, donc une fois créé il est protégé contre toute modification par une IA, comme `garde-fous.json`.
4. Reporter les mêmes commandes dans `documentation/dev.md` : une personne ou une autre IA doit pouvoir les lancer à la main.

## Points de départ selon les technologies (à vérifier dans le projet)

| Technologie | Après modification | Avant commit |
|---|---|---|
| PHP | `php -l {fichier}` | `composer audit` ; `vendor/bin/phpstan analyse` et `vendor/bin/phpunit` s'ils sont installés |
| Symfony | + `php bin/console lint:twig {fichier}`, `lint:yaml {fichier}` | + `php bin/console lint:container` |
| JavaScript / TypeScript | `npx eslint {fichier}` si ESLint est configuré | `npm audit --audit-level=high`, `npx tsc --noEmit`, `npm test` |
| Flutter / Dart | `dart format --set-exit-if-changed {fichier}` | `flutter analyze`, `flutter test` |
| Python | `python3 -m py_compile {fichier}` ; `ruff check {fichier}` s'il est installé | `pytest`, `pip-audit` s'ils sont installés |

Un projet sans code (rédaction, étude) n'a pas besoin de capteurs : ne pas créer le fichier.
