#!/bin/sh
# Tests du hook commit-msg, avec de vrais commits dans un dépôt jetable.
# Usage : sh commit-msg.test.sh [chemin du hook]   (par défaut : commit-msg à côté)
# Lancé par l'intégration continue du kit et avant chaque version.
set -u

hook=${1:-$(dirname "$0")/commit-msg}
hook=$(cd "$(dirname "$hook")" && pwd)/$(basename "$hook")
verifier_demande=$(dirname "$hook")/verifier-demande.sh
depot=$(mktemp -d)
trap 'rm -rf "$depot"' EXIT
echecs=0

cd "$depot" || exit 1
git init -q -b main
git config user.email test@exemple.invalid
git config user.name Test
git config commit.gpgsign false
mkdir .githooks && cp "$hook" .githooks/commit-msg && chmod +x .githooks/commit-msg
git config core.hooksPath .githooks

# attendu : passe / refuse ; puis le message ; sur la branche courante.
verifier() {
  attendu=$1 message=$2
  if git commit -q --allow-empty -m "$message" 2>/dev/null; then obtenu=passe; else obtenu=refuse; fi
  if [ "$obtenu" = "$attendu" ]; then
    printf 'ok      %-7s %s\n' "$attendu" "$message"
  else
    printf 'ÉCHEC   attendu %s, obtenu %s : %s (branche %s)\n' "$attendu" "$obtenu" "$message" "$(git symbolic-ref --short HEAD)"
    echecs=$((echecs + 1))
  fi
}

# Sur la branche principale : le nom n'est pas vérifié, le titre l'est.
verifier passe  "docs: mettre en place le pilotage du projet"
verifier refuse "Mise en place du pilotage"
verifier refuse "feature: type inconnu"
verifier refuse "feat:sans espace"
verifier refuse "feat(): portée vide"
verifier passe  "feat(export)!: changer le format de l'export"
verifier passe  "fix(api/v2): corriger le tri des relevés"
verifier passe  "feat: $(printf 'é%.0s' $(seq 1 66))"
verifier refuse "feat: $(printf 'é%.0s' $(seq 1 67))"
verifier passe  "Merge branch 'feat/export' into main"
verifier passe  "Revert \"feat: ajouter l'export\""
verifier passe  "fixup! feat: ajouter l'export"
verifier passe  "$(printf 'chore: numéroter\n\nCorps libre, sur plusieurs lignes.\nRéf : EF-03')"

# Sur une branche de tâche : le nom est vérifié à chaque commit.
git switch -q -c feat/export-pdf
verifier passe  "feat(export): ajouter l'export PDF"
git switch -q -c conception/architecture-initiale
verifier passe  "docs: concevoir l'architecture initiale"
git switch -q -c feat/facturation/relances
verifier passe  "feat(facturation): relancer les impayés"
git switch -q -c Export_PDF
verifier refuse "feat: ajouter l'export PDF"
git switch -q -c export-pdf
verifier refuse "feat: ajouter l'export PDF"

# Intégration continue : la branche vient de KIT_BRANCHE, le message d'un fichier.
printf 'feat: ajouter un export\n' > "$depot/message"
if KIT_BRANCHE=feat/export sh .githooks/commit-msg "$depot/message" 2>/dev/null; then echo 'ok      passe   KIT_BRANCHE=feat/export'; else echo 'ÉCHEC   KIT_BRANCHE=feat/export refusé'; echecs=$((echecs + 1)); fi
if KIT_BRANCHE=essai sh .githooks/commit-msg "$depot/message" 2>/dev/null; then echo 'ÉCHEC   KIT_BRANCHE=essai accepté'; echecs=$((echecs + 1)); else echo 'ok      refuse  KIT_BRANCHE=essai'; fi
if sh .githooks/commit-msg "$depot/absent" 2>/dev/null; then echo 'ÉCHEC   message illisible accepté'; echecs=$((echecs + 1)); else echo 'ok      refuse  message illisible'; fi

# Demande de fusion (intégration continue) : chaque commit et le titre, par le même hook.
cp "$verifier_demande" .githooks/verifier-demande.sh
git switch -q main
base=$(git rev-parse HEAD)
git switch -q -c feat/demande
git commit -q --allow-empty -m "feat: premier commit de la demande"
demande() {
  attendu=$1 branche=$2 titre=$3
  if BASE=$base TETE=$(git rev-parse HEAD) BRANCHE=$branche TITRE_PR=$titre sh .githooks/verifier-demande.sh >/dev/null 2>&1; then obtenu=passe; else obtenu=refuse; fi
  if [ "$obtenu" = "$attendu" ]; then printf 'ok      %-7s demande %s « %s »\n' "$attendu" "$branche" "$titre"
  else printf 'ÉCHEC   attendu %s, obtenu %s : demande %s « %s »\n' "$attendu" "$obtenu" "$branche" "$titre"; echecs=$((echecs + 1)); fi
}
demande passe  feat/demande "feat: ajouter la demande"
demande refuse feat/demande "Ajout de la demande"
demande refuse demande      "feat: ajouter la demande"
git -c core.hooksPath=/dev/null commit -q --allow-empty -m "Commit passé sans le hook"
demande refuse feat/demande "feat: ajouter la demande"
if BASE=0000000000000000000000000000000000000000 TETE=HEAD BRANCHE=feat/demande TITRE_PR="feat: x" sh .githooks/verifier-demande.sh >/dev/null 2>&1
then echo 'ÉCHEC   base introuvable acceptée'; echecs=$((echecs + 1)); else echo 'ok      refuse  base introuvable'; fi

# Réglages à « non » : plus rien n'est vérifié.
sed -e 's/^COMMITS_CONVENTIONNELS=oui/COMMITS_CONVENTIONNELS=non/' -e 's/^BRANCHES_TYPEES=oui/BRANCHES_TYPEES=non/' "$hook" > .githooks/commit-msg
verifier passe  "Message libre sur une branche libre"

if [ "$echecs" -eq 0 ]; then echo "Tous les tests du hook commit-msg passent."; else echo "$echecs test(s) en échec."; fi
[ "$echecs" -eq 0 ]
