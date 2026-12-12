# Les contrôles automatiques

Le kit règle d'abord ce que l'IA a le droit de faire, puis ajoute cinq mécanismes qui fonctionnent sans qu'on y pense. Les garde-fous, le hook git et les capteurs sont facultatifs : sans leur fichier, rien n'est bloqué ni lancé.

## Autonomie de l'IA

Tous les développeurs ne peuvent pas laisser la même liberté à une IA sur leur poste. `/kit:init-projet` pose les questions et écrit les permissions de Claude Code (vous pouvez aussi demander à Claude de les changer à tout moment), que l'outil applique lui-même :

| | Encadré | Équilibré (recommandé) | Autonome |
|---|---|---|---|
| Écrire | Dans le projet seulement | Dans le projet seulement | Dans le projet seulement |
| Lire hors du projet | Non | Sur accord | Sur accord |
| Modifier les fichiers du projet | Sur accord | Librement | Librement |
| Lancer des commandes | Sur accord | Tests et analyses du projet librement, le reste sur accord | Mode automatique |
| Git | Lecture seule | Commit sur accord, pas de push | Commit et push sur accord |
| Installer des dépendances | Interdit | Sur accord | Sur accord |

Chaque ligne s'ajuste. Dans tous les cas, les dossiers d'identifiants (clés SSH, identifiants cloud) ne sont jamais lus et l'historique partagé n'est jamais réécrit.

Trois niveaux, qui s'additionnent :

- **le poste** (`~/.claude/settings.json`) : pour tous vos projets, quand votre organisation fixe des limites. à demander à Claude une fois pour la machine ;
- **le projet, pour l'équipe** (`.claude/settings.json`, versionné) : la règle vaut pour tous ceux qui y travaillent, et elle est écrite dans `documentation/rules.md` pour les autres IA ;
- **le projet, pour vous seul** (`.claude/settings.local.json`, non versionné).

Une interdiction posée à un niveau ne peut pas être levée par un autre : un poste encadré reste encadré dans tous les projets. Pour une garantie forte sur les commandes shell elles-mêmes, Claude peut aussi activer le sandbox de Claude Code, selon ce que votre système permet.

## Garde-fous : ce qui ne doit jamais arriver

`documentation/garde-fous.json` déclare les fichiers protégés et les commandes interdites du projet, chacun avec sa raison. Le plugin **refuse l'action avant qu'elle ait lieu** et donne la raison à l'IA.

```json
{
  "fichiers_proteges": [
    { "chemin": "src/Genere/*.php", "raison": "fichier généré : modifier la source puis régénérer" },
    { "chemin": "public/depots/", "raison": "fichiers déposés par les utilisateurs" }
  ],
  "commandes_interdites": [
    { "motif": "schema:update --force", "raison": "passer par une migration relue" },
    { "regex": "git push .*--force", "raison": "ne jamais réécrire l'historique partagé" }
  ]
}
```

- `chemin` accepte `*` (dans un dossier), `**` (à travers les dossiers) et `dossier/` (tout son contenu).
- Une commande s'interdit par `motif` (texte exact) ou `regex`.
- Le fichier se protège lui-même : seule une personne peut le modifier. L'IA propose les règles, vous créez ou complétez le fichier.
- Un script protégé reste utilisable : `bash bin/controle tests` ou `sh outil.sh` le lance sans le modifier et passe. Le rediriger (`>`), le réécrire (`sed -i`, `rm`) ou nommer un autre fichier protégé dans la même commande reste refusé.

Limite : le contrôle porte sur les outils de Claude Code. Une commande qui atteint un fichier protégé sans le nommer (joker, script intermédiaire) passe. Pour une règle qui doit tenir face à tout le monde, ajouter un hook git ou un contrôle en intégration continue.

## Capteurs : vérifier en continu

`documentation/capteurs.json` déclare des commandes de vérification :

- **`apres_modification`** : lancées après chaque modification d'un fichier concerné. Une erreur est remise aussitôt à l'IA, qui corrige avant de continuer. Elles doivent être rapides (quelques secondes).
- **`avant_commit`** : lancées avant tout commit ; un échec **refuse le commit**. C'est la place des tests, de l'analyse statique, de l'audit des dépendances.

```json
{
  "apres_modification": [
    { "nom": "syntaxe PHP", "fichiers": "**/*.php", "commande": ["php", "-l", "{fichier}"] }
  ],
  "avant_commit": [
    { "nom": "tests", "commande": ["npm", "test"], "delai_s": 300 }
  ]
}
```

Les commandes sont lancées sans shell (une liste d'arguments, sans `|` ni `&&`) : la même écriture fonctionne sous Windows, macOS et Linux. `/kit:init-projet` propose des capteurs adaptés aux technologies du projet, après avoir vérifié que chaque outil est installé et passe sur le code actuel.

Comme les garde-fous, ce fichier fait exécuter des commandes sur votre machine : il ne se modifie qu'à la main, et il se relit avant d'ouvrir un projet qu'on n'a pas écrit soi-même.

## Conventions git : commits et branches

Le hook git `.githooks/commit-msg` vérifie, à chaque commit et pour tout le monde, le format du message (Conventional Commits) et le nom de la branche (`<type>/<nom-court>`), selon les réglages en tête du fichier. Git le lance lui-même une fois le hook activé dans le clone ; la reprise de session signale un clone où il ne l'est pas. Comme les garde-fous, il ne se modifie qu'à la main, et le plugin refuse à l'IA de le contourner (`--no-verify`) ou de le débrancher (`core.hooksPath`). Détail : [Git](git.md).

## Relecteur : un regard neuf

`/kit:validate` confie la relecture du changement au sous-agent `kit:critique`, qui n'a pas écrit le code et ne voit pas le raisonnement de celui qui l'a écrit. Il lit et rend un rapport ; il ne modifie rien. Il cherche d'abord les failles, au niveau fixé par les exigences de sécurité du projet (référentiels OWASP selon le type), puis ce qui casse : règle du projet enfreinte, doublon, cas limite, critère d'acceptation mal prouvé. Il tourne sur le modèle le plus capable (Opus) : une faille manquée coûte plus cher que les tokens.

Il est lancé dès que le changement touche autre chose que du texte de documentation (configuration et dépendances comprises). Pour une modification qui ne touche que de la prose, il est sauté et le rapport le dit. Le reste (critères prouvés, tests, règles, périmètre) est vérifié par la session elle-même.

Le même relecteur critique les propositions avant qu'on les adopte : cahier des charges d'un projet moyen ou grand, conception d'un changement d'envergure, livraison.

Un second sous-agent, `kit:explorateur`, sur un modèle rapide et économe (Haiku), lit beaucoup pour ne rendre qu'une synthèse : analyse d'un projet existant, recherche dans un gros code ou de longs journaux. La session principale garde ainsi son contexte pour le travail.

## Exigences de qualité par défaut

Sécurité, tests, accessibilité et adaptation aux écrans ne s'oublient pas : selon le type de projet, le cadrage les inscrit **d'office** dans le cahier des charges, avec leur référentiel (par exemple, pour une application web : Top 10 OWASP et ASVS, WCAG 2.2 niveau AA, affichage du téléphone à l'écran large). Elles ne se retirent que par une décision explicite et motivée. Les fiches de fonctionnalité en tirent leurs critères d'acceptation, vérifiés à chaque validation.

## Reprise de session

À l'ouverture d'une session dans un projet du kit, le plugin glisse dans le contexte de l'IA la tâche en cours, sa prochaine étape, le nombre de bugs ouverts et la dernière action. On peut dire « on continue » sans rien réexpliquer.
