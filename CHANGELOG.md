# Journal des versions

La plus récente en haut. Correctif → x.y.Z ; nouveauté → x.Y.0 ; changement qui oblige les utilisateurs à agir → X.0.0.

## 3.0.1 — 2026-12-12

- **Garde-fous** : lancer un script protégé (`bash bin/controle tests`, `sh outil.sh`) n'est plus pris pour une modification. Seul le nom du script, juste après `bash` ou `sh`, cesse de compter : une redirection, une réécriture ou un autre fichier protégé dans la même commande restent refusés.

## 3.0.0 — 2026-12-08

Un kit allégé : moins de commandes, un seul relecteur indépendant, et des outils de projet qui doivent prouver qu'ils aident. Moins de contexte consommé à chaque session, moins de choses à retenir.

**Agents**
- **`kit:critique`** (Opus) remplace `kit:securite`, `kit:contradicteur` et `kit:relecteur`. Sur du code, il cherche d'abord les failles, puis ce qui casse ; sur une proposition (cadrage, conception, livraison), ce qui est faux, fragile, oublié ou trop compliqué.
- **Retirés** : `kit:architecte`, `kit:produit`, `kit:testeur`, `kit:ux`, `kit:exploitation`. Leurs grilles sont déroulées par la session elle-même (`/kit:feature`, `skills/livrer/verifications.md`).
- **`kit:explorateur`** (Haiku) est gardé : il sert à économiser, l'agent d'exploration intégré à Claude Code tournant sur un modèle plus coûteux.
- Une fiche coûte un lancement d'agent (deux avec une conception) au lieu de trois à huit.

**Commandes retirées** (11 restent : init-projet, cadrage, start, feature, continue, validate, finish, bug, fix, livrer, outiller)
- `/kit:concevoir` : la conception d'un changement d'envergure devient une section « Conception » de la fiche, remplie par `/kit:feature` et relue par `kit:critique`. Plus de dossier `documentation/conception/`.
- `/kit:sprint` et `/kit:tickets` : faits pour une équipe. La fin visée des jalons passe dans le tableau « Jalons » de `cadrage.md` ; plus de `pilotage/planning.md`, de section « Suivi des tickets » ni de colonne Ticket. La reprise de session ne lit plus de sprint.
- `/kit:autonomie` : réglée par `/kit:init-projet` (`skills/init-projet/autonomie.md` et `reglages.md`), ou à la demande.
- `/kit:installer` : copier `global/CLAUDE.md` dans `~/.claude/CLAUDE.md` (ou le demander à Claude) ; voir le README.
- `/kit:aide` : `/kit:start` dit désormais quelle commande lancer ensuite.
- `/kit:retour` : `/kit:finish` propose d'écrire ce qui a été appris dans la documentation du projet ; l'évolution du kit est décrite dans le README.

**Outiller**
- `/kit:outiller` ne fait plus de bilan d'outillage : un skill, un agent ou un MCP s'ajoute quand un besoin revient, seulement s'il apporte ce que Claude ne sait pas déjà, et il est **prouvé** sur trois demandes réelles, avec et sans lui, avant d'être gardé. `outillage.md` note la preuve.
- Descriptions des skills raccourcies : elles sont relues à chaque session.

**À faire dans vos projets** : `/kit:init-projet` (mode mise à niveau) ; un `planning.md`, une section « Suivi des tickets » ou un document de `conception/` existants restent lisibles mais ne sont plus tenus à jour par le kit.

## 2.6.0 — 2026-12-06

Des avis d'experts aux bons moments, et une seule personne qui décide.

- **Deux nouveaux agents** : `kit:produit` (Sonnet) dit quel besoin une demande sert, le plus petit périmètre utile (dedans, dehors, plus tard), sa priorité, les critères d'acceptation vus de l'utilisateur et les questions de délimitation ; `kit:architecte` (Opus) situe un changement dans la structure, dit quelles décisions `D-` et quels contrats il touche, rédige la décision à écrire et dit si une conception est nécessaire. Chacun a un mandat, un déclencheur et un livrable d'une page ; seul l'architecte peut bloquer (décision ou contrat contredit sans révision).
- **Matrice de décision** (`skills/outiller/matrice-decision.md`) : pour chaque type de décision (cadrage initial, révision, fiche, conception et choix difficile à défaire, sprint, clôture, livraison), la commande qui la prend, les agents consultés, ceux qui peuvent bloquer, la taille de projet à partir de laquelle ils sont convoqués, et qui décide ; ce qui lève chaque type de blocage ; le nombre de lancements par fiche. Règles : un seul orchestrateur (la session de la commande), aucun dialogue entre agents, des avis et pas de décisions, un seul décideur humain (le responsable nommé au cadrage, une fois pour toutes), deux tours au plus.
- **Questions de délimitation** avant chaque décision (pour qui, livrable, dedans et dehors, contraintes, ce qui est difficile à défaire, qui décide) : seules celles qui n'ont pas de réponse écrite sont posées, en une fois.
- `/kit:feature` (avis produit et architecte avant l'inscription au backlog, questions de délimitation), `/kit:concevoir` (architecte dans la critique, tours bornés), `/kit:cadrage` (produit en fin de jalon et pour une demande hors périmètre), `/kit:sprint planifier` (priorités avant l'objectif), `/kit:validate` et `/kit:livrer` (qui lève un bloquant) ; catalogue de `/kit:outiller` ; guide `grands-projets.md` (« Qui décide », avec la matrice résumée) et `cycle.md` ; README.

