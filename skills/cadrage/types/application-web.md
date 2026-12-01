# Application web (outil métier, plateforme, espace client…)

## Utilisateurs et parcours
- ★ Les écrans principaux, dans l'ordre où on les rencontre ; ce qui est affiché en arrivant.
- Utilisation surtout sur ordinateur, sur téléphone, ou les deux ?
- Notifications : e-mail, dans l'application, aucune ? Pour quels événements ?

## Périmètre
- Recherche, filtres, tris, exports (CSV, PDF), impressions attendus ?
- Tableau de bord ou statistiques ? Pour qui, avec quels chiffres ?
- Administration : qui gère les comptes, les paramètres, les listes de valeurs ?

## Données
- Fichiers déposés par les utilisateurs (types, taille maximale, qui peut les voir) ?

## Qualité
- ★ Navigateurs et appareils à prendre en charge.
- Plusieurs organisations ou clients séparés dans la même application (multi-tenant) ?
- Référencement par les moteurs de recherche nécessaire, ou application derrière une connexion ?

## Technique
- ★ Rendu côté serveur (pages générées par le serveur) ou application JavaScript côté client avec une API ? Recommander le rendu serveur par défaut pour un outil métier : moins de briques.
- Envoi d'e-mails : quel service ?
- Tâches en arrière-plan (imports longs, envois groupés, tâches planifiées) ?
