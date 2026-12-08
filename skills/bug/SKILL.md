---
name: bug
description: Déclare et diagnostique un bug — l'inscrit dans tasks.md, le reproduit, trouve la cause racine, propose un plan qui commence par un test qui échoue. Aucun correctif avant validation. À utiliser quand l'utilisateur décrit un dysfonctionnement.
argument-hint: <symptôme>
---

Symptôme signalé : $ARGUMENTS

1. **Inscrire** dans `documentation/pilotage/tasks.md`, section 🐛 :
   ```
   - [ ] 🐛 <titre court> — identifié le <date> — priorité: <haute|normale|basse>
     - Symptôme : <…>
     - Fichiers probables : <à déterminer>
   ```
2. **Reproduire avant de corriger** : identifier les fichiers en lisant le code (sans rien modifier), puis rejouer le scénario (test, script isolé, requête). Un bug non reproduit n'est pas compris.
3. **Cause racine** : expliquer en 2-3 phrases pourquoi ça arrive, pas seulement où.
4. **Plan** :
   - si le projet a des tests : écrire d'abord un **test qui échoue** et reproduit le bug, puis le corriger, puis vérifier que le test passe ;
   - sinon : garder le script de reproduction comme vérification, et proposer d'en faire un test.
   - si le bug touche une fonctionnalité qui a une fiche : ajouter à ses critères d'acceptation celui qui manquait, avec ce test pour preuve ;
   - Signaler les comportements qui pourraient être voulus plutôt que des bugs, et demander.
5. **Attendre la validation** avant de toucher au code. Avant la première modification, si `git status` montre du travail non commité étranger à ce bug, proposer de le commiter à part d'abord. Une fois corrigé : `/kit:validate` puis `/kit:finish` (le détail du diagnostic part dans l'archive, pas dans tasks.md).
