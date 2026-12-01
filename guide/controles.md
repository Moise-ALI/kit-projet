# Les contrôles automatiques

Le plugin ajoute à Claude Code quatre mécanismes qui fonctionnent sans qu'on y pense. Les deux premiers sont facultatifs : sans leur fichier, rien n'est bloqué ni lancé.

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

## Relecteurs : un regard neuf

`/kit:validate` confie la relecture du changement à deux sous-agents qui n'ont pas écrit le code et ne voient pas le raisonnement de celui qui l'a écrit : un relecteur qualité (règles, architecture, lisibilité) et un relecteur sécurité. Ils lisent et rendent un rapport ; ils ne modifient rien.

## Reprise de session

À l'ouverture d'une session dans un projet du kit, le plugin glisse dans le contexte de l'IA la tâche en cours, sa prochaine étape, le nombre de bugs ouverts et la dernière action. On peut dire « on continue » sans rien réexpliquer.
