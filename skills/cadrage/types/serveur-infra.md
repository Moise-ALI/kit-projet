# Serveur ou infrastructure (administrer une machine, des services, un réseau)

## Utilisateurs et parcours
- ★ Quels services la machine doit-elle rendre, et à qui (équipe, public, autres machines) ?
- Qui l'administre, depuis où, avec quels accès ?

## Périmètre
- Services à installer, à migrer depuis une autre machine, à arrêter.
- Supervision et alertes : qui est prévenu, comment, pour quoi ?

## Données
- ★ Ce qui doit être sauvegardé, à quelle fréquence, où, et a-t-on déjà testé une restauration ?
- Secrets (mots de passe, certificats, clés) : où sont-ils rangés ?

## Qualité
- ★ Exposition à Internet : quels ports, quels services ? Tout le reste fermé.
- Tolérance à une panne et temps de remise en route acceptable.
- Mises à jour de sécurité : automatiques ou manuelles, quand ?

## Technique
- Système et version ; machine physique, virtuelle, ou conteneurs ?
- Configuration décrite dans le dépôt (fichiers de config versionnés, scripts, outil d'automatisation) plutôt que faite à la main : c'est la source de vérité du projet (voir la variante « projet serveur » d'`init-projet`).
- Accès d'administration : clés SSH, compte nominatif, pas de connexion directe en administrateur.
