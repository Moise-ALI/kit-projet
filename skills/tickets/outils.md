# Les outils de tickets : correspondances et commandes

Même logique pour tous : **chercher** (par `kit-id`), **lire** (tickets ouverts, et état des tickets cités), **créer**, **mettre à jour**, **fermer avec un commentaire**. Avant la première écriture, vérifier les options sur la version installée (`<outil> <commande> --help`) : elles changent d'une version à l'autre.

## Correspondances par défaut

| Dans le kit | GitHub Issues | GitLab Issues | Linear | Jira |
|---|---|---|---|---|
| Tâche du backlog | ticket, label `fonctionnalité` | ticket, label `fonctionnalité` | issue | Story (ou Task) |
| Bug ouvert | ticket, label `bug` | ticket, label `bug` | issue, label `Bug` | Bug |
| Jalon (`cadrage.md`) | milestone, échéance = fin visée de `planning.md` | milestone, échéance = fin visée | project ou milestone | version (fixVersion) ou epic |
| Sprint (`planning.md`) | label `sprint-<n>` | label `sprint-<n>` (ou iteration si l'offre en a) | cycle | sprint du tableau |
| Priorité | label `priorité-haute` / `priorité-basse` | label | priority | priority |
| Personne (`par:`) | assignee, seulement si le projet le choisit | assignee, idem | assignee, idem | assignee, idem |
| Fiche | lien dans le corps du ticket | lien dans le corps | lien | lien |

Le projet peut changer ces correspondances : il les écrit dans `rules.md` → « Suivi des tickets ». Créer les labels et milestones qui manquent fait partie du plan montré à la personne : **lister d'abord ceux qui existent**, ne créer que les absents.

**Corps d'un ticket créé par le kit**, montré en entier dans le plan :
- fonctionnalité : une ou deux phrases (la description de la fiche), `Fiche : documentation/features/<nom>.md`, `Exigences : EF-…` ;
- bug : le symptôme **reformulé** en une ou deux phrases, pour quelqu'un d'extérieur ; jamais les sections « Fichiers probables » ou « Plan » de `tasks.md`, ni trace, donnée d'utilisateur, chemin ou adresse interne ;
- puis, pour tous : « Suivi depuis documentation/pilotage/tasks.md : modifier la tâche là, pas ici. » et, en dernière ligne, `kit-id: <identifiant>` (voir `SKILL.md`).

## Fermeture à la fusion

| Outil | Ce qui ferme le ticket | Quand ça ne marche pas |
|---|---|---|
| GitHub | `Closes #12` dans la **description** de la demande de fusion (tient aussi avec une fusion en un seul commit) | la demande vise une autre branche que la branche **par défaut** du dépôt (par exemple `develop`) ; tickets dans un autre dépôt : écrire `Closes propriétaire/dépôt#12` |
| GitLab | `Closes #12` dans la description | même règle de branche par défaut ; fermeture automatique désactivable dans les réglages du projet : vérifier |
| Linear | `Fixes ABC-12` dans la demande de fusion | seulement si l'intégration GitHub ou GitLab de Linear est installée |
| Jira | rien par défaut : citer la clé ne fait que lier | commande intelligente `ABC-12 #done` (nom de la transition du projet) si les smart commits sont activés, ou règle d'automatisation ; sinon, fermer par la synchronisation |

Quand ça ne marche pas pour le projet, le noter dans `rules.md` ; la fermeture se fait alors par la synchronisation suivante.

## Passer du texte sans risque

Un titre ou un corps vient de `tasks.md` ou des fiches : il peut contenir `` ` ``, `$`, des guillemets. Ne jamais le mettre entre guillemets doubles dans une commande (le shell exécuterait ce qui est entre accents graves). Passer le corps par l'entrée standard avec une délimitation entre apostrophes, et le titre de même :

```
gh issue create --title "$(cat <<'FIN'
Export PDF des relevés
FIN
)" --label "fonctionnalité" --milestone "1 — Import des relevés" --body-file - <<'FIN'
Exporter un relevé en PDF pour l'envoyer au comptable.

Fiche : documentation/features/export-pdf.md
Suivi depuis documentation/pilotage/tasks.md : modifier la tâche là, pas ici.
kit-id: features/export-pdf
FIN
```

## GitHub Issues — `gh`

Avec des tickets dans un autre dépôt que le code, ajouter `-R <propriétaire>/<dépôt>` à chaque commande.

```
# chercher par kit-id, ouvert ou fermé, avant toute création
gh issue list --state all --search '"kit-id: features/export-pdf" in:body' --json number,state,title
# tickets ouverts (import) ; si le nombre rendu égale la limite, la liste est incomplète : le dire
gh issue list --state open --limit 1000 --json number,title,labels,milestone,body,url
# état des tickets cités par tasks.md, ouverts et fermés (« changé côté outil »)
gh issue list --state all --limit 1000 --json number,title,state,stateReason,updatedAt,labels,milestone
gh issue edit <n> --add-label "sprint-4" --remove-label "sprint-3" --milestone "<jalon>"
gh issue edit <n> --remove-milestone
gh issue close <n> --comment "Terminé le AAAA-MM-JJ : <commit ou demande de fusion>" --reason completed
gh issue close <n> --comment "<raison de l'abandon>" --reason "not planned"
gh issue close <n> --duplicate-of <m>
gh label list --limit 200 --json name
gh label create "sprint-3" --description "Sprint 3 (planning.md)"
gh api --paginate "repos/{owner}/{repo}/milestones?state=all" --jq '.[] | "\(.number) \(.title) \(.due_on)"'
gh api "repos/{owner}/{repo}/milestones" -f title="<jalon>" -f due_on="AAAA-MM-JJT00:00:00Z"
gh api -X PATCH "repos/{owner}/{repo}/milestones/<numéro>" -f due_on="AAAA-MM-JJT00:00:00Z"
```

Référence dans `tasks.md` : `ticket: #12` (ou `ticket: propriétaire/dépôt#12` si les tickets sont ailleurs).

## GitLab Issues — `glab`

Non vérifiées sur une installation réelle : contrôler chaque commande avec `glab issue <commande> --help` avant la première écriture, et les corriger ici par `/kit:retour` si elles ont changé.

```
glab issue list --all --search "kit-id: features/export-pdf"
glab issue list --per-page 100
glab issue create --title "<titre>" --description "<corps>" --label "fonctionnalité" --milestone "<jalon>"
glab issue update <n> --label "sprint-4" --unlabel "sprint-3"
glab issue note <n> --message "Terminé le AAAA-MM-JJ : <commit ou demande de fusion>"
glab issue close <n>
glab api projects/:id/milestones
```

Pour un corps avec des caractères spéciaux, préférer `glab api` (requête `POST projects/:id/issues` avec les champs en `-f`) ou la même précaution de délimitation que plus haut. Référence dans `tasks.md` : `ticket: #12`.

## Linear et Jira

Pas de commande installée par défaut : passer par le **serveur MCP officiel** de l'outil (Linear, ou Atlassian pour Jira), choisi et installé avec `/kit:outiller` (compte aux droits minimum, identifiants hors du dépôt). Les outils exposés par le serveur font les mêmes actions : lire leur description avant la première écriture ; chercher par `kit-id` dans la description avant de créer.

Référence dans `tasks.md` : la clé de l'outil, `ticket: ABC-12`.

## Autre outil, ou pas d'accès depuis la machine

Le plan de synchronisation se donne à la personne, qui l'applique à la main ; elle rend ensuite les références créées, et l'IA les écrit dans `tasks.md`.
