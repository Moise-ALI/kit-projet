# Cadrage du projet — cahier des charges

> **À quoi sert ce fichier** : le « pourquoi » et le « jusqu'où » du projet. Chaque fonctionnalité se rattache à une exigence et à un jalon d'ici ; ce qui n'y figure pas n'est pas dans le projet.
> **Qui le remplit** : `/kit:cadrage`, par un entretien avec le responsable du projet, qui le valide.
> **Quand le mettre à jour** : à la fin de chaque jalon, et quand une demande sort du périmètre. Les numéros (`EF-`, `EQ-`, `RM-`) ne se réattribuent jamais : une exigence abandonnée est barrée avec sa raison.

## État du cadrage

<!-- Coché au fil de l'entretien : permet de le reprendre là où il s'était arrêté. -->
Taille : <petit / moyen / grand> — Profondeur : <rapide / complète> — Type : <…> — Responsable : <prénom, rôle>

- [ ] 1. Vision
- [ ] 2. Utilisateurs et parcours
- [ ] 3. Réussite
- [ ] 4. Périmètre de la première version
- [ ] 5. Données
- [ ] 6. Règles métier
- [ ] 7. Exigences de qualité
- [ ] 8. Contraintes et environnement
- [ ] 9. Choix techniques (décisions dans `architecture.md`)
- [ ] 10. Risques et jalons

## Pourquoi ce projet

<Le problème à résoudre, pour qui, ce qui se passe aujourd'hui sans le projet, pourquoi maintenant. 3 à 6 phrases.>

## Parties prenantes

| Qui | Rôle dans le projet |
|---|---|
| | Décide / utilise / maintient / fournit des données… |

## Utilisateurs

| Type d'utilisateur | Ce qu'il veut accomplir | Fréquence et contexte |
|---|---|---|
| | | |

## Parcours

### <Parcours principal>
1. <La personne arrive…>

## Réussite

<2 à 4 résultats observables, chiffrés quand c'est possible, et comment on les mesurera.>

-

## Exigences fonctionnelles

| N° | Exigence (« <qui> peut <faire quoi> ») | Jalon |
|---|---|---|
| EF-01 | | 1 / hors V1 |

## Règles métier

| N° | Règle | Exemple |
|---|---|---|
| RM-01 | | |

## Exigences de qualité

<Chacune mesurable : performance, sécurité, disponibilité, compatibilité, accessibilité, traçabilité. Les exigences par défaut du type de projet (tests, sécurité selon l'OWASP, accessibilité, adaptation aux écrans…) y figurent d'office ; une exigence retirée reste barrée avec la raison et la décision.>

| N° | Exigence | Comment on la vérifie |
|---|---|---|
| EQ-01 | | |

## Données

<Les objets principaux, leur origine, leurs volumes, les données personnelles ou sensibles et leur durée de conservation. Le détail technique (tables, fichiers) va dans `context.md`.>

## Première version

**Contient** : les exigences rattachées au jalon 1 et suivants, jusqu'à la livraison de la première version.

**Ne contient pas** (exclu volontairement, pour ne pas y revenir à chaque discussion) :
-

## Contraintes

<Délai (la date imposée et sa raison vont dans `pilotage/planning.md`, pas ici : écrire seulement « date imposée : voir planning.md »), budget et coûts récurrents, technologies imposées ou interdites, hébergement, maintenance après livraison, systèmes extérieurs, règles de l'organisation.>

## Jalons

> Un jalon se termine par quelque chose qu'on peut montrer ou utiliser. Un seul jalon « en cours » à la fois. Les dates (visées et réelles) et le rythme de travail sont dans `pilotage/planning.md`, pas ici.

| N° | Jalon | Ce qu'on pourra montrer à la fin | Exigences | État |
|---|---|---|---|---|
| 1 | | | EF-01, EF-02 | 🔵 À faire / 🟡 En cours / ✅ Terminé |

## Risques et inconnues

| Risque ou inconnue | Ce qu'on fait pour le lever, et quand |
|---|---|
| | |

## Glossaire

<Les termes du métier, définis une fois, utilisés partout avec ce sens (code, documentation, interface).>

| Terme | Définition |
|---|---|
| | |
