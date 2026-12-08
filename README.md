# kit-projet

Un kit de gestion de projet pour les assistants IA de code, outillé pour Claude Code. Il donne à chaque projet :

- un **cadrage guidé** au démarrage, même quand l'idée est encore floue ;
- un dossier **`documentation/` versionné**, qui sert à la fois de documentation pour l'équipe, de mémoire du projet et de consignes pour l'IA ;
- un **cycle de travail** simple : une fonctionnalité à la fois, planifiée, relue, tracée ;
- des **contrôles automatiques** : fichiers et commandes interdits, vérifications après chaque modification, relecture indépendante (sécurité d'abord) ;
- une **organisation git choisie au lancement** : avec ou sans serveur de code, branches par tâche, Conventional Commits, demandes de fusion et intégration continue ;
- un **déploiement** au choix, du script manuel au déploiement continu, avec accord humain avant la production et retour arrière essayé.

Il fonctionne sous Windows, macOS et Linux. La méthode (`AGENTS.md` + `documentation/`) sert aussi avec d'autres assistants ; les commandes et les contrôles sont propres à Claude Code.

**Mode d'emploi complet : [guide/](guide/README.md).**

## Installer

Prérequis : Claude Code et `git`. Détail par système : [guide/installer.md](guide/installer.md).

```
git clone https://github.com/Moise-ALI/kit-projet <dossier>
claude plugin marketplace add <dossier>
claude plugin install kit@kit-projet --scope user
```

Puis vos préférences personnelles : copier `global/CLAUDE.md` du clone dans `~/.claude/CLAUDE.md` et remplir les `<…>`, ou demander à Claude de le faire (« installe mes préférences depuis global/CLAUDE.md du kit »).

Mettre à jour :

```
git -C <dossier> pull
claude plugin marketplace update kit-projet
claude plugin update kit@kit-projet
```

puis `/reload-plugins`. Nouveautés : [CHANGELOG.md](CHANGELOG.md).

## Démarrer

Dans le dossier d'un projet, nouveau ou existant : `/kit:init-projet`. Perdu ? `/kit:start` dit quoi faire ensuite.

| Commande | Rôle |
|---|---|
| `/kit:init-projet` | Installer (ou migrer) le système de pilotage dans un projet |
| `/kit:cadrage` | Entretien guidé qui produit le cahier des charges : exigences, règles, choix techniques, jalons |
| `/kit:start` | Où en est le projet ? |
| `/kit:feature <nom>` | Fiche de fonctionnalité, critères d'acceptation, conception si le changement est d'envergure, plan — pas de code avant validation |
| `/kit:continue` | Étape suivante de la tâche en cours |
| `/kit:validate` | Critères prouvés, contrôles, et relecture par un relecteur critique indépendant (failles d'abord) |
| `/kit:finish` | Clore : historique, archive, commit, suite |
| `/kit:livrer [jalon]` | Fin de jalon ou mise en production : vérification d'ensemble, relectures, notes de version |
| `/kit:bug <symptôme>` | Reproduire, cause racine, test qui échoue d'abord |
| `/kit:fix <quoi>` | Petit correctif tracé |
| `/kit:outiller <besoin>` | Créer un skill, un agent, un MCP ou un capteur propre au projet quand un besoin revient, et prouver qu'il aide avant de le garder |

## Organisation du dépôt

```
.claude-plugin/   plugin.json (version) + marketplace.json (catalogue « kit-projet »)
guide/            mode d'emploi pour les utilisateurs
skills/           une commande par dossier (SKILL.md)
  init-projet/modeles/   fichiers copiés dans chaque projet (AGENTS.md, CLAUDE.md, documentation/)
agents/           sous-agents : critique (relecture indépendante), explorateur (lectures économes)
hooks/            kit.ts (point d'entrée) → garde-fous.ts, capteurs.ts, reprise.ts (+ leurs tests)
.githooks/        hook git du kit lui-même (copie de skills/init-projet/modeles/githooks/)
global/CLAUDE.md  modèle des préférences personnelles, à copier dans ~/.claude/CLAUDE.md
CHANGELOG.md      journal des versions
```

## Faire évoluer le kit

Le kit a un mainteneur, qui le fait évoluer dans son dépôt : chaque changement augmente `version` dans `.claude-plugin/plugin.json` (correctif x.y.Z, nouveauté x.Y.0, changement qui oblige à agir X.0.0) et ajoute une entrée en haut de `CHANGELOG.md`. Les autres utilisateurs gardent leurs ajustements chez eux (`~/.claude/`) ou proposent une idée au mainteneur : voir [guide/faq.md](guide/faq.md).

Pour le mainteneur : `git config core.hooksPath .githooks` une fois dans le clone (Conventional Commits, branches `<type>/<nom-court>`) ; `claude plugin validate .`, `claude plugin test .` et `sh skills/init-projet/modeles/githooks/commit-msg.test.sh` avant chaque version, relancés par l'intégration continue sur chaque demande de fusion. La branche `main` est protégée : tout passe par une demande de fusion. Toute évolution visible des utilisateurs met à jour `guide/` dans le même commit.

Règle : le kit ne contient que de la **méthode**, et le moins possible : un skill ou un agent n'y entre que s'il prouve, sur des cas réels, qu'il améliore le résultat. Aucun nom, préférence personnelle, donnée ou secret propre à une personne, un projet ou un employeur.
