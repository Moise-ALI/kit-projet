# Mettre en place l'intégration continue

L'intégration continue relance sur le serveur de code, à chaque push et à chaque demande de fusion, les contrôles que le projet fait déjà en local. C'est la seule barrière qui tient pour tout le monde, IA ou non, et la seule que la branche principale protégée peut exiger.

**Principe : le serveur ne contrôle rien de plus que ce que l'on peut lancer chez soi.** Les commandes viennent des capteurs `avant_commit` de `documentation/capteurs.json` et des commandes de `documentation/dev.md` ; l'intégration continue n'invente pas ses propres contrôles. Un contrôle qui n'existe que sur le serveur, on le découvre trop tard.

## Avant d'écrire

1. Hébergement et choix notés dans `rules.md` → « Organisation git » (`skills/init-projet/git.md`). Sans GitHub ni GitLab, il n'y a pas d'intégration continue à écrire : les capteurs `avant_commit` en tiennent lieu.
2. Lister les commandes : chaque capteur `avant_commit`, et ce qu'il faut pour les lancer sur une machine vierge (version du langage, installation des dépendances, services comme une base de données de test).
3. Lancer chaque commande une fois en local sur le code actuel : un contrôle qui échoue déjà bloquerait toutes les demandes de fusion.
4. Aucun secret dans le fichier : ceux dont un contrôle a besoin se déclarent dans les réglages du serveur (secrets du dépôt) et se lisent par leur nom. Un contrôle qui n'a pas besoin de secret n'en reçoit aucun.

## GitHub Actions — `.github/workflows/controles.yml`

```yaml
name: Contrôles

on:
  push:
    branches: [main]          # la branche principale de rules.md
  pull_request:

permissions:
  contents: read

jobs:
  controles:
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v4
      # Préparer le langage du projet, par exemple :
      # - uses: actions/setup-node@v4
      #   with: { node-version-file: .nvmrc, cache: npm }
      # - run: npm ci
      # Puis un pas par capteur avant_commit, sous le même nom :
      - name: <nom du capteur>
        run: <commande du capteur>

  # Seulement si documentation/git.json demande les commits conventionnels.
  convention-des-commits:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - name: Titres de commit conventionnels
        env:
          BASE: ${{ github.event.pull_request.base.sha }}
          TETE: ${{ github.event.pull_request.head.sha }}
          TITRE_PR: ${{ github.event.pull_request.title }}
        run: |
          motif='^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([^()[:space:]][^()]*\))?!?: [^[:space:]]'
          git_lui_meme='^(Merge |Revert "|fixup! |squash! |amend! )'
          erreurs=0
          while IFS= read -r titre; do
            if ! grep -Eq "$motif" <<<"$titre" && ! grep -Eq "$git_lui_meme" <<<"$titre"; then
              echo "::error::Commit hors convention : $titre"; erreurs=1
            fi
          done < <(git log --format=%s "$BASE..$TETE"; printf '%s\n' "$TITRE_PR")
          exit $erreurs
```

- Les versions des actions (`@v4`) se vérifient au moment de l'écrire : prendre la version majeure courante de chaque action officielle.
- Le titre de la demande de fusion est lu par une variable d'environnement, jamais injecté dans le script : un titre peut contenir du code.
- Pour exiger ces contrôles avant toute fusion : réglages du dépôt → règles de la branche principale → contrôles obligatoires. C'est une action de la personne, pas de l'IA.

## GitLab CI — `.gitlab-ci.yml`

```yaml
workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH

controles:
  image: <image du langage, version fixée>
  # before_script: [<installation des dépendances>]
  script:
    - <commande du capteur 1>
    - <commande du capteur 2>

convention-des-commits:
  image: { name: alpine/git, entrypoint: [""] }
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
  script:
    - git fetch origin "$CI_MERGE_REQUEST_TARGET_BRANCH_NAME"
    - |
      motif='^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([^()[:space:]][^()]*\))?!?: [^[:space:]]'
      git log --format=%s "origin/$CI_MERGE_REQUEST_TARGET_BRANCH_NAME..HEAD" \
        | grep -Ev '^(Merge |Revert "|fixup! |squash! |amend! )' \
        | grep -Ev "$motif" && { echo "Commits hors convention ci-dessus"; exit 1; } || exit 0
```

## Après l'avoir écrite

1. Vérifier la syntaxe avec l'outil du serveur s'il est installé (`gh workflow view` après le push, `glab ci lint`), sinon le dire.
2. Pousser sur une branche et ouvrir une demande de fusion : le premier passage se regarde, il ne se suppose pas. Un échec dû à l'environnement (version, dépendance système) se corrige dans le fichier, jamais en retirant le contrôle.
3. Noter dans `documentation/outillage.md` : ce qui tourne, à quel moment, et si la branche principale l'exige.
4. Un nouveau capteur `avant_commit` ajouté plus tard s'ajoute aussi ici, dans le même commit.

## Déploiement continu

Déployer automatiquement est une autre décision, prise au cadrage ou par `/kit:concevoir` (environnements, secrets, retour arrière), et relue par `kit:exploitation`. Ce fichier ne couvre que les contrôles.
