# Vérifications de livraison

La session de `/kit:livrer` les fait elle-même, sur l'ensemble de ce qui part. Ne garder que les rubriques qui ont un objet pour ce projet, et dire lesquelles sont sautées.

## Mise en production (le projet se déploie)

- **Configuration** : chaque variable ou dépendance extérieure nouvelle est documentée dans `dev.md` (nom, rôle, où la définir) ; rien qui ne marche que sur un poste de développeur.
- **Données** : migrations réversibles ou précédées d'une sauvegarde, compatibles avec la version précédente, durée mesurée sur un volume réaliste ; l'ordre « déployer le code / migrer » est sans danger.
- **Retour arrière** : écrit dans `dev.md` et essayé avec le script et le pipeline actuels (commit noté dans « Dernier essai du retour arrière » comparé à `git log -1 --format=%h -- <script> <pipeline>`).
- **Pipeline** (s'il existe, `rules.md` → « Environnements et déploiement ») : il lance le script documenté ; il ne déploie que ce qui a passé les contrôles ; la production part d'une étiquette de version d'un commit de la branche principale, derrière un accord humain prouvé ; aucun déclencheur de demande de fusion ne voit un secret ; deux déploiements du même environnement ne se chevauchent pas ; la vérification après déploiement compare la version en ligne à celle attendue.
- **Script de déploiement** : arguments vérifiés, verrou sur la cible, version précédente conservée, sauvegarde avant migration, aucun secret affiché.
- **Garde-fous** : si `rules.md` interdit le déploiement à l'IA, les règles de `skills/outiller/deploiement-continu.md` § 8 sont dans `garde-fous.json`.
- **Surveillance** : erreurs nouvelles visibles (journaux, alertes) sans données sensibles ; `dev.md` dit qui est prévenu d'un échec et qui regarde après la mise en production. Interruption de service prévue : qui prévenir.

## Tests

- Chaque exigence et règle métier du jalon a au moins un critère, et chaque critère une preuve qui échouerait si le comportement était faux.
- Cas limites couverts là où ils comptent : vide, nul, très grand, doublon, caractères spéciaux, dates limites, droits insuffisants, accès simultané, réseau coupé, données anciennes mal formées.
- Non-régression : ce que le jalon risque de casser ailleurs, et le test qui le garde.

## Interface (le projet a des écrans)

La recette se fait sur le produit qui tourne, par une personne ou un outil déclaré (`capteurs.json`, `outillage.md`), avec une preuve datée. Lire le code ne la remplace pas.
- **Parcours** : l'utilisateur prévu atteint son but sans détour ; états vide, chargement et erreur prévus ; messages d'erreur qui disent quoi faire.
- **Accessibilité (WCAG 2.2 AA)** : tout au clavier avec un focus visible, étiquettes liées, textes alternatifs, contrastes, titres et repères, information pas seulement par la couleur, zones cliquables assez grandes, erreurs annoncées.
- **Tailles d'écran** : rien ne déborde ni ne se superpose du téléphone à l'écran large.
