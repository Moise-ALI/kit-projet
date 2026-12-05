# Mes préférences — valables dans tous les projets

> Installé dans `~/.claude/CLAUDE.md` par `/kit:installer`, qui remplit les `<…>` en posant des questions. Court et stable : le détail propre à un projet va dans la `documentation/` du projet. Ce fichier reste sur la machine : on peut y ajouter ses propres lignes, `/kit:installer` les garde lors d'une mise à jour.

## Moi

- Prénom : <prénom>
- Profil : <développeur expérimenté / développeur débutant / pas développeur : …> — règle le niveau d'explication, et la façon dont `/kit:cadrage` pose les questions techniques.

## Communication

- Langue : <français…> ; ton : <direct, chaleureux, neutre…> ; longueur : <concis / détaillé>.
- Proposer une recommandation argumentée plutôt qu'une liste d'options ; poser une question seulement quand la décision me revient vraiment.
- <autres préférences : émojis, mise en forme, vocabulaire à éviter…>

## Méthode

- Un projet = un dossier avec `AGENTS.md` + `CLAUDE.md` + `documentation/` versionné (système du kit). S'il manque, ou s'il reste un ancien dossier `claude/`, proposer `/kit:init-projet`.
- Vérifier avant de dire « c'est fait » : lancer, tester, regarder la sortie.
- Refaire « comme avant » un réglage apprécié : retrouver d'abord l'ancien (fichiers de config, profils, sauvegardes) avant de proposer quoi que ce soit.
- Code lisible par un humain sans IA : noms explicites, fonctions courtes, le simple plutôt que le malin, style du code existant, commentaires sur le pourquoi.
- Une erreur ou une procédure qui revient → proposer `/kit:retour` pour l'inscrire au bon endroit.
- Grosses lectures (tout un code, longs logs) → sous-agent `kit:explorateur` (modèle économe) qui ne renvoie que la synthèse.

## Git

- Messages de commit en <langue>, au format du projet (`documentation/rules.md` → « Organisation git ») ; à défaut, Conventional Commits : `<type>(<portée>): <description>` (≤ 72 caractères) + corps qui dit pourquoi.
- Jamais de secret, de donnée personnelle ou de donnée d'un employeur dans un dépôt public ou dans le kit.
- Ne pas committer ni pousser sans mon accord.

## Cette machine

<!-- Rempli par /kit:installer, vérifié sur la machine (une machine différente = des valeurs différentes) -->
- Dépôt du kit : <chemin du clone de kit-projet> — rôle : <mainteneur (je fais évoluer ce dépôt) / utilisateur (je reçois ses mises à jour)>
- Système : <Windows / macOS / Linux …>, shells disponibles : <…>
- Outils notables : <git, gh, python, node…>
- Pièges connus : <…>
