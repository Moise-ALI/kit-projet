# Mettre en place le déploiement

Déployer, c'est mettre une version du projet là où elle sert : un serveur de recette pour essayer, la production pour les utilisateurs. Ce fichier aide à choisir **comment** (à la main, par un script, ou automatiquement), puis à écrire le script, le pipeline, la surveillance et le retour arrière. L'intégration continue (`integration-continue.md`) contrôle ; le déploiement continu livre ce qui a été contrôlé.

**Principes**
- **Un seul chemin de déploiement.** Le pipeline lance la même commande que la personne lancerait à la main (un script versionné, décrit dans `dev.md`) : il ne cache aucune étape. Le jour où le serveur de code est en panne, on déploie encore.
- **On ne déploie que ce qui a passé les contrôles**, la production ne part que d'une version passée par la branche principale, et jamais sans un **accord humain**.
- **On prouve que la nouvelle version tourne**, pas seulement que « quelque chose répond », et un échec prévient quelqu'un.
- **Le retour arrière est écrit et essayé avant d'en avoir besoin.** Une procédure jamais essayée ne compte pas.
- **Les secrets restent hors du dépôt**, avec le minimum de droits, jamais affichés.
- **Proportionné** : un petit projet sans recette ni serveur de code payant s'arrête au niveau « manuel » sans perdre la sécurité ; rien de ce fichier ne s'impose à un projet qui ne se déploie pas.

## 1. Les environnements

À demander au lancement (`skills/init-projet/git.md`, sauf petit projet en mode rapide : « aucun, à revoir au jalon de mise en ligne ») ou au cadrage, et à noter dans `rules.md` → « Environnements et déploiement ». Ne garder que ceux qui existent vraiment.

| Environnement | Rôle | Questions à poser |
|---|---|---|
| Local | Le poste de chaque personne | Rien à déployer : `dev.md` dit comment lancer |
| Recette (*staging*) | Essayer une version dans des conditions proches de la production, faire les recettes, essayer le retour arrière | Où ? Qui y a accès ? Avec quelles données (jamais de vraies données personnelles sans anonymisation) ? |
| Production | Les vrais utilisateurs | Où ? Qui donne l'accord ? Interruption attendue à chaque déploiement, fenêtre de déploiement ? Qui prévenir ? |

**Sans recette** (petit projet sur un seul serveur) : les essais (déploiement, retour arrière) se font sur une copie locale ou dans un conteneur qui reproduit la production ; à défaut, la personne note dans `dev.md` « retour arrière non essayé, risque accepté le <date> », et `/kit:livrer` l'accepte comme une décision, pas comme un oubli.

## 2. Choisir le niveau

| Niveau | Ce que c'est | Recommandé quand |
|---|---|---|
| **Aucun** | Le projet ne se déploie pas (bibliothèque, outil local, document) | Rien ne tourne ailleurs que sur le poste. Ni section dans `dev.md`, ni pipeline |
| **Manuel, par script** | Le script (§ 3) lancé par une personne, procédure dans `dev.md` | Premier déploiement, projet mené seul, déploiements rares, ou serveur de code sans accord possible (§ 4 « Selon votre offre »). **Toujours la première étape** : on n'automatise qu'un déploiement qui marche à la main |
| **Continu** | Le serveur de code lance ce script : en recette à chaque fusion sur la branche principale, en production sur une étiquette de version, après accord | Déploiements fréquents, plusieurs personnes, besoin de savoir ce qui tourne où ; intégration continue déjà en place |

Le choix se discute dans la section « Conception » d'une fiche (`/kit:feature deploiement`) quand il change l'infrastructure ; il est vérifié avec `skills/livrer/verifications.md` (« Mise en production ») dans tous les cas.

## 3. Le script de déploiement (tous les niveaux sauf « aucun »)

Un fichier versionné, par exemple `bin/deployer`, dont `dev.md` donne le chemin. Son contrat :

