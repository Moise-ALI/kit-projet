# Git : branches, commits, demandes de fusion, intégration continue

Chaque projet s'organise à sa façon : certains n'ont pas de serveur de code, d'autres sont menés seuls sur une seule branche, d'autres à plusieurs avec relecture obligatoire. Le kit **n'impose aucun outil** : `/kit:init-projet` regarde ce qui existe déjà, pose quelques questions et note vos choix dans `documentation/rules.md` (section « Organisation git »). Tout fonctionne aussi sans GitHub ni GitLab.

## Les questions

| Question | Choix | Ce que le kit recommande |
|---|---|---|
| Où est hébergé le code ? | GitHub, GitLab, autre serveur, nulle part | Ce que montre `git remote -v` |
| Comment travaillez-vous ? | Directement sur la branche principale, ou une branche par tâche fusionnée par demande de fusion | Seul sur un petit projet : directement. À plusieurs, ou sur un projet moyen ou grand : une branche par tâche |
| Format des messages de commit ? | Conventional Commits, ou libre | Conventional Commits |
| Intégration continue ? | Maintenant, plus tard, non | À plusieurs : maintenant. Seul au début : plus tard |
| Déploiement ? | Aucun, manuel par un script, continu | Le script d'abord ; voir [Déployer](deploiement.md) |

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

Le kit installe un modèle de demande de fusion (`.github/pull_request_template.md` ou `.gitlab/merge_request_templates/Default.md`) : quoi et pourquoi, fiche et exigences, critères d'acceptation avec leurs preuves, rapport du relecteur critique, impacts (migration, configuration). `/kit:finish` le remplit et crée la demande avec `gh` ou `glab` si ces outils sont installés et que l'autonomie de l'IA le permet ; sinon il vous donne le texte prêt à coller. **La fusion reste votre décision.**

## Le contrôle automatique

Quand le projet retient des conventions, le kit installe un **hook git**, `.githooks/commit-msg` : un petit script versionné avec le projet, que git lance lui-même à chaque commit. Il vérifie le titre du message et le nom de la branche, et refuse le commit avec la raison s'ils ne suivent pas les conventions. Il s'applique à **tout le monde** (vous, Claude, une autre IA, un collègue) et fonctionne sous Windows, macOS et Linux.

Ses réglages sont en tête du fichier :

```sh
COMMITS_CONVENTIONNELS=oui
BRANCHES_TYPEES=oui
BRANCHE_PRINCIPALE=main
TYPES_DE_COMMIT="feat fix docs style refactor perf test build ci chore revert"
```

- **Chaque clone l'active une fois** : `git config core.hooksPath .githooks`. `/kit:init-projet` le fait ; sur un autre poste, la reprise de session vous le rappelle tant que ce n'est pas fait.
- **L'IA ne peut ni le modifier, ni le contourner** (`--no-verify`), ni le débrancher : le plugin le refuse. Vous seul changez ses réglages, à la main.
- Les messages écrits par git lui-même (fusion, annulation, `fixup!`) passent toujours.

## La branche principale

Le kit ne bloque pas les commits sur la branche principale depuis votre poste : livraisons, mises à niveau ou résolution de conflits en ont parfois besoin. Avec un serveur de code, c'est **le serveur** qui protège la branche principale (Settings → Branches sur GitHub, Settings → Repository → Protected branches sur GitLab) : pas de push direct, intégration continue exigée avant toute fusion. Cette règle s'applique à tout le monde et ne se contourne pas ; c'est un réglage que vous faites vous-même, pas l'IA.

Une fois la branche protégée, ce qui doit aller sur la branche principale (livraison, numéros définitifs) passe par une courte demande de fusion : le kit s'en charge.

## L'intégration continue

Elle relance sur le serveur, à chaque push et à chaque demande de fusion, **les mêmes contrôles que vos capteurs `avant_commit`** : rien de plus que ce que vous pouvez lancer chez vous. Avec un hook git, elle vérifie aussi chaque commit et le titre de la demande **avec ce même hook** : une seule définition des règles, et les commits faits sans le hook sont rattrapés. `/kit:outiller` l'écrit pour GitHub Actions ou GitLab CI, puis la fait tourner une première fois sur une demande de fusion pour la voir passer.
