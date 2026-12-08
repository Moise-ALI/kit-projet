# Écrire un skill ou un sous-agent de projet

Les deux se rangent dans le projet et se versionnent : ils font partie du projet comme son code. Ils renvoient à `documentation/` au lieu d'en recopier le contenu (une information, un seul endroit).

## Skill : `.claude/skills/<nom>/SKILL.md`

```markdown
---
name: <nom-en-kebab-case>
description: <Ce que fait le skill — puis « À utiliser quand… » avec les mots que l'utilisateur emploierait.>
---

<Les étapes, à l'impératif, courtes. Chaque étape dit quoi faire et comment vérifier.>
```

- **La description fait tout** : c'est la seule partie lue à chaque session, et c'est elle qui fait que Claude pense au skill au bon moment. Elle dit ce que fait le skill et quand s'en servir, avec les mots du métier et ceux de l'utilisateur.
- **Corps court** (moins de 100 lignes) : les détails longs (format de fichier, liste de cas) vont dans des fichiers à côté (`<nom>/reference.md`), que le corps cite et que Claude ne lit que s'il en a besoin.
- **Pas de doublon** : le skill renvoie à `architecture.md` (procédure), `rules.md` (règles), `dev.md` (commandes). Si la procédure change, on ne la modifie qu'à un endroit.
- **Vérifiable** : la dernière étape vérifie le résultat (test, commande, relecture).
- **Seulement ce que Claude ignore** : les conventions, versions, pièges et procédures du projet ; pas les bonnes pratiques générales, qu'il connaît déjà. Chaque paragraphe doit valoir les tokens qu'il coûte.
- **Lancé à la main seulement ?** Un skill qu'on lance toujours soi-même (`/nom`) prend `disable-model-invocation: true` : sa description sort alors du contexte de chaque session.
- **Essai** : la preuve sur trois demandes réelles, avec et sans le skill (`SKILL.md`, étape 3) ; vérifier aussi qu'il se déclenche sans être nommé, sinon retravailler la description.

## Sous-agent : `.claude/agents/<nom>.md`

```markdown
---
name: <nom-en-kebab-case>
description: <Ce qu'il fait, et quand le lancer.>
tools: Read, Grep, Glob
model: <haiku | sonnet | opus | inherit>
---

<Son rôle, ce qu'il lit, ce qu'il vérifie, et la forme exacte de son rapport.>
```

- **Outils au minimum** : un relecteur ou un explorateur n'a besoin que de lire (`Read, Grep, Glob`, éventuellement `Bash` pour `git diff`). Ne donner l'écriture qu'à un agent dont c'est le travail.
- **Contexte vierge** : il ne voit pas la conversation. Tout ce dont il a besoin doit être dans son texte ou dans ce qu'on lui passe au lancement (chemin, fichiers concernés, question précise).
- **Rapport court et structuré** : il rend une conclusion, pas son exploration. C'est ce qui économise le contexte de la session principale.

### Choisir le modèle

Le bon modèle est le moins coûteux qui fait le travail sans perte de qualité.

| Travail | Modèle | Pourquoi |
|---|---|---|
| Chercher, lister, extraire, résumer des fichiers ou des journaux | `haiku` | Tâche mécanique, gros volume lu : le plus rapide et le moins cher |
| Relire un changement selon une liste de contrôle, appliquer des conventions | `sonnet` | Bon jugement à coût modéré |
| Sécurité, architecture, bug difficile, règles métier délicates | `opus` ou `inherit` | Une erreur de jugement coûte plus cher que les tokens |

En cas de doute, commencer par le modèle inférieur sur deux ou trois cas réels et comparer avec le supérieur : ne monter que si la qualité baisse vraiment.