| Point | Exigence |
|---|---|
| Arguments | `<environnement> <version>` : `recette` ou `production`, et une étiquette `v1.4.0` ou un SHA de commit. Il **vérifie** les deux (liste fermée, `v[0-9]*` ou 40 caractères hexadécimaux) avant tout usage : ce sont des données, pas du code |
| Ce qu'il déploie | La version demandée, récupérée par lui (artefact construit ou `git fetch` de l'étiquette), pas le contenu du dossier courant. Ainsi, c'est toujours **le script de la branche principale** qui déploie, même pour revenir à une ancienne version |
| Version précédente | Conservée sur la cible (dossier de version et lien symbolique, image gardée) : revenir en arrière bascule en quelques secondes, sans reconstruire ni dépendre d'un registre de paquets |
| Verrou | Un seul déploiement à la fois sur une cible (`flock` ou équivalent), même s'il est lancé à la main pendant que le pipeline tourne |
| Migrations | Sauvegarde prise par le script avant toute migration en production ; migrations lancées **avant** la bascule, compatibles avec la version précédente (on ajoute dans une version, on retire dans la suivante) |
| Sortie | Code de sortie non nul au premier problème ; affiche la version déployée ; n'affiche jamais un secret (pas de `set -x`, pas d'`echo` d'une variable sensible) |
| Connexion | Empreinte de la machine cible fixée (`known_hosts` versionné ou en secret), jamais `StrictHostKeyChecking=no` ; clé qui ne sait que déployer, renouvelée à date fixe (noter laquelle dans `dev.md`) |

