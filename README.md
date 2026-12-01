# claude-kit

Un kit de gestion de projet pour Claude Code. Il donne à chaque projet :

- un **cadrage guidé** au démarrage, même quand l'idée est encore floue ;
- un dossier **`documentation/` versionné**, qui sert à la fois de documentation pour l'équipe, de mémoire du projet et de consignes pour l'IA ;
- un **cycle de travail** simple : une fonctionnalité à la fois, planifiée, relue, tracée ;
- des **contrôles automatiques** : fichiers et commandes interdits, tests lancés après chaque modification, relecture qualité et sécurité.

Il fonctionne sous Windows, macOS et Linux.

## Installer (une fois par machine)

Prérequis : Claude Code, `git`, et l'accès au dépôt privé (demander une invitation au mainteneur). Le plus simple pour l'accès est la CLI GitHub `gh` : `gh auth login` une fois, puis :

```
gh repo clone Moise-ALI/claude-kit <dossier>
claude plugin marketplace add <dossier>
claude plugin install kit@claude-kit --scope user
```

(Sans `gh` : `git clone https://github.com/Moise-ALI/claude-kit <dossier>`, avec un gestionnaire d'identifiants git.)

Puis, dans une session Claude Code : `/kit:installer`. Il pose quelques questions (prénom, profil, langue, ton) et crée vos préférences personnelles dans `~/.claude/CLAUDE.md`. Ce fichier reste sur votre machine.

Le marketplace pointe sur le clone local plutôt que sur l'adresse GitHub : la mise à jour passe par `git pull`, qui fonctionne partout où git a accès au dépôt.

## Mettre à jour

```
git -C <dossier> pull
claude plugin marketplace update claude-kit   # rafraîchit le catalogue
claude plugin update kit@claude-kit           # installe la nouvelle version
```

puis `/reload-plugins` dans la session (ou relancer Claude Code). Les nouveautés sont dans [CHANGELOG.md](CHANGELOG.md).

## Démarrer un projet

Dans le dossier du projet (nouveau ou existant), ouvrir Claude Code et taper `/kit:init-projet`. Pour un nouveau projet, il enchaîne sur `/kit:cadrage`.

## Contenu

| Commande | Rôle |
|---|---|
| `/kit:init-projet` | Installer (ou migrer) le système de pilotage dans un projet |
| `/kit:cadrage` | Cadrer le projet : pourquoi, pour qui, première version, jalons, risques |
| `/kit:start` | Où en est le projet ? (+ alerte si l'historique a décroché de git) |
| `/kit:feature <nom>` | Fiche de fonctionnalité rattachée à un jalon, critères d'acceptation, plan — pas de code avant validation |
| `/kit:continue` | Étape suivante de la tâche en cours |
| `/kit:validate` | Contrôle par deux relecteurs indépendants : qualité et sécurité |
| `/kit:finish` | Clore : historique, archive, commit, suite |
| `/kit:bug <symptôme>` | Reproduire, cause racine, test qui échoue d'abord |
| `/kit:fix <quoi>` | Petit correctif tracé |
| `/kit:retour` | Ce qu'on retient : projet, préférences personnelles, ou kit |
| `/kit:installer` | Préférences personnelles et réglages de la machine |

Agents, en lecture seule et au contexte vierge, lancés ensemble par `/kit:validate` : `kit:relecteur` (règles, architecture, lisibilité) et `kit:securite` (failles, à chaque validation).

### Garde-fous

Un projet déclare ses règles inviolables dans `documentation/garde-fous.json` (fichiers protégés, commandes interdites, chacun avec sa raison). Le plugin (`hooks/garde-fous.ts`) refuse toute écriture ou commande qui les enfreint, sous Linux, macOS comme sous Windows, et protège ce fichier lui-même : seule une personne le modifie. Sans ce fichier, rien n'est bloqué. Tests : `claude plugin test .`

Limite connue : le contrôle s'applique aux outils de Claude Code. Une commande shell qui atteint un fichier protégé sans le nommer (joker, script intermédiaire) n'est pas vue ; pour une règle qui doit tenir face à tout le monde, ajouter un hook git ou un contrôle en intégration continue.

### Reprise automatique

À l'ouverture d'une session dans un projet du kit, le plugin (`hooks/reprise.ts`) glisse dans le contexte la tâche en cours, la prochaine étape, le nombre de bugs ouverts et la dernière action. `/kit:start` reste le point complet (dérive avec git, travail non commité).

### Capteurs

Un projet déclare ses contrôles dans `documentation/capteurs.json` : des commandes lancées **après chaque modification** d'un fichier concerné (l'erreur est remise à Claude, qui corrige aussitôt) et **avant tout commit** (un échec refuse le commit). Le plugin (`hooks/capteurs.ts`) les lance sans shell, donc de la même façon sur tous les systèmes. Choix des capteurs par technologie : `skills/init-projet/capteurs.md`.

Ce fichier fait exécuter des commandes sur la machine : comme `garde-fous.json`, il ne peut être modifié que par une personne, et il se relit avant d'ouvrir un projet qu'on n'a pas écrit soi-même.

## Organisation du dépôt

```
.claude-plugin/   plugin.json (version) + marketplace.json (catalogue « claude-kit »)
skills/           une commande par dossier (SKILL.md)
  init-projet/modeles/   fichiers copiés dans chaque projet (AGENTS.md, CLAUDE.md, documentation/)
agents/           sous-agents
hooks/            kit.ts (point d'entrée) → garde-fous.ts, capteurs.ts, reprise.ts (+ leurs tests)
global/CLAUDE.md  modèle des préférences personnelles, rempli par /kit:installer
CHANGELOG.md      journal des versions
```

## Faire évoluer le kit

Le kit a un mainteneur, qui le fait évoluer avec `/kit:retour`. Si vous l'utilisez sans le maintenir, `/kit:retour` range vos ajustements chez vous (`~/.claude/CLAUDE.md`, `~/.claude/skills/`) pour qu'ils survivent aux mises à jour, ou rédige une proposition pour le mainteneur. Pour faire votre propre version, copiez le dépôt dans un dépôt à vous et relancez `/kit:installer`.

Règle : le kit ne contient que de la **méthode**. Aucun nom, préférence personnelle, donnée ou secret propre à une personne, un projet ou un employeur.
