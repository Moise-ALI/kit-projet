# Organisation git d'un projet

Tous les projets n'ont pas la même organisation : certains n'ont pas de serveur de code, d'autres sont menés seuls sur une seule branche, d'autres à plusieurs avec relecture obligatoire. Le kit **ne suppose aucun outil** : il demande, propose une recommandation selon le projet, et note le choix. Tout ce qui suit fonctionne aussi sans GitHub ni GitLab.

## 1. Regarder avant de demander

- `git remote -v` : hébergement (github.com, gitlab…, autre serveur, aucun).
- `git branch --show-current` et `git symbolic-ref refs/remotes/origin/HEAD` : branche principale.
- `git log --format=%s -20` : convention déjà suivie par les messages de commit.
- `.github/`, `.gitlab-ci.yml`, `.gitlab/`, `.githooks/`, `git config --get core.hooksPath` : intégration continue, modèle de demande de fusion, hooks git déjà présents.
- `gh --version`, `glab --version` : outils en ligne de commande disponibles.

Ne pas reposer une question dont la réponse est visible : l'annoncer et la faire confirmer.

## 2. Les questions (en une fois)

Outil de questions à choix si disponible, la recommandation en premier, « autre » toujours possible.

| Question | Choix | Recommandation |
|---|---|---|
| Où est hébergé le code ? | GitHub / GitLab / autre serveur git / nulle part (dépôt local) | Ce que montre `git remote -v` |
| Comment travaillez-vous ? | **Directement sur la branche principale** / **Une branche par tâche, fusionnée par demande de fusion** | Seul sur un petit projet : directement. À plusieurs, projet moyen ou grand : une branche par tâche |
| Format des messages de commit ? | **Conventional Commits** / libre (quoi et pourquoi) | Conventional Commits, sauf si le projet suit déjà une autre convention |
| Intégration continue ? (seulement avec GitHub ou GitLab) | Maintenant / plus tard / non | À plusieurs : maintenant, une fois les capteurs choisis. Seul au tout début : plus tard |
| Déploiement ? (seulement si le projet tourne ailleurs que sur le poste ; pas en mode rapide pour un petit projet : écrire « aucun, à revoir au jalon de mise en ligne ») | Aucun / manuel, par un script / continu ; et quels environnements (recette, production) | Manuel par script d'abord ; continu une fois que le script a déployé à la main et que l'intégration continue tourne |

Sans serveur de code, « une branche par tâche » reste possible : la fusion se fait alors en local, avec l'accord de la personne, au lieu d'une demande de fusion.

## 3. Ce qui est mis en place

1. **`documentation/rules.md` → section « Organisation git »** : les réponses en clair, pour les humains et les autres IA. C'est la référence.
2. **Hook git `.githooks/commit-msg`** (modèle : `modeles/githooks/commit-msg`), dès que le projet retient Conventional Commits ou les branches typées. Git le lance lui-même à chaque commit, pour tout le monde (personne, Claude, autre IA), et l'intégration continue lance le même fichier : c'est la **seule définition des règles**.
   - Régler les variables en tête du fichier selon les réponses (`COMMITS_CONVENTIONNELS`, `BRANCHES_TYPEES`, `BRANCHE_PRINCIPALE`, et les listes de types si le projet en ajoute) **avant** de l'écrire : une fois créé, le kit le protège contre toute modification par une IA, comme `garde-fous.json`.
   - L'installer avec l'accord de la personne : écrire le fichier réglé, le rendre exécutable (`chmod +x .githooks/commit-msg` ; sans ce droit, git ignore le hook sans rien dire), l'activer dans le clone (`git config core.hooksPath .githooks`), puis vérifier : `git config --get core.hooksPath` doit répondre `.githooks`, et un commit d'essai hors convention doit être refusé (`git commit --allow-empty -m "essai"` ; s'il passe, l'annuler par `git reset --soft HEAD~1` et chercher pourquoi).
   - Fins de ligne : ajouter `.githooks/* text eol=lf` à `.gitattributes`, sinon git sous Windows y met des CRLF qui empêchent le script de tourner.
   - Versionner le droit d'exécution : `git update-index --chmod=+x .githooks/commit-msg` (utile depuis Windows).
   - Chaque clone l'active une fois (`git config core.hooksPath .githooks`) : l'écrire dans `dev.md`. À l'ouverture d'une session, le plugin signale un clone où le hook n'est pas actif.
   - Avec un hook, le plugin refuse à l'IA les contournements : `--no-verify`, `git commit -n`, et tout réglage de `core.hooksPath` autre que `.githooks`.
3. **Branche principale protégée sur le serveur** (seulement « une branche par tâche » avec GitHub ou GitLab) : c'est le serveur, pas le poste, qui interdit de pousser directement sur la branche principale et qui exige l'intégration continue avant une fusion. C'est un réglage que fait la personne dans les paramètres du dépôt ; le kit le recommande et l'explique, il ne le fait pas. Sans serveur, la règle reste écrite dans `rules.md`.
4. **Modèle de demande de fusion** (seulement « une branche par tâche » avec GitHub ou GitLab), copié depuis `modeles/demande-de-fusion.md` :
   - GitHub : `.github/pull_request_template.md` ;
   - GitLab : `.gitlab/merge_request_templates/Default.md`.
