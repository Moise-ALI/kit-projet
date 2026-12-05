---
name: retour
description: Amélioration continue en fin de session — repérer ce qui mérite d'être retenu et le ranger au bon endroit (règle du projet, skill, mémoire, hook, ou amélioration du kit lui-même dans son dépôt git). À utiliser quand l'utilisateur dit « qu'est-ce qu'on retient », « améliore le kit », en fin de session productive, ou quand une même demande revient pour la 3e fois.
---

## 1. Faire le tri

Relire la session et lister, en une ligne chacun, ce qui a été appris : erreur évitée ou commise, procédure répétée, préférence exprimée, piège d'outil, bonne idée de méthode.

## 2. Ranger chaque point au bon endroit

| Nature | Destination |
|---|---|
| Vrai pour ce projet seulement | `documentation/rules.md`, `context.md` ou `architecture.md` du projet |
| Fait durable sur l'utilisateur ou son environnement | Mémoire |
| Préférence personnelle valable dans tous les projets | `~/.claude/CLAUDE.md` |
| Procédure qui revient dans ce projet | Procédure dans `architecture.md`, ou skill du projet si elle sert souvent : évaluer avec `/kit:outiller` |
| Procédure réutilisable dans plusieurs projets | Amélioration du kit (section 3) |
| Règle qu'aucune session ne doit enfreindre (fichier à ne jamais modifier, commande à ne jamais lancer) | Garde-fou : donner à l'utilisateur les lignes à ajouter **à la main** dans `documentation/garde-fous.json` (le fichier est protégé contre l'écriture par une IA) |
| Erreur qu'une commande aurait détectée toute seule (syntaxe, analyse, dépendance vulnérable) | Capteur : lignes à ajouter **à la main** dans `documentation/capteurs.json` |
| Amélioration du cadrage de projet | `skills/init-projet/` (modèles ou SKILL.md) |

Présenter la liste avec la destination proposée et attendre l'accord.

## 3. Améliorer le kit

Le clone du kit et le rôle de la personne sont indiqués dans `~/.claude/CLAUDE.md` (ligne « Dépôt du kit »). Sans cette ligne, proposer `/kit:installer`. Jamais dans la copie installée du plugin (`~/.claude/plugins/`), écrasée à chaque mise à jour.

### Rôle « utilisateur » (on reçoit le kit sans le faire évoluer)

Ne pas modifier le clone : la prochaine mise à jour entrerait en conflit. À la place, au choix de la personne :
- **pour soi** : une préférence va dans `~/.claude/CLAUDE.md` ; une procédure devient un skill personnel dans `~/.claude/skills/<nom>/SKILL.md` (disponible dans tous ses projets, intact aux mises à jour du kit) ;
- **pour tout le monde** : rédiger l'idée en quelques lignes (le problème rencontré, la proposition) pour le mainteneur du kit ; avec son accord, l'ouvrir en ticket sur le dépôt (`gh issue create`) si elle y a accès ;
- **faire sa propre version du kit** : copier le dépôt dans un dépôt à soi, y pointer le marketplace, puis relancer `/kit:installer` pour devenir mainteneur de cette copie.

### Rôle « mainteneur »

Pour chaque point retenu pour le kit :
1. `git -C <clone> pull` d'abord (une autre machine a peut-être poussé entre-temps).
2. Modifier les fichiers concernés, en gardant chaque skill court et générique. **Le kit est partagé : reformuler sans aucun nom, préférence personnelle, chemin de machine, code, URL ou donnée propre à une personne, un projet ou un employeur** ; avant le commit, relire le diff dans ce but.
3. Augmenter `version` dans `.claude-plugin/plugin.json` (correctif → x.y.Z, nouveauté → x.Y.0, changement qui oblige les utilisateurs à agir → X.0.0) et ajouter une ligne en haut de `CHANGELOG.md`, écrite pour les utilisateurs du kit.
4. `claude plugin validate <clone>` et, si les hooks ont changé, `claude plugin test <clone>`.
5. Montrer le changement, puis commit avec l'accord de la personne, en Conventional Commits (le kit les vérifie par son propre `.githooks/commit-msg`, à activer dans le clone par `git config core.hooksPath .githooks`). Sur une branche `<type>/<nom-court>`, poussée, puis demande de fusion : la branche principale du kit est protégée et son intégration continue doit passer. Si le push est impossible (pare-feu, proxy) : laisser le commit local et le dire.
6. Installer la nouvelle version sur cette machine : `claude plugin marketplace update kit-projet` (rafraîchit le catalogue seulement), puis `claude plugin update kit@kit-projet` (installe la version), puis `/reload-plugins` ou redémarrer. Vérifier que la nouvelle version apparaît dans `~/.claude/plugins/cache/kit-projet/kit/`.
7. Si le mode d'emploi (`README.md`, `guide/`) est concerné, le mettre à jour dans le même commit.
