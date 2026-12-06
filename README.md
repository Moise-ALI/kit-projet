# kit-projet

Un kit de gestion de projet pour les assistants IA de code, outillé pour Claude Code. Il donne à chaque projet :

- un **cadrage guidé** au démarrage, même quand l'idée est encore floue ;
- un dossier **`documentation/` versionné**, qui sert à la fois de documentation pour l'équipe, de mémoire du projet et de consignes pour l'IA ;
- un **cycle de travail** simple : une fonctionnalité à la fois, planifiée, relue, tracée ;
- un **calendrier** des jalons et, si on le choisit, des **sprints** de deux semaines avec revue et rétrospective ;
- des **contrôles automatiques** : fichiers et commandes interdits, vérifications après chaque modification, relecture qualité et sécurité ;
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

Puis, dans une session Claude Code : `/kit:installer` (vos préférences personnelles, gardées sur votre machine).

Mettre à jour :

```
git -C <dossier> pull
claude plugin marketplace update kit-projet
claude plugin update kit@kit-projet
```

puis `/reload-plugins`. Nouveautés : [CHANGELOG.md](CHANGELOG.md).

## Démarrer

Dans le dossier d'un projet, nouveau ou existant : `/kit:init-projet`. Perdu ? `/kit:aide`.

| Commande | Rôle |
|---|---|
| `/kit:init-projet` | Installer (ou migrer) le système de pilotage dans un projet |
| `/kit:cadrage` | Entretien guidé qui produit le cahier des charges : exigences, règles, choix techniques, jalons |
| `/kit:start` | Où en est le projet ? |
| `/kit:feature <nom>` | Fiche de fonctionnalité, critères d'acceptation, plan — pas de code avant validation |
| `/kit:continue` | Étape suivante de la tâche en cours |
| `/kit:concevoir <sujet>` | Concevoir un changement d'envergure avant de le planifier, critiqué par le contradicteur et le testeur |
| `/kit:validate` | Relecture par deux relecteurs indépendants (qualité, sécurité), critères prouvés |
| `/kit:finish` | Clore : historique, archive, commit, suite |
| `/kit:sprint [planifier \| revue \| retro]` | Projet en sprints (au choix) : objectif et tâches des deux semaines, revue, rétrospective, calendrier des jalons révisé |
| `/kit:tickets` | Gestionnaire de tickets au choix (GitHub Issues, GitLab, Linear, Jira) : importer, synchroniser, `tasks.md` restant la référence |
| `/kit:livrer [jalon]` | Fin de jalon ou mise en production : vérification d'ensemble, relectures, notes de version |
| `/kit:bug <symptôme>` | Reproduire, cause racine, test qui échoue d'abord |
| `/kit:fix <quoi>` | Petit correctif tracé |
| `/kit:retour` | Ce qu'on retient : projet, préférences personnelles, ou proposition pour le kit |
| `/kit:aide [question]` | Comment marche le kit, et quoi faire maintenant |
| `/kit:autonomie [niveau]` | Régler ce que l'IA peut faire : dossiers, commandes, git |
| `/kit:outiller [outil]` | Choisir l'outillage du projet (skills, agents, MCP, plugins), avec un avis « ça vaut le coup ? » |
| `/kit:installer` | Préférences personnelles et réglages de la machine |

## Organisation du dépôt

```
.claude-plugin/   plugin.json (version) + marketplace.json (catalogue « kit-projet »)
guide/            mode d'emploi pour les utilisateurs
skills/           une commande par dossier (SKILL.md)
  init-projet/modeles/   fichiers copiés dans chaque projet (AGENTS.md, CLAUDE.md, documentation/)
agents/           sous-agents : relecteur, securite, explorateur, contradicteur, testeur, ux, exploitation, produit, architecte
hooks/            kit.ts (point d'entrée) → garde-fous.ts, capteurs.ts, reprise.ts (+ leurs tests)
.githooks/        hook git du kit lui-même (copie de skills/init-projet/modeles/githooks/)
global/CLAUDE.md  modèle des préférences personnelles, rempli par /kit:installer
CHANGELOG.md      journal des versions
```

## Faire évoluer le kit

Le kit a un mainteneur, qui le fait évoluer avec `/kit:retour`. Les autres utilisateurs gardent leurs ajustements chez eux (`~/.claude/`) ou proposent une idée au mainteneur : voir [guide/faq.md](guide/faq.md).

Pour le mainteneur : `git config core.hooksPath .githooks` une fois dans le clone (Conventional Commits, branches `<type>/<nom-court>`) ; `claude plugin validate .`, `claude plugin test .` et `sh skills/init-projet/modeles/githooks/commit-msg.test.sh` avant chaque version, relancés par l'intégration continue sur chaque demande de fusion. La branche `main` est protégée : tout passe par une demande de fusion. Toute évolution visible des utilisateurs met à jour `guide/` dans le même commit.

Règle : le kit ne contient que de la **méthode**. Aucun nom, préférence personnelle, donnée ou secret propre à une personne, un projet ou un employeur.