Relecture du contradicteur avant publication, corrigée :
- **Seule la personne lève un bloquant** : l'orchestrateur ne répond à un 🔴 ou un ❌ que « corrigé » ou « question pour la personne » ; l'acceptation telle quelle est écrite et signée par le décideur.
- **Chaque blocage a sa sortie** : hors cadrage → révision du cadrage ; décision contredite → nouvelle décision qui la remplace ; contrat contredit → contrat révisé dans `modules/` ; jamais une ligne dans la fiche. Le deuxième tour ne sert qu'aux bloquants corrigeables, avec le texte exact des bloquants et la proposition corrigée, pour dire « levé » ou « non levé ».
- **La matrice dit ce que font les commandes** : cadrage initial et révision séparés, choix technique difficile à défaire rattaché à `/kit:concevoir`, testeur et UX de la fiche sur demande, `/kit:validate` et `/kit:livrer` alignés.
- **Moins de lancements** : architecte de `/kit:feature` seulement pour un projet moyen ou grand, sur un déclencheur vérifiable (décision ou contrat nommé), pas quand une conception est recommandée, en Sonnet si possible ; aucun avis pour une fiche tirée d'une conception validée ; questions de délimitation seulement si elles changent le livrable, et pas pour un petit projet sauf nécessité ; décompte des lancements par taille.
- **Mandats sans recouvrement** : le produit ne bloque plus (le rattachement au cadrage est vérifié par la commande), ne traite que le parcours principal et laisse les cas d'erreur au testeur ; l'architecte nomme l'irréversible et laisse l'essai au contradicteur. Produit sans `Bash`. Décision rédigée au format de la table d'`architecture.md`, statut « À confirmer ».
- Avis produit avant l'inscription au backlog et avant l'objectif du sprint ; descriptions et guides à jour.

## 2.5.0 — 2026-12-06

Le déploiement : du script manuel au déploiement continu, avec un accord humain avant la production et un retour arrière essayé.