**Vérification après déploiement** : la cible expose sa version (adresse de santé qui renvoie l'étiquette ou le SHA, ou commande). La vérification **compare** cette version à celle attendue, avec une attente réglable, au lieu de se contenter d'une réponse :

```sh
#!/bin/sh
# bin/verifier_version <adresse> <version attendue> [essais]
attendu="$2"; essais="${3:-30}"
for i in $(seq 1 "$essais"); do
  recu=$(curl -sS --max-time 5 "$1" 2>/dev/null || true)
  [ "$recu" = "$attendu" ] && { echo "Version $attendu en ligne"; exit 0; }
  sleep 10
done
echo "La version en ligne n'est pas $attendu (reçu : ${recu:-rien})" >&2; exit 1
```

Un échec de la vérification arrête le pipeline et déclenche le retour arrière décrit dans `dev.md`, pas un correctif improvisé en production.

## 4. GitHub Actions — `.github/workflows/deploiement.yml`

**Avant** : le modèle `controles.yml` d'`integration-continue.md` porte le déclencheur `workflow_call:` (il est réutilisé ici). Une fois ce fichier en place, retirer `push: branches: [main]` de `controles.yml` : sinon les contrôles tournent deux fois à chaque fusion.

```yaml
name: Déploiement

on:
  push:
    branches: [main]          # recette à chaque fusion sur la branche principale
    tags: ['v[0-9]*']         # production à chaque étiquette de version
  workflow_dispatch:          # retour arrière (ou essai de retour arrière en recette)
    inputs:
      environnement:
        description: Environnement
        type: choice
        options: [recette, production]
        required: true
      version:
        description: Étiquette à redéployer (ex. v1.4.0)
        required: true

permissions:
  contents: read

jobs:
  controles:
    if: github.event_name == 'push'
    uses: ./.github/workflows/controles.yml

  recette:
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    needs: controles
    runs-on: ubuntu-latest
    environment: recette
    concurrency: { group: deploiement-recette, cancel-in-progress: false }
    steps:
      - uses: actions/checkout@v4
        with: { persist-credentials: false }
      - name: Déployer
        env:
          CLE_DEPLOIEMENT: ${{ secrets.CLE_DEPLOIEMENT }}
        run: bin/deployer recette "$GITHUB_SHA"
      - name: Vérifier la version en ligne
        run: bin/verifier_version "${{ vars.URL_SANTE }}" "$GITHUB_SHA"

  production:
    if: github.event_name == 'push' && startsWith(github.ref, 'refs/tags/v')
    needs: controles
    runs-on: ubuntu-latest
    environment: production   # l'accord, si l'offre le permet (voir plus bas)
    concurrency: { group: deploiement-production, cancel-in-progress: false }
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0, persist-credentials: false }
      - name: L'étiquette est sur la branche principale
        run: git merge-base --is-ancestor "$GITHUB_SHA" origin/main || { echo "L'étiquette ne pointe pas un commit de main"; exit 1; }
      - name: Déployer
        env:
          CLE_DEPLOIEMENT: ${{ secrets.CLE_DEPLOIEMENT }}
        run: bin/deployer production "$GITHUB_REF_NAME"
      - name: Vérifier la version en ligne
        run: bin/verifier_version "${{ vars.URL_SANTE }}" "$GITHUB_REF_NAME"

  retour-arriere:
    if: github.event_name == 'workflow_dispatch' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: ${{ inputs.environnement }}
    concurrency: { group: 'deploiement-${{ inputs.environnement }}', cancel-in-progress: false }
    steps:
      - uses: actions/checkout@v4          # le script de main, pas celui de l'ancienne étiquette
        with: { fetch-depth: 0, persist-credentials: false }
      - name: La version demandée est une étiquette existante
        env:
          VERSION: ${{ inputs.version }}
        run: |
          case "$VERSION" in v[0-9]*) ;; *) echo "Pas une étiquette de version : $VERSION"; exit 1 ;; esac
          git rev-parse --verify --quiet "refs/tags/$VERSION" > /dev/null || { echo "Étiquette introuvable : $VERSION"; exit 1; }
      - name: Redéployer
        env:
          CLE_DEPLOIEMENT: ${{ secrets.CLE_DEPLOIEMENT }}
          ENVIRONNEMENT: ${{ inputs.environnement }}
          VERSION: ${{ inputs.version }}
        run: bin/deployer "$ENVIRONNEMENT" "$VERSION"
      - name: Vérifier la version en ligne
        env:
          VERSION: ${{ inputs.version }}
        run: bin/verifier_version "${{ vars.URL_SANTE }}" "$VERSION"
```

L'essai du retour arrière (§ 7) passe par ce même job, en choisissant `recette` : le chemin du jour de la panne est celui qu'on a essayé.

**Selon votre offre** (à vérifier sur la documentation de GitHub au moment de l'écrire, les offres changent) : les environnements, leurs secrets et surtout l'accord (*Required reviewers*) ne sont pas disponibles sur toutes les offres pour un dépôt privé. Sans eux :
- les secrets deviennent des secrets du dépôt, lisibles par tous les jobs : le job `production` ne doit alors exister **que** si les étiquettes `v*` sont protégées (seules les personnes qui livrent peuvent les créer), et cette protection devient l'accord ;
- sinon, rester au niveau « continu en recette, manuel en production » : supprimer le job `production`, la production se déploie par `bin/deployer` à la main ou par `workflow_dispatch` lancé par la personne.
Noter le cas retenu dans `rules.md` → « Accord avant la production ».

Réglages que fait la personne (l'IA les explique, elle ne les fait pas) :
- Environnement **`production`** : *Required reviewers* (les personnes qui donnent l'accord) ; *Prevent self-review* seulement s'il y a au moins deux décideurs, sinon il bloque toute mise en production ; *Deployment branches and tags* : la branche principale (retour arrière) et les étiquettes `v[0-9]*` ; secrets et variables propres.
- Environnement **`recette`** : ses propres secrets et variables, pas d'accord.
- **Étiquettes protégées** (*Rules → Rulesets* sur `refs/tags/v*`).
- **Prouver que le garde-fou existe** : lancer une fois le job `production` (ou `retour-arriere` en `production`) avec une version sans risque, et constater qu'il **attend** l'accord avant de déployer. S'il ne l'attend pas, l'accord n'existe pas : revenir au cas « sans accord » ci-dessus.

Points de sécurité et de comportement :
- Aucun déclencheur `pull_request` ni `pull_request_target` : une demande de fusion ne déploie jamais et ne voit jamais un secret de déploiement.
- Une valeur saisie (`inputs.*`) passe par une variable d'environnement et se vérifie avant usage ; jamais `${{ inputs.version }}` directement dans un `run:`.
- `persist-credentials: false` : le jeton du dépôt ne reste pas dans le dossier où tourne le script.
- **`concurrency` n'est pas une file d'attente** : au plus un déploiement en cours et un en attente par environnement ; un nouveau remplace celui qui attendait. Une production qui attend l'accord est donc annulée si une autre étiquette ou un retour arrière arrive : rejeter ou laisser finir la première avant de lancer la suivante.
- Dépôt public : les journaux du pipeline sont publics. Aucun nom d'hôte interne, aucune donnée sensible dans les sorties.
- Actions officielles en version majeure (`@v4`, vérifiée au moment de l'écrire) ; toute action tierce épinglée par son SHA complet.

## 5. GitLab CI — `.gitlab-ci.yml` complet

Ce fichier **remplace** celui d'`integration-continue.md` (il en reprend les contrôles) : un extrait recollé casserait les règles de pipeline et les étapes.

```yaml
workflow:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
    - if: $CI_COMMIT_TAG =~ /^v[0-9]/

stages: [controles, recette, production]

controles:
  stage: controles
  image: <image du langage, version fixée>
  script:
    - <commande du capteur 1>
    - <commande du capteur 2>

# convention-des-commits : reprendre le job d'integration-continue.md, avec stage: controles.

deployer-recette:
  stage: recette
  needs: [controles]
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
  environment: { name: recette }
  resource_group: recette
  script:
    - bin/deployer recette "$CI_COMMIT_SHA"
    - bin/verifier_version "$URL_SANTE" "$CI_COMMIT_SHA"

deployer-production:
  stage: production
  needs: [controles]
  rules:
    - if: $CI_COMMIT_TAG =~ /^v[0-9]/
      when: manual            # quelqu'un lance le job : c'est le geste d'accord
  allow_failure: false
  variables:
    GIT_DEPTH: 0            # tout l'historique, pour vérifier que l'étiquette est sur la branche principale
  environment: { name: production }
  resource_group: production
  script:
    - git fetch --quiet origin "$CI_DEFAULT_BRANCH"
    - git merge-base --is-ancestor "$CI_COMMIT_SHA" "origin/$CI_DEFAULT_BRANCH"
    - bin/deployer production "$CI_COMMIT_TAG"
    - bin/verifier_version "$URL_SANTE" "$CI_COMMIT_TAG"
```

- Vérifier le fichier avec `glab ci lint` (ou l'éditeur de pipeline de GitLab) avant de le pousser ; sinon le dire.
- `resource_group` traite les jobs dans un ordre quelconque par défaut : régler son *process mode* sur `newest_first` (la recette garde la dernière version) ou `oldest_first` par l'API ou les réglages, et le noter.
- **Selon votre offre** : les environnements protégés (qui peut lancer `production`) et l'approbation des déploiements ne sont pas dans toutes les offres. Sans eux, `when: manual` est un simple bouton que tout développeur du projet peut presser ; l'accord tient alors aux **étiquettes protégées** (*Repository → Protected tags*, `v*`, créées par les personnes qui livrent seulement). Prouver le garde-fou comme au § 4, et noter le cas dans `rules.md`.
- Variables : *Protected* (elles ne sont alors lues que sur les branches et étiquettes protégées : protéger `v*`), limitées à leur environnement (*Environment scope*), y compris `URL_SANTE` qui diffère entre recette et production. Une clé SSH tient sur plusieurs lignes et ne peut pas être *Masked* : la ranger en variable de type *File*.
- **Retour arrière** : *Operate → Environments → production → Rollback* relance le job d'un déploiement précédent **avec la définition de pipeline de l'époque** ; il échoue si ses artefacts ont expiré, et peut être refusé si « Prevent outdated deployment jobs » est actif sans « Allow job retries for rollback deployments ». Plus sûr et plus simple à essayer : lancer `bin/deployer <environnement> <étiquette précédente>` depuis la branche principale (pipeline manuel ou à la main), comme au § 4.

## 6. La surveillance

Dans `dev.md` → « Déploiement et retour arrière » :
- **Journaux** : où les lire, combien de temps ils sont gardés, et le fait qu'ils ne contiennent ni secret ni donnée personnelle inutile.
- **Alerte** : qui est prévenu, et comment, quand un déploiement ou sa vérification échoue (notification du serveur de code activée pour la personne qui livre, e-mail, messagerie) et quand l'application tombe ou multiplie les erreurs (sonde extérieure, alerte de l'hébergeur).
- **Après une mise en production** : qui regarde les journaux et la vérification, pendant combien de temps (par exemple 15 minutes), avant de dire « c'est en ligne ».

## 7. Le retour arrière

Écrit dans `dev.md`, en étapes qu'une autre personne peut suivre seule :
1. Comment voir la version qui tourne.
2. Comment revenir à la précédente : `bin/deployer <environnement> <étiquette précédente>` (bascule sur la version conservée), par le pipeline ou à la main.
3. Ce qui ne revient pas en arrière tout seul : migrations (la sauvegarde et sa restauration), fichiers envoyés, e-mails partis, paiements ; ce qu'on fait pour chacun.
4. Combien de temps ça prend, et qui prévenir.

**L'essayer** : en recette (ou sur la copie qui en tient lieu, § 1), avant la première mise en production et après tout changement du script ou du pipeline. Déployer une version, revenir à la précédente, vérification comprise ; restaurer une fois la sauvegarde de base de données et mesurer la durée d'une migration sur un volume réaliste. Noter dans `dev.md` → « Dernier essai du retour arrière » : la date, les versions, la durée, et le **commit** du script et du pipeline essayés. `/kit:livrer` compare ce commit à `git log -1 --format=%h -- <script> <pipeline>` : s'ils ont changé depuis, l'essai est à refaire.

## 8. L'IA et le déploiement

La barrière du serveur de code ne distingue pas l'IA de la personne : l'IA agit avec les identifiants de la personne (`git push`, `gh`, `glab`). Avec ces droits, elle **pourrait** poser une étiquette de version, lancer `gh workflow run`, relancer un ancien déploiement (`gh run rerun`), approuver un déploiement par l'API (`pending_deployments`) ou lancer un job manuel GitLab. Donc :
- `rules.md` → « Autonomie de l'IA » a une ligne **Déploiement** (`skills/init-projet/autonomie.md`) : interdit (par défaut), recette seulement, ou production sur accord donné en conversation pour chaque déploiement.
- L'IA ne donne **jamais** l'accord exigé par un environnement, même autorisée à déployer.
- Proposer à la personne d'ajouter à la main à `documentation/garde-fous.json` les règles qui rendent cela impossible, adaptées au projet (le plugin les refuse alors) :

```json
{ "regex": "pending_deployments", "raison": "l'accord de déploiement est donné par une personne" },
{ "regex": "gh (workflow run|run rerun)", "raison": "un déploiement se lance par une personne" },
{ "regex": "git push .*(--tags|--follow-tags|\\bv[0-9])", "raison": "l'étiquette de version déclenche la production" },
{ "regex": "glab .*(job play|ci run)", "raison": "un déploiement se lance par une personne" }
```

Avec le niveau « Déploiement : recette seulement », garder ces règles ; l'IA déploie la recette par une fusion sur la branche principale, que le pipeline suit.

## 9. Après l'avoir écrit

1. Dérouler « Mise en production » de `skills/livrer/verifications.md` sur le script, le pipeline et la procédure de `dev.md`, puis faire relire le tout par `kit:critique` (une fuite de secret ou une production sans accord est un bloquant) ; corriger avant le premier déploiement.
2. Pousser sur une branche et regarder le premier passage en recette : il se regarde, il ne se suppose pas.
3. Prouver que l'accord existe (§ 4 ou § 5), essayer le retour arrière (§ 7) ; noter l'un et l'autre.
4. Noter dans `rules.md` → « Environnements et déploiement » et dans `documentation/outillage.md` : ce qui se déploie où, quand, avec l'accord de qui.
