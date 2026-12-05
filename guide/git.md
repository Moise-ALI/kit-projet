# Git : branches, commits, demandes de fusion, intégration continue

Chaque projet s'organise à sa façon : certains n'ont pas de serveur de code, d'autres sont menés seuls sur une seule branche, d'autres à plusieurs avec relecture obligatoire. Le kit **n'impose aucun outil** : `/kit:init-projet` regarde ce qui existe déjà, pose quatre questions et note vos choix dans `documentation/rules.md` (section « Organisation git »). Tout fonctionne aussi sans GitHub ni GitLab.

## Les quatre questions

| Question | Choix | Ce que le kit recommande |
|---|---|---|
| Où est hébergé le code ? | GitHub, GitLab, autre serveur, nulle part | Ce que montre `git remote -v` |
| Comment travaillez-vous ? | Directement sur la branche principale, ou une branche par tâche fusionnée par demande de fusion | Seul sur un petit projet : directement. À plusieurs, ou sur un projet moyen ou grand : une branche par tâche |
| Format des messages de commit ? | Conventional Commits, ou libre | Conventional Commits |
| Intégration continue ? | Maintenant, plus tard, non | À plusieurs : maintenant. Seul au début : plus tard |

Un projet existant se règle avec `/kit:init-projet` en mode « mise à niveau ».

## Les messages de commit

Avec Conventional Commits, le titre dit le **type** de changement, la partie concernée, puis ce qui change, dans votre langue :

```
feat(export): ajouter l'export PDF des relevés

Les comptables recopiaient les relevés à la main chaque mois.

Réf : documentation/features/export-pdf.md, EF-07
```

Les types les plus courants : `feat` (fonctionnalité), `fix` (correction), `docs` (documentation), `refactor` (réorganisation sans changement de comportement), `test`, `ci`, `chore` (entretien). Un `!` après le type signale un changement qui casse la compatibilité. La ligne `Réf :` relie le commit à sa fiche et aux exigences du cahier des charges : on retrouve ainsi pourquoi chaque ligne de code existe.

## Les branches

Avec « une branche par tâche », chaque branche porte le type et le nom de sa tâche : `feat/export-pdf`, `fix/tri-releves`, `conception/architecture-initiale`. `/kit:finish` met ensuite la branche à jour, relance les contrôles et prépare la demande de fusion.

## Les demandes de fusion

Le kit installe un modèle de demande de fusion (`.github/pull_request_template.md` ou `.gitlab/merge_request_templates/Default.md`) : quoi et pourquoi, fiche et exigences, critères d'acceptation avec leurs preuves, rapports des relecteurs, impacts (migration, configuration). `/kit:finish` le remplit et crée la demande avec `gh` ou `glab` si ces outils sont installés et que l'autonomie de l'IA le permet ; sinon il vous donne le texte prêt à coller. **La fusion reste votre décision.**

## Le contrôle automatique

Quand le projet retient des conventions, elles sont écrites dans `documentation/git.json` :

```json
{
  "branche_principale": "main",
  "commits_conventionnels": true,
  "branches_typees": true,
  "commits_sur_principale": false
}
```

Le plugin vérifie alors, avant que la commande ne parte :

- le titre de chaque commit (`commits_conventionnels`) ;
- le nom de chaque branche créée (`branches_typees`) ;
- qu'aucun commit ne se fait directement sur la branche principale (`commits_sur_principale: false`), sauf le tout premier commit d'un dépôt vide.

Chaque règle est facultative. Sans le fichier, rien n'est vérifié. Les messages écrits par git lui-même (fusion, annulation, `fixup!`) passent toujours. Comme pour les garde-fous, le contrôle porte sur les commandes lancées par Claude Code : pour une règle qui tient face à tout le monde, c'est l'intégration continue qui la vérifie.

## L'intégration continue

Elle relance sur le serveur, à chaque push et à chaque demande de fusion, **les mêmes contrôles que vos capteurs `avant_commit`** : rien de plus que ce que vous pouvez lancer chez vous. `/kit:outiller` l'écrit pour GitHub Actions ou GitLab CI, avec en option la vérification des messages de commit, puis la fait tourner une première fois sur une demande de fusion pour la voir passer.

Pour rendre ces contrôles obligatoires avant toute fusion, protégez la branche principale dans les réglages du dépôt. C'est un réglage que vous faites vous-même, pas l'IA.
