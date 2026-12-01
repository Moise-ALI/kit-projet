---
name: installer
description: Installer ou mettre à jour le kit sur une machine — pose quelques questions sur la personne (prénom, profil, langue, ton), fusionne le modèle global/CLAUDE.md du kit dans ~/.claude/CLAUDE.md et remplit la section « Cette machine » (clone du kit et rôle, système, outils, pièges). À utiliser juste après l'installation du plugin sur une nouvelle machine, ou quand le modèle global du kit a changé.
---

Le modèle `global/CLAUDE.md` est neutre : chaque personne le remplit avec ses propres préférences. Ne rien supposer ; ce qui ne peut pas être vérifié se demande.

1. **Clone du kit** : `claude plugin marketplace list` indique d'où vient le marketplace `kit-projet` ; c'est normalement le clone local. S'il n'y a pas de clone, renvoyer à l'installation du `README.md` du kit.
2. **Rôle sur ce clone** :
   - **mainteneur** : la personne peut pousser sur le dépôt d'origine (c'est le sien, ou sa propre copie du kit) ; `/kit:retour` y écrira les améliorations du kit ;
   - **utilisateur** : elle reçoit les mises à jour sans les écrire ; ses ajustements personnels iront dans `~/.claude/`, pas dans le clone (sinon la prochaine mise à jour entre en conflit).

   Vérifier si possible (`git -C <clone> remote get-url origin`, puis avec `gh` : `gh api repos/<propriétaire>/<dépôt> --jq .permissions.push`), puis faire confirmer.
3. **Questions sur la personne**, en une fois (outil de questions à choix si disponible, chaque question avec « autre » possible) : prénom ; profil (développeur expérimenté, développeur débutant, pas développeur) ; langue ; ton ; longueur des réponses ; langue des messages de commit. Le profil compte : il règle le niveau d'explication et la manière dont `/kit:cadrage` aborde les choix techniques.
4. **Fusion** dans `~/.claude/CLAUDE.md` à partir de `global/CLAUDE.md` du clone :
   - s'il n'existe pas : le créer depuis le modèle, `<…>` remplis avec les réponses ;
   - s'il existe : garder tout ce qui n'est pas dans le modèle (préférences ajoutées à la main) et les réponses déjà données, mettre à jour les sections du modèle, montrer le diff et attendre l'accord.
5. **Section « Cette machine »** : la remplir en vérifiant réellement, selon le système :
   - Windows : PowerShell, Git Bash ? macOS : zsh, Homebrew ? Linux : distribution, bash ;
   - outils présents : `git` (indispensable), `gh` et le compte connecté, `python`/`uv`, `node`… ;
   - pièges déjà connus (mémoire, ancien `CLAUDE.md`). Pas de supposition : une case inconnue reste vide.
6. Aucun `<…>` ne doit rester dans le fichier final.
7. **Limites du poste** : demander si l'organisation ou la personne impose des limites à l'IA sur toute la machine (rester dans le dossier du projet, pas de push, pas d'installation). Si oui, ou en cas de doute, lancer `/kit:autonomie poste`.
8. Terminer par : où lire le mode d'emploi (`README.md` du clone), comment démarrer un projet (`/kit:init-projet` dans son dossier), et la mise à jour du kit :
   `git -C <clone> pull`, `claude plugin marketplace update kit-projet`, `claude plugin update kit@kit-projet`, puis `/reload-plugins`.
