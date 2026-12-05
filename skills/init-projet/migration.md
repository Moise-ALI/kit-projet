# Migrer un ancien dossier `claude/` vers `documentation/`

Rien n'est écrasé ni supprimé sans accord. Annoncer le plan, puis :

1. **État de git** : si `claude/` est suivi par git, déplacer avec `git mv` pour garder l'historique des fichiers. S'il était volontairement hors git (ignoré, ou interdit de commit par une règle du projet), le dire et **demander** : le nouveau dossier a vocation à être versionné, c'est une décision de l'utilisateur et parfois de son équipe.
2. **Déplacer** :

   | Avant | Après |
   |---|---|
   | `claude/rules.md`, `context.md`, `architecture.md`, `dev.md`, `questions.md`, `features/` | `documentation/` (même nom) |
   | `claude/tasks.md`, `history.md`, `inbox/`, `archive/` | `documentation/pilotage/` |
   | autres fichiers de `claude/` (audits, notes de déploiement…) | `documentation/`, ou `documentation/pilotage/archive/` s'ils ne servent plus |

3. **Corriger les renvois** : chercher `claude/` dans les fichiers déplacés, les scripts et `.gitignore`, et mettre les nouveaux chemins. Dans le code, les renvois sont souvent de simples commentaires répartis sur des dizaines de fichiers : ne pas les modifier un par un ; donner leur nombre et proposer à l'utilisateur un remplacement global en une commande, qu'il lance ou autorise, puis relire le diff.
4. **Point d'entrée** : créer `AGENTS.md` depuis le modèle en y reportant le contenu utile de l'ancien `CLAUDE.md` (source de vérité, technologies, fichiers clés), puis remplacer `CLAUDE.md` par le modèle (import + commandes). Ajouter `documentation/README.md`.
5. **Relire avant de partager** : le dossier devient visible de l'équipe. Retirer secrets, données personnelles, chemins propres à une machine et remarques qui n'étaient destinées qu'à soi.
6. **Comparer chaque fichier au modèle**, lister les sections manquantes, les proposer.
7. **Garde-fous** : si l'ancien `rules.md` a une section « Garde-fous automatiques (candidats aux hooks) », traduire chaque règle exprimable (fichier protégé, commande interdite) en entrée de `documentation/garde-fous.json`, la montrer à l'utilisateur, créer le fichier avec son accord, et remplacer la section par celle du modèle. Les règles non exprimables ainsi (« pas de requête dans un contrôleur ») restent dans les interdictions de `rules.md` : c'est le relecteur qui les contrôle.
8. **Capteurs** : proposer `documentation/capteurs.json` en suivant `capteurs.md` (dans ce dossier).
9. **Anciennes commandes du projet** (`.claude/commands/start.md`…) : le kit fournit `/kit:start` etc. ; proposer de les supprimer.
10. Vérifier : `grep -rn "claude/" AGENTS.md CLAUDE.md documentation/` ne doit plus rien renvoyer (hors `.claude/`). Proposer un commit au format du projet (`docs: passer de claude/ à documentation/` avec Conventional Commits, « Passage de claude/ à documentation/ » sinon).
