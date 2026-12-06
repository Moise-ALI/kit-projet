# Catalogue de l'outillage d'un projet

Du plus léger au plus lourd. Préférer toujours l'outil le plus léger qui fait le travail.

| Outil | Coût de contexte à chaque session | Risque |
|---|---|---|
| Procédure écrite dans `architecture.md` | Aucun (lue quand on en a besoin) | Aucun |
| Garde-fou (`garde-fous.json`) | Aucun | Aucun (il bloque) |
| Capteur (`capteurs.json`) | Aucun, sauf message d'erreur quand il échoue | Lance une commande déclarée |
| Intégration continue | Aucun | Selon les secrets qu'elle utilise |
| Skill de projet | Son nom et sa description (environ 50 à 150 tokens) ; le corps seulement quand il sert | Aucun s'il n'exécute rien |
| Sous-agent de projet | Sa description ; il travaille dans son propre contexte, avec ses propres tokens | Selon les outils qu'on lui donne |
| Outil en ligne de commande déjà installé (`gh`, `psql`, `aws`…) | Aucun | Selon les droits du compte utilisé |
| Serveur MCP | Ses outils sont annoncés à chaque session : de quelques centaines à plusieurs milliers de tokens selon le serveur (Claude Code peut les charger à la demande quand ils sont nombreux) | Accès à un système extérieur, avec des identifiants |
| Plugin | La somme de ce qu'il contient (skills, agents, MCP) | Ses hooks exécutent du code à chaque action |

## Procédure écrite

Une suite d'étapes qui revient (« ajouter un champ », « publier une version ») s'écrit d'abord dans `architecture.md` → Procédures récurrentes : un humain la lit, l'IA aussi, pour zéro coût permanent.

- **Vaut le coup** : dès qu'une procédure a plus de deux étapes ou un piège.
- **Passer au skill** quand elle sert souvent (plusieurs fois par jalon) et que l'IA l'exécute elle-même.

## Garde-fous et capteurs

Voir `skills/init-projet/capteurs.md` et le modèle `garde-fous.exemple.json`.