- **Question au lancement** : `/kit:init-projet` demande, avec l'organisation git, si le projet se déploie, sur quels environnements (recette, production) et à quel niveau (aucun, manuel par un script, continu). Réponses dans la nouvelle section « Environnements et déploiement » de `rules.md` ; procédure, secrets par nom et retour arrière dans la nouvelle section « Déploiement et retour arrière » de `dev.md`. La mise à niveau d'un projet existant la pose aussi.
- **`skills/outiller/deploiement-continu.md`** : choix du niveau (le script d'abord, le pipeline ensuite), conditions avant d'écrire un pipeline (vérification après déploiement, migrations compatibles avec la version précédente, secrets aux droits minimum), modèles GitHub Actions (recette à chaque fusion, production sur étiquette `v*` derrière l'environnement `production` et son accord, retour arrière par redéploiement d'une étiquette vérifiée, contrôles réutilisés par `workflow_call`) et GitLab CI (`when: manual`, environnements protégés, `resource_group`, « Rollback »). Réglages du serveur de code expliqués, faits par la personne.
- **Retour arrière essayé** : en recette avant la première mise en production et après tout changement du pipeline, noté dans `dev.md`. `/kit:livrer` répond « pas prêt » sans cet essai et vérifie qu'une version a tourné en recette ; l'agent `kit:exploitation` relit le pipeline (accord, secrets, chevauchements, vérification) et bloque un retour arrière jamais essayé.
- L'IA ne lance pas de déploiement en production, ne pose pas l'étiquette qui le déclenche et ne touche pas aux réglages d'environnement sans autorisation explicite de `rules.md` ; elle ne donne jamais l'accord de l'environnement `production`.
- Catalogue de `/kit:outiller` : entrée « Déploiement » (vaut le coup / plus tard / sans objet). Guide : nouvelle page `deploiement.md` ; `git.md`, `README.md` mis à jour.

Relectures du contradicteur et de `kit:exploitation` avant publication, corrigées :
- **GitLab** : le modèle est un `.gitlab-ci.yml` complet (règles de pipeline qui acceptent les étiquettes, contrôles dans leur propre étape et sur étiquette, `needs`, historique complet), à valider par `glab ci lint` ; un extrait recollé ne créait jamais le job de production.
- **Accord selon l'offre** : environnements, secrets par environnement et accord ne sont pas dans toutes les offres GitHub et GitLab pour un dépôt privé. Repli décrit (étiquettes protégées, ou production manuelle), cas noté dans `rules.md`, et le garde-fou se **prouve** par un essai au lieu d'être supposé. *Prevent self-review* seulement à partir de deux décideurs.
- **L'IA et le déploiement** : ligne « Déploiement » dans « Autonomie de l'IA » (`/kit:autonomie` : interdit par défaut, recette seulement, production sur accord à chaque fois), règles `deny` correspondantes, garde-fous proposés contre l'approbation par l'API, `gh workflow run`, `gh run rerun`, le push d'étiquette et les jobs manuels GitLab ; la barrière du serveur ne distingue pas l'IA de la personne, c'est écrit.
- **Production depuis la branche principale seulement** (`git merge-base --is-ancestor`), motif d'étiquette `v[0-9]*` partout ; `/kit:livrer` fait passer en recette le commit qui sera étiqueté.
- **Contrat du script de déploiement** : arguments vérifiés, version récupérée par le script de la branche principale, version précédente conservée pour un retour arrière sans reconstruction, verrou sur la cible, sauvegarde avant migration, migrations avant la bascule et compatibles avec la version précédente, empreinte de la cible fixée, aucun secret affiché.
- **Vérification qui compare la version en ligne** à celle attendue (au lieu d'un `curl` qui passait avec l'ancienne version et ne relançait pas sur connexion refusée).
- **Retour arrière** : le job prend l'environnement en entrée, s'exécute depuis la branche principale avec le script actuel ; l'essai en recette passe par ce même job. Rollback GitLab et ses limites expliqués. L'essai note le commit du script et du pipeline, que `/kit:livrer` et `kit:exploitation` comparent à `git log`.
- **Surveillance** : journaux, alerte et suivi après mise en production dans `dev.md`.
- `concurrency` décrit justement (un en cours, un en attente, le plus récent remplace), `resource_group` et son ordre, clé SSH en variable *File*, `persist-credentials: false`, journaux publics d'un dépôt public, actions tierces épinglées par SHA, `workflow_call:` dans le modèle d'intégration continue et contrôles qui ne tournent plus deux fois.
- **Moins de cérémonie** : sans recette, essai sur une copie ou « risque accepté » daté ; pas de question de déploiement en mode rapide pour un petit projet ; pas de section de déploiement dans `dev.md` au niveau « aucun » ; champ « interruption et fenêtre » dans `rules.md`.

## 2.4.0 — 2026-12-06

Les tickets, pour ceux qui suivent le projet hors du dépôt, sans perdre la source de vérité.

- **`/kit:tickets [mettre en place | synchroniser | importer]`** : relie `tasks.md` à GitHub Issues, GitLab, Linear ou Jira, au choix, ou à rien. `tasks.md` décide (titre, état, jalon, sprint, priorité), le ticket recopie ; un ticket ouvert ailleurs entre dans `tasks.md` par l'import, après tri par la personne ; les échanges restent sur le ticket. Plan montré avant tout envoi, aucune suppression (un abandon se ferme avec sa raison), synchronisation depuis la branche principale seulement.
- **Correspondances et commandes** par outil (`skills/tickets/outils.md`) : jalon → milestone avec la date visée de `planning.md`, sprint → label ou cycle, bug → label ; commandes `gh` vérifiées, `glab` à vérifier sur la version installée, Linear et Jira par leur serveur MCP officiel.
- Nouvelle section « Suivi des tickets » dans `rules.md`, demandée par `/kit:init-projet` avec l'organisation git. Référence `ticket:` sur les lignes de `tasks.md`, ligne « Ticket » dans les fiches, `Closes #12` dans le modèle de demande de fusion. `/kit:feature`, `/kit:bug`, `/kit:finish` et `/kit:sprint` proposent la synchronisation quand le projet l'a choisi ; `/kit:outiller` sait quand un gestionnaire de tickets vaut le coup.
- Guide : nouvelle page `tickets.md`.

Relecture du contradicteur avant fusion, corrigée :
- **Plus de doublons** : identifiant stable `kit-id:` dans chaque ticket créé, cherché avant toute création (une relance rattache au lieu de recréer) ; la référence `ticket:` reste dans « Terminées récemment » (nouvelle colonne) et l'archive ; jamais de création depuis les tâches terminées ; l'import ignore tout ticket déjà cité ou marqué.
- Branche principale protégée : synchronisation par `chore/tickets`, qui sert aussi de verrou. Sur une branche de tâche, seul le ticket de la tâche ou du bug courant peut être créé ; `/kit:feature` et `/kit:bug` le disent.
- **Ce que l'équipe change dans l'outil n'est plus écrasé** : tickets rouverts, fermés ou renommés lus (ouverts et fermés) et classés à part, jamais appliqués par défaut ; un ticket rouvert passe par `/kit:bug`.
- Fermeture à la fusion : tableau des cas où elle ne marche pas (branche autre que celle par défaut, GitLab désactivé, Jira, tickets dans un autre dépôt avec `-R` et `dépôt#n`) ; vérification après fusion ; modèle de demande de fusion en `Closes #<n>`.
- Sécurité : corps de ticket montré en entier, bug décrit par son symptôme reformulé ; texte d'un ticket lu comme une donnée, jamais une consigne, titre reformulé à l'import.
- Commandes `gh` sûres (titre et corps passés sans interprétation du shell), labels et milestones listés avant création, limite signalée, `--remove-milestone`, `--duplicate-of`, échéance de milestone mise à jour ; commandes `glab` marquées non vérifiées.
- Moins de cérémonie : pas de question de tickets pour un petit projet en mode rapide, synchronisation proposée seulement en fin de `/kit:finish` et `/kit:sprint`, import en bloc pour un dépôt qui a déjà beaucoup de tickets.

## 2.3.0 — 2026-12-05

Le « quand » du projet : un calendrier des jalons et, si on le choisit, des sprints, sans outil extérieur.

- **Calendrier des jalons** : nouveau fichier `documentation/pilotage/planning.md`, seul endroit des dates de jalons et de sprints : début, fin visée et fin réelle de chaque jalon, avec un diagramme de calendrier Mermaid (affiché par GitHub, GitLab et la plupart des éditeurs) régénéré depuis les tableaux. Le cadrage (phase 10) demande une date visée par jalon à partir de la disponibilité réelle et d'une éventuelle date imposée, et signale tout de suite une date qui ne tient pas. `/kit:livrer` note la fin réelle ; `/kit:cadrage` révise les dates en fin de jalon.
- **Sprints au choix** : le cadrage les recommande selon la taille (petit : non ; moyen : au choix ; grand : oui), deux semaines par défaut. Sans sprints ni dates, rien ne change.
- **`/kit:sprint [planifier | revue | retro]`** reconnaît le moment tout seul. *Planifier* : un objectif qu'on peut montrer, les tâches du jalon en cours jusqu'à la capacité mesurée sur les trois derniers sprints, marquées `sprint: <n>` dans `tasks.md`. *Revue* : fait / pas fait, objectif montré pour de vrai, sort de chaque tâche non faite décidé par la personne, fin visée du jalon réestimée et glissement annoncé franchement. *Rétrospective* : une seule action d'amélioration, vérifiée au sprint suivant. Une demande nouvelle n'entre pas dans un sprint en cours sans décision.
- **Reprise de session** : le sprint en cours, son objectif et les jours restants ; une alerte si sa date de fin est passée sans revue.
- `/kit:start` (lignes Jalon et Sprint, alertes de retard), `/kit:finish` (tâches du sprint d'abord, revue proposée quand le sprint est vidé), `/kit:feature`, modèles `tasks.md`, `cadrage.md`, `AGENTS.md`, `CLAUDE.md` et carte de `documentation/` mis à jour.
- Guide : nouvelle page `planning.md` ; `cycle.md`, `grands-projets.md`, `README.md` mis à jour.

Relecture du contradicteur avant fusion, corrigée :
- `planning.md` s'écrit sur la branche principale (planifier, revue, annulation, committés et poussés aussitôt, par `chore/sprint-<n>` si elle est protégée) ; une branche de tâche n'y écrit rien et l'intégration garde la version principale. Sur une branche de tâche, l'alerte de sprint renvoie à la branche principale.
- Le « fait / prévu » ne se perd plus : la ligne « Engagées » de « Sprint en cours » garde le prévu, `(sprint <n>)` sur la ligne de `history.md` (jamais tronqué) compte le fait ; bugs et correctifs engagés dans le sprint comptent aussi.
- La capacité est une estimation, comptée par jour de disponibilité (colonne « Jours dispo »), donnée en fourchette avant trois sprints ; les dates du cadrage sont marquées « estimation sans mesure ».
- La mise à niveau ne crée plus `planning.md` d'office ; « Mettre en place » remplit le calendrier des jalons ; des sprints sans jalons sont possibles.
- Reprise : une date de fin illisible ou impossible est signalée au lieu d'être ignorée, `(imposée)` et le gras sont tolérés, un sprint pas encore commencé est annoncé, un objectif laissé au modèle se dit « non écrit ». Neuf tests ajoutés au total.
- La date imposée n'est plus écrite dans `cadrage.md`, qui renvoie à `planning.md`.
- Moins de cérémonie : revue et rétrospective en une étape pour une personne seule, revue anticipée proposée sans bloquer, action de rétrospective notée dans `planning.md` (`/kit:retour` seulement pour une règle durable), une seule question de calendrier pour un petit projet en mode rapide.
- Sprint annulé, sprint qui pioche dans le jalon suivant, diagramme régénéré seulement à la planification, à la revue et à la livraison, jalons sans date omis, modèle sans bloc invalide.

## 2.2.0 — 2026-12-05

L'organisation git choisie au lancement : branches, commits, demandes de fusion et intégration continue, sans imposer d'outil.

- **Organisation git demandée, pas imposée** : `/kit:init-projet` regarde l'existant (serveur, branche principale, convention déjà suivie, hooks, outils `gh`/`glab`) puis pose quatre questions : hébergement (GitHub, GitLab, autre, aucun), manière de travailler (directement sur la branche principale ou une branche par tâche), format des commits, intégration continue. Recommandation selon le projet, réponses notées dans la nouvelle section « Organisation git » de `rules.md`. Procédure et conventions : `skills/init-projet/git.md`. Un projet déjà équipé se règle en mode « mise à niveau ».
- **Conventional Commits** : `<type>(<portée>): <description>` dans la langue de commit du projet, corps qui dit pourquoi, ligne `Réf :` vers la fiche, les exigences et le ticket. Toutes les commandes qui committent suivent le format du projet (`/kit:finish`, `/kit:fix`, `/kit:livrer`, `/kit:start`, `/kit:retour`, mise en place, mise à niveau, migration). Les préférences globales n'imposent rien : à défaut de règle du projet, la convention visible dans `git log`.
- **Branches typées** : `<type>/<nom-court>` (`feat/export-pdf`, `conception/architecture-initiale` au lieu de `conception-<sujet>`, `feat/<module>/<nom>` pour un grand projet). Les numéros provisoires portent le nom complet de la branche (`D-?feat-export-pdf-1`).
- **Hook git natif `.githooks/commit-msg`** (modèle dans `skills/init-projet/modeles/githooks/`) : lancé par git lui-même à chaque commit, pour tout le monde (personne, Claude, autre IA), sous Windows, macOS et Linux. Il lit le vrai message : titre conventionnel de 72 caractères au plus, nom de branche typé ; messages écrits par git toujours acceptés ; réglages et listes de types en tête du fichier. Activé une fois par clone (`git config core.hooksPath .githooks`) ; la reprise de session signale un clone où il ne l'est pas. 28 cas testés par de vrais commits (`commit-msg.test.sh`).
- **Le hook ne se contourne pas** : le plugin protège `.githooks/` comme `garde-fous.json` (il se crée, se versionne et se rend exécutable, mais ne se modifie qu'à la main) et refuse à l'IA `--no-verify`, `git commit -n` et tout réglage de `core.hooksPath` autre que `.githooks`. Six tests ajoutés aux hooks du plugin.
- **Branche principale protégée par le serveur**, pas par le poste : réglage GitHub ou GitLab que fait la personne (pas de push direct, intégration continue exigée). Ce qui doit aller sur la branche principale passe alors par une courte demande de fusion (livraison, numéros définitifs, mise à niveau).
- **Numéros définitifs, une attribution à la fois** : avec une branche principale protégée, l'attribution passe par une branche `chore/numeros` poussée aussitôt, qui sert de verrou (`git ls-remote` avant d'en ouvrir une) ; plusieurs tâches peuvent être numérotées ensemble.
- **Demandes de fusion** : modèle `modeles/demande-de-fusion.md` (quoi et pourquoi, références, critères prouvés, relectures, impacts, pilotage), installé dans `.github/` ou `.gitlab/` selon l'hébergement. `finish/integrer.md` la remplit et la crée avec `gh` ou `glab` si l'autonomie le permet, sinon donne le texte à coller ; sans serveur, fusion locale.
- **Intégration continue** : `skills/outiller/integration-continue.md`, modèles GitHub Actions et GitLab CI qui relancent les capteurs `avant_commit` et vérifient chaque commit et le titre de chaque demande **avec le même hook** (`.githooks/verifier-demande.sh`) : une seule définition des règles, les commits faits sans le hook sont rattrapés, un historique incomplet fait échouer au lieu de laisser passer.
- **Le kit applique ses propres règles** : son `.githooks/`, et une intégration continue (`.github/workflows/controles.yml`) qui valide le plugin, lance les tests des hooks (CLI Claude Code en version fixée), teste le hook git, vérifie que le hook du kit est celui qu'il distribue, et contrôle les commits de chaque demande. `/kit:retour` passe par une branche et une demande de fusion.
- Guide : nouvelle page `git.md` ; `controles.md`, `grands-projets.md`, `premier-projet.md`, `README.md` mis à jour.
- Ce lot a été relu par le contradicteur avant publication. Ses deux objections bloquantes (fichier de conventions modifiable par l'IA pour lever la règle qui la bloque ; interdiction locale des commits sur la branche principale qui cassait livraison, mise à niveau, fusion locale et numérotation) et cinq objections importantes (analyse des commandes fragile, contrôle qui laissait passer en cas d'échec, mécanisme limité à Claude Code, préférences globales imposantes, étiquettes provisoires ambiguës) ont conduit à remplacer le contrôle par analyse des commandes de la première version par le hook git natif, et à confier la branche principale au serveur. Les trois points à surveiller (règles recopiées, CI du kit incomplète, CI qui passait en silence) sont corrigés ci-dessus.

## 2.1.0 — 2026-12-01

Les grands projets : ce que le kit ajoute quand un projet grandit, sans rien changer pour les petits.

- **Taille du projet** au cadrage (petit, moyen, grand). Moyen ou grand : le cahier des charges est soumis au contradicteur avant validation, chaque jalon dit comment il sera testé et livré. Grand : découpage en **modules**, chacun avec sa fiche `documentation/modules/<nom>.md` (responsabilité, interfaces, dépendances, données, responsable).
- **`/kit:concevoir <sujet>`** : document de conception (`documentation/conception/<sujet>.md`) pour un changement d'envergure, avec au moins deux options, les contrats entre modules, données et migration, sécurité, tests, déploiement et retour arrière ; critiqué par le contradicteur et le testeur (et la sécurité ou l'exploitation si concernées) avant validation. `/kit:feature` le recommande quand c'est justifié.
- **`/kit:livrer`** : vérification d'ensemble d'un jalon ou d'une mise en production (exigences faites et prouvées, tous les contrôles, relectures sécurité, exploitation, testeur et UX sur le diff depuis la dernière livraison, documentation de déploiement, notes de version dans le `CHANGELOG.md` du projet), avis prêt / pas prêt. Proposé par `/kit:finish` en fin de jalon.
- **Travail en parallèle** : une tâche par branche, déclarée sur sa branche avec `par:` et `branche:`. La reprise automatique, `/kit:start` et `/kit:continue` suivent la tâche de la branche courante (nom comparé en entier) ; `/kit:start` reconstitue la vue d'équipe en lisant les autres branches. La déclaration d'une tâche est poussée aussitôt pour être visible ; `/kit:start` récupère l'état du serveur et n'offre jamais une tâche déjà prise ailleurs. Les décisions et exigences créées sur une branche prennent un numéro provisoire étiqueté (`D-?<branche>-<n>`), rendu définitif après la fusion sur la branche principale. `/kit:finish` gagne une étape d'intégration (`skills/finish/integrer.md`) : mise à jour depuis la branche principale, résolution des fichiers de pilotage, tests, demande de fusion. Quatre tests ajoutés.
- **Grand projet** : conception d'ensemble (`/kit:concevoir architecture-initiale`) proposée à la sortie du cadrage pour fixer les contrats entre modules avant le travail en parallèle ; la fiche du module est la seule source de ses contrats en vigueur.
- `/kit:livrer` livre depuis la branche principale, vérifie que tout le jalon est intégré, découpe la relecture par module sur un gros diff, et confie les recettes sur le produit qui tourne à une personne ou à un outil désigné.
- Messages de commit dans la langue choisie par l'utilisateur (n'était plus figé en français que dans `/kit:finish`, `/kit:fix` et le modèle `rules.md`).
- Ce lot a été relu par le contradicteur avant publication : ses quatre objections bloquantes (vue d'équipe introuvable, conflits et numéros en double, livraison bloquée par le parallèle, correspondance de branche par sous-chaîne) et les quatre points soulevés à la contre-vérification (déclaration non poussée, numéros provisoires indiscernables, conceptions concurrentes, tâche prise deux fois) sont corrigés ci-dessus.
- **Rôles d'équipe** : nouveaux sous-agents `kit:contradicteur` (Opus), `kit:testeur`, `kit:ux` et `kit:exploitation` (Sonnet), chacun avec un mandat étroit et un contexte vierge, convoqués aux moments où une erreur coûte cher ; `/kit:outiller` les retient selon la taille et le type du projet.
- Guide : nouvelle page `grands-projets.md`.

## 2.0.0 — 2026-12-01

Le kit devient partageable : neutre, documenté pour quelqu'un qui le découvre, installable sous Windows, macOS et Linux.

- **Catalogue renommé** : `moise` devient `kit-projet`, le plugin s'installe par `kit@kit-projet`. Depuis 1.x : `claude plugin uninstall kit@moise`, `claude plugin marketplace remove moise`, puis l'installation du README.
- **Préférences personnelles neutres** : `global/CLAUDE.md` est un modèle à remplir ; `/kit:installer` pose les questions (prénom, profil, langue, ton, langue des commits) et vérifie la machine quel que soit le système.
- **Rôles mainteneur / utilisateur** : `/kit:installer` note le rôle de la personne sur son clone. `/kit:retour` ne modifie le kit que pour le mainteneur ; un utilisateur range ses ajustements dans `~/.claude/` (préférences, skills personnels) ou rédige une proposition.
- **L'atelier IA locale sort du kit** : il devient un dépôt et un plugin personnels, indépendants. Le kit ne parle plus d'IA locale ; une personne qui en veut une le demande à Claude.
- **Mode d'emploi** : nouveau dossier `guide/` (installer par système, premier projet, cycle de travail, dossier `documentation/`, contrôles automatiques, usage avec une autre IA, questions fréquentes). Le README devient une porte d'entrée courte.
- **Dépôt public sous licence MIT** : installation sans compte ni invitation (`git clone`) ; chacun peut copier le kit et le faire évoluer de son côté, seul le mainteneur modifie ce dépôt.
- **`/kit:aide`** : répond aux questions sur le kit à partir du guide ; sans question, regarde l'état du projet et recommande la commande à lancer.
- **Méthode utilisable sans Claude Code** : le modèle `AGENTS.md` décrit la marche à suivre pour chaque demande (point, fonctionnalité, bug, correctif, relecture, clôture, hors cadrage), pour Codex, Cursor, Copilot ou une personne.
- **Cadrage en entretien guidé** : `/kit:cadrage` règle d'abord le type de projet, la profondeur (rapide ou complète) et le profil de la personne, puis conduit dix phases (vision, utilisateurs et parcours, réussite, périmètre, données, règles métier, exigences de qualité, contraintes, choix techniques, risques et jalons) avec une banque de questions par type de projet (`skills/cadrage/types/`). Il propose des réponses, accepte « je ne sais pas » (renvoyé à `questions.md`), sauvegarde chaque phase et reprend où il s'était arrêté. Les choix techniques suivent `choix-techniques.md` : recommandation argumentée, traduite en conséquences concrètes pour un profil non technique.
- **`cadrage.md` devient un cahier des charges** : exigences fonctionnelles `EF-nn`, règles métier `RM-nn`, exigences de qualité `EQ-nn`, parcours, parties prenantes, glossaire, état du cadrage. Les fiches de fonctionnalité indiquent les exigences qu'elles couvrent. Les décisions d'`architecture.md` sont numérotées `D-nnn`, avec les options écartées et leur statut.
- **`/kit:autonomie`** : règle ce que l'IA peut faire (écriture limitée au projet, lecture hors du projet, modification des fichiers, commandes, git en lecture seule / commit / push, installation de dépendances) par profil encadré, équilibré ou autonome, au niveau du poste, de l'équipe d'un projet ou de la personne. Écrit les permissions natives de Claude Code (correspondance dans `skills/autonomie/reglages.md`, règles Bash et PowerShell) et note le choix dans la nouvelle section « Autonomie de l'IA » de `rules.md`. Proposé par `/kit:installer` (poste), `/kit:cadrage` et `/kit:init-projet` (projet).
- **`/kit:outiller`** : choisit l'outillage d'un projet (skills et sous-agents du projet, serveurs MCP, plugins, outils en ligne de commande, capteurs, garde-fous, intégration continue) avec, pour chaque outil, une grille « ça vaut le coup ? » (besoin, fréquence, gain, coût de contexte, maintenance, risque, alternative plus simple) et un verdict oui / plus tard / non. Bilan d'au plus 5 recommandations après le cadrage, revue en fin de jalon, avis avant toute installation demandée. Catalogue dans `skills/outiller/catalogue.md`, règles d'écriture des skills et agents de projet et choix de leur modèle dans `ecrire.md`. Nouveau fichier de projet `documentation/outillage.md` : ce qui est en place, remis à plus tard ou écarté, et pourquoi.
- **Exigences de qualité par défaut** (`skills/cadrage/exigences-par-defaut.md`) : selon le type de projet, tests, sécurité (OWASP Top 10 et ASVS, API Security Top 10, MASVS, Top 10 LLM), accessibilité (WCAG 2.2 AA, RGAA), adaptation aux écrans, navigateurs, sauvegardes… sont inscrits d'office dans `cadrage.md` et ne se retirent que par une décision motivée. `/kit:init-projet` les inscrit même sans cadrage complet ; `/kit:feature` en tire des critères d'acceptation ; `rules.md` oblige à les respecter.
- **Relecteurs et modèles** : `kit:relecteur` passe sur Sonnet et contrôle aussi les exigences de qualité (tests, accessibilité, écrans) ; `kit:securite` passe sur Opus et juge au niveau fixé par les exigences de sécurité du projet. Nouvel agent `kit:explorateur` (Haiku, lecture seule) pour les grosses lectures, utilisé par `/kit:init-projet` pour analyser un projet existant.
- **`/kit:validate` économise** : le relecteur sécurité n'est plus lancé quand le diff ne contient que de la prose de documentation (hors `.claude/`) ; configuration, dépendances et scripts comptent comme du code. Le rapport dit quand il a été sauté.
- **`/kit:init-projet` : mode « mise à niveau »** pour un projet déjà équipé : compare ses fichiers aux modèles actuels et propose les écarts, sans toucher au contenu rédigé.

## 1.0.0 — 2026-11-12

Refonte : le kit devient un pur kit de gestion de projet, pour tout type de projet, avec des contrôles automatiques.

- Le dossier de pilotage `claude/` devient **`documentation/`**, versionné avec le projet et lisible sans IA : documentation durable à la racine, suivi du travail dans `documentation/pilotage/` (tâches, historique, inbox, archive). Carte du dossier dans `documentation/README.md`.
- **`AGENTS.md`** devient le point d'entrée de toute IA (Claude Code, Codex, autre) et décrit la méthode en clair ; `CLAUDE.md` l'importe et n'ajoute que les commandes du kit.
- Modèles neutres (tout type de projet) : `context.md` et `architecture.md` ne supposent plus une application web.
- **Garde-fous bloquants** : `documentation/garde-fous.json` déclare les fichiers protégés et les commandes interdites du projet ; le module `hooks/garde-fous.ts` refuse l'action avant qu'elle ait lieu (écritures et commandes shell), se protège lui-même et bloque tout si le fichier est illisible. Tests dans `hooks/garde-fous.test.ts`. Le moteur n'acceptant qu'un module par plugin, `hooks/kit.ts` devient le point d'entrée. Les commandes PowerShell sont surveillées comme celles de Bash, et sous Windows la casse d'un chemin (`D:\` ou `d:\`, `Documentation/`) ne permet pas de contourner une protection.
- **Capteurs automatiques** : `documentation/capteurs.json` déclare les contrôles du projet ; le module `hooks/capteurs.ts` les lance après chaque modification d'un fichier concerné (l'erreur revient à l'assistant) et avant tout commit (un échec refuse le commit). `skills/init-projet/capteurs.md` aide à les choisir par technologie. Ce fichier est protégé comme `garde-fous.json`.
- **Relecture sécurité systématique** : nouvel agent `kit:securite` (contexte vierge, lecture seule, rapport par gravité), lancé à chaque `/kit:validate` en même temps que le relecteur, qui ne garde que la qualité.
- **Cadrage de projet** : nouvelle commande `/kit:cadrage` et `documentation/cadrage.md` (pourquoi, pour qui, réussite, première version et exclusions, contraintes, jalons, risques). Chaque fiche se rattache à un jalon ; une demande hors cadrage se tranche avant de se coder.
- **Critères d'acceptation** : la section « Tests » des fiches devient une table de critères observables, chacun avec sa preuve. `/kit:validate` les prouve un par un, `/kit:finish` ne clôt pas tant qu'il en reste un sans preuve.
- **Reprise automatique** : à l'ouverture d'une session, `hooks/reprise.ts` donne la tâche en cours, la prochaine étape, les bugs ouverts et la dernière action, sans attendre `/kit:start`.
- **L'atelier IA locale devient un plugin à part** (`atelier@moise`, dossier `atelier/`), à installer seulement sur une machine qui a une IA locale. Ses outils passent de `mcp__kit__local_*` à `mcp__atelier__local_*` ; ses réglages se font par `/atelier:installer`. `/kit:installer` ne s'en occupe plus.
- README : installation par clone local en HTTPS, section « Passer de 0.x à 1.0 ».
- Reprend les versions 0.6.2 à 0.7.0 faites en parallèle sur une autre machine ; la variante « projet serveur » d'`init-projet` est réécrite pour `documentation/`.
- `/kit:init-projet` : procédure `migration.md` pour passer d'un ancien `claude/` à `documentation/` ; `/kit:start` la propose quand il trouve un ancien dossier.

## 0.7.0 — 2026-11-08

- `init-projet` : variante « projet serveur » (dossier `serveur/` miroir de la machine, procédure de copie, règles SSH et pare-feu) ; `.gitattributes` en `eol=lf` pour les fichiers destinés à Linux.

## 0.6.3 — 2026-11-03

- Modèle `global/CLAUDE.md` (Méthode) : pour refaire « comme avant » un réglage apprécié, retrouver d'abord l'ancien (fichiers de config, profils, sauvegardes) au lieu d'enchaîner des propositions.

## 0.6.2 — 2026-10-27

- Réglage `comfyui_options` (ex. `["--fast", "fp16_accumulation"]`) passé au lancement de ComfyUI par le kit : Z-Image ≈ 30 % plus rapide à qualité équivalente (mesuré).
- Fiche des modèles : section « Réglages de performance » (LM Studio déjà optimal avec `--gpu max --parallel 1`, Flash Attention et MTP actifs ; pièges de l'API REST et de `parallel` > 1).

## 0.6.1 — 2026-10-25

- `/kit:retour`, `/kit:installer`, README : `claude plugin marketplace update moise` ne fait que rafraîchir le catalogue ; ajouter `claude plugin update kit@moise` pour installer la nouvelle version (constaté : la version installée restait l'ancienne).

## 0.6.0 — 2026-10-25

- `/kit:start`, `/kit:bug`, `/kit:feature` : signaler le travail non commité étranger à la tâche et proposer de le commiter à part avant de commencer.
- `/kit:finish` : nouvelle référence `separer-commits.md` pour séparer proprement la tâche d'un travail antérieur mêlé dans les mêmes fichiers (index temporaire, commit testé dans un worktree isolé avant de toucher la branche).
- `/kit:validate` : avec une suite qui a déjà des échecs, comparer la liste des tests en échec avant/après, pas le total.

## 0.5.1 — 2026-10-18

- `/kit:retour` : améliorer le kit depuis n'importe quelle machine (clone de la machine courante), vérification du contenu employeur dans le diff, validation, installation sur la machine courante, repli si le push est impossible, mise à jour de la page Notion du kit.

## 0.5.0 — 2026-10-18

- `local_chercher` : recherche par le sens dans les `.md`/`.txt` d'un ou plusieurs dossiers (nomic-embed via LM Studio). Index incrémental par liste de dossiers dans `~/.claude/kit-index/` (vecteurs compressés), recalculé seulement pour les fichiers modifiés ; au plus deux passages par fichier. Testé : 65 fichiers / 617 passages en 6 s puis 0 s, bonne réponse en tête sur les deux questions de test.
- Réglage `modele_embeddings` (facultatif).

## 0.4.0 — 2026-10-18

- `local_decrire_image` : modèle de vision local (Gemma 4 12B, réglage `modele_vision`) pour décrire une image, relever son texte, analyser une interface ou comparer avant/après. Testé : texte et comparaison très justes en 6-7 s ; jugements fins (contraste, alignement) à mesurer réellement.
- gpt-oss-20b supprimé après évaluation.

## 0.3.0 — 2026-10-18

Atelier local, images pour le design :
- `local_retoucher` : modifier une image par une consigne, avec image de référence facultative (FLUX.2 klein 4B, 4-5 s, retouches fidèles).
- `local_detourer` : fond transparent (BiRefNet, 1 s).
- `local_agrandir` : ×2/×3/×4 (Real-ESRGAN), transparence conservée.
- `local_image` : moteur `flux2` en plus de Z-Image (titres lisibles).
- FLUX.2 klein réutilise l'encodeur Qwen3 4B de Z-Image (8 Go de téléchargement évités).
- Fiche des modèles : gpt-oss-20b testé (2,5× plus rapide mais faux sur le fond pour un état de tâches : le modèle par défaut reste Qwen 27B) ; modèles inutiles supprimés ; ce que les modèles d'image ne font pas bien (une interface se fait en HTML, une icône nette en SVG).

## 0.2.2 — 2026-10-18

- Lisibilité exigée : section « Lisibilité — le projet doit rester maintenable sans IA » dans le modèle `rules.md`, critère ajouté au relecteur, ligne dans les préférences globales.
- `atelier-local` : le code ne se délègue pas (sauf code répétitif vérifiable mécaniquement ou confidentiel, traité comme un brouillon) ; tableau « Vérifier ce qui revient ».

## 0.2.1 — 2026-10-18

- Interrupteur par machine : les outils `local_*` ne sont proposés que si `~/.claude/kit-local.json` contient `"actif": true`. Sur une machine sans IA locale (poste de travail), zéro coût et aucune tentative inutile.
- LM Studio fermé : son serveur est démarré automatiquement (`lms server start`).
- `/kit:installer` détecte l'IA locale et règle l'interrupteur ; skill `atelier-local` : activer sur une nouvelle machine.

## 0.2.0 — 2026-10-18

Atelier IA locale :
- Outils `mcp__kit__local_etat`, `local_modele`, `local_resumer`, `local_extraire`, `local_traduire`, `local_image`, servis par le plugin lui-même (`hooks/atelier-local.ts`, aucune installation de Python ou Node). LM Studio, Ollama (`ollama:<nom>`), ComfyUI + Z-Image ; découpage automatique des gros fichiers ; un seul gros modèle en mémoire (déchargements automatiques) ; bilan de tokens lus en local à chaque réponse.
- Réglages par machine : `~/.claude/kit-local.json` (créé par `/kit:installer`).
- Skill `atelier-local` : quand déléguer, quand garder, bonnes pratiques.
- Fiche `local/modeles.md` : modèles disponibles, testés, à essayer.
- Premier test : résumé local de 55 Ko (≈ 16 700 tokens) rendu en ≈ 600 tokens, 27 s, faits vérifiés exacts ; image 1024×640 en 14 s.

## 0.1.0 — 2026-10-18

Première version, issue de mon système `init.md` et de l'audit d'un projet qui l'utilisait depuis six mois :
- `init-projet` : nouveau projet, projet existant ou migration d'un ancien système ; modèles `CLAUDE.md` + `claude/` (rules, context, architecture, tasks, history, dev, questions, features, inbox, archive).
- Cycle : `start` (avec contrôle de dérive historique/git), `feature`, `continue`, `validate` (via le sous-agent relecteur), `finish` (archive pour garder `tasks.md` court), `bug` (reproduire, cause racine, test qui échoue d'abord), `fix` (petit correctif tracé).
- `retour` : amélioration continue du projet et du kit.
- `installer` : `~/.claude/CLAUDE.md` global depuis `global/CLAUDE.md`.
- Agent `relecteur` : relecture indépendante en lecture seule.
