# Mettre en place l'intégration continue

L'intégration continue relance sur le serveur de code, à chaque push et à chaque demande de fusion, les contrôles que le projet fait déjà en local. C'est la seule barrière qui tient pour tout le monde, IA ou non, et la seule que la branche principale protégée peut exiger.

**Principe : le serveur ne contrôle rien de plus que ce que l'on peut lancer chez soi.** Les commandes viennent des capteurs `avant_commit` de `documentation/capteurs.json` et des commandes de `documentation/dev.md` ; l'intégration continue n'invente pas ses propres contrôles. Un contrôle qui n'existe que sur le serveur, on le découvre trop tard.

## Avant d'écrire

1. Hébergement et choix notés dans `rules.md` → « Organisation git » (`skills/init-projet/git.md`). Sans GitHub ni GitLab, il n'y a pas d'intégration continue à écrire : les capteurs `avant_commit` en tiennent lieu.
2. Lister les commandes : chaque capteur `avant_commit`, et ce qu'il faut pour les lancer sur une machine vierge (version du langage, installation des dépendances, services comme une base de données de test).
3. Lancer chaque commande une fois en local sur le code actuel : un contrôle qui échoue déjà bloquerait toutes les demandes de fusion.
4. Aucun secret dans le fichier : ceux dont un contrôle a besoin se déclarent dans les réglages du serveur (secrets du dépôt) et se lisent par leur nom. Un contrôle qui n'a pas besoin de secret n'en reçoit aucun.

## Convention des commits

Si le projet a un hook `.githooks/commit-msg` (`skills/init-projet/git.md`), l'intégration continue vérifie chaque commit et le titre de chaque demande de fusion **avec ce même fichier**, par `.githooks/verifier-demande.sh` (modèle : `skills/init-projet/modeles/githooks/`, copié avec le hook). Rien n'est recopié dans le fichier de CI : changer une règle, c'est changer le hook, et le poste comme le serveur suivent. Ce contrôle rattrape aussi les commits faits sans le hook (clone où il n'est pas activé, `--no-verify`).

Il lui faut tout l'historique de la demande : un clone superficiel fait **échouer** le contrôle, il ne le fait pas passer.

## GitHub Actions — `.github/workflows/controles.yml`

```yaml
name: Contrôles

on:
  push:
    branches: [main]          # la branche principale de rules.md
  pull_request:
  workflow_call:              # réutilisé par le pipeline de déploiement, s'il existe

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

  # Seulement si le projet a un hook .githooks/commit-msg.
  convention-des-commits:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - name: Commits et titre de la demande
        env:
          BASE: ${{ github.event.pull_request.base.sha }}
          TETE: ${{ github.event.pull_request.head.sha }}
          BRANCHE: ${{ github.head_ref }}
          TITRE_PR: ${{ github.event.pull_request.title }}
        run: sh .githooks/verifier-demande.sh
```

- Avec un pipeline de déploiement (`deploiement-continu.md`), retirer le déclencheur `push` de ce fichier : le déploiement l'appelle par `workflow_call`, sinon les contrôles tournent deux fois à chaque fusion.
- Les versions des actions (`@v4`) se vérifient au moment de l'écrire : prendre la version majeure courante de chaque action officielle.
- Le titre et la branche de la demande sont passés par des variables d'environnement, jamais injectés dans le script : ils peuvent contenir du code.
- Le déclencheur est `pull_request` (jamais `pull_request_target`, qui donnerait des droits à une demande venue d'ailleurs) et les droits sont en lecture seule.
- Pour exiger ces contrôles avant toute fusion : réglages du dépôt → règles de la branche principale → contrôles obligatoires. C'est une action de la personne, pas de l'IA.

## GitLab CI — `.gitlab-ci.yml`

Avec un déploiement, prendre plutôt le fichier complet de `deploiement-continu.md` § 5, qui reprend ces contrôles.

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

# Seulement si le projet a un hook .githooks/commit-msg.
convention-des-commits:
  image: { name: alpine/git, entrypoint: [""] }
  variables:
    GIT_DEPTH: 0            # tout l'historique : sinon le contrôle échoue
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
  script:
    - export BASE="$CI_MERGE_REQUEST_DIFF_BASE_SHA" TETE="$CI_COMMIT_SHA"
    - export BRANCHE="$CI_MERGE_REQUEST_SOURCE_BRANCH_NAME" TITRE_PR="$CI_MERGE_REQUEST_TITLE"
    - sh .githooks/verifier-demande.sh
```

## Après l'avoir écrite

1. Vérifier la syntaxe avec l'outil du serveur s'il est installé (`gh workflow view` après le push, `glab ci lint`), sinon le dire.
2. Pousser sur une branche et ouvrir une demande de fusion : le premier passage se regarde, il ne se suppose pas. Un échec dû à l'environnement (version, dépendance système) se corrige dans le fichier, jamais en retirant le contrôle.
3. Noter dans `documentation/outillage.md` : ce qui tourne, à quel moment, et si la branche principale l'exige.
4. Un nouveau capteur `avant_commit` ajouté plus tard s'ajoute aussi ici, dans le même commit.

## Déploiement continu

Déployer automatiquement est une autre décision, prise au lancement ou au cadrage (environnements, accord avant la production, retour arrière), et relue par `kit:exploitation` : voir `deploiement-continu.md`. Ce fichier ne couvre que les contrôles ; le pipeline de déploiement les réutilise (déclencheur `workflow_call:` sur GitHub) au lieu de les recopier.
