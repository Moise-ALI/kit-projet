# Les outils de tickets : correspondances et commandes

Même logique pour tous : **lire** (lister les tickets ouverts), **créer**, **mettre à jour**, **fermer avec un commentaire**. Avant la première écriture, vérifier les options sur la version installée (`<outil> <commande> --help`) : elles changent d'une version à l'autre.

## Correspondances par défaut

| Dans le kit | GitHub Issues | GitLab Issues | Linear | Jira |
|---|---|---|---|---|
| Tâche du backlog | ticket, label `fonctionnalité` | ticket, label `fonctionnalité` | issue | Story (ou Task) |
| Bug ouvert | ticket, label `bug` | ticket, label `bug` | issue, label `Bug` | Bug |
| Jalon (`cadrage.md`) | milestone, échéance = fin visée de `planning.md` | milestone, échéance = fin visée | project ou milestone | version (fixVersion) ou epic |
| Sprint (`planning.md`) | label `sprint-<n>` | label `sprint-<n>` (ou iteration si l'offre en a) | cycle | sprint du tableau |
| Priorité | label `priorité-haute` / `priorité-basse` | label | priority | priority |
| Fiche | lien dans le corps du ticket | lien dans le corps | lien | lien |
| Fermeture à la fusion | `Closes #12` dans la demande de fusion | `Closes #12` | `Fixes ABC-12` (intégration GitHub/GitLab de Linear) | clé `ABC-12` citée (intégration du serveur de code) |

Le projet peut changer ces correspondances : il les écrit dans `rules.md` → « Suivi des tickets ». Créer les labels et milestones qui manquent fait partie du plan montré à la personne.

**Corps d'un ticket créé par le kit** : une ou deux phrases (la description de la fiche), puis `Fiche : documentation/features/<nom>.md`, `Exigences : EF-…`, et une dernière ligne « Suivi depuis documentation/pilotage/tasks.md : modifier la tâche là, pas ici ». Jamais de donnée sensible : un ticket est souvent lu par plus de monde que le dépôt.

## GitHub Issues — `gh`

```
gh issue list --state open --limit 500 --json number,title,labels,milestone,url
gh issue create --title "<titre>" --body "<corps>" --label "fonctionnalité,sprint-3" --milestone "<jalon>"
gh issue edit <n> --title "<titre>" --add-label "sprint-4" --remove-label "sprint-3" --milestone "<jalon>"
gh issue close <n> --comment "Terminé le AAAA-MM-JJ : <commit ou demande de fusion>" --reason completed
gh issue close <n> --comment "<raison de l'abandon>" --reason "not planned"
gh label create "sprint-3" --description "Sprint 3 (planning.md)"
gh api repos/<propriétaire>/<dépôt>/milestones -f title="<jalon>" -f due_on="AAAA-MM-JJT00:00:00Z"
```

Référence dans `tasks.md` : `ticket: #12`.

## GitLab Issues — `glab`

Commandes à vérifier avec `glab issue --help` sur la version installée :

```
glab issue list
glab issue create --title "<titre>" --description "<corps>" --label "fonctionnalité" --milestone "<jalon>"
glab issue update <n> --label "sprint-4" --unlabel "sprint-3"
glab issue note <n> --message "Terminé le AAAA-MM-JJ : <commit ou demande de fusion>"
glab issue close <n>
```

Référence dans `tasks.md` : `ticket: #12`.

## Linear et Jira

Pas de commande installée par défaut : passer par le **serveur MCP officiel** de l'outil (Linear, ou Atlassian pour Jira), choisi et installé avec `/kit:outiller` (compte aux droits minimum, identifiants hors du dépôt). Les outils exposés par le serveur font les mêmes quatre actions ; lire leur description avant la première écriture.

Référence dans `tasks.md` : la clé de l'outil, `ticket: ABC-12`.

## Autre outil, ou pas d'accès depuis la machine

Le plan de synchronisation se donne à la personne, qui l'applique à la main ; elle rend ensuite les références créées, et l'IA les écrit dans `tasks.md`.