- **Garde-fou, vaut le coup** : un fichier généré ou sensible à ne jamais modifier, une commande destructrice propre au projet, une interdiction d'organisation.
- **Capteur, vaut le coup** : toute vérification rapide qui existe déjà pour la technologie (syntaxe, analyse, tests). Le meilleur rapport gain/coût de tout le catalogue : l'erreur est corrigée dans la minute, sans rien coûter tant que tout va bien.
- **Pas la peine** : un capteur lent après chaque modification (le mettre « avant commit »), un capteur qui échoue déjà sur le code actuel (corriger d'abord).

## Intégration continue

Les mêmes contrôles que les capteurs `avant_commit`, lancés sur le serveur de code à chaque push ou demande de fusion (GitHub Actions, GitLab CI…).

- **Vaut le coup** : projet à plusieurs, ou branche principale protégée ; c'est la seule barrière qui tient pour tout le monde, IA ou non.
- **Plus tard** : projet solo au tout début.
- **Sans objet** : code hébergé nulle part, ou sur un serveur sans intégration continue ; les capteurs `avant_commit` en tiennent lieu.
- Mise en place : `integration-continue.md` (GitHub Actions, GitLab CI, contrôle de la convention des commits).

## Déploiement

Mettre une version en recette ou en production : à la main par un script versionné, ou automatiquement par le serveur de code (recette à chaque fusion, production sur une étiquette de version, après accord humain).

- **Script manuel, vaut le coup** : dès le premier déploiement. C'est le socle de tout le reste et la procédure de secours.
- **Déploiement continu, vaut le coup** : déploiements fréquents, plusieurs personnes, besoin de savoir ce qui tourne où ; avec une intégration continue qui tourne déjà et un retour arrière essayé.
- **Plus tard** : tant que le script n'a pas déployé à la main sans accroc.
- **Sans objet** : projet qui ne se déploie pas.
- Mise en place : `deploiement-continu.md` (environnements, GitHub Actions, GitLab CI, secrets, accord avant la production, retour arrière), relu par `kit:exploitation`.

## Gestionnaire de tickets

GitHub Issues, GitLab, Linear ou Jira, reliés à `tasks.md` par `/kit:tickets` (`tasks.md` décide, le ticket recopie).

- **Vaut le coup** : d'autres personnes suivent le projet hors du dépôt, ou des tickets arrivent déjà d'ailleurs (utilisateurs qui signalent des bugs).
- **Pas la peine** : projet mené seul, que personne ne suit hors du dépôt.
- Pour GitHub et GitLab, la commande `gh` ou `glab` suffit ; Linear et Jira passent par leur serveur MCP officiel (voir « Serveur MCP »).

## Skill de projet

Une procédure que Claude exécute à la demande, rangée dans le projet (`.claude/skills/<nom>/SKILL.md`, versionné).

- **Vaut le coup** : procédure fréquente, à plusieurs étapes, propre au projet (créer un module selon les conventions, préparer une livraison, ajouter une migration de données, générer un rapport) ; ou connaissance spécialisée longue qu'on ne veut charger que quand elle sert (règles d'un format de fichier, conventions d'une API interne).
- **Pas la peine** : une action ponctuelle, une règle courte (elle va dans `rules.md`), une procédure générale utile à tous les projets (proposer plutôt de l'ajouter au kit via `/kit:retour`).
- Écriture : `ecrire.md`.

## Sous-agent de projet

Un assistant spécialisé qui travaille dans son propre contexte et ne rend que sa conclusion (`.claude/agents/<nom>.md`, versionné).

- **Vaut le coup** : une relecture spécialisée récurrente avec sa propre liste de contrôle (accessibilité, performance, conformité réglementaire, règles métier sensibles) ; une exploration qui lirait beaucoup de fichiers (gros code, longs journaux) dont on ne veut que la synthèse ; une tâche répétitive simple confiée à un modèle moins coûteux.
- **Pas la peine** : ce que les relecteurs du kit (`kit:relecteur`, `kit:securite`) couvrent déjà ; une tâche courte (lancer un agent a un coût fixe de démarrage).
- Écriture et choix du modèle : `ecrire.md`.

## Outil en ligne de commande

Avant un serveur MCP, vérifier si une commande installée fait le travail : `gh` pour GitHub, le client de la base de données, la CLI du fournisseur cloud. Claude Code sait s'en servir sans rien charger en permanence.

- **Vaut le coup** : presque toujours, quand elle existe. L'ajouter aux commandes autorisées dans `/kit:autonomie` si elle sert souvent, en lecture seule de préférence.

## Serveur MCP

Branche Claude Code sur un système extérieur (base de données, navigateur, gestionnaire de tickets, documentation, outil métier). Déclaré pour le projet dans `.mcp.json` (versionné) ; chaque personne approuve les serveurs du projet à la première utilisation.

- **Vaut le coup** : un besoin fréquent qu'aucune commande ne couvre bien. Exemples : piloter un navigateur pour tester une interface web ; interroger une base de données avec un compte **en lecture seule** ; lire la documentation à jour d'une bibliothèque qui évolue vite.
- **Pas la peine** : un usage occasionnel (le coût de contexte se paie à chaque session), un serveur non maintenu ou d'origine inconnue, un accès en écriture à des données de production.
- **Règles** : identifiants dans des variables d'environnement, jamais dans `.mcp.json` ; compte dédié aux droits minimum ; serveur d'un éditeur connu ou relu avant usage. Commande d'ajout : `claude mcp add --scope project <nom> …` (à vérifier dans la documentation du serveur).

## Plugin

Un paquet de skills, d'agents, de hooks ou de serveurs MCP, installé depuis un catalogue (`/plugin` dans Claude Code pour parcourir l'annuaire).

- **Vaut le coup** : un plugin maintenu qui couvre un besoin réel. Exemple courant : un plugin de « language server » pour le langage du projet (erreurs de type et navigation dans le code sans relancer de compilation), s'il existe pour ce langage.
- **Pas la peine** : un plugin qui recouvre le kit ou un autre outil déjà en place, un plugin installé « pour voir ».
- **Règles** : lire ce qu'il contient avant de l'installer, en particulier ses hooks (du code exécuté à chaque action) ; l'installer au niveau du projet (`--scope project`) s'il ne sert qu'à ce projet.

## Rôles d'équipe (sous-agents du kit)

Le kit fournit des relecteurs spécialisés, chacun avec un mandat étroit, un contexte vierge et un modèle adapté. Ils remplacent les regards d'une équipe : on les convoque aux moments où une erreur coûte cher, pas en permanence.

| Rôle | Agent | Convoqué par | Pour quels projets |
|---|---|---|---|
| Relecteur qualité | `kit:relecteur` (Sonnet) | `/kit:validate` | Tous |
| Sécurité | `kit:securite` (Opus) | `/kit:validate` dès que du code change, `/kit:concevoir`, `/kit:livrer` | Tous |
| Explorateur | `kit:explorateur` (Haiku) | `/kit:init-projet`, grosses lectures | Tous, dès que le code est gros |
| Contradicteur | `kit:contradicteur` (Opus) | Fin du cadrage, `/kit:concevoir`, décision difficile à défaire | Moyens et grands |
| Testeur | `kit:testeur` (Sonnet) | `/kit:concevoir`, `/kit:livrer`, fiche importante | Moyens et grands |
| UX et accessibilité | `kit:ux` (Sonnet) | Fiche qui change des écrans, `/kit:livrer` | Projets avec interface |
| Exploitation | `kit:exploitation` (Sonnet) | `/kit:livrer`, `/kit:concevoir` si déploiement ou migration | Projets mis en production |
| Produit | `kit:produit` (Sonnet) | `/kit:feature`, `/kit:sprint planifier`, révision du cadrage | Moyens et grands |
| Architecte | `kit:architecte` (Opus) | `/kit:feature` si la fiche modifie une décision ou un contrat de module, `/kit:concevoir` | Moyens et grands |

Qui est consulté, qui peut bloquer et qui décide, pour chaque type de décision, et comment les agents sont convoqués (un seul orchestrateur, aucun dialogue entre agents, deux tours au plus, un seul décideur humain) : `matrice-decision.md`. Un agent propre au projet y prend sa ligne, notée dans `documentation/outillage.md`. Le même fichier donne le nombre de lancements par fiche selon la taille du projet : c'est le coût à mettre en face.

- **Vaut le coup** : selon la taille et le type du projet (colonne de droite). Noter dans `outillage.md` les rôles retenus et à quels moments ils interviennent, si le projet s'écarte de ces moments par défaut.
- **Pas la peine** : un rôle sans objet (UX pour un script, exploitation pour un outil qui ne se déploie pas), ou convoqué sur chaque petite tâche : chaque lancement coûte un contexte complet.
- Un rôle propre au métier (conformité réglementaire d'un secteur, règles comptables) se crée comme sous-agent de projet (voir « Sous-agent de projet »).
