#!/bin/sh
# Vérifie une demande de fusion avec les conventions du projet : chaque commit,
# et le titre de la demande, passent par .githooks/commit-msg, la seule
# définition des règles. Lancé par l'intégration continue (kit-projet,
# skills/outiller/integration-continue.md).
#
# Variables attendues :
#   BASE      commit de la branche cible        TETE      dernier commit de la demande
#   BRANCHE   branche de la demande             TITRE_PR  titre de la demande
# Un historique absent (clone superficiel, base introuvable) fait échouer : le
# contrôle ne passe jamais faute d'avoir pu regarder.
set -eu

cd "$(git rev-parse --show-toplevel)"
depart=$(git merge-base "$BASE" "$TETE")
message=$(mktemp)
trap 'rm -f "$message"' EXIT
erreurs=0

for sha in $(git rev-list --no-merges "$depart..$TETE"); do
  git log -1 --format=%B "$sha" > "$message"
  KIT_BRANCHE="$BRANCHE" sh .githooks/commit-msg "$message" || erreurs=1
done

printf '%s\n' "$TITRE_PR" > "$message"
KIT_BRANCHE="$BRANCHE" sh .githooks/commit-msg "$message" || { echo "(titre de la demande de fusion)" >&2; erreurs=1; }

[ "$erreurs" -eq 0 ] && echo "Commits et titre de la demande conformes aux conventions du projet."
exit "$erreurs"
