---
name: init-projet
description: Installe le pilotage d'un projet nouveau ou existant (AGENTS.md, CLAUDE.md, dossier documentation/ versionné : règles, contexte, architecture, fiches, tâches, historique), règle git et l'autonomie de l'IA, ou migre un ancien dossier claude/. À utiliser quand un projet n'a pas encore de documentation/, ou pour le mettre à niveau.
---

# Initialiser (ou migrer) le système de pilotage d'un projet

Les modèles sont dans le dossier `modeles/` à côté de ce fichier. Ils sont génériques (tout type de projet) : les copier puis **les remplir avec les vraies informations du projet**. Ne jamais laisser un fichier rempli de texte d'exemple ; supprimer les sections qui ne s'appliquent pas.

## 0. Choisir le mode

- **Nouveau** : ni `AGENTS.md` ni `documentation/` → créer tout.
- **Existant sans système** : du contenu mais pas de `documentation/` → créer tout, en analysant l'existant (étape 3).
- **Migration** : un ancien dossier `claude/` existe → suivre `migration.md` (dans ce dossier).
- **Mise à niveau** : le projet est déjà équipé par le kit (`AGENTS.md` et `documentation/pilotage/` présents) → comparer chaque fichier au modèle actuel de `modeles/` : sections et fichiers manquants, `AGENTS.md` et `CLAUDE.md` du projet en retard sur le modèle (garder tout ce qui est propre au projet). Une section « Organisation git » ou « Environnements et déploiement » absente de `rules.md` se règle avec `git.md` (questions comprises). Montrer la liste des écarts, appliquer ceux que l'utilisateur accepte, sans toucher au contenu rédigé, puis proposer un commit au format du projet (`docs: mettre à niveau le pilotage (kit <version>)` avec Conventional Commits), sur une branche `docs/pilotage-kit-<version>` si la branche principale est protégée sur le serveur.
- **Dossier `documentation/` déjà présent mais sans rapport avec le kit** (documentation utilisateur, par exemple) : ne rien écraser ; proposer d'y ajouter les fichiers du kit à côté de l'existant, et demander.

Annoncer le mode choisi et le plan avant d'écrire quoi que ce soit.

## 1. Créer la structure

```
AGENTS.md                              ← point d'entrée de toute IA (aiguillage, court)
CLAUDE.md                              ← importe AGENTS.md + commandes du kit
documentation/README.md                ← carte du dossier, pour un humain
documentation/cadrage.md               ← pourquoi, pour qui, première version, jalons (rempli par /kit:cadrage)
documentation/context.md               ← à quoi sert le projet, technologies, données, rôles, pièges
documentation/architecture.md          ← structure, rôle de chaque partie, procédures, DÉCISIONS
documentation/dev.md                   ← installation, variables (noms seulement), commandes
documentation/rules.md                 ← interdictions, obligations, source de vérité, périmètre
documentation/garde-fous.json          ← règles inviolables, imposées par le plugin (seulement s'il y en a)
documentation/capteurs.json            ← contrôles automatiques : après modification, avant commit (seulement s'il y en a)
.githooks/commit-msg                   ← conventions de commit et de branche, vérifiées par git (seulement si le projet en retient, voir git.md)
documentation/outillage.md             ← skills, agents, MCP, plugins du projet et pourquoi (créé par /kit:outiller)
documentation/questions.md             ← questions pour les responsables fonctionnels
documentation/features/_template.md    ← modèle de fiche
documentation/modules/<nom>.md          ← une fiche par module (projet grand, créée au cadrage)
documentation/pilotage/tasks.md        ← en cours, bugs ouverts, backlog (COURT)
documentation/pilotage/history.md      ← une ligne par tâche, bug ou correctif terminé
documentation/pilotage/inbox/          ← brouillons libres
documentation/pilotage/archive/        ← tâches et bugs terminés (détail), par année
```

Tout ce dossier est **versionné avec le projet** : c'est ce qui permet de reprendre le travail sur une autre machine, par une autre personne ou avec une autre IA.

## 2. Règles de qualité (leçons des projets précédents)

