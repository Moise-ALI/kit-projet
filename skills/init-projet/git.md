# Organisation git d'un projet

Tous les projets n'ont pas la même organisation : certains n'ont pas de serveur de code, d'autres sont menés seuls sur une seule branche, d'autres à plusieurs avec relecture obligatoire. Le kit **ne suppose aucun outil** : il demande, propose une recommandation selon le projet, et note le choix. Tout ce qui suit fonctionne aussi sans GitHub ni GitLab.

## 1. Regarder avant de demander

- `git remote -v` : hébergement (github.com, gitlab…, autre serveur, aucun).
- `git branch --show-current` et `git symbolic-ref refs/remotes/origin/HEAD` : branche principale.
- `git log --format=%s -20` : convention déjà suivie par les messages de commit.
- `.github/`, `.gitlab-ci.yml`, `.gitlab/` : intégration continue et modèle de demande de fusion déjà présents.
- `gh --version`, `glab --version` : outils en ligne de commande disponibles.

Ne pas reposer une question dont la réponse est visible : l'annoncer et la faire confirmer.

## 2. Les questions (en une fois)

Outil de questions à choix si disponible, la recommandation en premier, « autre » toujours possible.

| Question | Choix | Recommandation |
|---|---|---|
| Où est hébergé le code ? | GitHub / GitLab / autre serveur git / nulle part (dépôt local) | Ce que montre `git remote -v` |
| Comment travaillez-vous ? | **Directement sur la branche principale** / **Une branche par tâche, fusionnée par demande de fusion** | Seul sur un petit projet : directement. À plusieurs, projet moyen ou grand, ou branche principale protégée : une branche par tâche |
| Format des messages de commit ? | **Conventional Commits** / libre (quoi et pourquoi) | Conventional Commits, sauf si le projet suit déjà une autre convention |
| Intégration continue ? (seulement avec GitHub ou GitLab) | Maintenant / plus tard / non | À plusieurs ou branche protégée : maintenant, une fois les capteurs choisis. Seul au tout début : plus tard |

Sans serveur de code, « une branche par tâche » reste possible : la fusion se fait alors en local, avec l'accord de la personne, au lieu d'une demande de fusion.

## 3. Ce qui est écrit

1. **`documentation/rules.md` → section « Organisation git »** : les réponses en clair, pour les humains et les autres IA. C'est la référence.
2. **`documentation/git.json`** (modèle : `modeles/git.exemple.json`), avec l'accord de la personne : le plugin vérifie alors les conventions retenues avant chaque commit et chaque création de branche.
   - `commits_conventionnels` : `true` si Conventional Commits.
   - `branches_typees` : `true` si une branche par tâche.
   - `commits_sur_principale` : `false` si une branche par tâche (les commits directs sur la branche principale sont alors refusés, sauf le tout premier commit d'un dépôt vide).
   - Avec « directement sur la branche principale » et des messages libres, ne pas créer le fichier.
3. **Modèle de demande de fusion** (seulement « une branche par tâche » avec GitHub ou GitLab), copié depuis `modeles/demande-de-fusion.md` :
   - GitHub : `.github/pull_request_template.md` ;
   - GitLab : `.gitlab/merge_request_templates/Default.md`.
4. **Intégration continue** : « maintenant » → suivre `skills/outiller/integration-continue.md` après le choix des capteurs ; « plus tard » → la noter dans `documentation/outillage.md` avec son déclencheur.

**Projet existant qui a déjà des commits sur sa branche principale** et qui choisit « une branche par tâche » : le commit de mise en place du pilotage se fait sur une branche `docs/pilotage-kit` puis par demande de fusion, puisque le plugin refusera ensuite les commits directs.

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

## Convention des branches

`<type>/<nom-court>` : le type parmi `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, et `conception` pour `/kit:concevoir` ; le nom en minuscules, chiffres et tirets, celui de la fiche quand il y en a une (`feat/export-pdf`, `fix/tri-releves`, `conception/architecture-initiale`).

Les numéros provisoires de décisions et d'exigences créés sur la branche (`finish/integrer.md`) prennent le **nom court**, sans le type : `D-?export-pdf-1`.

## Demande de fusion

- **Titre** : celui d'un commit conventionnel qui résume la tâche (`feat(export): ajouter l'export PDF des relevés`) ; c'est souvent lui qui devient le message de la fusion.
- **Description** : le modèle du projet (`modeles/demande-de-fusion.md`), rempli à partir de la fiche, du rapport de `/kit:validate` et des contrôles.
- **Création** : avec `gh pr create` (GitHub) ou `glab mr create` (GitLab) s'ils sont installés et que l'autonomie du projet permet de pousser ; sinon, donner le titre et la description prêts à coller.
- La fusion elle-même reste une décision humaine, sauf si `rules.md` en dispose autrement.