5. **Intégration continue** : « maintenant » → suivre `skills/outiller/integration-continue.md` après le choix des capteurs ; « plus tard » → la noter dans `documentation/outillage.md` avec son déclencheur.
6. **Environnements et déploiement** : la section du même nom de `rules.md` (environnements, niveau, qui donne l'accord pour la production). « Manuel » ou « continu » → suivre `skills/outiller/deploiement-continu.md` quand le projet a quelque chose à déployer (souvent plus tard, au jalon qui met en ligne) ; d'ici là, le noter dans `outillage.md` avec ce déclencheur. « Aucun » → la section le dit en une ligne, et la section « Déploiement et retour arrière » de `dev.md` n'est pas créée.

Avec « directement sur la branche principale » et des messages libres, il n'y a ni hook ni fichier à créer : seule la section de `rules.md` est remplie.

**Branche principale déjà protégée sur le serveur** : tout commit destiné à la branche principale (mise en place du pilotage, mise à niveau, livraison, numéros définitifs) passe par une branche `<type>/<nom-court>` et une demande de fusion.

## Convention des messages de commit

[Conventional Commits](https://www.conventionalcommits.org/fr/), avec la description dans la langue de commit du projet :

```
<type>(<portée facultative>): <description>

<corps : pourquoi ce changement, ce qu'il change pour l'utilisateur>

Réf : <fiche documentation/features/<nom>.md, exigences EF-03 EQ-02, ticket #12>
```

| Type | Pour |
|---|---|
| `feat` | Une fonctionnalité nouvelle ou modifiée, visible de l'utilisateur |
| `fix` | La correction d'un bug |
| `docs` | Documentation seule, y compris `documentation/` du pilotage |
| `refactor` | Réorganisation du code sans changement de comportement |
| `perf` | Performance |
| `test` | Tests seuls |
| `build` | Construction, dépendances |
| `ci` | Intégration continue |
| `chore` | Entretien sans effet sur le produit (numérotation, nettoyage) |
| `style` | Mise en forme du code, sans changement de sens |
| `revert` | Annulation d'un commit précédent |

- **Titre** : 72 caractères au plus, description qui commence par un verbe à l'infinitif en minuscule, sans point final (« feat(export): ajouter l'export PDF des relevés »).
- **Portée** : le module ou la partie concernée, quand le projet en a (noms des fiches `documentation/modules/`).
- **Changement qui casse la compatibilité** : `!` après le type ou la portée (`feat(api)!: …`), et un paragraphe `BREAKING CHANGE: …` dans le corps qui dit quoi faire.
- **Réf** : la fiche, les exigences du cahier des charges, et le ticket si le projet en a. Facultatif pour un `chore` ou un `style`.
- Messages écrits par git lui-même (fusion, `Revert "…"`, `fixup!`) : laissés tels quels.
- Un projet qui a besoin d'autres types (`deps`, `i18n`…) les ajoute à `TYPES_DE_COMMIT` dans `.githooks/commit-msg`, à la main, et à ce tableau dans `rules.md`.

## Convention des branches

`<type>/<nom-court>` : le type parmi ceux de `TYPES_DE_BRANCHE` (par défaut les types de commit et `conception` pour `/kit:concevoir`) ; le nom en minuscules, chiffres et tirets, celui de la fiche quand il y en a une (`feat/export-pdf`, `fix/tri-releves`, `conception/architecture-initiale`). Un grand projet peut préfixer par le module : `feat/facturation/relances`.

Le hook vérifie le nom de la branche à chaque commit (pas à sa création : git n'a pas de hook pour cela). Une branche mal nommée se renomme avant de pousser : `git branch -m <type>/<nom-court>`.

Les numéros provisoires de décisions et d'exigences créés sur la branche (`finish/integrer.md`) prennent le **nom complet de la branche, `/` remplacés par `-`** : `D-?feat-export-pdf-1`, `D-?conception-export-pdf-1`. Deux branches différentes ne peuvent donc pas produire la même étiquette.

## Demande de fusion

- **Titre** : celui d'un commit conventionnel qui résume la tâche (`feat(export): ajouter l'export PDF des relevés`) ; c'est souvent lui qui devient le message de la fusion, et l'intégration continue le vérifie.
- **Description** : le modèle du projet (`modeles/demande-de-fusion.md`), rempli à partir de la fiche, du rapport de `/kit:validate` et des contrôles.
- **Création** : avec `gh pr create` (GitHub) ou `glab mr create` (GitLab) s'ils sont installés et que l'autonomie du projet permet de pousser ; sinon, donner le titre et la description prêts à coller.
- La fusion elle-même reste une décision humaine, sauf si `rules.md` en dispose autrement.
