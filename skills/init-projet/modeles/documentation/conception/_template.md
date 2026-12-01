# Conception : <Sujet>

> **À quoi sert ce fichier** : décider comment réaliser un changement d'envergure avant de le planifier. **Qui le remplit** : `/kit:concevoir`, critiqué par les agents contradicteur et testeur, validé par le responsable. **Quand le mettre à jour** : jusqu'à sa validation ; ensuite, un changement de solution se note en « Révisions ».

**Statut** : 🔵 En cours / 🟠 En critique / ✅ Validé le AAAA-MM-JJ par <prénom> / ⛔ Abandonné (raison)
**Exigences couvertes** : <EF-, EQ-, RM- de `cadrage.md`>
**Modules concernés** : <fiches de `modules/`>
**Fiches liées** : <`features/…`>

## Contexte et problème

<Ce qu'on doit obtenir, pourquoi maintenant, et ce qui rend le sujet délicat.>

## Contraintes

<Ce qui s'impose : exigences de qualité, décisions existantes, délai, compatibilité avec l'existant.>

## Options étudiées

### Option A — <nom>
<Principe en quelques lignes.> **Pour** : … **Contre** : …

### Option B — <nom>
<Principe.> **Pour** : … **Contre** : …

**Retenue** : <option>, parce que <raisons liées aux exigences et contraintes>.

## Solution

<Le fonctionnement, étape par étape ; un schéma en texte si utile.>

## Interfaces et contrats

<Pour chaque frontière entre modules ou avec l'extérieur : signature, format des données, erreurs possibles, qui appelle qui. Assez précis pour que deux personnes puissent travailler chacune d'un côté.>

## Données

<Nouveaux objets, changements de structure, migration des données existantes (volume, durée, réversibilité).>

## Sécurité

<Qui a accès à quoi, données sensibles, entrées non fiables, exigences `EQ-` de sécurité concernées.>

## Tests

<Stratégie : ce qui est testé automatiquement et à quel niveau, les cas limites, la recette.>

## Déploiement et retour arrière

<Ordre de mise en place, interruption éventuelle, comment revenir en arrière et ce qui serait perdu.>

## Risques et premier pas

<Ce qui reste incertain, et le plus petit essai qui le vérifie avant de tout construire.>

## Critique

| Source | Objection | Réponse |
|---|---|---|
| contradicteur / testeur / sécurité / exploitation | | Corrigé / Accepté parce que… / Question ouverte |

## Révisions

<Après validation : date, changement, raison.>