- **`AGENTS.md` reste un aiguillage** (< 80 lignes) : il dit quoi lire et où, il ne répète pas le contenu des autres fichiers. `CLAUDE.md` ne contient que l'import et les commandes du kit : rien de ce qu'une autre IA aurait besoin de savoir.
- **Lisible sans IA et sans le kit** : un collègue qui ouvre `documentation/` doit comprendre le projet. Écrire pour lui, pas pour Claude.
- **Chaque information à un seul endroit.** La source de vérité et ses commandes sont écrites une fois (dans `rules.md`) ; ailleurs, on y renvoie.
- **`tasks.md` reste court** (< 150 lignes) : seulement l'en-cours, les bugs ouverts et le backlog. Le détail d'un bug ou d'une tâche terminée va dans sa fiche `features/` ou dans `pilotage/archive/AAAA.md`, jamais dans `tasks.md`.
- **`history.md` ne doit pas dériver** : une ligne par `/kit:finish` **et** par `/kit:fix`. Pas de doublon.
- **Rien de privé** : le dossier est partagé avec l'équipe. Jamais de secret (`dev.md` liste les noms des variables d'environnement, pas leurs valeurs), ni de préférence personnelle, ni de chemin propre à une machine.
- **Fichiers destinés à Linux** (scripts, configs copiés sur un serveur ou dans un conteneur) : ajouter un `.gitattributes` avec `* text=auto eol=lf`, sinon git sous Windows y met des fins de ligne CRLF qui cassent scripts et configs.
- **Ce qui est vraiment interdit** (fichier généré, commande destructrice…) devient un garde-fou dans `documentation/garde-fous.json`, sur le modèle de `modeles/garde-fous.exemple.json` : `chemin` accepte `*` (dans un dossier), `**` (à travers les dossiers) et `dossier/` (tout son contenu) ; une commande s'interdit par `motif` (texte exact) ou `regex`. Le plugin refuse ensuite ces actions. Proposer les règles à l'utilisateur, puis créer le fichier **en une fois** avec son accord : une fois créé, il est protégé contre toute modification par une IA. Sans règle à poser, ne pas créer le fichier.

## 2 bis. Projet « serveur » (administration d'une machine plutôt que du code)

Les modèles sont neutres ; pour un serveur, les remplir ainsi :
- **Source de vérité** : un dossier `serveur/` qui reproduit les chemins de la machine (`serveur/etc/ssh/sshd_config.d/…`). Procédure unique dans `rules.md` : modifier la copie locale → copier sur la machine (`scp` puis `sudo install -D -m 644`) → recharger le service → vérifier.
- **`architecture.md`** : rôle de la machine, flux réseau, pare-feu, procédure « ajouter une application », décisions.
- **`context.md`** : matériel, adresses, services installés, pièges.
- **`rules.md`** : garder une session SSH ouverte pendant un changement de SSH ou de pare-feu ; rien d'exposé à Internet sans décision notée ; les secrets restent dans des fichiers `.env` sur la machine (ignorés par git).
- **`garde-fous.json`** : y mettre les commandes qui coupent l'accès à la machine ou l'exposent, si elles s'expriment par un motif.

## 3. Remplir avec le vrai projet

1. Analyser l'existant (structure, dépendances, configuration, données, points d'entrée) ; confier l'exploration au sous-agent `kit:explorateur` (modèle économe, lecture seule) dès que le projet dépasse quelques dizaines de fichiers, et ne garder que sa synthèse.
2. Remplir `context.md`, `architecture.md` (y compris les décisions déjà visibles dans le projet), `dev.md`.
3. Identifier **la source de vérité** du projet (fichier ou mécanisme central) et l'écrire dans `rules.md`.
4. Créer une fiche `features/<nom>.md` par grande fonctionnalité existante (statut ✅).
5. Reconstituer `history.md` depuis `git log` si l'historique git existe (regrouper par tâche, pas un commit par ligne).
6. Proposer les **capteurs** du projet en suivant `capteurs.md` (dans ce dossier).
7. Régler l'**organisation git** en suivant `git.md` (dans ce dossier) : hébergement, branche principale, travail direct ou une branche par tâche, format des commits, intégration continue, environnements et déploiement. Rien n'est imposé : on regarde l'existant, on demande, on note le choix dans `rules.md`.
8. Régler l'**autonomie de l'IA** en suivant `autonomie.md` (dans ce dossier) : un profil proposé (encadré, équilibré, autonome), les réglages de Claude Code écrits avec l'accord de la personne (`reglages.md`), le choix noté dans `rules.md`.
9. Lister ce qui n'a pas pu être déduit et **poser les questions** à l'utilisateur.

## 4. Terminer

- Vérifier qu'aucun fichier ne contient encore de texte entre `<…>` laissé par un modèle, y compris la section « Autonomie de l'IA » de `rules.md`.
- **Cadrage** : ne pas remplir `cadrage.md` par déduction. Pour un projet nouveau, enchaîner sur `/kit:cadrage` ; pour un projet existant, le proposer. Même sans cadrage, copier `cadrage.md` avec au moins la section Exigences de qualité remplie par les exigences par défaut du type de projet (`skills/cadrage/exigences-par-defaut.md`, validées par l'utilisateur) et l'État du cadrage (phase 7 cochée) : tests, sécurité, accessibilité et adaptation aux écrans sont exigés dès le départ.
- Résumer ce qui a été créé, les questions en suspens, et rappeler le cycle : `/kit:cadrage` (une fois, puis à chaque fin de jalon), puis `/kit:start` → `/kit:feature` → `/kit:continue` → `/kit:validate` → `/kit:finish` (et `/kit:bug`, `/kit:fix`); `/kit:start` dit toujours quoi faire ensuite.
- Proposer un commit contenant uniquement ces fichiers, au format retenu (« docs: mettre en place le pilotage du projet » avec Conventional Commits, « Documentation et pilotage du projet » sinon) ; sur une branche `docs/pilotage-kit` si le projet travaille par branche et que sa branche principale a déjà des commits (`git.md`).
