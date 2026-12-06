@AGENTS.md

## Avec Claude Code (plugin kit)

Les étapes de la méthode ont chacune leur commande :

| Commande | Quand |
|---|---|
| `/kit:cadrage` | Cadrer le projet : première version, jalons ; à réviser à chaque fin de jalon |
| `/kit:start` | Point complet : où en est-on ? (un résumé est donné tout seul à l'ouverture) |
| `/kit:feature <nom>` | Nouvelle fonctionnalité (fiche + questions, puis plan) |
| `/kit:continue` | Reprendre l'étape suivante de la tâche en cours |
| `/kit:concevoir <sujet>` | Concevoir un changement d'envergure avant de le planifier (critiqué par le contradicteur et le testeur) |
| `/kit:validate` | Contrôle avant de clore (relecteurs indépendants : qualité et sécurité) |
| `/kit:finish` | Clore la tâche : historique, archive, suite |
| `/kit:sprint [planifier \| revue \| retro]` | Projet en sprints : planifier les deux semaines, faire la revue et la rétrospective |
| `/kit:tickets` | Relier tasks.md à un gestionnaire de tickets (GitHub Issues, GitLab, Linear, Jira) : importer, synchroniser |
| `/kit:livrer` | Fin de jalon ou mise en production : vérification d'ensemble, relectures, notes de version |
| `/kit:bug <symptôme>` | Déclarer un bug (diagnostic + plan, pas de code avant validation) |
| `/kit:fix <quoi>` | Petit correctif direct, tracé dans l'historique |
| `/kit:retour` | Fin de session : ce qu'on retient pour le projet ou pour le kit |
| `/kit:autonomie` | Régler ce que l'IA peut faire : dossiers, commandes, git |
| `/kit:outiller [outil]` | Choisir l'outillage du projet (skills, agents, MCP, plugins), avec un avis pour chacun |
| `/kit:aide` | Comment marche le kit, quoi faire maintenant |

Brouillon d'idée : déposer un `.md` libre dans `documentation/pilotage/inbox/`, puis `/kit:feature <nom>`.
